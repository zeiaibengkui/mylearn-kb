import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"Bilibili","description":"","frontmatter":{"title":"Bilibili","cato":"media","labels":["video","bilibili"],"time":"2024-01-10"},"headers":[],"relativePath":"notes/others/bili.md","filePath":"notes/others/bili.md"}');
const _sfc_main = { name: "notes/others/bili.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><iframe src="//player.bilibili.com/player.html?isOutside=true&amp;bvid=BV1xx411c79H&amp;p=1" scrolling="no" allowfullscreen="true"></iframe></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("notes/others/bili.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const bili = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  bili as default
};
