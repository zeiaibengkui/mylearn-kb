import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"过时的机器学习模型","description":"","frontmatter":{},"headers":[],"relativePath":"notes/ML/过时的模型/index.md","filePath":"notes/ML/过时的模型/index.md"}');
const _sfc_main = { name: "notes/ML/过时的模型/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="过时的机器学习模型" tabindex="-1">过时的机器学习模型 <a class="header-anchor" href="#过时的机器学习模型" aria-label="Permalink to &quot;过时的机器学习模型&quot;">​</a></h1><p>Then why do i learn it?</p><ul><li>考试可能考，笔试机试都有</li><li>锻炼数学能力</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("notes/ML/过时的模型/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
