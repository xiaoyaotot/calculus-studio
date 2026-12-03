# Chapter 5 Linear Transformations / 线性变换

[Course outline / 课程目录](../outline.md)

Differentiation of polynomials and multiplication by a matrix both preserve linear combinations. This chapter uses that property to determine a linear map from its values on a basis. The kernel and image describe its solutions and attainable outputs. An ordered basis in each space then gives a matrix representation of the same map.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

多项式求导与矩阵乘向量都保持线性组合。本章利用这一性质，由一组基的像确定整个线性映射，再用核与像描述方程的解及可达到的输出。分别在定义域和陪域中选定有序基，即可用矩阵表示同一个映射。

</details>

## Topics / 本章知识点

- **5.1 Definition and Examples / 线性变换的定义与例子**
  - [Linear maps, additivity, and homogeneity / 线性映射、可加性与齐次性](#la-linear-map)
  - [Determination of a linear map by its values on a basis / 由基向量的像确定线性映射](#la-basis-images)
- **5.2 The Image and Kernel / 像与核**
  - [The kernel and image of a linear map / 线性映射的核与像](#la-kernel-image)
  - [Kernel and image criteria for injectivity and surjectivity / 用核与像判定线性映射的单射性与满射性](#la-injective-surjective)
- **5.3 Matrix Representation of Linear Transformations / 线性变换的矩阵表示**
  - [The matrix of a linear map relative to ordered bases / 线性映射在给定有序基下的矩阵](#la-map-matrix)
  - [Matrices of composite maps and changes of basis / 线性映射复合与换基的矩阵公式](#la-composition-matrix)
- **5.4 Similar Matrices / 相似矩阵**
  - [Matrix similarity and change of basis for a linear operator / 矩阵相似与线性算子的换基](#la-similarity)

<a id="section-5-1"></a>

## 5.1 Definition and Examples / 线性变换的定义与例子

<a id="la-linear-map"></a>

#### Linear maps, additivity, and homogeneity / 线性映射、可加性与齐次性

<!-- site:lesson {"id":"la-linear-map","status":"deep","phase":1,"prerequisites":["la-vector-space","la-matrix-arithmetic"],"aliases":["Test whether a rule is linear","检验映射是否线性"]} -->

<!-- site:block why -->

##### Motivation

A circuit model doubles each input and then adds a fixed bias. Which part respects superposition? Test what happens to zero and to sums.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

电路模型先把输入加倍，再加固定偏置。哪一步符合叠加性？先试零输入，再试两个输入的和。

</details>

<!-- site:block rule -->

##### Definitions and notation

A map $T:V\to W$ is linear when $T(au+bv)=aT(u)+bT(v)$ for all input vectors and all scalars. This combines additivity and homogeneity. It implies $T(0)=0$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定义与记号**

若对所有输入向量与标量都有 $T(au+bv)=aT(u)+bT(v)$，便称 $T:V\to W$ 为线性映射。该式合并了可加性与齐次性，也推出 $T(0)=0$。

</details>

<!-- site:block steps -->

##### Worked example

Take $T(x,y)=(x+2y,y)$. Substituting a combination distributes both coordinates, giving $T(au+bv)=aT(u)+bT(v)$. In contrast the rule $S(x,y)=T(x,y)+(1,0)$ sends zero to $(1,0)$ and fails the zero-input test.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

取 $T(x,y)=(x+2y,y)$。将线性组合代入，两个坐标的运算都可分配，故 $T(au+bv)=aT(u)+bT(v)$。再看带偏置的 $S(x,y)=T(x,y)+(1,0)$，它将零送至 $(1,0)$，立即可知不满足线性条件。

</details>

<!-- site:block boundary -->

##### Scope and cautions

Passing the zero-input test alone cannot establish linearity. To disprove a claim you need only one counterexample, whereas a proof must cover arbitrary inputs and scalars.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

零输入检验只能排除一部分非线性规则。否定线性只需一个反例，证明线性则要覆盖任意输入与标量。

</details>

<!-- site:block check -->

##### Self-check

Is $F(x)=x^2$ from $\mathbb R$ to itself linear? Use a nonzero input.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

从 $\mathbb R$ 到自身的 $F(x)=x^2$ 是否线性？用一个非零输入判断。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

A linear map must commute with every scalar multiple, so one scalar and one input suffice for a counterexample.

**Solution**

$F(2\cdot1)=(2\cdot1)^2=4,\qquad 2F(1)=2\cdot1^2=2.$

Take $x=1$. Then $F(2x)=4$ but $2F(x)=2$. The scalar rule fails.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

线性要求任意标量都能移到映射外；选择一个倍数和一个输入即可检验。

**解答**

$F(2\cdot1)=(2\cdot1)^2=4,\qquad 2F(1)=2\cdot1^2=2.$

取 $x=1$，则 $F(2x)=4$，而 $2F(x)=2$。数乘所需的等式不成立。

</details>

</details>

<a id="la-basis-images"></a>

#### Determination of a linear map by its values on a basis / 由基向量的像确定线性映射

<!-- site:lesson {"id":"la-basis-images","status":"deep","phase":1,"prerequisites":["la-linear-map","la-basis"],"aliases":["Specify a linear map by its action on a basis","用基的像确定整个映射"]} -->

<!-- site:block why -->

##### Motivation

If you know the output for just two input vectors in the plane, when can you predict the output for every input?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

只知道平面中两个输入的输出，什么情况下能预测任意输入的输出？

</details>

<!-- site:block rule -->

##### Concepts and results

For a basis $(b_1,\ldots,b_n)$, assigning arbitrary outputs $w_1,\ldots,w_n$ determines exactly one linear map, via $T(\sum_i c_i b_i)=\sum_i c_iw_i$. Unique basis coordinates make this well-defined.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

对基 $(b_1,\ldots,b_n)$，任取输出 $w_1,\ldots,w_n$，通过 $T(\sum_i c_i b_i)=\sum_i c_iw_i$ 唯一确定一个线性映射。基坐标唯一，因此定义不会因表示方式改变而矛盾。

</details>

<!-- site:block steps -->

##### Worked example

Let $T(1,1)=(2,0)$ and $T(1,-1)=(0,4)$. Since $(3,1)=2(1,1)+(1,-1)$, its image is $2(2,0)+(0,4)=(4,4)$. This uses the combination coefficients as weights on the images.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

设 $T(1,1)=(2,0)$、$T(1,-1)=(0,4)$。因为 $(3,1)=2(1,1)+(1,-1)$，故该点的像是 $2(2,0)+(0,4)=(4,4)$。输入向量使用的系数原样用来组合各像。

</details>

<!-- site:block boundary -->

##### Scope and cautions

When the inputs are dependent, their assigned images must satisfy the same relations. When they fail to span, outputs off their span are still free to choose.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

输入向量相关时，所指定的像也必须满足相同的相关关系。若输入向量未张成全空间，其张成范围外的像还有选择余地。

</details>

<!-- site:block check -->

##### Self-check

Could a linear map satisfy $T(1,0)=u$ and $T(2,0)=3u$ for a nonzero $u$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对非零 $u$，能有线性映射同时满足 $T(1,0)=u$、$T(2,0)=3u$ 吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

A linear map must preserve the proportionality already present between the inputs.

**Solution**

$(2,0)-2(1,0)=0\Rightarrow T(2,0)-2T(1,0)=T(0)=0.$

Linearity requires $T(2,0)=2T(1,0)=2u$. Equating this to $3u$ would force $u=0$, so the proposed outputs are incompatible.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

输入之间已有比例约束，线性映射必须保持这条关系。

**解答**

$(2,0)-2(1,0)=0\Rightarrow T(2,0)-2T(1,0)=T(0)=0.$

由线性须有 $T(2,0)=2T(1,0)=2u$。若又等于 $3u$，就迫使 $u=0$，与条件矛盾。

</details>

</details>


<a id="section-5-2"></a>

## 5.2 The Image and Kernel / 像与核

<a id="la-kernel-image"></a>

#### The kernel and image of a linear map / 线性映射的核与像

<!-- site:lesson {"id":"la-kernel-image","status":"deep","phase":1,"prerequisites":["la-linear-map","la-rank-nullity"],"aliases":["Compute image and kernel in their proper spaces","在定义域求核，在陪域求像"]} -->

<!-- site:block why -->

##### Motivation

What can a map produce, and what inputs are invisible to it? These questions live on opposite sides of the map.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

一个映射能产生哪些输出，又会把哪些输入完全消去？这两个问题分别应在哪个空间中寻找答案？

</details>

<!-- site:block rule -->

##### Kernel and image of a linear map

For a linear map $T:V\to W$, its kernel is $\ker T=\{v\in V:T(v)=0_W\}$ and its image is $\operatorname{im}T=\{T(v):v\in V\}$. The kernel is a subspace of $V$ because $T(au+bv)=0_W$ whenever $T(u)=T(v)=0_W$. The image is a subspace of $W$ because $aT(u)+bT(v)=T(au+bv)$. If $(b_1,\ldots,b_n)$ is a basis of $V$, these same linearity identities show that $T(b_1),\ldots,T(b_n)$ span the image. Some of these images may be dependent or zero.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**线性映射的核与像**

设 $T:V\to W$ 为线性映射。其核为 $\ker T=\{v\in V:T(v)=0_W\}$，像为 $\operatorname{im}T=\{T(v):v\in V\}$。若 $T(u)=T(v)=0_W$，则 $T(au+bv)=0_W$，所以核是 $V$ 的子空间。又因 $aT(u)+bT(v)=T(au+bv)$，像是 $W$ 的子空间。若 $(b_1,\ldots,b_n)$ 是 $V$ 的一组基，利用线性性展开任意 $T(v)$，可知 $T(b_1),\ldots,T(b_n)$ 张成像空间。这些像向量可能线性相关，也可能包含零向量。

</details>

<!-- site:block steps -->

##### Worked example

Consider $T:\mathbb R^3\to\mathbb R^2$ defined by $T(x,y,z)=(x+y,y+z)$. To find the kernel, set both outputs to zero. Then $x=-y$ and $z=-y$, so $(x,y,z)=y(-1,1,-1)$. To find the image, start with an arbitrary target $(a,b)$. The input $(a,0,b)$ maps to $(a,b)$, proving $\operatorname{im}T=\mathbb R^2$. The kernel has dimension $1$ and the image has dimension $2$. Their sum is $3$, the dimension of the domain.

**Compare the values.** The inputs (3, −1, 4), (2, 0, 3), and (1, 1, 2) all map to (2, 3).

<!-- site:visual
{"id":"la-visual-kernel-image","lessonId":"la-kernel-image","kind":"map-fibres","mountBlock":"steps","data":{"matrix":[[1,1,0],[0,1,1]],"target":[2,3],"particular":[2,0,3],"kernelDirection":[-1,1,-1],"parameters":[-1,0,1]},"behavior":"调节核方向参数，每步显示输入三元组及输出二元组；以两个不同面板表示定义域和陪域。","staticText":{"en":"The inputs (3, −1, 4), (2, 0, 3), and (1, 1, 2) all map to (2, 3).","zh":"输入 (3, −1, 4)、(2, 0, 3)、(1, 1, 2) 的输出均是 (2, 3)。"},"a11y":{"en":"The inputs (3, −1, 4), (2, 0, 3), and (1, 1, 2) all map to (2, 3).","zh":"输入 (3, −1, 4)、(2, 0, 3)、(1, 1, 2) 的输出均是 (2, 3)。"}}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

设 $T:\mathbb R^3\to\mathbb R^2$，$T(x,y,z)=(x+y,y+z)$。求核时令两个输出分量均为零，得到 $x=-y$、$z=-y$，所以 $(x,y,z)=y(-1,1,-1)$。求像时任取目标 $(a,b)$，代入可知 $T(a,0,b)=(a,b)$，故 $\operatorname{im}T=\mathbb R^2$。核的维数为 $1$，像的维数为 $2$，二者之和等于定义域维数 $3$。

**数值对照。** 输入 (3, −1, 4)、(2, 0, 3)、(1, 1, 2) 的输出均是 (2, 3)。

</details>

<!-- site:block boundary -->

##### Scope and cautions

The codomain is prescribed when defining the map. The image consists only of outputs actually attained and can be smaller.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

陪域在定义映射时指定，像只含实际可达到的输出，可能是陪域的真子空间。

</details>

<!-- site:block check -->

##### Self-check

For $T(p)=p'$ from $\mathcal P_2$ to $\mathcal P_2$, find its image and kernel.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

映射 $T(p)=p'$ 从 $\mathcal P_2$ 映到 $\mathcal P_2$，求像与核。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Differentiate to bound the degree in the image and construct a preimage for every target of degree at most one.

**Solution**

$$
q(t)=\alpha+\beta t\Rightarrow p(t)=\alpha t+\tfrac12\beta t^2,\quad T(p)=q;\qquad T(p)=0\Leftrightarrow b=c=0
$$

The derivative of $a+bt+ct^2$ is $b+2ct$. All linear and constant polynomials occur, so the image is $\mathcal P_1$. The kernel consists of constant polynomials, since $b=c=0$ is necessary and sufficient.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

求导直接描述像所能达到的次数，再反向构造任一一次多项式的原像。

**解答**

$$
q(t)=\alpha+\beta t\Rightarrow p(t)=\alpha t+\tfrac12\beta t^2,\quad T(p)=q;\qquad T(p)=0\Leftrightarrow b=c=0
$$

$a+bt+ct^2$ 的导数为 $b+2ct$。所有一次及常数多项式都可达到，故像为 $\mathcal P_1$。导数为零当且仅当 $b=c=0$，因此核是全体常数多项式。

</details>

</details>

<a id="la-injective-surjective"></a>

#### Kernel and image criteria for injectivity and surjectivity / 用核与像判定线性映射的单射性与满射性

<!-- site:lesson {"id":"la-injective-surjective","status":"deep","phase":1,"prerequisites":["la-kernel-image","la-homogeneous"],"aliases":["Connect uniqueness to the kernel and existence to the image","用核判断唯一性，用像判断存在性"]} -->

<!-- site:block why -->

##### Motivation

If you see one output, can you infer its input uniquely? If you request any output, can you produce it? These ask for different properties.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

拿到一个输出，能唯一推回输入吗？指定任意输出，总能找到对应的输入吗？

</details>

<!-- site:block rule -->

##### Criterion and hypotheses

A linear map is injective exactly when $\ker T=\{0\}$, since $T(u)=T(v)$ is equivalent to $u-v\in\ker T$. It is surjective exactly when its image is the entire codomain. For a reachable target, all preimages are a particular preimage plus the kernel.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**判据及其条件**

线性映射为单射当且仅当 $\ker T=\{0\}$，因为 $T(u)=T(v)$ 等价于 $u-v\in\ker T$。满射则要求像等于整个陪域。对可达目标，全部原像等于一个特定原像加上核。

</details>

<!-- site:block steps -->

##### Worked example

Projection $T(x,y)=(x,0)$, viewed as a map to $\mathbb R^2$, has kernel the vertical axis and image the horizontal axis. The target $(3,0)$ has all preimages $(3,t)$. The target $(3,1)$ is unreachable.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

投影 $T(x,y)=(x,0)$ 的陪域取 $\mathbb R^2$ 时，核是竖轴，像是横轴。$(3,0)$ 的所有原像是 $(3,t)$，而 $(3,1)$ 没有原像。

</details>

<!-- site:block boundary -->

##### Scope and cautions

Changing the stated codomain to the image can make a map surjective while its formula and kernel stay the same. In equal finite dimensions, injectivity and surjectivity are equivalent by rank–nullity.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

将指定陪域缩为像空间，可能使映射变成满射，而公式与核都相同。当定义域与陪域的有限维数相等时，由秩–零化度定理可知单射、满射等价。

</details>

<!-- site:block check -->

##### Self-check

Is $S(x,y)=(x,y,0)$ as a map into $\mathbb R^3$ injective, surjective, both, or neither?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

映到 $\mathbb R^3$ 的 $S(x,y)=(x,y,0)$，单射与满射分别成立吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Test equality of inputs from equal outputs, then test whether every target is attained.

**Solution**

$$
S(a,b)=S(c,d)\Rightarrow a=c,\ b=d;\qquad (0,0,1)\notin\{(x,y,0):x,y\in\mathbb R\}
$$

It is injective because the output recovers both input coordinates. Its image is the plane $z=0$, so surjectivity onto the stated three-dimensional codomain fails.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

分别检查相同输出是否迫使输入相同，以及是否每个指定目标都可达到。

**解答**

$$
S(a,b)=S(c,d)\Rightarrow a=c,\ b=d;\qquad (0,0,1)\notin\{(x,y,0):x,y\in\mathbb R\}
$$

从输出可恢复两个输入分量，故是单射。其像是平面 $z=0$，达不到指定三维陪域中的全部目标，因此不是满射。

</details>

</details>


<a id="section-5-3"></a>

## 5.3 Matrix Representation of Linear Transformations / 线性变换的矩阵表示

<a id="la-map-matrix"></a>

#### The matrix of a linear map relative to ordered bases / 线性映射在给定有序基下的矩阵

<!-- site:lesson {"id":"la-map-matrix","status":"deep","phase":1,"prerequisites":["la-basis-images","la-basis-coordinates"],"aliases":["Write the matrix of a map in specified input and output bases","在指定的定义域基与陪域基下写矩阵"]} -->

<!-- site:block why -->

##### Motivation

What belongs in column two of the matrix of a derivative operator? First identify the second input basis element, then express its derivative in the output basis.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

写求导算子的矩阵时，第二列放什么？先找输入基的第二项，再把它的导数写成输出基下的坐标。

</details>

<!-- site:block rule -->

##### Matrix representation in ordered bases

Let $B=(b_1,\ldots,b_n)$ and $C=(c_1,\ldots,c_m)$ be ordered bases of the domain and codomain of a linear map $T:V\to W$. For $v=\sum_j x_j b_j$, linearity gives $T(v)=\sum_j x_jT(b_j)$. Taking $C$-coordinates on both sides yields $[T(v)]_C=\sum_j x_j[T(b_j)]_C$. Thus the matrix $[T]_{C\leftarrow B}$ has size $m\times n$, its $j$th column is $[T(b_j)]_C$, and $[T(v)]_C=[T]_{C\leftarrow B}[v]_B$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**有序基下的矩阵表示**

设线性映射 $T:V\to W$ 的定义域与陪域分别有有序基 $B=(b_1,\ldots,b_n)$ 和 $C=(c_1,\ldots,c_m)$。把 $v$ 展开成 $\sum_j x_jb_j$，由线性性得到 $T(v)=\sum_j x_jT(b_j)$。两边同取 $C$ 下的坐标，即得 $[T(v)]_C=\sum_j x_j[T(b_j)]_C$。因此表示矩阵 $[T]_{C\leftarrow B}$ 的大小为 $m\times n$，第 $j$ 列为 $[T(b_j)]_C$，且 $[T(v)]_C=[T]_{C\leftarrow B}[v]_B$。

</details>

<!-- site:block steps -->

##### Worked example

For $D:\mathcal P_2\to\mathcal P_1$, use bases $B=(1,t,t^2)$, $C=(1,t)$. The images are $0,1,2t$, so $[D]_{C\leftarrow B}=\begin{pmatrix}0&1&0\\0&0&2\end{pmatrix}$. Applied to $(2,3,-1)^T$ it yields $(3,-2)^T$, representing $3-2t$.

$$
\begin{aligned}2+3t-t^2&\ \xrightarrow{D}\ 3-2t,\\\begin{pmatrix}0&1&0\\0&0&2\end{pmatrix}\begin{pmatrix}2\\3\\-1\end{pmatrix}&=\begin{pmatrix}3\\-2\end{pmatrix}.\end{aligned}
$$

**Compare the values.** The input t² gives column (0, 2) in the ordered basis (1, t) and (2, 0) in (t, 1).

<!-- site:visual
{"id":"la-visual-map-matrix","lessonId":"la-map-matrix","kind":"basis-image-columns","mountBlock":"steps","data":{"domain":["1","t","t²"],"codomain":["1","t"],"matrix":[[0,1,0],[0,0,2]],"sample":[2,3,-1],"output":[3,-2]},"behavior":"选择输入基元素，显示其导数、输出坐标及矩阵对应列；交换输出基顺序时只交换矩阵两行。","staticText":{"en":"The input t² gives column (0, 2) in the ordered basis (1, t) and (2, 0) in (t, 1).","zh":"输入 t² 在输出基 (1, t) 中对应列 (0, 2)，在 (t, 1) 中对应列 (2, 0)。"},"a11y":{"en":"The input t² gives column (0, 2) in the ordered basis (1, t) and (2, 0) in (t, 1).","zh":"输入 t² 在输出基 (1, t) 中对应列 (0, 2)，在 (t, 1) 中对应列 (2, 0)。"}}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对求导映射 $D:\mathcal P_2\to\mathcal P_1$，取基 $B=(1,t,t^2)$、$C=(1,t)$。各像为 $0,1,2t$，故 $[D]_{C\leftarrow B}=\begin{pmatrix}0&1&0\\0&0&2\end{pmatrix}$。作用于 $(2,3,-1)^T$，得到 $(3,-2)^T$，对应多项式 $3-2t$。

$$
\begin{aligned}2+3t-t^2&\ \xrightarrow{D}\ 3-2t,\\\begin{pmatrix}0&1&0\\0&0&2\end{pmatrix}\begin{pmatrix}2\\3\\-1\end{pmatrix}&=\begin{pmatrix}3\\-2\end{pmatrix}.\end{aligned}
$$

**数值对照。** 输入 t² 在输出基 (1, t) 中对应列 (0, 2)，在 (t, 1) 中对应列 (2, 0)。

</details>

<!-- site:block boundary -->

##### Scope and cautions

The matrix represents both the map and the chosen bases. The first column is an output coordinate list even when the input and output spaces consist of different mathematical objects.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

矩阵取决于映射和两组基。即使输入、输出是不同类型的数学对象，每一列仍然都要写成输出基下的坐标列。

</details>

<!-- site:block check -->

##### Self-check

Replace the output basis in the derivative example by $(t,1)$. What is the new matrix?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

将求导例子中的输出基换为 $(t,1)$，新矩阵是什么？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Differentiate each domain basis vector and write its coordinates in the new ordered output basis.

**Solution**

$$
\begin{gathered}
D(1)=0,\ D(t)=1,\ D(t^2)=2t,\\
[0]_{(t,1)}=\binom00,\ [1]_{(t,1)}=\binom01,\ [2t]_{(t,1)}=\binom20
\end{gathered}
$$

The image elements are unchanged, but the two output coordinates exchange positions. The new matrix is $\begin{pmatrix}0&0&2\\0&1&0\end{pmatrix}$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

逐个求输入基向量的像，再按新输出基的次序读出每一列。

**解答**

$$
\begin{gathered}
D(1)=0,\ D(t)=1,\ D(t^2)=2t,\\
[0]_{(t,1)}=\binom00,\ [1]_{(t,1)}=\binom01,\ [2t]_{(t,1)}=\binom20
\end{gathered}
$$

各像元素相同，但两个输出坐标前后交换。新矩阵为 $\begin{pmatrix}0&0&2\\0&1&0\end{pmatrix}$。

</details>

</details>

<a id="la-composition-matrix"></a>

#### Matrices of composite maps and changes of basis / 线性映射复合与换基的矩阵公式

<!-- site:lesson {"id":"la-composition-matrix","status":"deep","phase":1,"prerequisites":["la-map-matrix","la-change-general","la-matrix-laws"],"aliases":["Compose maps and change rectangular coordinates","复合映射以及长方形矩阵的换基"]} -->

<!-- site:block why -->

##### Motivation

If one map outputs polynomial coefficients in a particular basis, can you feed those numbers directly to any matrix for the next map?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

一个映射输出某组基下的多项式系数，这串数可以直接交给下一个映射的任意矩阵吗？

</details>

<!-- site:block rule -->

##### Concepts and results

For matching intermediate basis $C$, $[S\circ T]_{D\leftarrow B}=[S]_{D\leftarrow C}[T]_{C\leftarrow B}$. With new input basis $B'$ and output basis $C'$, the matrix becomes $P_{C'\leftarrow C}[T]_{C\leftarrow B}P_{B\leftarrow B'}$. Follow the coordinate arrows from right to left.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

中间基 $C$ 匹配时，有 $[S\circ T]_{D\leftarrow B}=[S]_{D\leftarrow C}[T]_{C\leftarrow B}$。若输入、输出分别改用 $B'$ 与 $C'$，新矩阵为 $P_{C'\leftarrow C}[T]_{C\leftarrow B}P_{B\leftarrow B'}$。从右往左读，每个因子的输出基都要和下一步的输入基一致。

</details>

<!-- site:block steps -->

##### Worked example

Differentiate $p=a+bt+ct^2$ and evaluate the derivative at $t=1$. In standard polynomial bases the evaluation row is $[1\ 1]$. Multiplying it by the derivative matrix gives $[0\ 1\ 2]$. Acting on $(a,b,c)^T$ yields $b+2c$, as direct differentiation does.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $p=a+bt+ct^2$ 先求导，再在 $t=1$ 求值。标准多项式基下，求值映射的行矩阵为 $[1\ 1]$。乘上求导矩阵得 $[0\ 1\ 2]$，它作用于 $(a,b,c)^T$ 得 $b+2c$，与直接求导再代入相符。

</details>

<!-- site:block boundary -->

##### Scope and cautions

For different intermediate bases, insert the conversion matrix between the factors. Agreement of dimensions alone cannot detect a mismatched coordinate system.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

中间基若不同，须在两因子之间插入换基矩阵。仅仅尺寸匹配不能发现坐标系错配。

</details>

<!-- site:block check -->

##### Self-check

Keeping the same derivative matrix, what row represents evaluation of the derivative at $t=0$ after composition?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

保持求导矩阵不变，求导后改为在 $t=0$ 处求值，复合映射对应什么行矩阵？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Compose differentiation followed by evaluation, and verify on a general polynomial.

**Solution**

$$
p(t)=a+bt+ct^2\Rightarrow p'(0)=(b+2ct)|_{t=0}=b,\qquad [0\ 1\ 0](a,b,c)^T=b
$$

Evaluation on the basis $(1,t)$ is $[1\ 0]$. The matrix product therefore selects the first derivative-matrix row, $[0\ 1\ 0]$, which extracts $b$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

按“先求导、再取值”的次序组合，在多项式一般式上验证。

**解答**

$$
p(t)=a+bt+ct^2\Rightarrow p'(0)=(b+2ct)|_{t=0}=b,\qquad [0\ 1\ 0](a,b,c)^T=b
$$

在基 $(1,t)$ 下求值用 $[1\ 0]$。乘积选中求导矩阵第一行 $[0\ 1\ 0]$，恰好取出系数 $b$。

</details>

</details>


<a id="section-5-4"></a>

## 5.4 Similar Matrices / 相似矩阵

<a id="la-similarity"></a>

#### Matrix similarity and change of basis for a linear operator / 矩阵相似与线性算子的换基

<!-- site:lesson {"id":"la-similarity","status":"deep","phase":1,"prerequisites":["la-composition-matrix","la-change-plane"],"aliases":["Recognize two matrices for the same operator","识别同一算子在不同基下的矩阵"]} -->

<!-- site:block why -->

##### Motivation

The same transformation looks diagonal in one basis and mixed in another. How must the two matrices be related?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

同一变换在一组基下是对角的，在另一组基下分量却会混合。两个矩阵必须满足什么关系？

</details>

<!-- site:block rule -->

##### Concepts and results

For an operator on one finite-dimensional space, let $A$ and $B$ represent it in the old and new bases. If $P$ converts new coordinates to old, then $B=P^{-1}AP$. Such matrices are similar. Equivalently $AP=PB$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

对同一有限维空间上的算子，设 $A$、$B$ 分别为旧基、新基下的表示。若 $P$ 将新坐标变为旧坐标，则 $B=P^{-1}AP$。这称为相似关系，也可写成 $AP=PB$。

</details>

<!-- site:block steps -->

##### Worked example

Let $A=\operatorname{diag}(2,3)$ and take the new basis $((1,0),(1,1))$ relative to the standard one. Then $P=\begin{pmatrix}1&1\\0&1\end{pmatrix}$. The images have new coordinates $(2,0)$ and $(-1,3)$, so $B=\begin{pmatrix}2&-1\\0&3\end{pmatrix}$. For instance the second image in standard coordinates is $(2,3)$.

$$
\begin{pmatrix}2&0\\0&3\end{pmatrix}\begin{pmatrix}1&1\\0&1\end{pmatrix}=\begin{pmatrix}2&2\\0&3\end{pmatrix}=\begin{pmatrix}1&1\\0&1\end{pmatrix}\begin{pmatrix}2&-1\\0&3\end{pmatrix}
$$

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

令 $A=\operatorname{diag}(2,3)$，新基相对标准基为 $((1,0),(1,1))$，则 $P=\begin{pmatrix}1&1\\0&1\end{pmatrix}$。两个基向量的像在新基下坐标为 $(2,0)$、$(-1,3)$，故 $B=\begin{pmatrix}2&-1\\0&3\end{pmatrix}$。例如第二个像的标准坐标实际是 $(2,3)$。

$$
\begin{pmatrix}2&0\\0&3\end{pmatrix}\begin{pmatrix}1&1\\0&1\end{pmatrix}=\begin{pmatrix}2&2\\0&3\end{pmatrix}=\begin{pmatrix}1&1\\0&1\end{pmatrix}\begin{pmatrix}2&-1\\0&3\end{pmatrix}
$$

</details>

<!-- site:block proof -->

##### Justification

Convert the new input to old coordinates with $P$, apply $A$, and convert the result back with $P^{-1}$. This three-step path determines the placement of the inverse.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**论证**

用 $P$ 把新输入坐标转到旧基，再施加 $A$，最后用 $P^{-1}$ 转回。这样逐步追踪即可确定逆矩阵应放在哪一侧。

</details>

<!-- site:block boundary -->

##### Scope and cautions

Row equivalence records reversible changes to equations. Similarity requires an inverse change on the other side and describes one operator in two bases.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

行等价来自方程的可逆行变换。相似要求另一侧同时施加逆变换，描述同一算子在两组基中的表示。

</details>

<!-- site:block check -->

##### Self-check

Could $I_2$ be similar to the shear $\begin{pmatrix}1&1\\0&1\end{pmatrix}$? Both have determinant one.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

$I_2$ 是否可能与错切矩阵 $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ 相似？两者的行列式均为一。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

The identity fixes every vector in every basis; compute its entire similarity class directly.

**Solution**

$$
P^{-1}I_2P=P^{-1}P=I_2,\qquad \begin{pmatrix}1&1\\0&1\end{pmatrix}\binom01=\binom11\ne\binom01
$$

For every invertible $P$, $P^{-1}I_2P=I_2$. Thus the identity is similar only to itself. A matching determinant by itself cannot establish similarity.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

单位映射在每组基下都固定每个向量，可直接计算它的所有相似矩阵。

**解答**

$$
P^{-1}I_2P=P^{-1}P=I_2,\qquad \begin{pmatrix}1&1\\0&1\end{pmatrix}\binom01=\binom11\ne\binom01
$$

对每个可逆 $P$ 都有 $P^{-1}I_2P=I_2$。因此单位阵只能与自身相似，单凭行列式相同不能判定相似。

</details>

</details>
