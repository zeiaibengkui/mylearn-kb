// myLearn VitePress site — cloned into a project by `myLearn init --online`.
// The project root IS the docs root: problems/ + notes/ render in place, no
// generation step. Run vitepress from the project root (the package.json
// scripts or the CI workflow) — the sidebar walker uses process.cwd().
//
// Two extra pages are generated from the tree itself: /timeline (every note by
// date, from the file mtimes) and /graph (file headings as a Markmap). Both
// are data loaders — see timeline.data.ts / graph.data.ts.
//
// GitHub Pages: repo sites live under /<repo>/ — the scaffolded workflow
// sets MYLEARN_BASE to /<git repo name>/; user sites (<user>.github.io)
// serve from "/". Locally it stays "/" (vitepress dev/preview ignore base
// concerns for navigation).

import { defineConfig, type DefaultTheme, type HeadConfig } from "vitepress";
import fs from "node:fs";
import path from "node:path";
import { buildSidebar } from "./sidebar.ts";
import { giscusConfig, type GiscusConfig } from "./giscus.ts";
import { configureMarkdown } from "./markdown.ts";
import { buildRss, writeRss } from "./rss.ts";

// SEO extras are opt-in: MYLEARN_SITE_URL (canonical origin, e.g.
// https://chunl.ai) enables canonical/og tags + sitemap + robots; the lang
// defaults to en-US and is set for the build with MYLEARN_LANG (e.g. zh-CN).
// Comments are opt-in too: MYLEARN_GISCUS (see giscus.ts) mounts giscus
// under every page.
const siteUrl = (process.env.MYLEARN_SITE_URL ?? "").replace(/\/+$/, "");
const siteName = "chunl.ai";
const siteDescription = "Personal competitive-programming knowledge base";

function base(): string {
    const raw = process.env.MYLEARN_BASE ?? "/";
    // normalize so the same build output works for a user-site repo
    return raw !== "/" && /\.github\.io\/?$/.test(raw) ? "/" : raw;
}

function publicRoot(origin: string): string {
    return `${origin.replace(/\/+$/, "")}${base()}`;
}

function rssOptions(origin: string) {
    return {
        siteName,
        description: siteDescription,
        language: process.env.MYLEARN_LANG ?? "zh-CN",
        publicRoot: publicRoot(origin),
    };
}

/** source file → served path (mirrors the config's rewrites); segments
 *  encoded so the URL is exactly what the browser requests */
function routeFor(rel: string): string {
    let p = rel.replace(/\.md$/i, "");
    // readme.md is rewritten to index.md → the home page
    if (p.toLowerCase() === "readme") p = "index";
    for (const suffix of ["/index", "/problem"]) {
        if (p.endsWith(suffix)) {
            p = p.slice(0, -suffix.length);
            break;
        }
    }
    // a bare index/problem (the home page) is the base itself (already "/"-terminated)
    if (p === "index" || p === "problem" || p === "") return base();
    return base() + p.split("/").map(encodeURIComponent).join("/") + "/";
}

/** copy every non-markdown file under problems/ into the output, so hosted
 *  pages keep the solution sources / PDFs downloadable (VitePress copies only
 *  <srcDir>/public/ — the favicon lives there — and md-only files are handled
 *  by the page scan) */
function mirrorSources(root: string, dir: string, outDir: string): void {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const src = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            // per-problem test data (problems/**/data/: generator.py, *.in/*.ans)
            // stays local — it is neither a page nor a downloadable asset
            if (entry.name === "data" && fs.existsSync(path.join(dir, "problem.md"))) continue;
            mirrorSources(root, src, outDir);
            continue;
        }
        if (entry.name.startsWith(".") || entry.name.toLowerCase().endsWith(".md")) continue;
        const dest = path.join(outDir, path.relative(root, src));
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        fs.copyFileSync(src, dest);
    }
}

const sitemapUrls: string[] = [];
const siteHead: HeadConfig[] = [];
if (fs.existsSync("public/favicon.ico")) {
    siteHead.push([
        "link",
        { rel: "icon", href: `${base().replace(/\/+$/, "")}/favicon.ico` },
    ]);
}
siteHead.push([
    "link",
    {
        rel: "alternate",
        type: "application/rss+xml",
        title: `${siteName} RSS`,
        href: `${base()}feed.xml`,
    },
]);

// hoisted + annotated so the extra `giscus` key types cleanly alongside the
// default theme's config (background: VitePress's ThemeConfig is not augmentable)
const themeConfig: DefaultTheme.Config & { giscus?: GiscusConfig } = {
    nav: [
        { text: "Home", link: "/" },
        { text: "Timeline", link: "/timeline" },
        { text: "Graph", link: "/graph" },
        { text: "RSS", link: "/feed.xml", target: "_blank" },
        { text: "Subscribe", link: "/notes/others/How%20to%20Subscribe" },
    ],
    sidebar: buildSidebar(process.cwd()),
    outline: { level: [2, 3] },
    search: {
        provider: "local",
        options: {
            miniSearch: {
                searchOptions: { fuzzy: false },
            },
        },
    },
    // sidebar entries auto-follow the notes tree; only set explicit
    // values if you want a fixed order or extra top-level links
    docFooter: { prev: "Previous", next: "Next" },
    // this KB's giscus ids (https://giscus.app); threads are keyed by route so
    // duplicate or missing page titles cannot merge comment sections. Set
    // MYLEARN_GISCUS in the environment to override (the generic template reads
    // it and stays project-agnostic).
    giscus: giscusConfig({
        MYLEARN_GISCUS: "zeiaibengkui/mylearn-kb,R_kgDOUPPgIw,General,DIC_kwDOUPPgI84DFcWJ",
        MYLEARN_GISCUS_MAPPING: "pathname",
        MYLEARN_LANG: process.env.MYLEARN_LANG ?? "zh-CN",
    }),
};

export default defineConfig({
    base: base(),
    lang: process.env.MYLEARN_LANG ?? "en-US",
    title: siteName,
    description: siteDescription,
    // The feed link makes RSS autodiscovery work on every page. The optional
    // favicon keeps working under a sub-path base too.
    head: siteHead,
    markdown: {
        headers: true,
        math: true, // $…$ / $$…$$ via markdown-it-mathjax3
        config: configureMarkdown, // space-padded math + ```mermaid blocks
    },
    cleanUrls: true,
    // VitePress otherwise prefetches every visible nav/sidebar link, including
    // the large Markmap page chunk on the homepage. Keep route chunks lazy.
    router: { prefetchLinks: false },
    // .mylearn/ (project config + snapshot) is not content; the scaffolded
    // workflow/package.json dirs are not content either
    srcExclude: [".mylearn/**", "node_modules/**", ".github/**"],
    rewrites: {
        // every problem note is the index of its dir → /problems/<cat>/<title>/
        "problems/:category/:title/problem.md": "problems/:category/:title/index.md",
        "readme.md": "index.md",
    },
    themeConfig,
    transformHead: ({ page, title, description }) => {
        // og:title is emitted unconditionally as standard page metadata
        const tags: HeadConfig[] = [["meta", { property: "og:title", content: title }]];
        // canonical + remaining Open Graph — with a custom domain both alias
        // hosts rewrite to one canonical origin, so the duplicates stay harmless
        if (!siteUrl) return tags;
        const url = siteUrl + routeFor(page);
        sitemapUrls.push(url);
        return [
            ...tags,
            ["link", { rel: "canonical", href: url }],
            ["meta", { property: "og:url", content: url }],
            ["meta", { property: "og:description", content: description }],
            ["meta", { property: "og:site_name", content: siteName }],
            ["meta", { name: "twitter:card", content: "summary" }],
        ];
    },
    buildEnd: (siteConfig) => {
        const root = process.cwd();
        const problems = path.join(root, "problems");
        if (fs.existsSync(problems)) mirrorSources(root, problems, siteConfig.outDir);
        writeRss(root, siteConfig.outDir, rssOptions(siteUrl || "http://localhost:5173"));
        const swTemplate = path.join(root, "public", "sw.js");
        if (fs.existsSync(swTemplate)) {
            const buildId =
                process.env.GITHUB_SHA?.slice(0, 12) || Date.now().toString(36);
            const swSource = fs
                .readFileSync(swTemplate, "utf8")
                .replaceAll("__BUILD_ID__", buildId);
            fs.writeFileSync(path.join(siteConfig.outDir, "sw.js"), swSource);
        }
        if (siteUrl && sitemapUrls.length) {
            const urls = [...new Set(sitemapUrls)].filter((u) => !u.endsWith("/404/")).sort();
            const locs = urls.map((u) => `  <url><loc>${u}</loc></url>`).join("\n");
            fs.writeFileSync(
                path.join(siteConfig.outDir, "sitemap.xml"),
                `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${locs}\n</urlset>\n`
            );
            // the sitemap is served from the same base as the site itself
            fs.writeFileSync(
                path.join(siteConfig.outDir, "robots.txt"),
                `User-agent: *\nAllow: /\nSitemap: ${siteUrl}${base()}sitemap.xml\n`
            );
        }
    },
    vite: {
        plugins: [
            {
                name: "mylearn-rss-dev",
                configureServer(server) {
                    const feedPath = `${base()}feed.xml`.replace(/\/+/g, "/");
                    server.middlewares.use((req, res, next) => {
                        if (!req.url || req.url.split("?")[0] !== feedPath) {
                            next();
                            return;
                        }
                        try {
                            const forwarded = req.headers["x-forwarded-proto"];
                            const protocol = Array.isArray(forwarded)
                                ? forwarded[0]
                                : forwarded || "http";
                            const origin =
                                siteUrl ||
                                `${protocol}://${req.headers.host ?? "localhost:5173"}`;
                            res.statusCode = 200;
                            res.setHeader("Content-Type", "application/rss+xml; charset=utf-8");
                            res.setHeader("Cache-Control", "no-cache");
                            res.end(buildRss(process.cwd(), rssOptions(origin)));
                        } catch (error) {
                            res.statusCode = 500;
                            res.end(
                                `RSS generation failed: ${
                                    error instanceof Error ? error.message : String(error)
                                }`
                            );
                        }
                    });
                },
            },
        ],
    },
});
