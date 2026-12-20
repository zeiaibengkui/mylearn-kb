<script setup lang="ts">
// Markmap graph: every file is rooted at its H1, with nested headings and list
// items connected as child nodes. The interactive view is loaded lazily so the
// rest of the site never pays for its bundle.
import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useData, withBase } from "vitepress";
import "d3-transition";
import type { Markmap as MarkmapInstance, ViewOptions } from "@markmap/view";
import { data, type MindmapNode } from "../graph.data";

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

const host = ref<SVGSVGElement | null>(null);
const { isDark } = useData();
const failed = ref(false);

let markmap: MarkmapInstance | undefined;
let removeLinkHandler: (() => void) | undefined;
let contentPlugins: NonNullable<ViewOptions["plugins"]> = [];

function prepareNode(node: MindmapNode): MindmapNode {
    return {
        ...node,
        content: node.content.map((item) =>
            item.type === "link" ? { ...item, url: withBase(item.url) } : item
        ),
        children: node.children.map(prepareNode),
    };
}

function viewOptions(resolve: typeof import("@markmap/view").resolveViewOptions): ViewOptions {
    const { options } = resolve(
        { plugins: contentPlugins },
        {
            theme: "classic",
            layout: "tree",
            colorScheme: isDark.value ? "dark" : "light",
            color: BRANCH_COLORS,
            foldLevel: 1,
            levelGap: 86,
            siblingGap: 7,
            fitPadding: 36,
            fitMaxScale: 1.15,
            maxScale: 4,
            duration: 280,
        }
    );
    return options;
}

async function mount() {
    if (!host.value) return;

    let view: typeof import("@markmap/view");
    try {
        const [viewModule, mathModule, renderModule] = await Promise.all([
            import("@markmap/view"),
            import("@markmap/plugin-math"),
            import("@markmap/render"),
        ]);
        view = viewModule;
        contentPlugins = [
            ...renderModule.defaultContentPlugins,
            mathModule.mathContent,
        ];
    } catch {
        failed.value = true;
        return;
    }

    markmap = view.Markmap.create(
        host.value,
        prepareNode(data.mindmap),
        viewOptions(view.resolveViewOptions)
    );
    const normalizeLinks = () => {
        host.value?.querySelectorAll<HTMLAnchorElement>('a[target="_blank"]').forEach((link) => {
            const url = new URL(link.href, window.location.href);
            if (url.origin === window.location.origin) link.removeAttribute("target");
        });
    };
    markmap.on("render", normalizeLinks);
    normalizeLinks();

    const intercept = (event: MouseEvent) => {
        if (!markmap) return;
        const target = markmap.hitAt(
            ...markmap.layoutPoint(event.clientX, event.clientY)
        );
        if (target?.kind !== "link") return;
        const url = new URL(target.href, window.location.href);
        if (url.origin !== window.location.origin) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        window.location.href = url.href;
    };
    host.value.addEventListener("click", intercept, true);
    removeLinkHandler = () => host.value?.removeEventListener("click", intercept, true);
}

function fit() {
    markmap?.fit();
}

function expandAll() {
    markmap?.expandAll();
}

function showFiles() {
    markmap?.foldToLevel(1);
}

onMounted(mount);

onBeforeUnmount(() => {
    removeLinkHandler?.();
    markmap?.destroy();
});

watch(isDark, () => {
    if (!markmap) return;
    requestAnimationFrame(async () => {
        const view = await import("@markmap/view");
        markmap?.setOptions(viewOptions(view.resolveViewOptions));
    });
});
</script>

<template>
    <div class="rg">
        <div class="rg-bar">
            <div class="rg-meta">
                <strong>{{ data.files.length }}</strong> files
                <span>·</span>
                {{ data.mindmap.children.length }} groups
            </div>
            <div class="rg-actions">
                <button class="rg-btn" title="Zoom in" @click="markmap?.zoomIn()">＋</button>
                <button class="rg-btn" title="Zoom out" @click="markmap?.zoomOut()">－</button>
                <button class="rg-btn" title="Fit map" @click="fit">Fit</button>
                <button class="rg-btn" title="Collapse to group branches" @click="showFiles">
                    Fold
                </button>
                <button class="rg-btn" title="Unfold all branches" @click="expandAll">Unfold</button>
            </div>
        </div>

        <div class="rg-canvas" :class="{ 'rg-failed': failed }">
            <svg ref="host" class="rg-map" aria-label="myLearn Markmap"></svg>
            <p v-if="failed" class="rg-note">
                The Markmap library could not be loaded — the note pages themselves are unaffected.
            </p>
        </div>

    </div>
</template>

<style scoped>
.rg {
    margin: 1.5rem 0;
}

.rg-bar {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 0.75rem;
}

.rg-meta {
    color: var(--vp-c-text-2);
    font-size: 0.8rem;
}

.rg-meta strong {
    color: var(--vp-c-text-1);
}

.rg-meta span {
    margin: 0 0.25rem;
}

.rg-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
}

.rg-btn {
    padding: 0.25rem 0.7rem;
    border: 1px solid var(--vp-c-divider);
    border-radius: 999px;
    background: var(--vp-c-bg-soft);
    color: var(--vp-c-text-2);
    font-size: 0.78rem;
    cursor: pointer;
    transition:
        color 0.2s,
        border-color 0.2s;
}

.rg-btn:hover {
    border-color: var(--vp-c-brand-1);
    color: var(--vp-c-brand-1);
}

.rg-canvas {
    position: relative;
    height: min(76vh, 760px);
    overflow: hidden;
    border: 1px solid var(--vp-c-divider);
    border-radius: 10px;
    background: var(--vp-c-bg-alt);
}

.rg-map {
    display: block;
    width: 100%;
    height: 100%;
}

.rg-failed,
.rg-canvas:has(> .rg-note) {
    display: flex;
    align-items: center;
    justify-content: center;
}

.rg-note {
    position: absolute;
    color: var(--vp-c-text-3);
    font-size: 0.85rem;
}

</style>
