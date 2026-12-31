import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"平衡树","description":"","frontmatter":{"title":"平衡树","cato":"oi","time":"2026-07-06"},"headers":[{"level":2,"title":"AVL树","slug":"avl树","link":"#avl树","children":[]}],"relativePath":"notes/OI/数据结构/平衡树.md","filePath":"notes/OI/数据结构/平衡树.md"}');
const _sfc_main = { name: "notes/OI/数据结构/平衡树.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="avl树" tabindex="-1">AVL树 <a class="header-anchor" href="#avl树" aria-label="Permalink to &quot;AVL树&quot;">​</a></h2></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("notes/OI/数据结构/平衡树.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ___ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ___ as default
};
