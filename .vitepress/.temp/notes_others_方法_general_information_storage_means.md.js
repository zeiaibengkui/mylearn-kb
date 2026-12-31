import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"信息储存方式总结","description":"","frontmatter":{"title":"信息储存方式总结","cato":"IT","labels":["persist"],"time":"2026-06-13"},"headers":[{"level":2,"title":"实物","slug":"实物","link":"#实物","children":[{"level":3,"title":"笔记本","slug":"笔记本","link":"#笔记本","children":[]}]},{"level":2,"title":"电子","slug":"电子","link":"#电子","children":[{"level":3,"title":"由纸质转为电子","slug":"由纸质转为电子","link":"#由纸质转为电子","children":[]},{"level":3,"title":"备份","slug":"备份","link":"#备份","children":[]}]}],"relativePath":"notes/others/方法/general_information_storage_means.md","filePath":"notes/others/方法/general_information_storage_means.md"}');
const _sfc_main = { name: "notes/others/方法/general_information_storage_means.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="实物" tabindex="-1">实物 <a class="header-anchor" href="#实物" aria-label="Permalink to &quot;实物&quot;">​</a></h2><h3 id="笔记本" tabindex="-1">笔记本 <a class="header-anchor" href="#笔记本" aria-label="Permalink to &quot;笔记本&quot;">​</a></h3><h2 id="电子" tabindex="-1">电子 <a class="header-anchor" href="#电子" aria-label="Permalink to &quot;电子&quot;">​</a></h2><h3 id="由纸质转为电子" tabindex="-1">由纸质转为电子 <a class="header-anchor" href="#由纸质转为电子" aria-label="Permalink to &quot;由纸质转为电子&quot;">​</a></h3><ol><li>扫描/拍照</li><li>使用OCR/ViT等转为更一般的形式（通常是文字）</li></ol><h3 id="备份" tabindex="-1">备份 <a class="header-anchor" href="#备份" aria-label="Permalink to &quot;备份&quot;">​</a></h3><p><a href="https://kopia.io/" target="_blank" rel="noreferrer">Kopia</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("notes/others/方法/general_information_storage_means.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const general_information_storage_means = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  general_information_storage_means as default
};
