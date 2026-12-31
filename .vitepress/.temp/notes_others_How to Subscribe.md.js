import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"How to Subscribe","description":"Ways to follow updates from myLearn.","frontmatter":{"title":"How to Subscribe","description":"Ways to follow updates from myLearn."},"headers":[{"level":2,"title":"1. Watch on GitHub","slug":"_1-watch-on-github","link":"#_1-watch-on-github","children":[]},{"level":2,"title":"2. RSS","slug":"_2-rss","link":"#_2-rss","children":[]},{"level":2,"title":"3. 等待补充","slug":"_3-等待补充","link":"#_3-等待补充","children":[]}],"relativePath":"notes/others/How to Subscribe.md","filePath":"notes/others/How to Subscribe.md"}');
const _sfc_main = { name: "notes/others/How to Subscribe.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="how-to-subscribe" tabindex="-1">How to Subscribe <a class="header-anchor" href="#how-to-subscribe" aria-label="Permalink to &quot;How to Subscribe&quot;">​</a></h1><h2 id="_1-watch-on-github" tabindex="-1">1. Watch on GitHub <a class="header-anchor" href="#_1-watch-on-github" aria-label="Permalink to &quot;1. Watch on GitHub&quot;">​</a></h2><p>Open the <a href="https://github.com/zeiaibengkui/mylearn-kb" target="_blank" rel="noreferrer">myLearn knowledge base on GitHub</a>, select <strong>Watch</strong>, and choose <strong>All Activity</strong> to receive repository updates.</p><h2 id="_2-rss" tabindex="-1">2. RSS <a class="header-anchor" href="#_2-rss" aria-label="Permalink to &quot;2. RSS&quot;">​</a></h2><p>Add <a href="/feed.xml" target="_blank" rel="alternate">myLearn’s RSS feed</a> to any RSS reader. New problems and notes are published in newest-first order.</p><h2 id="_3-等待补充" tabindex="-1">3. 等待补充 <a class="header-anchor" href="#_3-等待补充" aria-label="Permalink to &quot;3. 等待补充&quot;">​</a></h2><p>更多订阅方式将在后续补充。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("notes/others/How to Subscribe.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const How_to_Subscribe = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  How_to_Subscribe as default
};
