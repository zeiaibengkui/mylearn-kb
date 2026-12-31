import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse(`{"title":"","description":"","frontmatter":{"layout":"home","pageClass":"home-morph-page","hero":{"actions":[{"theme":"brand","text":"Recent Articles","link":"/timeline"},{"theme":"alt","text":"Graph","link":"/graph"},{"theme":"alt","text":"GitHub","link":"https://github.com/zeiaibengkui"}]}},"headers":[{"level":2,"title":"About","slug":"about","link":"#about","children":[]},{"level":2,"title":"What's here","slug":"what-s-here","link":"#what-s-here","children":[]},{"level":2,"title":"Find me","slug":"find-me","link":"#find-me","children":[]},{"level":2,"title":"How is this site built?","slug":"how-is-this-site-built","link":"#how-is-this-site-built","children":[]}],"relativePath":"index.md","filePath":"readme.md"}`);
const _sfc_main = { name: "index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="about" tabindex="-1">About <a class="header-anchor" href="#about" aria-label="Permalink to &quot;About&quot;">​</a></h2><p>Hi, my name is Li Chunlai — Chunlai is my first name, Li my last. I spend most of my free time on two things: algorithmic problem solving and learning machine learning from the ground up. This site is where both accumulate.</p><h2 id="what-s-here" tabindex="-1">What&#39;s here <a class="header-anchor" href="#what-s-here" aria-label="Permalink to &quot;What&#39;s here&quot;">​</a></h2><ul><li><strong>Problem notes</strong> — mostly <a href="https://www.luogu.com.cn" target="_blank" rel="noreferrer">Luogu</a> problems, each with the statement and C++ solutions validated against the samples before they were saved;</li><li><strong>OI notes</strong> — topic write-ups on data structures, number theory, graph theory, and friends;</li><li><strong>Machine learning notes</strong> — <a href="./notes/ML/">my study notes</a>, from the math basics up to Transformers and reinforcement learning;</li><li><strong>Essays and miscellany</strong> — whatever I feel like writing down.</li></ul><h2 id="find-me" tabindex="-1">Find me <a class="header-anchor" href="#find-me" aria-label="Permalink to &quot;Find me&quot;">​</a></h2><p><a href="https://github.com/zeiaibengkui" target="_blank" rel="noreferrer">github.com/zeiaibengkui</a> — code, and the source everything here is built from.</p><h2 id="how-is-this-site-built" tabindex="-1">How is this site built? <a class="header-anchor" href="#how-is-this-site-built" aria-label="Permalink to &quot;How is this site built?&quot;">​</a></h2><p>In short, the articles are written in Markdown and published on Github Pages through VitePress.</p><p>You can view the source code <a href="https://github.com/zeiaibengkui/mylearn-kb" target="_blank" rel="noreferrer">here</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("readme.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const readme = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  readme as default
};
