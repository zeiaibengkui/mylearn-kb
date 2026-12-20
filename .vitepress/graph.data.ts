// Data for /graph. Every Markdown file becomes an H1-rooted Markmap branch,
// with nested headings and list items preserved as connected nodes.

import { parse, type ParseResult } from "@markmap/parse";
import { defineLoader } from "vitepress";
import { collectNotes, readBody, type NoteEntry } from "./notes.ts";

export type MindmapNode = ParseResult["root"];

export interface GraphFile {
    nodeId: string;
    title: string;
    url: string;
}

declare const data: {
    mindmap: MindmapNode;
    files: GraphFile[];
    generatedAt: number;
};
export { data };

function textContent(value: string): MindmapNode["content"] {
    return [{ type: "text", value }];
}

function linkContent(url: string, children: MindmapNode["content"]): MindmapNode["content"] {
    return [{ type: "link", url, children }];
}

function nodeId(prefix: string, value: string): string {
    let hash = 2166136261;
    for (const char of value) {
        hash ^= char.codePointAt(0) ?? 0;
        hash = Math.imul(hash, 16777619);
    }
    return `${prefix}-${(hash >>> 0).toString(36)}`;
}

function headingDepth(node: MindmapNode): number {
    return typeof node.data.depth === "number" ? node.data.depth : 0;
}

function inlineText(items: MindmapNode["content"]): string {
    return items
        .map((item) => {
            if ("value" in item && typeof item.value === "string") return item.value;
            if ("children" in item) return inlineText(item.children as MindmapNode["content"]);
            return "";
        })
        .join("");
}

function plainText(node: MindmapNode): string {
    return inlineText(node.content).trim();
}

function fileBranch(entry: NoteEntry, id: string): MindmapNode {
    const parsed = parse(readBody(entry.file)).root;
    let label = entry.title;
    let children = parsed.children;
    let notes = parsed.notes;

    if (parsed.type === "heading" && headingDepth(parsed) === 1) {
        label = plainText(parsed) || entry.title;
        children = parsed.children;
        notes = parsed.notes;
    } else if (parsed.type === "root") {
        const h1 = parsed.children.find(
            (node) => node.type === "heading" && headingDepth(node) === 1
        );
        if (h1) {
            label = plainText(h1) || entry.title;
            children = h1.children;
            notes = h1.notes;
        }
    } else {
        children = [parsed];
        notes = [];
    }

    return {
        id,
        type: "heading",
        content: linkContent(entry.url, textContent(label)),
        notes,
        data: {
            depth: 2,
            mylearnFile: true,
            mylearnKind: entry.kind,
            mylearnUrl: entry.url,
            mylearnTitle: entry.title,
        },
        children,
    };
}

export default defineLoader({
    watch: ["problems/**/*.md", "notes/**/*.md"],
    load(): {
        mindmap: MindmapNode;
        files: GraphFile[];
        generatedAt: number;
    } {
        const root: MindmapNode = {
            id: "root",
            type: "root",
            content: textContent("myLearn"),
            notes: [],
            data: {},
            children: [],
        };
        const groups = new Map<string, MindmapNode>();
        const files: GraphFile[] = [];

        for (const entry of collectNotes(process.cwd())) {
            const groupKey = `${entry.kind}:${entry.group}`;
            let group = groups.get(groupKey);
            if (!group) {
                group = {
                    id: nodeId("group", groupKey),
                    type: "heading",
                    content: textContent(entry.group),
                    notes: [],
                    data: { depth: 1, mylearnGroup: groupKey },
                    children: [],
                };
                groups.set(groupKey, group);
                root.children.push(group);
            }

            const fileId = nodeId("file", entry.rel);
            const branch = fileBranch(entry, fileId);
            group.children.push(branch);
            files.push({ nodeId: fileId, title: entry.title, url: entry.url });
        }

        return { mindmap: root, files, generatedAt: Date.now() };
    },
});
