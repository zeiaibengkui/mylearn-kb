import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"Natural Scroll or Reverse Scroll","description":"","frontmatter":{},"headers":[],"relativePath":"notes/others/reverse-or-natural-scroll.md","filePath":"notes/others/reverse-or-natural-scroll.md"}');
const _sfc_main = { name: "notes/others/reverse-or-natural-scroll.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="natural-scroll-or-reverse-scroll" tabindex="-1">Natural Scroll or Reverse Scroll <a class="header-anchor" href="#natural-scroll-or-reverse-scroll" aria-label="Permalink to &quot;Natural Scroll or Reverse Scroll&quot;">​</a></h1><p>Imagine a seen: You&#39;re reading an article and swipped your touchpad to scroll down, but the texts moved up! This isn&#39;t such a matter, but annoying frankly.</p><p>I&#39;ve been using both methods for a long time. Here I&#39;ll provide some insights on it.</p><p><code>Natural</code> means that the content scrolls naturally the same direction as your fingers move while <code>Reverse</code> is the opposite direction. But I think it&#39;s rather scrolling the viewport.</p><p>It is confusing that the screen and the touchpad are usually vertical, then what is &quot;as your finger&#39;s direction&quot;? Actually, in most times, we suppose that the screen and the touchpad are in a shape like <code>_/</code> or even <code>_._</code> where natural scroll seems to be obvious like you are dragging the content.</p><p>Some people uses their left hand to write while the others not. We should understand and respect others&#39; custom and choice.</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("notes/others/reverse-or-natural-scroll.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const reverseOrNaturalScroll = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  reverseOrNaturalScroll as default
};
