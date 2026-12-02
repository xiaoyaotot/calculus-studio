# Chapter 5 Linear Transformations / 线性变换

[Course outline / 课程目录](../outline.md)

A linear map can take an arrow to an arrow or a polynomial to its derivative. Its matrix depends on how you name the input and output coordinates.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

把箭头送到箭头、把多项式送到导数，都可以是线性映射。先理解映射本身，再追踪输入基与输出基怎样决定每一列。

</details>

## Topics / 本章知识点

- **5.1 Definition and Examples / 线性变换的定义与例子**
  - [Test whether a rule is linear / 检验映射是否线性](#la-linear-map)
  - [Specify a linear map by its action on a basis / 用基的像确定整个映射](#la-basis-images)
- **5.2 The Image and Kernel / 像与核**
  - [Compute image and kernel in their proper spaces / 在定义域求核，在陪域求像](#la-kernel-image)
  - [Connect uniqueness to the kernel and existence to the image / 用核判断唯一性，用像判断存在性](#la-injective-surjective)
- **5.3 Matrix Representation of Linear Transformations / 线性变换的矩阵表示**
  - [Write the matrix of a map in specified input and output bases / 在指定的定义域基与陪域基下写矩阵](#la-map-matrix)
  - [Compose maps and change rectangular coordinates / 复合映射以及长方形矩阵的换基](#la-composition-matrix)
- **5.4 Similar Matrices / 相似矩阵**
  - [Recognize two matrices for the same operator / 识别同一算子在不同基下的矩阵](#la-similarity)

<a id="section-5-1"></a>

## 5.1 Definition and Examples / 线性变换的定义与例子

<a id="la-linear-map"></a>

#### Test whether a rule is linear / 检验映射是否线性

<!-- site:lesson {"id":"la-linear-map","status":"deep","phase":1,"prerequisites":["la-vector-space","la-matrix-arithmetic"]} -->

<!-- site:block why -->

##### Start here

A circuit model doubles each input and then adds a fixed bias. Which part respects superposition? Test what happens to zero and to sums.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**从问题出发**

电路模型先把输入加倍，再加固定偏置。哪一步符合叠加性？先试零输入，再试两个输入的和。

</details>

<!-- site:block rule -->

##### Definition or rule

A map $T:V\to W$ is linear when $T(au+bv)=aT(u)+bT(v)$ for all input vectors and all scalars. This combines additivity and homogeneity. It implies $T(0)=0$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与条件**

若对所有输入向量与标量都有 $T(au+bv)=aT(u)+bT(v)$，便称 $T:V\to W$ 为线性映射。该式合并了可加性与齐次性，也推出 $T(0)=0$。

</details>

<!-- site:block steps -->

##### Worked example

Take $T(x,y)=(x+2y,y)$. Substituting a combination distributes both coordinates, giving $T(au+bv)=aT(u)+bT(v)$. In contrast the rule $S(x,y)=T(x,y)+(1,0)$ sends zero to $(1,0)$ and fails the zero-input test.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**跟着算一遍**

取 $T(x,y)=(x+2y,y)$。将线性组合代入，两个坐标的运算都可分配，故 $T(au+bv)=aT(u)+bT(v)$。再看带偏置的 $S(x,y)=T(x,y)+(1,0)$，它将零送至 $(1,0)$，立即可知不满足线性条件。

</details>

<!-- site:block boundary -->

##### Where the rule changes

Passing the zero-input test alone cannot establish linearity. To disprove a claim you need only one counterexample, whereas a proof must cover arbitrary inputs and scalars.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**边界与易错点**

零输入检验只能排除一部分非线性规则。否定线性只需一个反例，证明线性则要覆盖任意输入与标量。

</details>

<!-- site:block check -->

##### Check your understanding

Is $F(x)=x^2$ from $\mathbb R$ to itself linear? Use a nonzero input.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

从 $\mathbb R$ 到自身的 $F(x)=x^2$ 是否线性？用一个非零输入判断。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

Take $x=1$. Then $F(2x)=4$ but $2F(x)=2$. The scalar rule fails.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

取 $x=1$，则 $F(2x)=4$，而 $2F(x)=2$。数乘所需的等式不成立。

</details>

</details>

<a id="la-basis-images"></a>

#### Specify a linear map by its action on a basis / 用基的像确定整个映射

<!-- site:lesson {"id":"la-basis-images","status":"deep","phase":1,"prerequisites":["la-linear-map","la-basis"]} -->

<!-- site:block why -->

##### Start here

If you know the output for just two input vectors in the plane, when can you predict the output for every input?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**从问题出发**

只知道平面中两个输入的输出，什么情况下能预测任意输入的输出？

</details>

<!-- site:block rule -->

##### Definition or rule

For a basis $(b_1,\ldots,b_n)$, assigning arbitrary outputs $w_1,\ldots,w_n$ determines exactly one linear map, via $T(\sum_i c_i b_i)=\sum_i c_iw_i$. Unique basis coordinates make this well-defined.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与条件**

对基 $(b_1,\ldots,b_n)$，任取输出 $w_1,\ldots,w_n$，通过 $T(\sum_i c_i b_i)=\sum_i c_iw_i$ 唯一确定一个线性映射。基坐标唯一，因此定义不会因表示方式改变而矛盾。

</details>

<!-- site:block steps -->

##### Worked example

Let $T(1,1)=(2,0)$ and $T(1,-1)=(0,4)$. Since $(3,1)=2(1,1)+(1,-1)$, its image is $2(2,0)+(0,4)=(4,4)$. This uses the combination coefficients as weights on the images.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**跟着算一遍**

设 $T(1,1)=(2,0)$、$T(1,-1)=(0,4)$。因为 $(3,1)=2(1,1)+(1,-1)$，故该点的像是 $2(2,0)+(0,4)=(4,4)$。输入向量使用的系数原样用来组合各像。

</details>

<!-- site:block boundary -->

##### Where the rule changes

When the inputs are dependent, their assigned images must satisfy the same relations. When they fail to span, outputs off their span are still free to choose.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**边界与易错点**

输入向量相关时，所指定的像也必须满足相同的相关关系。若输入向量未张成全空间，其张成范围外的像还有选择余地。

</details>

<!-- site:block check -->

##### Check your understanding

Could a linear map satisfy $T(1,0)=u$ and $T(2,0)=3u$ for a nonzero $u$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对非零 $u$，能有线性映射同时满足 $T(1,0)=u$、$T(2,0)=3u$ 吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

Linearity requires $T(2,0)=2T(1,0)=2u$. Equating this to $3u$ would force $u=0$, so the proposed outputs are incompatible.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

由线性须有 $T(2,0)=2T(1,0)=2u$。若又等于 $3u$，就迫使 $u=0$，与条件矛盾。

</details>

</details>


<a id="section-5-2"></a>

## 5.2 The Image and Kernel / 像与核

<a id="la-kernel-image"></a>

#### Compute image and kernel in their proper spaces / 在定义域求核，在陪域求像

<!-- site:lesson {"id":"la-kernel-image","status":"deep","phase":1,"prerequisites":["la-linear-map","la-rank-nullity"]} -->

<!-- site:block why -->

##### Start here

What can a map produce, and what inputs are invisible to it? These questions live on opposite sides of the map.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**从问题出发**

一个映射能产生哪些输出，又会把哪些输入完全消去？这两个问题分别应在哪个空间中寻找答案？

</details>

<!-- site:block rule -->

##### Definition or rule

For $T:V\to W$, the kernel is $\ker T=\{v:T(v)=0\}\subseteq V$ and the image is $\operatorname{im} T=\{T(v):v\in V\}\subseteq W$. Both are subspaces for a linear map. Images of a domain basis span the image.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与条件**

对 $T:V\to W$，核为 $\ker T=\{v:T(v)=0\}\subseteq V$，像为 $\operatorname{im} T=\{T(v):v\in V\}\subseteq W$。线性映射的核与像都是子空间。定义域任意一组基的像张成整个像空间。

</details>

<!-- site:block steps -->

##### Worked example

Let $T(x,y,z)=(x+y,y+z)$. To find the kernel, solve $x=-y$ and $z=-y$, giving $\operatorname{span}((-1,1,-1))$. To reach any output $(a,b)$, use input $(a,0,b)$. Hence the image is $\mathbb R^2$ and $1+2=3$ checks rank–nullity.

**Compare the values.** The inputs (3, −1, 4), (2, 0, 3), and (1, 1, 2) all map to (2, 3).

<!-- site:visual
{"id":"la-visual-kernel-image","lessonId":"la-kernel-image","kind":"map-fibres","mountBlock":"steps","data":{"matrix":[[1,1,0],[0,1,1]],"target":[2,3],"particular":[2,0,3],"kernelDirection":[-1,1,-1],"parameters":[-1,0,1]},"behavior":"调节核方向参数，每步显示输入三元组及输出二元组；以两个不同面板表示定义域和陪域。","staticText":{"en":"The inputs (3, −1, 4), (2, 0, 3), and (1, 1, 2) all map to (2, 3).","zh":"输入 (3, −1, 4)、(2, 0, 3)、(1, 1, 2) 的输出均是 (2, 3)。"},"a11y":{"en":"The inputs (3, −1, 4), (2, 0, 3), and (1, 1, 2) all map to (2, 3).","zh":"输入 (3, −1, 4)、(2, 0, 3)、(1, 1, 2) 的输出均是 (2, 3)。"}}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**跟着算一遍**

设 $T(x,y,z)=(x+y,y+z)$。求核需解 $x=-y$、$z=-y$，得 $\operatorname{span}((-1,1,-1))$。任给输出 $(a,b)$，取输入 $(a,0,b)$ 即可达到。故像为 $\mathbb R^2$，$1+2=3$ 也验证了秩–零化度关系。

**数值对照。** 输入 (3, −1, 4)、(2, 0, 3)、(1, 1, 2) 的输出均是 (2, 3)。

</details>

<!-- site:block boundary -->

##### Where the rule changes

The codomain is prescribed when defining the map. The image consists only of outputs actually attained and can be smaller.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**边界与易错点**

陪域在定义映射时指定，像只含实际可达到的输出，可能是陪域的真子空间。

</details>

<!-- site:block check -->

##### Check your understanding

For $T(p)=p'$ from $\mathcal P_2$ to $\mathcal P_2$, find its image and kernel.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

映射 $T(p)=p'$ 从 $\mathcal P_2$ 映到 $\mathcal P_2$，求像与核。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

The derivative of $a+bt+ct^2$ is $b+2ct$. All linear and constant polynomials occur, so the image is $\mathcal P_1$. The kernel consists of constant polynomials, since $b=c=0$ is necessary and sufficient.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

$a+bt+ct^2$ 的导数为 $b+2ct$。所有一次及常数多项式都可达到，故像为 $\mathcal P_1$。导数为零当且仅当 $b=c=0$，因此核是全体常数多项式。

</details>

</details>

<a id="la-injective-surjective"></a>

#### Connect uniqueness to the kernel and existence to the image / 用核判断唯一性，用像判断存在性

<!-- site:lesson {"id":"la-injective-surjective","status":"deep","phase":1,"prerequisites":["la-kernel-image","la-homogeneous"]} -->

<!-- site:block why -->

##### Start here

If you see one output, can you infer its input uniquely? If you request any output, can you produce it? These ask for different properties.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**从问题出发**

拿到一个输出，能唯一推回输入吗？指定任意输出，总能找到对应的输入吗？

</details>

<!-- site:block rule -->

##### Definition or rule

A linear map is injective exactly when $\ker T=\{0\}$, since $T(u)=T(v)$ is equivalent to $u-v\in\ker T$. It is surjective exactly when its image is the entire codomain. For a reachable target, all preimages are a particular preimage plus the kernel.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与条件**

线性映射为单射当且仅当 $\ker T=\{0\}$，因为 $T(u)=T(v)$ 等价于 $u-v\in\ker T$。满射则要求像等于整个陪域。对可达目标，全部原像等于一个特定原像加上核。

</details>

<!-- site:block steps -->

##### Worked example

Projection $T(x,y)=(x,0)$, viewed as a map to $\mathbb R^2$, has kernel the vertical axis and image the horizontal axis. The target $(3,0)$ has all preimages $(3,t)$. The target $(3,1)$ is unreachable.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**跟着算一遍**

投影 $T(x,y)=(x,0)$ 的陪域取 $\mathbb R^2$ 时，核是竖轴，像是横轴。$(3,0)$ 的所有原像是 $(3,t)$，而 $(3,1)$ 没有原像。

</details>

<!-- site:block boundary -->

##### Where the rule changes

Changing the stated codomain to the image can make a map surjective while its formula and kernel stay the same. In equal finite dimensions, injectivity and surjectivity are equivalent by rank–nullity.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**边界与易错点**

将指定陪域缩为像空间，可能使映射变成满射，而公式与核都相同。当定义域与陪域的有限维数相等时，由秩–零化度定理可知单射、满射等价。

</details>

<!-- site:block check -->

##### Check your understanding

Is $S(x,y)=(x,y,0)$ as a map into $\mathbb R^3$ injective, surjective, both, or neither?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

映到 $\mathbb R^3$ 的 $S(x,y)=(x,y,0)$，单射与满射分别成立吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

It is injective because the output recovers both input coordinates. Its image is the plane $z=0$, so surjectivity onto the stated three-dimensional codomain fails.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

从输出可恢复两个输入分量，故是单射。其像是平面 $z=0$，达不到指定三维陪域中的全部目标，因此不是满射。

</details>

</details>


<a id="section-5-3"></a>

## 5.3 Matrix Representation of Linear Transformations / 线性变换的矩阵表示

<a id="la-map-matrix"></a>

#### Write the matrix of a map in specified input and output bases / 在指定的定义域基与陪域基下写矩阵

<!-- site:lesson {"id":"la-map-matrix","status":"deep","phase":1,"prerequisites":["la-basis-images","la-basis-coordinates"]} -->

<!-- site:block why -->

##### Start here

What belongs in column two of the matrix of a derivative operator? First identify the second input basis element, then express its derivative in the output basis.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**从问题出发**

写求导算子的矩阵时，第二列放什么？先找输入基的第二项，再把它的导数写成输出基下的坐标。

</details>

<!-- site:block rule -->

##### Definition or rule

For $T:V\to W$ with ordered bases $B=(b_j)$ and $C$, column $j$ of $[T]_{C\leftarrow B}$ is $[T(b_j)]_C$. Consequently $[T(v)]_C=[T]_{C\leftarrow B}[v]_B$. Rows count output basis elements and columns count input basis elements.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与条件**

给定 $T:V\to W$、定义域有序基 $B=(b_j)$ 与陪域有序基 $C$，矩阵 $[T]_{C\leftarrow B}$ 的第 $j$ 列为 $[T(b_j)]_C$。因此 $[T(v)]_C=[T]_{C\leftarrow B}[v]_B$。行数等于输出基的元素个数，列数等于输入基的元素个数。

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

**跟着算一遍**

对求导映射 $D:\mathcal P_2\to\mathcal P_1$，取基 $B=(1,t,t^2)$、$C=(1,t)$。各像为 $0,1,2t$，故 $[D]_{C\leftarrow B}=\begin{pmatrix}0&1&0\\0&0&2\end{pmatrix}$。作用于 $(2,3,-1)^T$，得到 $(3,-2)^T$，对应多项式 $3-2t$。

$$
\begin{aligned}2+3t-t^2&\ \xrightarrow{D}\ 3-2t,\\\begin{pmatrix}0&1&0\\0&0&2\end{pmatrix}\begin{pmatrix}2\\3\\-1\end{pmatrix}&=\begin{pmatrix}3\\-2\end{pmatrix}.\end{aligned}
$$

**数值对照。** 输入 t² 在输出基 (1, t) 中对应列 (0, 2)，在 (t, 1) 中对应列 (2, 0)。

</details>

<!-- site:block boundary -->

##### Where the rule changes

The matrix represents both the map and the chosen bases. The first column is an output coordinate list even when the input and output spaces consist of different mathematical objects.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**边界与易错点**

矩阵取决于映射和两组基。即使输入、输出是不同类型的数学对象，每一列仍然都要写成输出基下的坐标列。

</details>

<!-- site:block check -->

##### Check your understanding

Replace the output basis in the derivative example by $(t,1)$. What is the new matrix?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

将求导例子中的输出基换为 $(t,1)$，新矩阵是什么？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

The image elements are unchanged, but the two output coordinates exchange positions. The new matrix is $\begin{pmatrix}0&0&2\\0&1&0\end{pmatrix}$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

各像元素相同，但两个输出坐标前后交换。新矩阵为 $\begin{pmatrix}0&0&2\\0&1&0\end{pmatrix}$。

</details>

</details>

<a id="la-composition-matrix"></a>

#### Compose maps and change rectangular coordinates / 复合映射以及长方形矩阵的换基

<!-- site:lesson {"id":"la-composition-matrix","status":"deep","phase":1,"prerequisites":["la-map-matrix","la-change-general","la-matrix-laws"]} -->

<!-- site:block why -->

##### Start here

If one map outputs polynomial coefficients in a particular basis, can you feed those numbers directly to any matrix for the next map?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**从问题出发**

一个映射输出某组基下的多项式系数，这串数可以直接交给下一个映射的任意矩阵吗？

</details>

<!-- site:block rule -->

##### Definition or rule

For matching intermediate basis $C$, $[S\circ T]_{D\leftarrow B}=[S]_{D\leftarrow C}[T]_{C\leftarrow B}$. With new input basis $B'$ and output basis $C'$, the matrix becomes $P_{C'\leftarrow C}[T]_{C\leftarrow B}P_{B\leftarrow B'}$. Follow the coordinate arrows from right to left.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与条件**

中间基 $C$ 匹配时，有 $[S\circ T]_{D\leftarrow B}=[S]_{D\leftarrow C}[T]_{C\leftarrow B}$。若输入、输出分别改用 $B'$ 与 $C'$，新矩阵为 $P_{C'\leftarrow C}[T]_{C\leftarrow B}P_{B\leftarrow B'}$。从右往左读，每个因子的输出基都要和下一步的输入基一致。

</details>

<!-- site:block steps -->

##### Worked example

Differentiate $p=a+bt+ct^2$ and evaluate the derivative at $t=1$. In standard polynomial bases the evaluation row is $[1\ 1]$. Multiplying it by the derivative matrix gives $[0\ 1\ 2]$. Acting on $(a,b,c)^T$ yields $b+2c$, as direct differentiation does.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**跟着算一遍**

对 $p=a+bt+ct^2$ 先求导，再在 $t=1$ 求值。标准多项式基下，求值映射的行矩阵为 $[1\ 1]$。乘上求导矩阵得 $[0\ 1\ 2]$，它作用于 $(a,b,c)^T$ 得 $b+2c$，与直接求导再代入相符。

</details>

<!-- site:block boundary -->

##### Where the rule changes

For different intermediate bases, insert the conversion matrix between the factors. Agreement of dimensions alone cannot detect a mismatched coordinate system.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**边界与易错点**

中间基若不同，须在两因子之间插入换基矩阵。仅仅尺寸匹配不能发现坐标系错配。

</details>

<!-- site:block check -->

##### Check your understanding

Keeping the same derivative matrix, what row represents evaluation of the derivative at $t=0$ after composition?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

保持求导矩阵不变，求导后改为在 $t=0$ 处求值，复合映射对应什么行矩阵？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

Evaluation on the basis $(1,t)$ is $[1\ 0]$. The matrix product therefore selects the first derivative-matrix row, $[0\ 1\ 0]$, which extracts $b$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

在基 $(1,t)$ 下求值用 $[1\ 0]$。乘积选中求导矩阵第一行 $[0\ 1\ 0]$，恰好取出系数 $b$。

</details>

</details>


<a id="section-5-4"></a>

## 5.4 Similar Matrices / 相似矩阵

<a id="la-similarity"></a>

#### Recognize two matrices for the same operator / 识别同一算子在不同基下的矩阵

<!-- site:lesson {"id":"la-similarity","status":"deep","phase":1,"prerequisites":["la-composition-matrix","la-change-plane"]} -->

<!-- site:block why -->

##### Start here

The same transformation looks diagonal in one basis and mixed in another. How must the two matrices be related?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**从问题出发**

同一变换在一组基下是对角的，在另一组基下分量却会混合。两个矩阵必须满足什么关系？

</details>

<!-- site:block rule -->

##### Definition or rule

For an operator on one finite-dimensional space, let $A$ and $B$ represent it in the old and new bases. If $P$ converts new coordinates to old, then $B=P^{-1}AP$. Such matrices are similar. Equivalently $AP=PB$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与条件**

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

**跟着算一遍**

令 $A=\operatorname{diag}(2,3)$，新基相对标准基为 $((1,0),(1,1))$，则 $P=\begin{pmatrix}1&1\\0&1\end{pmatrix}$。两个基向量的像在新基下坐标为 $(2,0)$、$(-1,3)$，故 $B=\begin{pmatrix}2&-1\\0&3\end{pmatrix}$。例如第二个像的标准坐标实际是 $(2,3)$。

$$
\begin{pmatrix}2&0\\0&3\end{pmatrix}\begin{pmatrix}1&1\\0&1\end{pmatrix}=\begin{pmatrix}2&2\\0&3\end{pmatrix}=\begin{pmatrix}1&1\\0&1\end{pmatrix}\begin{pmatrix}2&-1\\0&3\end{pmatrix}
$$

</details>

<!-- site:block proof -->

##### Why it works

Convert the new input to old coordinates with $P$, apply $A$, and convert the result back with $P^{-1}$. This three-step path determines the placement of the inverse.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**为什么成立**

用 $P$ 把新输入坐标转到旧基，再施加 $A$，最后用 $P^{-1}$ 转回。这样逐步追踪即可确定逆矩阵应放在哪一侧。

</details>

<!-- site:block boundary -->

##### Where the rule changes

Row equivalence records reversible changes to equations. Similarity requires an inverse change on the other side and describes one operator in two bases.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**边界与易错点**

行等价来自方程的可逆行变换。相似要求另一侧同时施加逆变换，描述同一算子在两组基中的表示。

</details>

<!-- site:block check -->

##### Check your understanding

Could $I_2$ be similar to the shear $\begin{pmatrix}1&1\\0&1\end{pmatrix}$? Both have determinant one.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

$I_2$ 是否可能与错切矩阵 $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ 相似？两者的行列式均为一。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

For every invertible $P$, $P^{-1}I_2P=I_2$. Thus the identity is similar only to itself. A matching determinant by itself cannot establish similarity.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

对每个可逆 $P$ 都有 $P^{-1}I_2P=I_2$。因此单位阵只能与自身相似，单凭行列式相同不能判定相似。

</details>

</details>
