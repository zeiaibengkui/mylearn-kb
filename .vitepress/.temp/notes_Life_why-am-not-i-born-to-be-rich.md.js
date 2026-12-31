import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"记","description":"","frontmatter":{"title":"记","cato":"philosophy","labels":["reflection","dialogue"],"time":"2024-01-15"},"headers":[],"relativePath":"notes/Life/why-am-not-i-born-to-be-rich.md","filePath":"notes/Life/why-am-not-i-born-to-be-rich.md"}');
const _sfc_main = { name: "notes/Life/why-am-not-i-born-to-be-rich.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><p>&quot;妈，你说咱家穷不穷？&quot; &quot;你整天又不是没饭吃，怎么会觉得穷呢？&quot;</p><p>&quot;分贝&quot;为贫，&quot;穴躬&quot;为穷。不过孔子说&quot;不在其位不谋其政&quot;，这样说也行。</p><p>&quot;你知道吗？你们俩就是我们最大的财富啊！&quot; &quot;&#39;穷多子&#39;，穷人才希望儿子富呢！&quot; &quot;就是啊，子女给父母带来了多大的快乐！&quot;</p><p>是吗？真的吗？为什么会快乐呢？是因为有希望吗？然而我整天真的是太忧愁了。 穷真是令人忧愁啊，不过拥有财产的人整天惴惴不安，连孩子都不敢多生，更是闲不下来呀。</p><p>&quot;为国以礼，其言不让，是故哂之。 唯求则非邦也与？安见方六七十，如五六十而非邦也者？ 唯赤则非邦也与？宗庙会同，非诸侯而何？赤也为之小，孰能为之大？&quot;</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("notes/Life/why-am-not-i-born-to-be-rich.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const whyAmNotIBornToBeRich = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  whyAmNotIBornToBeRich as default
};
