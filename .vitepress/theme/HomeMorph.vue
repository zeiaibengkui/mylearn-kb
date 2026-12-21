<script setup lang="ts">
import { onBeforeUnmount, onMounted, reactive, ref } from "vue";
import { withBase } from "vitepress";

const GRID = 80;
const K = 64;
const STEPS = 8;
const BASE_LAYER_MS = 80;
const SPEED = 0.1;
const CELL = 8;
const W = GRID * CELL;
const N = GRID * GRID;
const R = CELL * 0.42;
const YIELD_BUDGET_MS = 8;

const IMAGE_PATHS = [
    "/home/morph-2.webp",
    "/home/morph-1.webp",
    "/home/morph-3.webp",
];
const IMAGE_LABELS = ["Image #2 · blue", "Image #1", "Image #2 · brown"];
const SCAN_DIRECTIONS = ["top → bottom", "left → right", "right → left", "bottom → top"];
interface Decomposition {
    U: Float64Array[];
    V: Float64Array[];
    S: number[];
}

interface Difference {
    channels: Decomposition[];
    layers: number;
}

const canvas = ref<HTMLCanvasElement | null>(null);
const showDebug = ref(false);
const debug = reactive({
    state: "preparing",
    from: IMAGE_LABELS[0],
    to: IMAGE_LABELS[1],
    layer: 0,
    layers: 0,
    sigma: 0,
    ratio: 0,
    batch: 1,
    direction: SCAN_DIRECTIONS[0],
    scan: 0,
    progress: 0,
});
let playing = true;
let scrubbing = false;
let resumeAfterScrub = false;

let disposed = false;
let prepared = false;
let frame = 0;
let pairIndex = 0;
let layerIndex = 0;
let scanPosition = 0;
let lastStep = 0;
let activeBatchSize = 1;
let images: Float64Array[][] = [];
let diffs: Difference[] = [];
const accumulators = [
    new Float64Array(N),
    new Float64Array(N),
    new Float64Array(N),
];

function seededRandom(seed = 0x6d2b79f5): () => number {
    let state = seed;
    return () => {
        state |= 0;
        state = (state + 0x6d2b79f5) | 0;
        let value = Math.imul(state ^ (state >>> 15), 1 | state);
        value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
        return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
    };
}

const random = seededRandom();

function randn(): number {
    let u = 0;
    let v = 0;
    while (u === 0) u = random();
    while (v === 0) v = random();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

interface YieldingScheduler {
    yield?: () => Promise<void>;
}

async function yieldToMain(): Promise<void> {
    const scheduler = (
        globalThis as typeof globalThis & { scheduler?: YieldingScheduler }
    ).scheduler;
    if (scheduler?.yield) {
        await scheduler.yield();
        return;
    }
    await new Promise<void>((resolve) => setTimeout(resolve, 0));
}

async function jacobi(values: Float64Array, size: number): Promise<{
    values: Float64Array;
    vectors: Float64Array;
}> {
    const vectors = new Float64Array(size * size);
    for (let i = 0; i < size; i++) vectors[i * size + i] = 1;

    let norm = 0;
    for (const value of values) norm += value * value;
    const tolerance = 1e-12 * Math.max(norm, 1e-12);
    let yieldAt = performance.now() + YIELD_BUDGET_MS;

    for (let sweep = 0; sweep < 12; sweep++) {
        let offDiagonal = 0;
        for (let p = 0; p < size; p++) {
            for (let q = p + 1; q < size; q++) {
                const value = values[p * size + q];
                offDiagonal += value * value;
            }
        }
        if (offDiagonal < tolerance) break;

        for (let p = 0; p < size - 1; p++) {
            if (performance.now() >= yieldAt) {
                await yieldToMain();
                yieldAt = performance.now() + YIELD_BUDGET_MS;
            }
            for (let q = p + 1; q < size; q++) {
                const apq = values[p * size + q];
                if (Math.abs(apq) < 1e-15) continue;
                const app = values[p * size + p];
                const aqq = values[q * size + q];
                const theta = (aqq - app) / (2 * apq);
                const t =
                    (theta >= 0 ? 1 : -1) /
                    (Math.abs(theta) + Math.sqrt(theta * theta + 1));
                const c = 1 / Math.sqrt(t * t + 1);
                const s = t * c;

                for (let i = 0; i < size; i++) {
                    if (i === p || i === q) continue;
                    const aip = values[i * size + p];
                    const aiq = values[i * size + q];
                    values[i * size + p] = c * aip - s * aiq;
                    values[p * size + i] = values[i * size + p];
                    values[i * size + q] = s * aip + c * aiq;
                    values[q * size + i] = values[i * size + q];
                }

                values[p * size + p] = c * c * app - 2 * s * c * apq + s * s * aqq;
                values[q * size + q] = s * s * app + 2 * s * c * apq + c * c * aqq;
                values[p * size + q] = 0;
                values[q * size + p] = 0;

                for (let i = 0; i < size; i++) {
                    const vp = vectors[i * size + p];
                    const vq = vectors[i * size + q];
                    vectors[i * size + p] = c * vp - s * vq;
                    vectors[i * size + q] = s * vp + c * vq;
                }
            }
        }
    }

    const eigenValues = new Float64Array(size);
    for (let i = 0; i < size; i++) eigenValues[i] = values[i * size + i];
    return { values: eigenValues, vectors };
}

async function randomizedSvd(
    matrix: Float64Array,
    rows: number,
    cols: number,
    rank: number
): Promise<{ U: Float64Array[]; V: Float64Array[]; S: number[] }> {
    const width = Math.min(rank + 10, Math.min(rows, cols));
    const omega = new Float64Array(cols * width);
    for (let i = 0; i < omega.length; i++) omega[i] = randn();
    let yieldAt = performance.now() + YIELD_BUDGET_MS;

    let y = new Float64Array(rows * width);
    for (let row = 0; row < rows; row++) {
        for (let l = 0; l < width; l++) {
            let sum = 0;
            for (let col = 0; col < cols; col++) {
                sum += matrix[row * cols + col] * omega[col * width + l];
            }
            y[row * width + l] = sum;
        }
        if (performance.now() >= yieldAt) {
            await yieldToMain();
            yieldAt = performance.now() + YIELD_BUDGET_MS;
        }
    }

    const z = new Float64Array(cols * width);
    for (let col = 0; col < cols; col++) {
        for (let l = 0; l < width; l++) {
            let sum = 0;
            for (let row = 0; row < rows; row++) {
                sum += matrix[row * cols + col] * y[row * width + l];
            }
            z[col * width + l] = sum;
        }
        if (performance.now() >= yieldAt) {
            await yieldToMain();
            yieldAt = performance.now() + YIELD_BUDGET_MS;
        }
    }

    const refined = new Float64Array(rows * width);
    for (let row = 0; row < rows; row++) {
        for (let l = 0; l < width; l++) {
            let sum = 0;
            for (let col = 0; col < cols; col++) {
                sum += matrix[row * cols + col] * z[col * width + l];
            }
            refined[row * width + l] = sum;
        }
        if (performance.now() >= yieldAt) {
            await yieldToMain();
            yieldAt = performance.now() + YIELD_BUDGET_MS;
        }
    }
    y = refined;

    const q = new Float64Array(rows * width);
    for (let l = 0; l < width; l++) {
        for (let row = 0; row < rows; row++) q[row * width + l] = y[row * width + l];
        for (let pass = 0; pass < 2; pass++) {
            for (let p = 0; p < l; p++) {
                let dot = 0;
                for (let row = 0; row < rows; row++) {
                    dot += q[row * width + p] * q[row * width + l];
                }
                for (let row = 0; row < rows; row++) q[row * width + l] -= dot * q[row * width + p];
            }
        }
        let length = 0;
        for (let row = 0; row < rows; row++) length += q[row * width + l] ** 2;
        length = Math.sqrt(length);
        if (length > 1e-12) {
            for (let row = 0; row < rows; row++) q[row * width + l] /= length;
        }
        if (performance.now() >= yieldAt) {
            await yieldToMain();
            yieldAt = performance.now() + YIELD_BUDGET_MS;
        }
    }

    const small = new Float64Array(width * cols);
    for (let l = 0; l < width; l++) {
        for (let col = 0; col < cols; col++) {
            let sum = 0;
            for (let row = 0; row < rows; row++) {
                sum += q[row * width + l] * matrix[row * cols + col];
            }
            small[l * cols + col] = sum;
        }
        if (performance.now() >= yieldAt) {
            await yieldToMain();
            yieldAt = performance.now() + YIELD_BUDGET_MS;
        }
    }

    const gram = new Float64Array(width * width);
    for (let i = 0; i < width; i++) {
        for (let j = i; j < width; j++) {
            let sum = 0;
            for (let col = 0; col < cols; col++) {
                sum += small[i * cols + col] * small[j * cols + col];
            }
            gram[i * width + j] = sum;
            gram[j * width + i] = sum;
        }
        if (performance.now() >= yieldAt) {
            await yieldToMain();
            yieldAt = performance.now() + YIELD_BUDGET_MS;
        }
    }

    const eigen = await jacobi(gram, width);
    const order = Array.from({ length: width }, (_, index) => index).sort(
        (a, b) => eigen.values[b] - eigen.values[a]
    );
    const U: Float64Array[] = [];
    const V: Float64Array[] = [];
    const S: number[] = [];
    const limit = Math.min(rank, rows, cols);

    for (let index = 0; index < limit; index++) {
        const component = order[index];
        const sigma = Math.sqrt(Math.max(0, eigen.values[component]));
        if (sigma < 1e-10) break;
        S.push(sigma);

        const u = new Float64Array(rows);
        for (let row = 0; row < rows; row++) {
            let sum = 0;
            for (let l = 0; l < width; l++) {
                sum += q[row * width + l] * eigen.vectors[l * width + component];
            }
            u[row] = sum;
        }
        U.push(u);

        const v = new Float64Array(cols);
        for (let col = 0; col < cols; col++) {
            let sum = 0;
            for (let l = 0; l < width; l++) {
                sum += small[l * cols + col] * eigen.vectors[l * width + component];
            }
            v[col] = sum / sigma;
        }
        V.push(v);
        if (performance.now() >= yieldAt) {
            await yieldToMain();
            yieldAt = performance.now() + YIELD_BUDGET_MS;
        }
    }

    return { U: U.reverse(), V: V.reverse(), S: S.reverse() };
}

async function loadImage(source: string): Promise<HTMLImageElement> {
    const image = new Image();
    image.src = source;
    await image.decode();
    return image;
}

function drawMosaic(): void {
    const element = canvas.value;
    if (!element || !images.length) return;
    const context = element.getContext("2d");
    if (!context) return;

    context.clearRect(0, 0, W, W);
    for (let index = 0; index < N; index++) {
        const column = index % GRID;
        const row = Math.floor(index / GRID);
        const red = Math.max(0, Math.min(255, accumulators[0][index] | 0));
        const green = Math.max(0, Math.min(255, accumulators[1][index] | 0));
        const blue = Math.max(0, Math.min(255, accumulators[2][index] | 0));
        context.fillStyle = `rgb(${red},${green},${blue})`;
        context.beginPath();
        context.arc(column * CELL + CELL / 2, row * CELL + CELL / 2, R, 0, Math.PI * 2);
        context.fill();
    }

}

function batchSizeAt(startLayer: number): number {
    const difference = diffs[pairIndex];
    if (!difference || startLayer >= difference.layers) return 1;
    const firstSigma = difference.channels[2].S[0] || 1;
    const sigma = difference.channels[2].S[startLayer] || 0;
    const ratio = sigma / firstSigma;
    const requested = ratio <= 0.02 ? 8 : ratio <= 0.05 ? 4 : ratio <= 0.12 ? 2 : 1;
    return Math.max(1, Math.min(requested, difference.layers - startLayer));
}

function chooseBatchSize(): number {
    return batchSizeAt(layerIndex);
}

function updateDebug(): void {
    const difference = diffs[pairIndex];
    const channel = difference?.channels[2];
    const layers = difference?.layers ?? 0;
    const firstSigma = channel?.S[0] || 1;
    const sigma = channel?.S[layerIndex] || 0;

    debug.state = prepared ? (playing ? "playing" : "paused") : "preparing";
    debug.from = IMAGE_LABELS[pairIndex] ?? "-";
    debug.to = IMAGE_LABELS[(pairIndex + 1) % IMAGE_LABELS.length] ?? "-";
    debug.layer = Math.min(layerIndex + activeBatchSize, layers);
    debug.layers = layers;
    debug.sigma = sigma;
    debug.ratio = sigma / firstSigma;
    debug.batch = activeBatchSize;
    debug.direction = SCAN_DIRECTIONS[layerIndex % SCAN_DIRECTIONS.length];
    debug.scan = scanPosition;
    debug.progress = layers
        ? Math.min(1, (layerIndex + activeBatchSize * (scanPosition / GRID)) / layers)
        : 0;
}

function addColumn(column: number, layer: number): void {
    for (let channel = 0; channel < 3; channel++) {
        const decomposition = diffs[pairIndex].channels[channel];
        const u = decomposition.U[layer];
        const v = decomposition.V[layer];
        const sigma = decomposition.S[layer];
        if (!u || !v) continue;
        const value = v[column];
        if (value === 0) continue;
        for (let row = 0; row < GRID; row++) {
            accumulators[channel][row * GRID + column] += sigma * u[row] * value;
        }
    }
}

function addRow(row: number, layer: number): void {
    for (let channel = 0; channel < 3; channel++) {
        const decomposition = diffs[pairIndex].channels[channel];
        const u = decomposition.U[layer];
        const v = decomposition.V[layer];
        const sigma = decomposition.S[layer];
        if (!u || !v) continue;
        const value = sigma * u[row];
        if (value === 0) continue;
        for (let column = 0; column < GRID; column++) {
            accumulators[channel][row * GRID + column] += value * v[column];
        }
    }
}

function addFullLayer(layer: number): void {
    for (let channel = 0; channel < 3; channel++) {
        const decomposition = diffs[pairIndex].channels[channel];
        const u = decomposition.U[layer];
        const v = decomposition.V[layer];
        const sigma = decomposition.S[layer];
        if (!u || !v) continue;
        for (let row = 0; row < GRID; row++) {
            const value = sigma * u[row];
            if (value === 0) continue;
            const offset = row * GRID;
            for (let column = 0; column < GRID; column++) {
                accumulators[channel][offset + column] += value * v[column];
            }
        }
    }
}

function addLayerPrefix(layer: number, count: number): void {
    const direction = layer % SCAN_DIRECTIONS.length;
    if (direction === 0) {
        for (let row = 0; row < count; row++) addRow(row, layer);
    } else if (direction === 1) {
        for (let column = 0; column < count; column++) addColumn(column, layer);
    } else if (direction === 2) {
        for (let offset = 0; offset < count; offset++) {
            addColumn(GRID - 1 - offset, layer);
        }
    } else {
        for (let offset = 0; offset < count; offset++) {
            addRow(GRID - 1 - offset, layer);
        }
    }
}

function reconstruct(progress: number): void {
    if (!prepared) return;
    const difference = diffs[pairIndex];
    if (!difference || difference.layers === 0) return;

    for (let channel = 0; channel < 3; channel++) {
        accumulators[channel].set(images[pairIndex][channel]);
    }

    const target = Math.max(0, Math.min(1, progress)) * difference.layers;
    if (target >= difference.layers) {
        for (let layer = 0; layer < difference.layers; layer++) addFullLayer(layer);
        layerIndex = difference.layers - 1;
        scanPosition = GRID;
        activeBatchSize = 1;
        drawMosaic();
        updateDebug();
        return;
    }

    let layer = 0;
    while (layer < difference.layers) {
        const batch = batchSizeAt(layer);
        const batchEnd = Math.min(difference.layers, layer + batch);
        if (target >= batchEnd) {
            for (let current = layer; current < batchEnd; current++) addFullLayer(current);
            layer = batchEnd;
            continue;
        }

        const fraction = (target - layer) / (batchEnd - layer);
        const scanCount = Math.max(0, Math.min(GRID, Math.round(fraction * GRID)));
        for (let current = layer; current < batchEnd; current++) {
            addLayerPrefix(current, scanCount);
        }
        layerIndex = layer;
        scanPosition = scanCount;
        activeBatchSize = batch;
        drawMosaic();
        updateDebug();
        return;
    }

    layerIndex = difference.layers - 1;
    scanPosition = GRID;
    activeBatchSize = 1;
    drawMosaic();
    updateDebug();
}

function step(): void {
    const layers = diffs[pairIndex].layers;
    if (layerIndex >= layers) {
        updateDebug();
        return;
    }
    const direction = layerIndex % 4;
    const stepSize = Math.max(1, Math.ceil(GRID / STEPS));
    const next = Math.min(GRID, scanPosition + stepSize);

    const batchEnd = Math.min(layers, layerIndex + activeBatchSize);
    for (let layer = layerIndex; layer < batchEnd; layer++) {
        if (direction === 0) {
            for (let row = scanPosition; row < next; row++) addRow(row, layer);
        } else if (direction === 1) {
            for (let column = scanPosition; column < next; column++) addColumn(column, layer);
        } else if (direction === 2) {
            for (let offset = scanPosition; offset < next; offset++) {
                addColumn(GRID - 1 - offset, layer);
            }
        } else {
            for (let offset = scanPosition; offset < next; offset++) {
                addRow(GRID - 1 - offset, layer);
            }
        }
    }

    scanPosition = next;
    if (scanPosition < GRID) {
        updateDebug();
        return;
    }

    layerIndex += activeBatchSize;
    scanPosition = 0;
    if (layerIndex < layers) {
        activeBatchSize = chooseBatchSize();
        updateDebug();
        return;
    }

    pairIndex = (pairIndex + 1) % images.length;
    layerIndex = 0;
    scanPosition = 0;
    for (let channel = 0; channel < 3; channel++) {
        accumulators[channel].set(images[pairIndex][channel]);
    }
    activeBatchSize = chooseBatchSize();
    updateDebug();
}

function tick(now: number): void {
    if (disposed) return;
    if (playing && prepared) {
        const interval = BASE_LAYER_MS / STEPS / SPEED;
        while (now - lastStep >= interval) {
            step();
            lastStep += interval;
            if (lastStep > now) lastStep = now;
        }
        drawMosaic();
    }
    frame = requestAnimationFrame(tick);
}

async function prepare(): Promise<void> {
    const sources = IMAGE_PATHS.map((source) => withBase(source));
    let decoded: HTMLImageElement[];
    try {
        decoded = await Promise.all(sources.map(loadImage));
    } catch {
        return;
    }
    if (disposed) return;

    const sample = document.createElement("canvas");
    sample.width = GRID;
    sample.height = GRID;
    const sampleContext = sample.getContext("2d", { willReadFrequently: true });
    if (!sampleContext) return;

    images = decoded.map((image) => {
        sampleContext.drawImage(image, 0, 0, GRID, GRID);
        const pixels = sampleContext.getImageData(0, 0, GRID, GRID).data;
        return [0, 1, 2].map((channel) => {
            const values = new Float64Array(N);
            for (let index = 0; index < N; index++) values[index] = pixels[4 * index + channel];
            return values;
        });
    });

    for (let channel = 0; channel < 3; channel++) {
        accumulators[channel].set(images[0][channel]);
    }
    drawMosaic();
    await yieldToMain();
    if (disposed) return;

    for (let index = 0; index < images.length; index++) {
        const next = (index + 1) % images.length;
        const channels: Decomposition[] = [];
        for (let channel = 0; channel < 3; channel++) {
            const difference = new Float64Array(N);
            for (let pixel = 0; pixel < N; pixel++) {
                difference[pixel] = images[next][channel][pixel] - images[index][channel][pixel];
            }
            channels.push(await randomizedSvd(difference, GRID, GRID, K));
            if (disposed) return;
            await yieldToMain();
        }
        diffs.push({
            channels,
            layers: Math.min(...channels.map((channel) => channel.S.length)),
        });
        if (disposed) return;
    }

    activeBatchSize = chooseBatchSize();
    prepared = true;
    playing = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    lastStep = performance.now();
    updateDebug();
}

function toggleDebug(): void {
    showDebug.value = !showDebug.value;
}

function handleCanvasKeydown(event: KeyboardEvent): void {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    toggleDebug();
}

function beginScrub(): void {
    if (!prepared || scrubbing) return;
    scrubbing = true;
    resumeAfterScrub = playing;
    playing = false;
}

function handleProgressInput(event: Event): void {
    if (!prepared) return;
    if (!scrubbing) {
        scrubbing = true;
        resumeAfterScrub = playing;
        playing = false;
    }
    const input = event.currentTarget as HTMLInputElement;
    reconstruct(Number(input.value) / 1000);
}

function endScrub(): void {
    if (!scrubbing) return;
    scrubbing = false;
    playing = resumeAfterScrub;
    lastStep = performance.now();
    updateDebug();
}

function movePair(delta: number): void {
    if (!prepared || !images.length) return;
    if (scrubbing) {
        scrubbing = false;
        playing = resumeAfterScrub;
    }
    pairIndex = (pairIndex + delta + images.length) % images.length;
    layerIndex = 0;
    scanPosition = 0;
    for (let channel = 0; channel < 3; channel++) {
        accumulators[channel].set(images[pairIndex][channel]);
    }
    activeBatchSize = chooseBatchSize();
    lastStep = performance.now();
    drawMosaic();
    updateDebug();
}

onMounted(() => {
    const element = canvas.value;
    if (element) {
        element.width = W;
        element.height = W;
    }
    frame = requestAnimationFrame(tick);
    void prepare();
});

onBeforeUnmount(() => {
    disposed = true;
    cancelAnimationFrame(frame);
    for (const channels of images) channels.length = 0;
    for (const channel of accumulators) channel.fill(0);
    images = [];
    diffs = [];
});
</script>

<template>
    <div class="home-morph" :class="{ 'home-morph--debug': showDebug }">
        <div class="home-morph__stage">
            <canvas
                ref="canvas"
                width="800"
                height="800"
                class="home-morph__canvas"
                role="button"
                tabindex="0"
                :aria-pressed="showDebug"
                aria-label="三幅插画之间的四方向图像渐变动画；点击显示调试信息"
                @click="toggleDebug"
                @keydown="handleCanvasKeydown"
            />
            <aside class="home-morph__debug" :aria-hidden="!showDebug">
                <div class="home-morph__debug-inner">
                    <div class="home-morph__debug-header">
                        <span>transition</span>
                        <span class="home-morph__debug-state">{{ debug.state }}</span>
                    </div>
                    <div class="home-morph__debug-pair">
                        {{ debug.from }}
                        <span>→</span>
                        {{ debug.to }}
                    </div>
                    <div class="home-morph__controls">
                        <button
                            type="button"
                            class="home-morph__control"
                            aria-label="上一张"
                            title="上一张"
                            :disabled="debug.state === 'preparing'"
                            @click="movePair(-1)"
                        >
                            ←
                        </button>
                        <input
                            type="range"
                            class="home-morph__slider"
                            min="0"
                            max="1000"
                            step="1"
                            :value="Math.round(debug.progress * 1000)"
                            :style="{ '--progress': `${debug.progress * 100}%` }"
                            aria-label="动画进度"
                            :disabled="debug.state === 'preparing'"
                            @pointerdown="beginScrub"
                            @pointerup="endScrub"
                            @pointercancel="endScrub"
                            @input="handleProgressInput"
                            @change="endScrub"
                        />
                        <button
                            type="button"
                            class="home-morph__control"
                            aria-label="下一张"
                            title="下一张"
                            :disabled="debug.state === 'preparing'"
                            @click="movePair(1)"
                        >
                            →
                        </button>
                    </div>
                    <dl class="home-morph__debug-list">
                        <div>
                            <dt>grid</dt>
                            <dd>{{ GRID }} × {{ GRID }}</dd>
                        </div>
                        <div>
                            <dt>rank</dt>
                            <dd>{{ K }}</dd>
                        </div>
                        <div>
                            <dt>layer</dt>
                            <dd>{{ debug.layer }} / {{ debug.layers }}</dd>
                        </div>
                        <div>
                            <dt>sigma</dt>
                            <dd>{{ debug.sigma.toFixed(3) }} · {{ (debug.ratio * 100).toFixed(2) }}%</dd>
                        </div>
                        <div>
                            <dt>batch</dt>
                            <dd>{{ debug.batch }}</dd>
                        </div>
                        <div>
                            <dt>scan</dt>
                            <dd>{{ debug.direction }} · {{ debug.scan }}/{{ GRID }}</dd>
                        </div>
                        <div>
                            <dt>speed</dt>
                            <dd>{{ SPEED }}×</dd>
                        </div>
                    </dl>
                </div>
            </aside>
        </div>
    </div>
</template>

<style scoped>
.home-morph {
    display: flex;
    justify-content: center;
    width: 100%;
    margin: 0 auto;
}

.home-morph__stage {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    max-width: 100%;
}

.home-morph__canvas {
    flex: none;
    display: block;
    width: min(720px, calc(100vw - 40px), calc(100vh - 280px));
    height: auto;
    aspect-ratio: 1;
    background: transparent;
    cursor: pointer;
    transition: width 0.44s cubic-bezier(0.22, 1, 0.36, 1);
}

.home-morph__canvas:focus-visible {
    outline: 2px solid var(--vp-c-brand-1);
    outline-offset: 4px;
}

.home-morph--debug .home-morph__canvas {
    width: min(620px, calc(100vw - 320px), calc(100vh - 280px));
}

.home-morph__debug {
    width: 0;
    margin-left: 0;
    overflow: hidden;
    opacity: 0;
    pointer-events: none;
    transform: translateX(-14px);
    transition:
        width 0.44s cubic-bezier(0.22, 1, 0.36, 1),
        margin-left 0.44s cubic-bezier(0.22, 1, 0.36, 1),
        opacity 0.2s ease,
        transform 0.44s cubic-bezier(0.22, 1, 0.36, 1);
}

.home-morph--debug .home-morph__debug {
    width: 232px;
    margin-left: 22px;
    opacity: 1;
    pointer-events: auto;
    transform: none;
}

.home-morph__debug-inner {
    box-sizing: border-box;
    width: 232px;
    padding: 18px 18px 16px;
    border: 1px solid color-mix(in srgb, var(--vp-c-divider) 78%, transparent);
    border-radius: 14px;
    background: color-mix(in srgb, var(--vp-c-bg-soft) 88%, transparent);
    box-shadow: 0 14px 40px rgb(18 10 0 / 10%);
    backdrop-filter: blur(12px);
    color: var(--vp-c-text-1);
    font-family: var(--vp-font-family-mono, ui-monospace, monospace);
}

.home-morph__debug-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    color: var(--vp-c-text-3);
    font-size: 10px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
}

.home-morph__debug-state {
    color: var(--vp-c-brand-1);
}

.home-morph__debug-state::before {
    display: inline-block;
    width: 5px;
    height: 5px;
    margin-right: 6px;
    border-radius: 50%;
    background: currentcolor;
    content: "";
    vertical-align: 1px;
}

.home-morph__debug-pair {
    margin-top: 11px;
    overflow: hidden;
    color: var(--vp-c-text-1);
    font-size: 13px;
    line-height: 1.4;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.home-morph__debug-pair span {
    margin: 0 5px;
    color: var(--vp-c-brand-1);
}

.home-morph__controls {
    display: grid;
    grid-template-columns: 24px minmax(0, 1fr) 24px;
    align-items: center;
    gap: 8px;
    margin: 10px 0 14px;
}

.home-morph__control {
    display: grid;
    width: 24px;
    height: 24px;
    padding: 0;
    place-items: center;
    border: 0;
    background: transparent;
    color: var(--vp-c-text-3);
    font: inherit;
    font-size: 15px;
    line-height: 1;
    cursor: pointer;
    transition:
        color 0.18s ease,
        transform 0.18s ease;
}

.home-morph__control:hover:not(:disabled) {
    color: var(--vp-c-brand-1);
    transform: scale(1.08);
}

.home-morph__control:focus-visible,
.home-morph__slider:focus-visible {
    outline: 2px solid var(--vp-c-brand-1);
    outline-offset: 3px;
}

.home-morph__control:disabled,
.home-morph__slider:disabled {
    cursor: default;
    opacity: 0.35;
}

.home-morph__slider {
    width: 100%;
    height: 20px;
    margin: 0;
    padding: 0;
    appearance: none;
    background: transparent;
    cursor: grab;
    --progress: 0%;
}

.home-morph__slider:active {
    cursor: grabbing;
}

.home-morph__slider::-webkit-slider-runnable-track {
    width: 100%;
    height: 2px;
    border-radius: 999px;
    background: linear-gradient(
        to right,
        var(--vp-c-brand-1) 0 var(--progress),
        var(--vp-c-divider) var(--progress) 100%
    );
}

.home-morph__slider::-webkit-slider-thumb {
    width: 10px;
    height: 10px;
    margin-top: -4px;
    border: 0;
    border-radius: 50%;
    appearance: none;
    background: var(--vp-c-brand-1);
    box-shadow: 0 1px 4px rgb(18 10 0 / 24%);
    transition: transform 0.18s ease;
}

.home-morph__slider:hover::-webkit-slider-thumb,
.home-morph__slider:focus-visible::-webkit-slider-thumb,
.home-morph__slider:active::-webkit-slider-thumb {
    transform: scale(1.2);
}

.home-morph__slider::-moz-range-track {
    width: 100%;
    height: 2px;
    border-radius: 999px;
    background: var(--vp-c-divider);
}

.home-morph__slider::-moz-range-progress {
    height: 2px;
    border-radius: 999px;
    background: var(--vp-c-brand-1);
}

.home-morph__slider::-moz-range-thumb {
    width: 10px;
    height: 10px;
    border: 0;
    border-radius: 50%;
    background: var(--vp-c-brand-1);
    box-shadow: 0 1px 4px rgb(18 10 0 / 24%);
}

.home-morph__debug-list {
    display: grid;
    gap: 7px;
    margin: 0;
}

.home-morph__debug-list div {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    font-size: 10px;
    line-height: 1.45;
}

.home-morph__debug-list dt {
    color: var(--vp-c-text-3);
    letter-spacing: 0.07em;
    text-transform: uppercase;
}

.home-morph__debug-list dd {
    margin: 0;
    color: var(--vp-c-text-2);
    font-variant-numeric: tabular-nums;
    text-align: right;
    white-space: nowrap;
}

@media (max-width: 680px) {
    .home-morph--debug .home-morph__canvas {
        width: min(720px, calc(100vw - 40px), calc(100vh - 280px));
    }

    .home-morph__debug {
        position: absolute;
        z-index: 2;
        top: 50%;
        right: 0;
        width: min(204px, calc(100% - 16px));
        margin-left: 0;
        transform: translate(12px, -50%);
    }

    .home-morph--debug .home-morph__debug {
        width: min(204px, calc(100% - 16px));
        margin-left: 0;
        transform: translate(0, -50%);
    }

    .home-morph__debug-inner {
        width: 100%;
        background: color-mix(in srgb, var(--vp-c-bg-soft) 94%, transparent);
    }
}

@media (prefers-reduced-motion: reduce) {
    .home-morph__canvas,
    .home-morph__debug,
    .home-morph__control,
    .home-morph__slider::-webkit-slider-thumb {
        transition: none;
    }
}
</style>
