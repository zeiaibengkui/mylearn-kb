<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useData, useRoute, type Header } from "vitepress";
import "d3-transition";
import type { ParseResult } from "@markmap/parse";
import type { Markmap as MarkmapInstance, ViewOptions } from "@markmap/view";

type MindmapNode = ParseResult["root"];

const BRANCH_COLORS = [
    "#f08c4a",
    "#4ea5cf",
    "#d2ce73",
    "#43c6cf",
    "#efc55a",
    "#f35b76",
    "#8d7feb",
    "#5fa8e8",
    "#79cf76",
    "#d47bd5",
];

const { page, isDark } = useData();
const route = useRoute();
const host = ref<SVGSVGElement | null>(null);
const open = ref(true);
const readMinutes = ref<number | null>(null);

let removeLinkHandler: (() => void) | undefined;
let removeActionHandler: (() => void) | undefined;
let renderVersion = 0;
let viewModule: typeof import("@markmap/view") | undefined;
let contentPlugins: NonNullable<ViewOptions["plugins"]> = [];
let linkObserver: MutationObserver | undefined;
let activeMarkmap: MarkmapInstance | undefined;

function cleanLabel(value: string): string {
    return value
        .replace(/<[^>]+>/g, "")
        .replaceAll("&amp;", "&")
        .replaceAll("&lt;", "<")
        .replaceAll("&gt;", ">")
        .replaceAll("&quot;", '"')
        .replaceAll("&#39;", "'")
        .trim();
}

function inlineContent(value: string): MindmapNode["content"] {
    const parts = cleanLabel(value).split(/(\$[^$\n]+\$)/g);
    return parts
        .filter(Boolean)
        .map((part) => {
            if (part.startsWith("$") && part.endsWith("$") && part.length > 2) {
                const tex = part.slice(1, -1);
                return {
                    type: "inlineMath",
                    value: tex,
                    data: {
                        hName: "code",
                        hProperties: { className: ["language-math", "math-inline"] },
                        hChildren: [{ type: "text", value: tex }],
                    },
                };
            }
            return { type: "text", value: part };
        }) as MindmapNode["content"];
}

function linkContent(header: Header): MindmapNode["content"] {
    return [
        {
            type: "link",
            url: header.link,
            children: inlineContent(header.title),
        },
    ];
}

function flattenHeaders(headers: Header[], output: Header[] = []): Header[] {
    for (const header of headers) {
        output.push(header);
        if (header.children?.length) flattenHeaders(header.children, output);
    }
    return output;
}

function buildToc(headers: Header[], pageTitle: string): {
    root: MindmapNode;
    layers: number;
    nodes: number;
} {
    const root: MindmapNode = {
        id: "toc-root",
        type: "root",
        content: inlineContent(pageTitle),
        notes: [],
        data: { depth: 0 },
        children: [],
    };
    const stack: { level: number; node: MindmapNode }[] = [{ level: 0, node: root }];
    const normalizedTitle = cleanLabel(pageTitle).toLowerCase();

    for (const header of flattenHeaders(headers)) {
        if (header.level === 1 && cleanLabel(header.title).toLowerCase() === normalizedTitle) {
            continue;
        }
        while (stack.length > 1 && stack.at(-1)!.level >= header.level) {
            stack.pop();
        }
        const node: MindmapNode = {
            id: `toc-${header.slug}`,
            type: "heading",
            content: linkContent(header),
            notes: [],
            data: { depth: stack.length },
            children: [],
        };
        stack.at(-1)!.node.children.push(node);
        stack.push({ level: header.level, node });
    }

    const count = (node: MindmapNode): number =>
        1 + node.children.reduce((sum, child) => sum + count(child), 0);
    const depth = (node: MindmapNode): number =>
        1 + (node.children.length ? Math.max(...node.children.map(depth)) : 0);

    return { root, layers: depth(root), nodes: count(root) };
}

const toc = computed(() => buildToc(page.value.headers ?? [], page.value.title));
const isArticle = computed(() => {
    const path = page.value.filePath || page.value.relativePath || "";
    return (
        (path.startsWith("problems/") || path.startsWith("notes/")) &&
        page.value.frontmatter.markmapToc !== false
    );
});
const isComplex = computed(
    () => isArticle.value && (toc.value.layers >= 3 || toc.value.nodes >= 8)
);

function estimateReadMinutes(): number {
    const article = document.querySelector(".vp-doc");
    if (!article) return 1;
    const clone = article.cloneNode(true) as HTMLElement;
    clone.querySelectorAll(".article-toc-map").forEach((element) => element.remove());
    const text = (clone.textContent ?? "").replace(/\s+/g, " ").trim();
    const cjk = text.match(/[\u3400-\u9fff\uf900-\ufaff]/g)?.length ?? 0;
    const latin = text
        .replace(/[\u3400-\u9fff\uf900-\ufaff]/g, " ")
        .match(/[A-Za-z0-9_]+/g)?.length ?? 0;
    return Math.max(1, Math.ceil(cjk / 350 + latin / 220));
}

function refreshReadTime(): void {
    requestAnimationFrame(() => {
        readMinutes.value = estimateReadMinutes();
    });
}

function mapOptions(): ViewOptions {
    const resolve = viewModule?.resolveViewOptions;
    if (!resolve) throw new Error("Markmap view is not loaded");
    return resolve(
        { plugins: contentPlugins },
        {
            theme: "classic",
            layout: "tree",
            colorScheme: isDark.value ? "dark" : "light",
            color: BRANCH_COLORS,
            foldLevel: 3,
            levelGap: 64,
            siblingGap: 5,
            fitPadding: 22,
            fitMaxScale: 1.05,
            maxScale: 3,
            duration: 220,
        }
    ).options;
}

async function loadModules(): Promise<typeof import("@markmap/view")> {
    if (viewModule) return viewModule;
    const [view, math, render] = await Promise.all([
        import("@markmap/view"),
        import("@markmap/plugin-math"),
        import("@markmap/render"),
    ]);
    viewModule = view;
    contentPlugins = [...render.defaultContentPlugins, math.mathContent];
    return view;
}

async function renderToc(): Promise<void> {
    const version = ++renderVersion;
    removeLinkHandler?.();
    removeLinkHandler = undefined;
    removeActionHandler?.();
    removeActionHandler = undefined;
    linkObserver?.disconnect();
    linkObserver = undefined;
    activeMarkmap?.destroy();
    activeMarkmap = undefined;
    await nextTick();

    if (!isComplex.value || !host.value) return;

    let view: typeof import("@markmap/view");
    try {
        view = await loadModules();
    } catch {
        return;
    }
    if (version !== renderVersion || !host.value) return;

    const instance = view.Markmap.create(host.value, toc.value.root, mapOptions());
    activeMarkmap = instance;

    let fitCount = 0;
    const normalizeLinks = () => {
        instance.element.querySelectorAll<HTMLAnchorElement>('a[target="_blank"]').forEach((link) => {
            const href = link.getAttribute("href") ?? "";
            if (href.startsWith("#")) link.removeAttribute("target");
        });
    };
    instance.on("render", () => {
        requestAnimationFrame(normalizeLinks);
        if (fitCount++ < 2) requestAnimationFrame(() => instance.fit());
    });
    linkObserver = new MutationObserver(normalizeLinks);
    linkObserver.observe(instance.element, { childList: true, subtree: true });

    const intercept = (event: MouseEvent) => {
        const target = instance.hitAt(...instance.layoutPoint(event.clientX, event.clientY));
        if (target?.kind !== "link") return;
        const url = new URL(target.href, window.location.href);
        if (url.origin !== window.location.origin) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        const element = document.getElementById(decodeURIComponent(url.hash.slice(1)));
        element?.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState(null, "", url.hash);
    };
    host.value.addEventListener("click", intercept, true);
    removeLinkHandler = () => host.value?.removeEventListener("click", intercept, true);

    const handleAction = (event: MouseEvent) => {
        const button = (event.target as Element | null)?.closest<HTMLButtonElement>(
            "button[data-action]"
        );
        if (!button) return;
        const actions: Record<string, () => void> = {
            "zoom-in": () => instance.zoomIn(),
            "zoom-out": () => instance.zoomOut(),
            fit: () => instance.fit(),
            fold: () => instance.foldToLevel(1),
            unfold: () => instance.expandAll(),
        };
        actions[button.dataset.action ?? ""]?.();
    };
    document.addEventListener("click", handleAction, true);
    removeActionHandler = () =>
        document.removeEventListener("click", handleAction, true);

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            normalizeLinks();
            instance.fit();
        });
    });
}

onMounted(async () => {
    await nextTick();
    void renderToc();
    refreshReadTime();
});
onBeforeUnmount(() => {
    renderVersion++;
    removeLinkHandler?.();
    removeActionHandler?.();
    linkObserver?.disconnect();
    activeMarkmap?.destroy();
});

watch(isComplex, renderToc);
watch(open, async (value) => {
    if (!value) return;
    await nextTick();
    requestAnimationFrame(() => {
        requestAnimationFrame(() => activeMarkmap?.fit());
    });
});
watch([() => page.value.relativePath, () => page.value.headers], async () => {
    await nextTick();
    void renderToc();
    refreshReadTime();
});
watch(() => route.path, refreshReadTime);
watch(isDark, () => {
    activeMarkmap?.setOptions(mapOptions());
});
</script>

<template>
    <section
        v-if="isComplex"
        class="article-toc-map"
        :data-layers="toc.layers"
        :data-nodes="toc.nodes"
    >
        <header class="article-toc-map__bar">
            <div>
                <strong>Table of Contents</strong>
                <span>{{ toc.nodes }} nodes · {{ toc.layers }} layers</span>
                <span v-if="readMinutes">· {{ readMinutes }} min read</span>
            </div>
            <div class="article-toc-map__actions">
                <template v-if="open">
                    <button
                        type="button"
                        class="article-toc-map__icon-btn"
                        data-action="zoom-in"
                        title="Zoom in"
                        aria-label="Zoom in"
                    >
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M12 5v14M5 12h14" />
                        </svg>
                    </button>
                    <button
                        type="button"
                        class="article-toc-map__icon-btn"
                        data-action="zoom-out"
                        title="Zoom out"
                        aria-label="Zoom out"
                    >
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M5 12h14" />
                        </svg>
                    </button>
                    <button
                        type="button"
                        class="article-toc-map__icon-btn"
                        data-action="fit"
                        title="Fit map"
                        aria-label="Fit map"
                    >
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="m3 10.5 9-7.5 9 7.5M5 9.5V21h14V9.5M9 21v-7h6v7" />
                        </svg>
                    </button>
                    <button
                        type="button"
                        class="article-toc-map__icon-btn"
                        data-action="fold"
                        title="Fold"
                        aria-label="Fold"
                    >
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="m17 17-5-5 5-5M11 17l-5-5 5-5" />
                        </svg>
                    </button>
                    <button
                        type="button"
                        class="article-toc-map__icon-btn"
                        data-action="unfold"
                        title="Unfold"
                        aria-label="Unfold"
                    >
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="m7 7 5 5-5 5M13 7l5 5-5 5" />
                        </svg>
                    </button>
                </template>
                <button
                    type="button"
                    class="article-toc-map__icon-btn"
                    :title="open ? 'Hide table of contents' : 'Show table of contents'"
                    :aria-label="open ? 'Hide table of contents' : 'Show table of contents'"
                    @click="open = !open"
                >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path :d="open ? 'm18 15-6-6-6 6' : 'm6 9 6 6 6-6'" />
                    </svg>
                </button>
            </div>
        </header>
        <div class="article-toc-map__collapse" :class="{ 'is-open': open }">
            <div class="article-toc-map__overflow">
                <div class="article-toc-map__canvas">
                    <svg ref="host" class="article-toc-map__svg" aria-label="Article table of contents"></svg>
                </div>
            </div>
        </div>
    </section>
</template>

<style scoped>
.article-toc-map {
    margin: 1.25rem 0 2rem;
    overflow: hidden;
    border: 1px solid var(--vp-c-divider);
    border-radius: 10px;
    background: var(--vp-c-bg-alt);
}

.article-toc-map__bar {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    align-items: center;
    justify-content: space-between;
    padding: 0.65rem 0.8rem;
    border-bottom: 1px solid var(--vp-c-divider);
    color: var(--vp-c-text-2);
    font-size: 0.78rem;
}

.article-toc-map__bar strong {
    margin-right: 0.5rem;
    color: var(--vp-c-text-1);
    font-size: 0.85rem;
}

.article-toc-map__bar > div:first-child span + span {
    margin-left: 0.25rem;
}

.article-toc-map__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.15rem;
}

.article-toc-map__icon-btn {
    display: inline-grid;
    width: 26px;
    height: 26px;
    padding: 5px;
    place-items: center;
    border: 0;
    background: transparent;
    color: var(--vp-c-text-2);
    cursor: pointer;
}

.article-toc-map__icon-btn:hover {
    color: var(--vp-c-brand-1);
}

.article-toc-map__icon-btn svg {
    width: 16px;
    height: 16px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.8;
    stroke-linecap: round;
    stroke-linejoin: round;
}

.article-toc-map__collapse {
    display: grid;
    grid-template-rows: 0fr;
    opacity: 0;
    transition:
        grid-template-rows 0.24s ease,
        opacity 0.18s ease;
}

.article-toc-map__collapse.is-open {
    grid-template-rows: 1fr;
    opacity: 1;
}

.article-toc-map__overflow {
    min-height: 0;
    overflow: hidden;
}

.article-toc-map__canvas {
    height: clamp(240px, 34vh, 400px);
    padding: 8px;
}

.article-toc-map__svg {
    display: block;
    width: 100%;
    height: 100%;
}
</style>
