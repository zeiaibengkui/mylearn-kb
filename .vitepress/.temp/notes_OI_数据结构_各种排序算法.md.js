import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"各类排序算法","description":"","frontmatter":{"title":"各类排序算法"},"headers":[{"level":2,"title":"拓补排序","slug":"拓补排序","link":"#拓补排序","children":[]},{"level":2,"title":"快速排序","slug":"快速排序","link":"#快速排序","children":[{"level":3,"title":"std","slug":"std","link":"#std","children":[{"level":4,"title":"离散化","slug":"离散化","link":"#离散化","children":[]}]}]}],"relativePath":"notes/OI/数据结构/各种排序算法.md","filePath":"notes/OI/数据结构/各种排序算法.md"}');
const _sfc_main = { name: "notes/OI/数据结构/各种排序算法.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="拓补排序" tabindex="-1">拓补排序 <a class="header-anchor" href="#拓补排序" aria-label="Permalink to &quot;拓补排序&quot;">​</a></h2><h2 id="快速排序" tabindex="-1">快速排序 <a class="header-anchor" href="#快速排序" aria-label="Permalink to &quot;快速排序&quot;">​</a></h2><h3 id="std" tabindex="-1">std <a class="header-anchor" href="#std" aria-label="Permalink to &quot;std&quot;">​</a></h3><h4 id="离散化" tabindex="-1">离散化 <a class="header-anchor" href="#离散化" aria-label="Permalink to &quot;离散化&quot;">​</a></h4></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("notes/OI/数据结构/各种排序算法.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ______ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ______ as default
};
