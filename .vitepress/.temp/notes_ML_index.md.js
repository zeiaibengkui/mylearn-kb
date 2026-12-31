import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"Machine Learning 笔记","description":"","frontmatter":{},"headers":[{"level":2,"title":"学习过程","slug":"学习过程","link":"#学习过程","children":[]},{"level":2,"title":"常用网站","slug":"常用网站","link":"#常用网站","children":[{"level":3,"title":"实践练习","slug":"实践练习","link":"#实践练习","children":[]},{"level":3,"title":"技术文档","slug":"技术文档","link":"#技术文档","children":[]}]}],"relativePath":"notes/ML/index.md","filePath":"notes/ML/index.md"}');
const _sfc_main = { name: "notes/ML/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="machine-learning-笔记" tabindex="-1">Machine Learning 笔记 <a class="header-anchor" href="#machine-learning-笔记" aria-label="Permalink to &quot;Machine Learning 笔记&quot;">​</a></h1><p>大部分AI生成</p><h2 id="学习过程" tabindex="-1">学习过程 <a class="header-anchor" href="#学习过程" aria-label="Permalink to &quot;学习过程&quot;">​</a></h2><pre class="mermaid">flowchart TD
    %% 样式
    classDef meta fill:#f4f6f7,stroke:#7f8c8d,stroke-width:1px;
    classDef math fill:#f9f0ff,stroke:#9b59b6,stroke-width:2px;
    classDef data fill:#e8f8f5,stroke:#1abc9c,stroke-width:2px;
    classDef classic fill:#fef9e7,stroke:#f1c40f,stroke-width:2px;
    classDef dl fill:#ebf5fb,stroke:#3498db,stroke-width:2px;
    classDef advanced fill:#fdedec,stroke:#e74c3c,stroke-width:2px;

    %% 阶段0
    Phil((&quot;📜 阶段0：历史与哲学&lt;br&gt;（认知起点）&quot;)):::meta

    %% 阶段1
    subgraph L1 [阶段1：数理支柱]
        LA[🧮 线性代数&lt;br&gt;（SVD/伪逆）]:::math
        Calc[📈 微积分与∇算子&lt;br&gt;（链式法则）]:::math
        Prob[🎲 概率与信息论&lt;br&gt;（熵/KL散度）]:::math
    end

    %% 阶段2
    subgraph L2 [阶段2：数据与降维]
        DP[🧹 数据处理与增强]:::data
        DR[🔭 降维可视化&lt;br&gt;（PCA/t-SNE）]:::data
    end

    %% 阶段3
    subgraph L3 [阶段3：经典集成]
        Tree[🌲 集成树&lt;br&gt;（XGBoost/LGBM）]:::classic
        Metrics[📊 离线指标矩阵&lt;br&gt;（AUC/鲁棒性）]:::classic
    end

    %% 阶段4
    subgraph L4 [阶段4：深度引擎]
        MLP[🧠 MLP与反向传播&lt;br&gt;（BP推导）]:::dl
        NonLin[⚡ 非线性与归一化&lt;br&gt;（BN/LN/ReLU）]:::dl
        Opt[🎯 优化器与调度&lt;br&gt;（AdamW/动量）]:::dl
    end

    %% 阶段5
    subgraph L5 [阶段5：感知架构]
        RNN[🔄 循环网络&lt;br&gt;（LSTM/GRU）]:::advanced
        Trans[🧩 Transformer&lt;br&gt;（注意力/RoPE）]:::advanced
        Vision[🖼️ 计算机视觉&lt;br&gt;（ViT/Swin）]:::advanced
    end

    %% 阶段6
    RL[🤖 阶段6：强化学习&lt;br&gt;（PPO/Alpha Zero）]:::advanced

    %% ============ 依赖连线 ============
    Phil -.-&gt; L1
    Phil -.-&gt; L3

    LA --&gt; MLP
    Calc --&gt; MLP
    Prob --&gt; Tree
    Prob --&gt; Trans

    DP --&gt; MLP
    DP --&gt; Tree

    MLP --&gt; NonLin
    MLP &amp; NonLin --&gt; Opt
    MLP &amp; Opt --&gt; RNN
    MLP &amp; Opt --&gt; Trans

    Tree --&gt; Metrics
    MLP --&gt; Metrics

    RNN -.-&gt; Trans
    MLP &amp; Trans --&gt; Vision

    MLP &amp; Opt &amp; Prob --&gt; RL
</pre><h2 id="常用网站" tabindex="-1">常用网站 <a class="header-anchor" href="#常用网站" aria-label="Permalink to &quot;常用网站&quot;">​</a></h2><h3 id="实践练习" tabindex="-1">实践练习 <a class="header-anchor" href="#实践练习" aria-label="Permalink to &quot;实践练习&quot;">​</a></h3><h1 id="" tabindex="-1"><a class="header-anchor" href="#" aria-label="Permalink to &quot;&quot;">​</a></h1><ul><li><p>kaggle</p></li><li><p>晨涧云 租用cuda</p></li><li><p>huggingface (for dataset, model)</p></li><li><p>bohrium (慎用)</p></li><li><p>minimind github</p></li></ul><h3 id="技术文档" tabindex="-1">技术文档 <a class="header-anchor" href="#技术文档" aria-label="Permalink to &quot;技术文档&quot;">​</a></h3><ul><li><p>pytorch</p></li><li><p>sklearn</p></li><li><p><a href="https://transformers.run/" target="_blank" rel="noreferrer">https://transformers.run/</a></p></li><li><p><a href="https://github.com/fengdu78/Coursera-ML-AndrewNg-Notes/tree/master/markdown" target="_blank" rel="noreferrer">https://github.com/fengdu78/Coursera-ML-AndrewNg-Notes/tree/master/markdown</a></p></li><li><p><a href="https://github.com/boyu-ai/Hands-on-NLP" target="_blank" rel="noreferrer">Boyu AI</a></p></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("notes/ML/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
