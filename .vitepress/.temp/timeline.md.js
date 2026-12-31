import { ssrRenderAttrs, ssrRenderList, ssrRenderClass, ssrInterpolate, ssrRenderAttr, ssrRenderComponent } from "vue/server-renderer";
import { defineComponent, ref, computed, mergeProps, unref, useSSRContext } from "vue";
import { w as withBase } from "./Content.C22hESOh.js";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const data = JSON.parse('{"entries":[{"title":"answer-all-questions-true","url":"/notes/Philosophy and Social/answer-all-questions-true","kind":"note","group":"Philosophy and Social","date":1798342465752.6816},{"title":"do-ai-have-consciousness","url":"/notes/Philosophy and Social/do-ai-have-consciousness","kind":"note","group":"Philosophy and Social","date":1798341947997.519},{"title":"silicon_vally_AI_podcast","url":"/notes/Philosophy and Social/silicon_vally_AI_podcast","kind":"note","group":"Philosophy and Social","date":1798297300276.3152},{"title":"首页SVD动画解析","url":"/notes/ML/数学基础/首页SVD动画解析","kind":"note","group":"ML","date":1797857742860.916},{"title":"ML","url":"/notes/ML/","kind":"note","group":"ML","date":1797778659001.8374},{"title":"Bilibili","url":"/notes/others/bili","kind":"note","group":"others","date":1797778185870.4941},{"title":"js_Promise","url":"/notes/others/js_Promise","kind":"note","group":"others","date":1797778093420.8416},{"title":"10.强化学习","url":"/notes/ML/10.强化学习","kind":"note","group":"ML","date":1797776685828.9329},{"title":"indexing","url":"/notes/OI/indexing","kind":"note","group":"OI","date":1797744107464.0505},{"title":"How to Subscribe","url":"/notes/others/How to Subscribe","kind":"note","group":"others","date":1797346916433.9072},{"title":"Markdown Tutorial","url":"/notes/others/方法/markdown-tutor","kind":"note","group":"others","date":1796471549861.805},{"title":"2026","url":"/notes/OI/方法论/2026","kind":"note","group":"OI","date":1795846553984.4275},{"title":"P7514 [省选联考 2021 A/B 卷] 卡牌游戏","url":"/problems/luogu/P7514 [省选联考 2021 A_B 卷] 卡牌游戏/","kind":"problem","group":"luogu","date":1794708385338.58},{"title":"P1016 [NOIP 1999 普及组/提高组] 旅行家的预算","url":"/problems/luogu/P1016 [NOIP 1999 普及组_提高组] 旅行家的预算/","kind":"problem","group":"luogu","date":1794704607230.3777},{"title":"LCR_NOIP_2017_NAME","url":"/problems/luogu/LCR_NOIP_2017_NAME/","kind":"problem","group":"luogu","date":1794134474990.2703},{"title":"2026.10=mid-term.examinaton","url":"/notes/文化课/综合反思/2026.10=mid-term.examinaton","kind":"note","group":"文化课","date":1793975900894.5513},{"title":"P14507 缺零分治 mexdnc","url":"/problems/luogu/P14507 缺零分治 mexdnc/","kind":"problem","group":"luogu","date":1793894470499.0254},{"title":"P17831 [CSP-S 2026] 能量水晶 / crystal（民间数据）","url":"/problems/luogu/P17831 [CSP-S 2026] 能量水晶 _ crystal（民间数据）/","kind":"problem","group":"luogu","date":1793631299359.1672},{"title":"CF474E Pillars","url":"/problems/luogu/CF474E Pillars/","kind":"problem","group":"luogu","date":1793411734062.5151},{"title":"P15245 [WC2026] 二进制","url":"/problems/luogu/P15245 WC2026 二进制/","kind":"problem","group":"luogu","date":1792290717650.2336},{"title":"B3790 [信息与未来 2023] 文本压缩（暂无 SPJ）","url":"/problems/luogu/B3790 [信息与未来 2023] 文本压缩（暂无 SPJ）/","kind":"problem","group":"luogu","date":1792289681554.757},{"title":"P2495 【模板】虚树 / [SDOI2011] 消耗战","url":"/problems/luogu/P2495 【模板】虚树 _ SDOI2011 消耗战/","kind":"problem","group":"luogu","date":1791683711062.1912},{"title":"P4606 [SDOI2018] 战略游戏","url":"/problems/luogu/P4606 SDOI2018 战略游戏/","kind":"problem","group":"luogu","date":1791683023930.2612},{"title":"CF1875D Jellyfish and Mex","url":"/problems/luogu/CF1875D Jellyfish and Mex/","kind":"problem","group":"luogu","date":1791558296887.194},{"title":"really-immoral-deepseek","url":"/notes/others/really-immoral-deepseek","kind":"note","group":"others","date":1791385295868.4514},{"title":"P4213 【模板】杜教筛","url":"/problems/luogu/P4213 【模板】杜教筛/","kind":"problem","group":"luogu","date":1791371956009.4646},{"title":"reverse-or-natural-scroll","url":"/notes/others/reverse-or-natural-scroll","kind":"note","group":"others","date":1791128349327.4746},{"title":"FFT","url":"/problems/luogu/FFT/fft","kind":"problem","group":"luogu","date":1791127200029.226},{"title":"llx-review","url":"/notes/others/llx-review","kind":"note","group":"others","date":1791127157357.3005},{"title":"P1967 [NOIP 2013 提高组] 货车运输","url":"/problems/luogu/P1967 [NOIP 2013 提高组] 货车运输/","kind":"problem","group":"luogu","date":1791080793519.3464},{"title":"P9233 [蓝桥杯 2023 省 A] 颜色平衡树","url":"/problems/luogu/P9233 [蓝桥杯 2023 省 A] 颜色平衡树/","kind":"problem","group":"luogu","date":1791078886704.8508},{"title":"CF600E Lomsat gelral","url":"/problems/luogu/CF600E Lomsat gelral/","kind":"problem","group":"luogu","date":1791074749766.2993},{"title":"网络流","url":"/notes/OI/图论/网络流","kind":"note","group":"OI","date":1790910842012.2607},{"title":"质点系动能定理与约化质量笔记","url":"/notes/文化课/物理/约化质量,资用能","kind":"note","group":"文化课","date":1790910842012.233},{"title":"检讨","url":"/notes/Life/检讨","kind":"note","group":"Life","date":1790910842012.2034},{"title":"数论","url":"/notes/OI/数学/数论","kind":"note","group":"OI","date":1790910842012.179},{"title":"平衡树","url":"/notes/OI/数据结构/平衡树","kind":"note","group":"OI","date":1790910842012.1504},{"title":"各类排序算法","url":"/notes/OI/数据结构/各种排序算法","kind":"note","group":"OI","date":1790910842012.1243},{"title":"OI 笔记","url":"/notes/OI/数学/二项式反演","kind":"note","group":"OI","date":1790910842012.098},{"title":"中国城镇住房-教育复合体中的代际财富转移：一个准国债分析框架","url":"/notes/Philosophy and Social/中国城镇住房-教育复合体中的代际财富转移：一个准国债分析框架","kind":"note","group":"Philosophy and Social","date":1790910842012.07},{"title":"YJR 学习方法总结","url":"/notes/文化课/综合反思/yjr_meeting_notes","kind":"note","group":"文化课","date":1790910842012.0347},{"title":"记","url":"/notes/Life/why-am-not-i-born-to-be-rich","kind":"note","group":"Life","date":1790910842012.0012},{"title":"关于自指问题的若干研究","url":"/notes/Philosophy and Social/selfref","kind":"note","group":"Philosophy and Social","date":1790910842011.9355},{"title":"树犹如此，人何以堪：决策树——防止算力霸权的社会主义算法","url":"/notes/Philosophy and Social/I love decision trees","kind":"note","group":"Philosophy and Social","date":1790910842011.856},{"title":"图论","url":"/notes/OI/图论/graph","kind":"note","group":"OI","date":1790910842011.8232},{"title":"信息储存方式总结","url":"/notes/others/方法/general_information_storage_means","kind":"note","group":"others","date":1790910842011.7908},{"title":"单调队列","url":"/notes/OI/数据结构/dp+单调队列","kind":"note","group":"OI","date":1790910842011.7583},{"title":"李春来七天创造博客","url":"/notes/others/CHANGELOG","kind":"note","group":"others","date":1790910842011.7034},{"title":"2026年AI相关考试分析及反思","url":"/notes/ML/2026年AI相关考试分析及反思","kind":"note","group":"ML","date":1790910842011.6287},{"title":"1.0 History & Philosophy","url":"/notes/ML/1.0 History & Philosophy","kind":"note","group":"ML","date":1790909599741.2903},{"title":"P6691 选择题","url":"/problems/luogu/P6691 选择题/","kind":"problem","group":"luogu","date":1790385136145.3755},{"title":"P6117 [JOI 2019 Final] 硬币收藏 / Coin Collecting","url":"/problems/luogu/P6117 [JOI 2019 Final] 硬币收藏 _ Coin Collecting/","kind":"problem","group":"luogu","date":1789272624773.2983},{"title":"P1792 [国家集训队] 种树","url":"/problems/luogu/P1792 [国家集训队] 种树/","kind":"problem","group":"luogu","date":1789266953766.031},{"title":"P4025 [PA 2014] Bohater","url":"/problems/luogu/P4025 [PA 2014] Bohater/","kind":"problem","group":"luogu","date":1789263888350.0632},{"title":"P2014 [CTSC1997] 选课","url":"/problems/luogu/P2014 CTSC1997 选课/","kind":"problem","group":"luogu","date":1789260416234.3667},{"title":"7.Vision","url":"/notes/ML/7.Vision","kind":"note","group":"ML","date":1789228165283.028},{"title":"6.RNN","url":"/notes/ML/6.RNN","kind":"note","group":"ML","date":1789228165281.521},{"title":"5.Transformer Basis","url":"/notes/ML/5.Transformer Basis","kind":"note","group":"ML","date":1789228165279.708},{"title":"4.2 Optimizer","url":"/notes/ML/4.2 Optimizer","kind":"note","group":"ML","date":1789228165277.9998},{"title":"4.1 非线性层","url":"/notes/ML/4.1 非线性层","kind":"note","group":"ML","date":1789228165276.1821},{"title":"4.0 MLP","url":"/notes/ML/4.0 MLP","kind":"note","group":"ML","date":1789228165274.4885},{"title":"3.决策树","url":"/notes/ML/3.决策树","kind":"note","group":"ML","date":1789228165272.946},{"title":"2.Metrics","url":"/notes/ML/2.Metrics","kind":"note","group":"ML","date":1789228165271.6707},{"title":"Error=Bias+Var+noise","url":"/notes/ML/数学基础/Error=Bias+Var+noise","kind":"note","group":"ML","date":1789228165267.0908},{"title":"0.推荐书目","url":"/notes/ML/数学基础/0.推荐书目","kind":"note","group":"ML","date":1789228165265.364},{"title":"1.3概率论与信息论","url":"/notes/ML/数学基础/1.3概率论与信息论","kind":"note","group":"ML","date":1789228165263.5354},{"title":"1.2导数","url":"/notes/ML/数学基础/1.2导数","kind":"note","group":"ML","date":1789228165261.6748},{"title":"1.1线性代数基础","url":"/notes/ML/数学基础/1.1线性代数基础","kind":"note","group":"ML","date":1789228165259.9956},{"title":"SVM","url":"/notes/ML/过时的模型/SVM","kind":"note","group":"ML","date":1789228165258.4868},{"title":"聚类","url":"/notes/ML/过时的模型/聚类","kind":"note","group":"ML","date":1789228165255.6025},{"title":"过时的模型","url":"/notes/ML/过时的模型/","kind":"note","group":"ML","date":1789228165255.2307},{"title":"GMM","url":"/notes/ML/过时的模型/GMM","kind":"note","group":"ML","date":1789228165252.6028},{"title":"多模型集成","url":"/notes/ML/高级技巧/多模型集成","kind":"note","group":"ML","date":1789228165250.8513},{"title":"数据清洗 & 类别平衡","url":"/notes/ML/高级技巧/数据清洗 & 类别平衡","kind":"note","group":"ML","date":1789228165250.75},{"title":"降维","url":"/notes/ML/高级技巧/降维","kind":"note","group":"ML","date":1789228165249.3145},{"title":"hdu6035 Colorful Tree","url":"/problems/luogu/hdu6035 Colorful Tree/","kind":"problem","group":"luogu","date":1789228165244.3457},{"title":"P2748 [USACO16OPEN] Landscaping P","url":"/problems/luogu/P2748 USACO16OPEN Landscaping P/","kind":"problem","group":"luogu","date":1789228165238.8977},{"title":"AT_dp_v Subtree","url":"/problems/luogu/AT_dp_v Subtree/","kind":"problem","group":"luogu","date":1789228165234.1204},{"title":"AT_dp_u Grouping","url":"/problems/luogu/AT_dp_u Grouping/","kind":"problem","group":"luogu","date":1789228165229.369},{"title":"P1014 [NOIP 1999 普及组] Cantor 表","url":"/problems/luogu/P1014 [NOIP 1999 普及组] Cantor 表/","kind":"problem","group":"luogu","date":1789228165218.759},{"title":"P1002 [NOIP 2002 普及组] 过河卒","url":"/problems/luogu/P1002 [NOIP 2002 普及组] 过河卒/","kind":"problem","group":"luogu","date":1789228165213.808},{"title":"P5985 [PA 2019] Muzyka pop","url":"/problems/luogu/P5985 [PA 2019] Muzyka pop/","kind":"problem","group":"luogu","date":1789228165210.3367}]}');
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "Timeline",
  __ssrInlineRender: true,
  setup(__props) {
    const filter = ref("all");
    const counts = computed(() => ({
      all: data.entries.length,
      problem: data.entries.filter((e) => e.kind === "problem").length,
      note: data.entries.filter((e) => e.kind === "note").length
    }));
    const shown = computed(
      () => filter.value === "all" ? data.entries : data.entries.filter((e) => e.kind === filter.value)
    );
    const day = (ms) => new Date(ms).toISOString().slice(0, 10);
    const month = (ms) => new Date(ms).toISOString().slice(0, 7);
    const months = computed(() => {
      const out = [];
      for (const entry of shown.value) {
        const key = month(entry.date);
        const last = out[out.length - 1];
        if ((last == null ? void 0 : last.month) === key) last.items.push(entry);
        else out.push({ month: key, items: [entry] });
      }
      return out;
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "tl" }, _attrs))} data-v-2fd3e8e2><div class="tl-filters" data-v-2fd3e8e2><!--[-->`);
      ssrRenderList(["all", "problem", "note"], (key) => {
        _push(`<button class="${ssrRenderClass([{ active: filter.value === key }, "tl-chip"])}" data-v-2fd3e8e2>${ssrInterpolate(key === "all" ? "All" : key === "problem" ? "Problems" : "Notes")} <span class="tl-count" data-v-2fd3e8e2>${ssrInterpolate(counts.value[key])}</span></button>`);
      });
      _push(`<!--]--></div>`);
      if (!shown.value.length) {
        _push(`<p class="tl-empty" data-v-2fd3e8e2>Nothing here yet.</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<!--[-->`);
      ssrRenderList(months.value, (group) => {
        _push(`<section class="tl-month" data-v-2fd3e8e2><h2 class="tl-month-head" data-v-2fd3e8e2>${ssrInterpolate(group.month)}</h2><ol class="tl-list" data-v-2fd3e8e2><!--[-->`);
        ssrRenderList(group.items, (entry) => {
          _push(`<li class="tl-item" data-v-2fd3e8e2><a class="tl-link"${ssrRenderAttr("href", unref(withBase)(entry.url))} data-v-2fd3e8e2><time class="tl-date"${ssrRenderAttr("datetime", day(entry.date))} data-v-2fd3e8e2>${ssrInterpolate(day(entry.date))}</time><span class="tl-body" data-v-2fd3e8e2><span class="tl-title" data-v-2fd3e8e2>${ssrInterpolate(entry.title)}</span><span class="tl-meta" data-v-2fd3e8e2><span class="tl-kind"${ssrRenderAttr("data-kind", entry.kind)} data-v-2fd3e8e2>${ssrInterpolate(entry.kind === "problem" ? "problem" : "note")}</span><span class="tl-group" data-v-2fd3e8e2>${ssrInterpolate(entry.group)}</span></span></span></a></li>`);
        });
        _push(`<!--]--></ol></section>`);
      });
      _push(`<!--]--></div>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add(".vitepress/theme/Timeline.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const Timeline = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-2fd3e8e2"]]);
const __pageData = JSON.parse('{"title":"Timeline","description":"Every note in this knowledge base, newest first","frontmatter":{"title":"Timeline","description":"Every note in this knowledge base, newest first","outline":false,"aside":false},"headers":[],"relativePath":"timeline.md","filePath":"timeline.md"}');
const __default__ = { name: "timeline.md" };
const _sfc_main = /* @__PURE__ */ Object.assign(__default__, {
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="timeline" tabindex="-1">Timeline <a class="header-anchor" href="#timeline" aria-label="Permalink to &quot;Timeline&quot;">​</a></h1><p>Everything written into this knowledge base — problems and notes alike — newest first. Dates come from the files&#39; own timestamps.</p>`);
      _push(ssrRenderComponent(Timeline, null, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("timeline.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  __pageData,
  _sfc_main as default
};
