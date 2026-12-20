// RSS 2.0 feed for the knowledge base. The site stays fully static: VitePress
// calls this generator during build and the dev plugin serves the same output.

import fs from "node:fs";
import path from "node:path";
import { collectNotes, loadSnapshot, noteDate, readBody } from "./notes.ts";

export interface RssOptions {
    siteName: string;
    description: string;
    language?: string;
    /** public root including the VitePress base, with a trailing slash */
    publicRoot: string;
    limit?: number;
}

function escapeXml(value: string): string {
    return value
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&apos;");
}

function summarize(markdown: string, maxLength = 420): string {
    const text = markdown
        .replace(/```[\s\S]*?```/g, " ")
        .replace(/\$\$[\s\S]*?\$\$/g, " ")
        .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
        .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
        .replace(/<[^>]+>/g, " ")
        .replace(/^\s{0,3}(?:#{1,6}|[-*+]|\d+\.)\s+/gm, "")
        .replace(/^\s*>\s?/gm, "")
        .replace(/[`*_~|]/g, "")
        .replace(/\s+/g, " ")
        .trim();
    if (text.length <= maxLength) return text;
    return `${text.slice(0, maxLength).trimEnd()}…`;
}

function absoluteUrl(publicRoot: string, route: string): string {
    const encodedRoute = route
        .replace(/^\/+/, "")
        .split("/")
        .map((segment) => encodeURIComponent(segment))
        .join("/");
    return `${publicRoot.replace(/\/+$/, "")}/${encodedRoute}`;
}

export function buildRss(root: string, options: RssOptions): string {
    const snapshot = loadSnapshot(root);
    const entries = collectNotes(root)
        .map((entry) => ({
            ...entry,
            date: noteDate(root, entry, snapshot),
        }))
        .sort((a, b) => b.date - a.date || a.title.localeCompare(b.title))
        .slice(0, options.limit ?? 100);

    const publicRoot = options.publicRoot.endsWith("/")
        ? options.publicRoot
        : `${options.publicRoot}/`;
    const lastBuildDate = new Date(entries[0]?.date ?? Date.now()).toUTCString();
    const items = entries
        .map((entry) => {
            const link = absoluteUrl(publicRoot, entry.url);
            const description = summarize(readBody(entry.file));
            return [
                "    <item>",
                `      <title>${escapeXml(entry.title)}</title>`,
                `      <link>${escapeXml(link)}</link>`,
                `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
                `      <pubDate>${new Date(entry.date).toUTCString()}</pubDate>`,
                `      <category>${escapeXml(entry.group)}</category>`,
                `      <description>${escapeXml(description)}</description>`,
                "    </item>",
            ].join("\n");
        })
        .join("\n");

    return [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
        "  <channel>",
        `    <title>${escapeXml(options.siteName)}</title>`,
        `    <link>${escapeXml(publicRoot)}</link>`,
        `    <description>${escapeXml(options.description)}</description>`,
        `    <language>${escapeXml(options.language ?? "zh-CN")}</language>`,
        `    <lastBuildDate>${lastBuildDate}</lastBuildDate>`,
        `    <atom:link href="${escapeXml(absoluteUrl(publicRoot, "/feed.xml"))}" rel="self" type="application/rss+xml"/>`,
        items,
        "  </channel>",
        "</rss>",
        "",
    ]
        .filter(Boolean)
        .join("\n");
}

export function writeRss(
    root: string,
    outDir: string,
    options: RssOptions
): void {
    fs.writeFileSync(path.join(outDir, "feed.xml"), buildRss(root, options), "utf-8");
}
