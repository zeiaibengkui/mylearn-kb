import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"P1014 Cantor 表 — 题解思路","description":"","frontmatter":{},"headers":[{"level":2,"title":"问题","slug":"问题","link":"#问题","children":[]},{"level":2,"title":"关键观察","slug":"关键观察","link":"#关键观察","children":[]},{"level":2,"title":"算法","slug":"算法","link":"#算法","children":[]},{"level":2,"title":"复杂度","slug":"复杂度","link":"#复杂度","children":[]},{"level":2,"title":"收获","slug":"收获","link":"#收获","children":[]}],"relativePath":"problems/luogu/P1014 [NOIP 1999 普及组] Cantor 表/Explanation.md","filePath":"problems/luogu/P1014 [NOIP 1999 普及组] Cantor 表/Explanation.md"}');
const _sfc_main = { name: "problems/luogu/P1014 [NOIP 1999 普及组] Cantor 表/Explanation.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="p1014-cantor-表-—-题解思路" tabindex="-1">P1014 Cantor 表 — 题解思路 <a class="header-anchor" href="#p1014-cantor-表-—-题解思路" aria-label="Permalink to &quot;P1014 Cantor 表 — 题解思路&quot;">​</a></h1><h2 id="问题" tabindex="-1">问题 <a class="header-anchor" href="#问题" aria-label="Permalink to &quot;问题&quot;">​</a></h2><p>按 Z 字形给对角线数表的每一项编号：第 1 项是 <code>1/1</code>，然后是 <code>1/2</code>、<code>2/1</code>、 <code>3/1</code>、<code>2/2</code>、……。给定编号 <code>N</code>，输出第 <code>N</code> 项对应的分数。</p><h2 id="关键观察" tabindex="-1">关键观察 <a class="header-anchor" href="#关键观察" aria-label="Permalink to &quot;关键观察&quot;">​</a></h2><p>每一项的分子、分母都是正整数，且编号是按 <strong>反对角线</strong>（分子 + 分母 之和 固定的那条斜线）分组、组内方向交替往返的：</p><ul><li>第 <code>k</code> 条对角线（分子 + 分母 = <code>k</code>）恰有 <code>k-1</code> 项。</li><li>到第 <code>k</code> 条对角线为止，累计项数为 <code>1 + 2 + ... + (k-1) = k*(k-1)/2</code>。</li><li>对角线上第 <code>pos</code> 项（从 1 数）： <ul><li><code>k</code> 为奇数时分数从 <code>1/(k-1)</code> 走到 <code>(k-1)/1</code>，即分子 = <code>pos</code>，分母 = <code>k-pos</code>；</li><li><code>k</code> 为偶数时从 <code>(k-1)/1</code> 走到 <code>1/(k-1)</code>，即分子 = <code>k-pos</code>，分母 = <code>pos</code>。</li></ul></li></ul><p>例如 <code>N=7</code>：到第 <code>k=4</code> 条对角线累计 <code>6</code> 项，故第 7 项落在 <code>k=5</code> 的第 1 位， 奇数对角线 → <code>1/4</code>，与样例一致。</p><h2 id="算法" tabindex="-1">算法 <a class="header-anchor" href="#算法" aria-label="Permalink to &quot;算法&quot;">​</a></h2><ol><li>找到最小的 <code>k</code> 使 <code>k*(k-1)/2 &gt;= N</code>；</li><li>该对角线之前的项数为 <code>(k-1)*(k-2)/2</code>，于是本对角线上位置 <code>pos = N - (k-1)*(k-2)/2</code>；</li><li>按 <code>k</code> 奇偶决定分子、分母，输出 <code>分子/分母</code>。</li></ol><h2 id="复杂度" tabindex="-1">复杂度 <a class="header-anchor" href="#复杂度" aria-label="Permalink to &quot;复杂度&quot;">​</a></h2><ul><li>求 <code>k</code> 用线性递增，<code>k ≈ sqrt(2N)</code>，对 <code>N &lt;= 10^7</code> 至多几千次迭代； 也可以用二分或直接解二次方程得到 O(log N) / O(1)。</li><li>时间 <code>O(sqrt(N))</code>，空间 <code>O(1)</code>。</li></ul><h2 id="收获" tabindex="-1">收获 <a class="header-anchor" href="#收获" aria-label="Permalink to &quot;收获&quot;">​</a></h2><p>学会把一个看似复杂的“蛇形 / 锯齿”枚举拆成「按对角线分组 + 组内方向交替」的 结构，再用等差数列求和 <code>k*(k-1)/2</code> 直接定位所在组与组内位置。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("problems/luogu/P1014 [NOIP 1999 普及组] Cantor 表/Explanation.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const Explanation = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  Explanation as default
};
