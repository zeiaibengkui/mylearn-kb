# 从 $A$ 到 $B$：用 SVD 做图像渐变的数学

> 给定两张图 $A$ 和 $B$，如何生成它们之间的“中间态”？一个自然的答案是把
> $\operatorname{now}(t)=A+f(t)$ 写出来，再让 $f$ 从 $0$ 走到 $B-A$。真正有意思的，
> 是把 $f$ 从一个标量拆成很多层，让画面从细节慢慢长成框架。

## 一、标量插值：$f(t)$ 能是什么

最朴素的写法是

$$
\operatorname{now}(t)=A+f(t),\qquad f(0)=0,\qquad f(1)=B-A.
$$

$f(t)=t(B-A)$ 是最直接的解，也就是线性插值。但这不是唯一解，任何满足端点条件的函数都可以：

| $f(t)$ | 视觉感受 |
| --- | --- |
| $t(B-A)$ | 匀速、机械 |
| $t^2(B-A)$ | 缓入，前期慢、后期快 |
| $(3t^2-2t^3)(B-A)$ | smoothstep，两端更柔 |
| $\dfrac{1-\cos(\pi t)}{2}(B-A)$ | 余弦缓动，最平滑 |

这些函数都满足 $f(0)=0$ 与 $f(1)=B-A$，但时间曲线不同。无论怎么选，$f$ 始终只是一个标量函数乘上同一个方向 $B-A$，因此画面上的每一处像素都在同时移动，没有层次。要让画面有层次，必须把 $f$ 拆开。

## 二、标量到向量：$a,b\in\mathbb{R}^{n}$

如果 $A$ 和 $B$ 是长度为 $n$ 的向量，那么逐元素线性插值可以写成

$$
I(t)=A+t(B-A)=(1-t)A+tB.
$$

这里 $t$ 对每个分量都是同一个值。这个公式对向量和矩阵都成立，因为矩阵加法与数乘都是逐元素定义的。

## 三、矩阵与 SVD：分配律的威力

现在令 $A,B\in\mathbb{R}^{m\times n}$，并定义差值矩阵

$$
D=B-A.
$$

对 $D$ 做奇异值分解：

$$
D=U\Sigma V^\top=\sum_{i=1}^{r}\sigma_i u_i v_i^\top,
\qquad r=\min(m,n),
$$

其中

$$
\sigma_1\ge\sigma_2\ge\cdots\ge\sigma_r\ge 0.
$$

把分解代入 $I(t)=A+tD$，利用乘法分配律得到

$$
I(t)
=A+t\sum_{i=1}^{r}\sigma_i u_i v_i^\top
=A+\sum_{i=1}^{r}(t\sigma_i)u_i v_i^\top.
$$

关键一步是把全局标量 $t$ 换成每层各自的标量 $t_i\in[0,1]$：

$$
I(\{t_i\})=A+\sum_{i=1}^{r}t_i\sigma_i u_i v_i^\top.
$$

这就是逐层叠加的一般形式。它有两个自然的端点：

$$
t_i=0\ \forall i\ \Longrightarrow\ I=A,
\qquad
t_i=1\ \forall i\ \Longrightarrow\ I=A+D=B.
$$

为了得到“从细节到大框架”的过渡，可以让 $t_i$ 按照 $\sigma_i$ 从小到大的顺序依次从 $0$ 变为 $1$。因为 $\sigma_i$ 越小，$\sigma_i u_i v_i^\top$ 携带的细节越微弱；$\sigma_i$ 越大，贡献的越是大尺度骨架。

> 当所有 $t_i=t$ 时，上式退化为 $A+tD$。逐层控制只是在线性插值的基础上，重新安排了各层的到达时间。

## 四、大矩阵：随机化 SVD 与幂迭代

完整 SVD 的复杂度是

$$
O\!\left(mn\min(m,n)\right).
$$

对于 $500\times 500$ 的图像，单通道就需要约 $1.25\times 10^8$ 次浮点运算；三个通道再加上 Jacobi 迭代，耗时很容易达到数秒。而我们通常只需要前 $K$ 个奇异对，且 $K\ll\min(m,n)$。

随机化 SVD（Halko–Martinsson–Tropp）用随机投影把大矩阵压缩成小矩阵，再对小矩阵做精确 SVD。令

$$
L=\min(K+p,m,n),
$$

其中 $p$ 是过采样量，通常取 $10$ 左右。算法可以完整写成

$$
\begin{aligned}
\Omega &\in \mathbb{R}^{n\times L},\\
Y^{(0)} &= D\Omega,\\
Y^{(j+1)} &= D\left(D^\top Y^{(j)}\right),
&& j=0,\ldots,q-1,\\
Y^{(q)} &= QR,
&& Q^\top Q=I_L,\\
C &= Q^\top D,\\
C &= U_B\Sigma V^\top,\\
D &\approx Q U_B\Sigma V^\top,\\
U_K &= \left(Q U_B\right)_{:,1:K},\qquad
V_K=V_{:,1:K},\qquad
\Sigma_K=\Sigma_{1:K}.
\end{aligned}
$$

复杂度从 $O(mn\min(m,n))$ 降为 $O(mnL)$。当 $L=60$、$\min(m,n)=500$ 时，理论计算量大约减少一个数量级。

其中 $Y^{(j+1)}=D(D^\top Y^{(j)})$ 就是幂迭代。如果 $D$ 的奇异值衰减不够快，随机投影可能漏掉较小分量；幂迭代会把大奇异值对应的方向放大，把较小方向压下去，使投影更集中到重要的子空间中。通常取 $q=1$ 已经足够。

## 五、RGB 三通道：分别分解，同步叠加

彩色图像是三个通道的叠加。对每个通道

$$
c\in\{R,G,B\},
$$

分别定义差值矩阵

$$
D_c=B_c-A_c
$$

并做 SVD：

$$
D_c=U_c\Sigma_c V_c^\top
=\sum_{i=1}^{K}\sigma_i^{(c)}u_i^{(c)}\left(v_i^{(c)}\right)^\top+R_c,
$$

其中 $R_c$ 是被截断的尾部。为了按“细节 $\to$ 框架”的顺序播放，把每个通道的分量反向排列：

$$
\widetilde{\sigma}_i^{(c)}=\sigma_{K+1-i}^{(c)},\qquad
\widetilde{u}_i^{(c)}=u_{K+1-i}^{(c)},\qquad
\widetilde{v}_i^{(c)}=v_{K+1-i}^{(c)}.
$$

定义第 $i$ 层在第 $c$ 个通道中的秩 $1$ 增量为

$$
\Delta_i^{(c)}
=\widetilde{\sigma}_i^{(c)}
\widetilde{u}_i^{(c)}
\left(\widetilde{v}_i^{(c)}\right)^\top.
$$

三个通道分别计算，但使用同一个层号 $i$ 同步叠加：

$$
\begin{aligned}
I_c^{[0]}&=A_c,\\
I_c^{[i+1]}
&=\operatorname{clip}\!\left(
I_c^{[i]}+\Delta_i^{(c)},\,
0,\,255
\right),\\
&\hspace{4.5em} c\in\{R,G,B\},\quad i=0,\ldots,K-1.
\end{aligned}
$$

不同通道的奇异值排序可能不同，但层号 $i$ 始终同步。这样既能保持各通道自己的主成分顺序，又能让色彩过渡协调，不会出现某一颜色先完成、另一颜色明显滞后的问题。

## 六、线扫描：把“加一层”拆成“扫一层”

逐层叠加的本质是一次矩阵加法。设第 $i$ 层的秩 $1$ 矩阵为

$$
L_i=\sigma_i u_i v_i^\top\in\mathbb{R}^{G\times G}.
$$

它的第 $j$ 列和第 $r$ 行分别是

$$
(L_i)_{:,j}=\sigma_i u_i v_i[j],
\qquad
(L_i)_{r,:}=\sigma_i u_i[r]v_i^\top.
$$

因此，一整层的加法可以按列或按行拆开：

- 左到右：逐列加上 $\sigma_i u_i v_i[j]$；
- 右到左：按 $j=G-1,\ldots,0$ 逐列相加；
- 上到下：逐行加上 $\sigma_i u_i[r]v_i^\top$；
- 下到上：按 $r=G-1,\ldots,0$ 逐行相加。

设扫描步数为 $S$，每个批次包含

$$
b=\left\lceil\frac{G}{S}\right\rceil
$$

行或列，并定义批次索引集合

$$
\mathcal{R}(p)=\{r:p\le r<\min(p+b,G)\},\qquad
\mathcal{C}(p)=\{c:p\le c<\min(p+b,G)\}.
$$

令扫描方向按层号循环：

$$
d=i\bmod 4.
$$

则每一批的更新可以写为

$$
\begin{aligned}
d=0:&\qquad
I_{\mathcal{R}(p),:}\leftarrow
I_{\mathcal{R}(p),:}+(L_i)_{\mathcal{R}(p),:},\\
d=1:&\qquad
I_{:,\mathcal{C}(p)}\leftarrow
I_{:,\mathcal{C}(p)}+(L_i)_{:,\mathcal{C}(p)},\\
d=2:&\qquad
I_{:,G-1-\mathcal{C}(p)}\leftarrow
I_{:,G-1-\mathcal{C}(p)}
+(L_i)_{:,G-1-\mathcal{C}(p)},\\
d=3:&\qquad
I_{G-1-\mathcal{R}(p),:}\leftarrow
I_{G-1-\mathcal{R}(p),:}
+(L_i)_{G-1-\mathcal{R}(p),:}.
\end{aligned}
$$

当 $p$ 遍历整个网格后，所有批次之和恰好等于完整矩阵 $L_i$。扫描没有改变数学结果，只改变了各列或各行“到达”的时间，因此微弱的 $\sigma_i$ 层也能被眼睛看到。

## 七、完整流程

设网格大小为 $G=80$，每张图采样为

$$
A,B\in\mathbb{R}^{G\times G\times 3},
$$

秩为 $K=64$，扫描步数为 $S=8$。对每一对相邻图像 $(A,B)$，整个变换由下面的方程组给出：

$$
\begin{aligned}
D_c&=B_c-A_c,
&& c\in\{R,G,B\},\\
\left(U_c,\Sigma_c,V_c\right)
&=\operatorname{rSVD}_K(D_c),\\
\widetilde{\sigma}_{c,i}
&=\Sigma_c[K+1-i],\\
\Delta_{c,i}
&=\widetilde{\sigma}_{c,i}\,
\widetilde{u}_{c,i}\,
\widetilde{v}_{c,i}^{\top},\\
I_c^{[0]}&=A_c,\\
I_c^{[i+1]}
&=\operatorname{clip}\!\left(
I_c^{[i]}+\mathcal{S}_{i\bmod 4}\!\left(\Delta_{c,i}\right),
0,\,255\right),\\
&& i=0,\ldots,K-1.
\end{aligned}
$$

其中 $\mathcal{S}_d$ 表示方向 $d$ 的分批扫描算子：

$$
\mathcal{S}_0:\text{上到下},\qquad
\mathcal{S}_1:\text{左到右},\qquad
\mathcal{S}_2:\text{右到左},\qquad
\mathcal{S}_3:\text{下到上}.
$$

当全部 $K$ 层完成时，

$$
I^{[K]}\approx B,
$$

随后切换到下一对图像。动画不是在两个完整画面之间做一次线性淡化，而是在奇异值分解后的秩 $1$ 分量上逐层、逐扫描批次地重组画面。

## 结语

这条链路的每一环都对应一个数学动作：

| 环节 | 数学表达 |
| --- | --- |
| 标量插值 | $f(t)=t(B-A)$，且 $f(0)=0,\ f(1)=B-A$ |
| 矩阵化 | $I=A+\sum_i t_i\sigma_i u_i v_i^\top$ |
| 大矩阵加速 | 随机投影、幂迭代与小矩阵 SVD，复杂度 $O(mnL)$ |
| 彩色图像 | 三通道各自分解，按层号 $i$ 同步叠加 |
| 扫描效果 | 秩 $1$ 矩阵按行或列分批累加 |

从全局标量 $t$ 到每层标量 $t_i$，从一次性矩阵加法到按行、按列扫描，本质上都是同一个加法在不同粒度上的重排。SVD 提供了“层”的分解，随机化 SVD 让大矩阵上的层分解变得可行，而扫描则让这些层在时间上变得可见。
