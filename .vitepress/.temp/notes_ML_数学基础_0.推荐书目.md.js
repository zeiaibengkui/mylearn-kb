import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[{"level":2,"title":"电子书","slug":"电子书","link":"#电子书","children":[]},{"level":2,"title":"视频","slug":"视频","link":"#视频","children":[]}],"relativePath":"notes/ML/数学基础/0.推荐书目.md","filePath":"notes/ML/数学基础/0.推荐书目.md"}');
const _sfc_main = { name: "notes/ML/数学基础/0.推荐书目.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="电子书" tabindex="-1">电子书 <a class="header-anchor" href="#电子书" aria-label="Permalink to &quot;电子书&quot;">​</a></h2><ul><li><a href="https://chrispiech.github.io/probabilityForComputerScientists/en/index.html" target="_blank" rel="noreferrer">Probability for Computer Scientists</a></li></ul><h2 id="视频" tabindex="-1">视频 <a class="header-anchor" href="#视频" aria-label="Permalink to &quot;视频&quot;">​</a></h2><ul><li>3B1B</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("notes/ML/数学基础/0.推荐书目.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0_____ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0_____ as default
};
