import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"对于任何为什么……，都可以回答“真”","description":"","frontmatter":{},"headers":[],"relativePath":"notes/Philosophy and Social/answer-all-questions-true.md","filePath":"notes/Philosophy and Social/answer-all-questions-true.md"}');
const _sfc_main = { name: "notes/Philosophy and Social/answer-all-questions-true.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="对于任何为什么-都可以回答-真" tabindex="-1">对于任何为什么……，都可以回答“真” <a class="header-anchor" href="#对于任何为什么-都可以回答-真" aria-label="Permalink to &quot;对于任何为什么……，都可以回答“真”&quot;">​</a></h1><p>问“为什么Q”，即假设Q为真。</p><p>真=&gt;真</p><p>考虑换元：真=&gt;Q</p><p>即Q的前提是真。考察“为什么”的意思，发现有“前提”之释义，于是可以回答“真”。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("notes/Philosophy and Social/answer-all-questions-true.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const answerAllQuestionsTrue = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  answerAllQuestionsTrue as default
};
