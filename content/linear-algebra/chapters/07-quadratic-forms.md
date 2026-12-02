# Chapter 7 Quadratic Forms and Their Applications / 二次型及其应用

[Course outline / 课程目录](../outline.md)

Why does a tilted ellipse still have perpendicular axes? Read the coefficients as a symmetric matrix, find its principal directions, then recover the curve or surface in the original coordinates.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

斜着摆放的椭圆，长短轴为什么还是垂直的？把方程的二次项写成对称矩阵，找出主方向，再把轴、中心和曲面换回原坐标。

</details>

## Topics / 本章知识点

- **7.1 Quadratic Forms and Their Matrices / 二次型及其矩阵表示**
  - [Recover the symmetric matrix of a quadratic form / 从二次型读出对称矩阵](#la-quadratic-matrix)
  - [Track a quadratic form under a change of variables / 追踪变量代换怎样改变二次型矩阵](#la-congruence)
- **7.2 Diagonalizing Real Symmetric Matrices / 实对称矩阵的对角化**
  - [Choose perpendicular principal axes for a symmetric matrix / 给实对称矩阵选取正交主轴](#la-spectral-theorem)
  - [Determine the sign of a form in every direction / 判定二次型在各方向上的符号](#la-definiteness)
  - [Test positive definiteness without solving for eigenvalues / 用顺序主子式判定正定性](#la-principal-minors)
- **7.3 Conic Sections and Quadric Surfaces / 圆锥曲线与二次曲面**
  - [Rotate and translate a general quadratic curve / 旋转坐标轴再平移，识别二次曲线](#la-conic-axes)
  - [Separate ellipses, hyperbolas, parabolas, and degeneracies / 分辨椭圆、双曲线、抛物线与退化情形](#la-conic-classification)
  - [Read foci and directrices from standard equations / 从标准方程读出焦点或准线](#la-conic-focus)
  - [Classify central quadrics by signs and slices / 用符号与截面识别中心二次曲面](#la-quadric-signs)
  - [Tell paraboloids and cylinders apart / 从零特征值方向分辨抛物面与柱面](#la-quadric-free-direction)
  - [Carry principal axes back to the original coordinates / 把曲面的主轴换回原坐标](#la-quadric-rotation)

<a id="section-7-1"></a>

## 7.1 Quadratic Forms and Their Matrices / 二次型及其矩阵表示

<a id="la-quadratic-matrix"></a>

#### Recover the symmetric matrix of a quadratic form / 从二次型读出对称矩阵

<!-- site:lesson {"id":"la-quadratic-matrix","status":"deep","phase":1,"prerequisites":["la-transpose","la-dot-product"]} -->

<!-- site:block why -->

##### Start here

Where should the coefficient of $xy$ go in a matrix? Two off-diagonal entries contribute to the same monomial.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**从问题出发**

二次型中 $xy$ 的系数应放入矩阵的哪个位置？注意两个非对角位置都会贡献同一个单项式。

</details>

<!-- site:block rule -->

##### Definition or rule

A real quadratic form is a homogeneous quadratic polynomial $q(x)=x^TAx$ with a unique symmetric representative. Its diagonal coefficient is $a_{ii}$ on $x_i^2$, and the coefficient on $x_ix_j$ is $2a_{ij}$ for $i<j$. For any representative $M$, symmetrizing to $(M+M^T)/2$ leaves the form unchanged.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与条件**

实二次型是形如 $q(x)=x^TAx$ 的齐次二次多项式，它有唯一的对称代表矩阵。$x_i^2$ 的系数为 $a_{ii}$。对 $i<j$，$x_ix_j$ 的系数为 $2a_{ij}$。任取原代表矩阵 $M$，将其对称化为 $(M+M^T)/2$，二次型的值相同。

</details>

<!-- site:block steps -->

##### Worked example

For $q(x,y)=3x^2+4xy+3y^2$, the symmetric matrix is $A=\begin{pmatrix}3&2\\2&3\end{pmatrix}$. At $(1,-1)$ the polynomial gives $3-4+3=2$. The matrix gives $A(1,-1)^T=(1,-1)^T$, whose dot product with the input is $2$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**跟着算一遍**

对 $q(x,y)=3x^2+4xy+3y^2$，对称矩阵为 $A=\begin{pmatrix}3&2\\2&3\end{pmatrix}$。在 $(1,-1)$ 处，多项式给出 $3-4+3=2$。矩阵计算先得 $A(1,-1)^T=(1,-1)^T$，与输入点乘也为 $2$。

</details>

<!-- site:block boundary -->

##### Where the rule changes

A linear term or constant makes a general quadratic polynomial rather than a homogeneous quadratic form. Handle those terms when translating or classifying a curve.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**边界与易错点**

若有一次项或常数项，整体就是一般二次多项式。平移或判断曲线类型时，这些项也要一同处理。

</details>

<!-- site:block check -->

##### Check your understanding

Write the symmetric matrix for $2x^2-6xz+y^2$ in variable order $(x,y,z)$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

按 $(x,y,z)$ 的次序，写出 $2x^2-6xz+y^2$ 的对称矩阵。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

Use diagonal $(2,1,0)$ and put $-3$ in positions $(1,3)$ and $(3,1)$. The matrix is $\begin{pmatrix}2&0&-3\\0&1&0\\-3&0&0\end{pmatrix}$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

对角元是 $(2,1,0)$，在 $(1,3)$ 与 $(3,1)$ 处各放 $-3$，得 $\begin{pmatrix}2&0&-3\\0&1&0\\-3&0&0\end{pmatrix}$。

</details>

</details>

<a id="la-congruence"></a>

#### Track a quadratic form under a change of variables / 追踪变量代换怎样改变二次型矩阵

<!-- site:lesson {"id":"la-congruence","status":"deep","phase":1,"prerequisites":["la-quadratic-matrix","la-similarity"]} -->

<!-- site:block why -->

##### Start here

When you substitute $x=Py$ into a quadratic form, why does the matrix appear on both sides of $A$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**从问题出发**

把 $x=Py$ 代入二次型时，为什么变换矩阵会出现在 $A$ 的两边？

</details>

<!-- site:block rule -->

##### Definition or rule

Substitution gives $q(Py)=y^T(P^TAP)y$. For invertible $P$, the new symmetric matrix $P^TAP$ is congruent to $A$. Similarity for operators uses $P^{-1}AP$. For an orthogonal $P$, these two expressions coincide because $P^T=P^{-1}$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与条件**

代入后有 $q(Py)=y^T(P^TAP)y$。若 $P$ 可逆，新的对称矩阵 $P^TAP$ 与 $A$ 合同。算子换基下的相似变换使用 $P^{-1}AP$。$P$ 正交时，由 $P^T=P^{-1}$，这两个表达式相同。

</details>

<!-- site:block steps -->

##### Worked example

For $A=I_2$, use $P=\operatorname{diag}(2,1)$. Then $q(Py)=4y_1^2+y_2^2$ and $P^TAP=\operatorname{diag}(4,1)$. The new matrix has different eigenvalues from the original while its form is still positive away from zero.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**跟着算一遍**

令 $A=I_2$，取 $P=\operatorname{diag}(2,1)$，则 $q(Py)=4y_1^2+y_2^2$ 且 $P^TAP=\operatorname{diag}(4,1)$。新矩阵的特征值发生变化，但非零处的型值仍恒正。

</details>

<!-- site:block boundary -->

##### Where the rule changes

A general invertible substitution can change lengths and eigenvalues. It preserves the numbers of positive, negative, and zero squares in a diagonal reduction (the law of inertia).

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**边界与易错点**

一般可逆代换可以改变长度和特征值。它保持对角形式中正、负与零项的个数，这就是惯性定律。

</details>

<!-- site:block check -->

##### Check your understanding

Starting from $q(x)=x_1^2-x_2^2$, set $x_1=2y_1$ and $x_2=3y_2$. What signs and coefficients result?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对 $q(x)=x_1^2-x_2^2$，令 $x_1=2y_1$、$x_2=3y_2$。新系数及符号分别是什么？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

The result is $4y_1^2-9y_2^2$. The magnitudes have changed, and it still has one positive and one negative square.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

得 $4y_1^2-9y_2^2$。系数大小变了，正、负平方项仍各有一个。

</details>

</details>


<a id="section-7-2"></a>

## 7.2 Diagonalizing Real Symmetric Matrices / 实对称矩阵的对角化

<a id="la-spectral-theorem"></a>

#### Choose perpendicular principal axes for a symmetric matrix / 给实对称矩阵选取正交主轴

<!-- site:lesson {"id":"la-spectral-theorem","status":"deep","phase":1,"prerequisites":["la-diagonalize","la-orthogonal-matrix","la-gram-schmidt","la-congruence"]} -->

<!-- site:block why -->

##### Start here

Why can the principal axes of a real symmetric form be chosen perpendicular even if some eigenvalues repeat?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**从问题出发**

实对称二次型即使有重特征值，为什么仍能选出彼此垂直的主轴？

</details>

<!-- site:block rule -->

##### Definition or rule

The real spectral theorem gives a real orthogonal $Q$ and real diagonal $D$ for every real symmetric $A$, with $Q^TAQ=D$ and $A=QDQ^T$. Choose orthonormal bases of each eigenspace. Eigenspaces of distinct eigenvalues are orthogonal. The change $x=Qy$ preserves lengths.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与条件**

实谱定理保证每个实对称 $A$ 都有实正交矩阵 $Q$ 和实对角矩阵 $D$，使 $Q^TAQ=D$、$A=QDQ^T$。在每个特征空间中选标准正交基即可。相异特征值的特征空间彼此正交，代换 $x=Qy$ 保持长度。

</details>

<!-- site:block steps -->

##### Worked example

For $A=\begin{pmatrix}3&2\\2&3\end{pmatrix}$, choose $q_1=(1,1)/\sqrt2$ and $q_2=(-1,1)/\sqrt2$. Direct multiplication gives eigenvalues $5$ and $1$ respectively. With $Q=[q_1\ q_2]$, the quadratic form becomes $5y_1^2+y_2^2$. An original point $(1,0)$ has new coordinates $(1/\sqrt2,-1/\sqrt2)$ and still gives value $3$.

$$
Q=\frac1{\sqrt2}\begin{pmatrix}1&-1\\1&1\end{pmatrix},\qquad Q^T\begin{pmatrix}3&2\\2&3\end{pmatrix}Q=\begin{pmatrix}5&0\\0&1\end{pmatrix}
$$

**Compare the values.** On level 5 the semiaxis along (1, 1) has length 1 and that along (−1, 1) has length √5.

<!-- site:visual
{"id":"la-visual-spectral-theorem","lessonId":"la-spectral-theorem","kind":"principal-axis-ellipse","mountBlock":"steps","data":{"matrix":[[3,2],[2,3]],"level":5,"eigenvalues":[5,1],"axes":[[1,1],[-1,1]],"normalizeAxes":true},"behavior":"在同一等高线上显示原轴和主轴；沿选定的单位特征向量显示两个方向的半轴长度。","staticText":{"en":"On level 5 the semiaxis along (1, 1) has length 1 and that along (−1, 1) has length √5.","zh":"水平值为 5 时，沿 (1, 1) 的半轴长为 1，沿 (−1, 1) 的半轴长为 √5。"},"a11y":{"en":"On level 5 the semiaxis along (1, 1) has length 1 and that along (−1, 1) has length √5.","zh":"水平值为 5 时，沿 (1, 1) 的半轴长为 1，沿 (−1, 1) 的半轴长为 √5。"}}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**跟着算一遍**

对 $A=\begin{pmatrix}3&2\\2&3\end{pmatrix}$ 取 $q_1=(1,1)/\sqrt2$、$q_2=(-1,1)/\sqrt2$。直接相乘得对应特征值 $5$、$1$。令 $Q=[q_1\ q_2]$，则二次型化为 $5y_1^2+y_2^2$。点 $(1,0)$ 在新基下的坐标为 $(1/\sqrt2,-1/\sqrt2)$，型值仍为 $3$。

$$
Q=\frac1{\sqrt2}\begin{pmatrix}1&-1\\1&1\end{pmatrix},\qquad Q^T\begin{pmatrix}3&2\\2&3\end{pmatrix}Q=\begin{pmatrix}5&0\\0&1\end{pmatrix}
$$

**数值对照。** 水平值为 5 时，沿 (1, 1) 的半轴长为 1，沿 (−1, 1) 的半轴长为 √5。

</details>

<!-- site:block proof -->

##### Why it works

If $Au=\lambda u$ and $Av=\mu v$, symmetry gives $\lambda u^Tv=(Au)^Tv=u^TAv=\mu u^Tv$. Thus different eigenvalues force orthogonality. For completeness, maximize $x^TAx$ on the unit sphere. At a maximizer its directional derivative along each tangent direction is zero, so $Ax$ is parallel to $x$. Symmetry makes its perpendicular complement invariant. Induction on dimension supplies the rest of an orthonormal eigenbasis.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**为什么成立**

若 $Au=\lambda u$、$Av=\mu v$，则对称性给出 $\lambda u^Tv=(Au)^Tv=u^TAv=\mu u^Tv$。特征值不同时，内积只可能为零。再说明特征基为何齐全。在单位球面上取 $x^TAx$ 的最大点，各切方向导数均为零，故 $Ax$ 与 $x$ 平行。由对称性，该方向的正交补在变换下封闭，在其中按维数归纳即可补齐标准正交特征基。

</details>

<!-- site:block boundary -->

##### Where the rule changes

Normalizing arbitrary eigenvectors inside a repeated eigenspace may leave them nonorthogonal. Use Gram–Schmidt within that eigenspace. A nonsymmetric real matrix need not be orthogonally diagonalizable.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**边界与易错点**

有重特征空间时，仅把任取的特征向量分别单位化，未必使它们互相垂直。可在该空间内做格拉姆–施密特正交化。一般实非对称矩阵未必能正交对角化。

</details>

<!-- site:block check -->

##### Check your understanding

For $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$, which direction is the long axis of the ellipse $x^TAx=1$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对 $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$，椭圆 $x^TAx=1$ 的长轴朝哪个方向？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

The unit directions along $(1,1)$ and $(1,-1)$ have eigenvalues $3$ and $1$. The semiaxis lengths are $1/\sqrt3$ and $1$, so the long axis follows $(1,-1)$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

沿 $(1,1)$ 与 $(1,-1)$ 的单位方向分别对应特征值 $3$、$1$。半轴长为 $1/\sqrt3$ 与 $1$，故长轴沿 $(1,-1)$。

</details>

</details>

<a id="la-definiteness"></a>

#### Determine the sign of a form in every direction / 判定二次型在各方向上的符号

<!-- site:lesson {"id":"la-definiteness","status":"deep","phase":1,"prerequisites":["la-spectral-theorem"]} -->

<!-- site:block why -->

##### Start here

Testing a few vectors gives several positive values. How can you decide the sign for every nonzero input? Move to an orthonormal eigenbasis.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**从问题出发**

代入几个向量都得到正值，怎样判断对所有非零向量是否都成立？可以换到标准正交特征基。

</details>

<!-- site:block rule -->

##### Definition or rule

For symmetric $A$, positive definiteness means $x^TAx>0$ for every $x\ne0$ and is equivalent to all eigenvalues being positive. Nonnegative eigenvalues give positive semidefiniteness. Reverse the signs for negative definite or semidefinite forms. Having both signs gives an indefinite form.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与条件**

对实对称 $A$，正定表示对每个 $x\ne0$ 均有 $x^TAx>0$，等价于全部特征值为正。特征值全部非负等价于半正定。反转符号得到负定、半负定。有正、负两种特征值时为不定。

</details>

<!-- site:block steps -->

##### Worked example

For $A=\begin{pmatrix}2&3\\3&2\end{pmatrix}$ both diagonal entries are positive. Test the columns $u=(1,1)^T$ and $v=(1,-1)^T$. The values $u^TAu=10$ and $v^TAv=-2$ have opposite signs, just as the eigenvalues $5,-1$ predict.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**跟着算一遍**

对 $A=\begin{pmatrix}2&3\\3&2\end{pmatrix}$，两个对角元均为正。取列向量 $u=(1,1)^T$、$v=(1,-1)^T$，却得到 $u^TAu=10$ 与 $v^TAv=-2$ 两个异号的型值。特征值 $5,-1$ 也表明正负方向同时存在。

</details>

<!-- site:block proof -->

##### Why it works

Write $x=Qy$ in an orthonormal eigenbasis. Then $x^TAx=\sum_i\lambda_i y_i^2$. All-positive eigenvalues make the sum positive at any nonzero input. Conversely, testing a unit eigenvector recovers its own eigenvalue as the form value, so strict positivity forces every eigenvalue to be positive.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**为什么成立**

在标准正交特征基下写 $x=Qy$，则 $x^TAx=\sum_i\lambda_i y_i^2$。若特征值全正，非零输入总有一个非零坐标，和式必正。反过来，代入任一单位特征向量，型值就是它对应的特征值，所以严格正定迫使每个特征值为正。

</details>

<!-- site:block boundary -->

##### Where the rule changes

A zero eigenvalue prevents strict definiteness. For order three or above a positive determinant alone cannot distinguish all-positive eigenvalues from an even number of negative ones.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**边界与易错点**

出现零特征值就不可能严格正定或负定。三阶及以上时，单凭行列式为正不能区分全正与有偶数个负特征值。

</details>

<!-- site:block check -->

##### Check your understanding

Classify $q(x,y)=(x-y)^2$. Give a nonzero input attaining zero.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

分类 $q(x,y)=(x-y)^2$，并给出使型值为零的一个非零输入。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

It is positive semidefinite, since a real square is nonnegative. It vanishes at $(1,1)$, so strict positivity fails.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

实数平方恒非负，故为半正定。在 $(1,1)$ 处等于零，因而不满足严格正定。

</details>

</details>

<a id="la-principal-minors"></a>

#### Test positive definiteness without solving for eigenvalues / 用顺序主子式判定正定性

<!-- site:lesson {"id":"la-principal-minors","status":"deep","phase":1,"prerequisites":["la-definiteness","la-laplace"]} -->

<!-- site:block why -->

##### Start here

Computing polynomial roots can be laborious. Can determinants of progressively larger leading blocks decide strict positivity?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**从问题出发**

特征方程的根可能很难算。能否只检查逐阶增大的左上角方阵？

</details>

<!-- site:block rule -->

##### Definition or rule

Sylvester's criterion for a real symmetric matrix states that $A$ is positive definite exactly when every leading principal minor $\Delta_k=\det A_{1:k,1:k}$ is positive for $1\le k\le n$. Negative definiteness can be tested by applying the positive criterion to $-A$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与条件**

对实对称矩阵，西尔维斯特判据表明，$A$ 正定当且仅当所有顺序主子式 $\Delta_k=\det A_{1:k,1:k}$ 对 $1\le k\le n$ 均为正。判断负定可对 $-A$ 使用正定判据。

</details>

<!-- site:block steps -->

##### Worked example

For $A=\begin{pmatrix}2&1&0\\1&2&1\\0&1&2\end{pmatrix}$ the leading minors are $2$, $4-1=3$, and $2(4-1)-2=4$. They are all positive, so $x^TAx>0$ holds for every nonzero $x$ without computing any root.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**跟着算一遍**

对 $A=\begin{pmatrix}2&1&0\\1&2&1\\0&1&2\end{pmatrix}$，顺序主子式依次为 $2$、$4-1=3$ 和 $2(4-1)-2=4$，均为正。因此任意非零 $x$ 均有 $x^TAx>0$，无须求特征根。

</details>

<!-- site:block boundary -->

##### Where the rule changes

Simply replacing strict inequalities on the **leading** minors by weak ones fails for semidefiniteness. For a real symmetric matrix, positive semidefiniteness is equivalent to nonnegativity of **all principal minors**, including those away from the upper left.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**边界与易错点**

若只检查**顺序**主子式，把严格大于换成大于等于，并不能判定半正定。对实对称矩阵，半正定要求**所有主子式**均非负，包含不位于左上角的主子式。

</details>

<!-- site:block check -->

##### Check your understanding

Why does $A=\operatorname{diag}(0,-1)$ defeat the weak leading-minor test?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

为什么 $A=\operatorname{diag}(0,-1)$ 能说明只查顺序主子式非负是不够的？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

Both leading minors are zero, yet $(0,1)$ gives quadratic value $-1$. The principal minor using row and column two alone equals $-1$ and detects the failure.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

两个顺序主子式均为零，但 $(0,1)$ 代入后的型值为 $-1$。单取第二行第二列得到的主子式为 $-1$，能发现问题。

</details>

</details>


<a id="section-7-3"></a>

## 7.3 Conic Sections and Quadric Surfaces / 圆锥曲线与二次曲面


<a id="section-7-3-1"></a>

### 7.3.1 Conic Sections / 圆锥曲线

<a id="la-conic-axes"></a>

#### Rotate and translate a general quadratic curve / 旋转坐标轴再平移，识别二次曲线

<!-- site:lesson {"id":"la-conic-axes","status":"deep","phase":1,"prerequisites":["la-spectral-theorem","la-surface-traces"]} -->

<!-- site:block why -->

##### Start here

A plane equation has an $xy$ term and linear terms. How can you remove them while keeping the geometry visible?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**从问题出发**

平面方程同时有 $xy$ 项和一次项。怎样消去它们，并保留可读的几何信息？

</details>

<!-- site:block rule -->

##### Definition or rule

Write the equation as $x^TAx+2b^Tx+c=0$ with symmetric $A$. First use orthogonal eigenvectors to diagonalize the quadratic part. A center $h$ satisfies $Ah=-b$. Translating $x=h+u$ then removes the linear part. If the matrix is singular, inspect any surviving linear term in a zero-eigenvalue direction.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与条件**

将方程写为 $x^TAx+2b^Tx+c=0$，其中 $A$ 对称。先用正交特征向量消去二次部分的交叉项。中心 $h$ 满足 $Ah=-b$，平移 $x=h+u$ 后一次项消失。若矩阵奇异，需检查零特征值方向上是否还留有一次项。

</details>

<!-- site:block steps -->

##### Worked example

For $3x^2+4xy+3y^2-10x-10y+5=0$, split the coefficient of $xy$ equally between the two off-diagonal entries. The quadratic part and the center are given by

$$
\begin{gathered}
A=\begin{pmatrix}3&2\\2&3\end{pmatrix},\\[3pt]
A\binom{1}{1}=\binom{5}{5}.
\end{gathered}
$$

The center is $(1,1)$. The perpendicular directions $(1,1)$ and $(-1,1)$ have eigenvalues $5$ and $1$, respectively. Let $s$ and $t$ measure signed distances from the center along the corresponding unit vectors. In these coordinates $5s^2+t^2=5$, so the semiaxes have lengths $1$ along $(1,1)$ and $\sqrt5$ along $(-1,1)$.

$$
\begin{gathered}
Q=\frac{1}{\sqrt2}\begin{pmatrix}1&-1\\1&1\end{pmatrix},\\[3pt]
\binom{x-1}{y-1}=Q\binom{s}{t},\\[5pt]
\begin{aligned}
s&=\frac{x+y-2}{\sqrt2},\\[2pt]
t&=\frac{-x+y}{\sqrt2},
\end{aligned}\\[5pt]
\frac{s^2}{1^2}+\frac{t^2}{(\sqrt5)^2}=1.
\end{gathered}
$$

<!-- site:illustration
{"id":"la-conic-axes-worked-example","lessonId":"la-conic-axes","kind":"translated-principal-axes","mountBlock":"steps","data":{"matrix":[[3,2],[2,3]],"level":5,"eigenvalues":[5,1],"axes":[[1,1],[-1,1]],"center":[1,1]},"staticText":{"zh":"中心为 (1, 1)，沿 (1, 1) 的短半轴长 1，沿 (−1, 1) 的长半轴长 √5。","en":"The ellipse has center (1, 1). Its semiaxes have lengths 1 along (1, 1) and √5 along (−1, 1)."},"a11y":{"zh":"中心为 (1, 1)，沿 (1, 1) 的短半轴长 1，沿 (−1, 1) 的长半轴长 √5。","en":"The ellipse has center (1, 1). Its semiaxes have lengths 1 along (1, 1) and √5 along (−1, 1)."}}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**跟着算一遍**

对 $3x^2+4xy+3y^2-10x-10y+5=0$，将交叉项 $xy$ 的系数 $4$ 平分给两个非对角元。二次项的矩阵和确定中心的计算如下。

$$
\begin{gathered}
A=\begin{pmatrix}3&2\\2&3\end{pmatrix},\\[3pt]
A\binom{1}{1}=\binom{5}{5}.
\end{gathered}
$$

中心是 $(1,1)$。互相垂直的 $(1,1)$ 和 $(-1,1)$ 分别对应特征值 $5$ 和 $1$。从中心沿这两个方向的单位向量量取有向距离 $s,t$，方程就化为 $5s^2+t^2=5$。因此沿 $(1,1)$ 方向的半轴长为 $1$，沿 $(-1,1)$ 方向的半轴长为 $\sqrt5$。

$$
\begin{gathered}
Q=\frac{1}{\sqrt2}\begin{pmatrix}1&-1\\1&1\end{pmatrix},\\[3pt]
\binom{x-1}{y-1}=Q\binom{s}{t},\\[5pt]
\begin{aligned}
s&=\frac{x+y-2}{\sqrt2},\\[2pt]
t&=\frac{-x+y}{\sqrt2},
\end{aligned}\\[5pt]
\frac{s^2}{1^2}+\frac{t^2}{(\sqrt5)^2}=1.
\end{gathered}
$$

</details>

<!-- site:block boundary -->

##### Where the rule changes

The constant term after translation determines whether the real level set exists. Identical quadratic coefficients can describe an ellipse, one point, or the empty set.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**边界与易错点**

平移后剩余的常数决定实点是否存在。二次项完全相同的方程也可能分别给出椭圆、一个点或空集。

</details>

<!-- site:block check -->

##### Check your understanding

Identify $x^2+4y^2-2x=0$ and find its center and semiaxis lengths.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

判断 $x^2+4y^2-2x=0$ 的类型，并求中心与半轴长。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

Completing the square gives $(x-1)^2+4y^2=1$. The center is $(1,0)$. The semiaxis lengths are $1$ horizontally and $1/2$ vertically.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

配方得 $(x-1)^2+4y^2=1$，是椭圆。中心 $(1,0)$，水平半轴长 $1$，竖直半轴长 $1/2$。

</details>

</details>

<a id="la-conic-classification"></a>

#### Separate ellipses, hyperbolas, parabolas, and degeneracies / 分辨椭圆、双曲线、抛物线与退化情形

<!-- site:lesson {"id":"la-conic-classification","status":"deep","phase":1,"prerequisites":["la-conic-axes"]} -->

<!-- site:block why -->

##### Start here

The quadratic discriminant is zero. How can you tell whether the curve is a parabola or merely two parallel lines? Look at the surviving linear term.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**从问题出发**

二次项判别式为零时，图形是抛物线还是两条平行线？要继续检查哪个一次项？

</details>

<!-- site:block rule -->

##### Definition or rule

For $ax^2+bxy+cy^2+dx+ey+f=0$ with nonzero quadratic part, $\Delta=b^2-4ac$ is negative for elliptic type, positive for hyperbolic type, and zero for parabolic type. The type refers to the quadratic part. Rotation and completing squares determine real points and degeneracies.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与条件**

对二次部分非零的 $ax^2+bxy+cy^2+dx+ey+f=0$，$\Delta=b^2-4ac$ 小于零为椭圆型，大于零为双曲型，等于零为抛物型。这个分类描述二次部分。旋转与配方后，才能确定实际的实点和退化情况。

</details>

<!-- site:block steps -->

##### Worked example

The equations $x^2-4y=0$ and $x^2-4=0$ both have $\Delta=0$. In the first, $y$ enters linearly, giving the parabola $y=x^2/4$. In the second $y$ is unrestricted and $x=\pm2$, giving two parallel lines.

**Compare the values.** A parabola, two parallel lines, and a double line can all have discriminant zero.

<!-- site:visual
{"id":"la-visual-conic-classification","lessonId":"la-conic-classification","kind":"conic-degeneracy","mountBlock":"steps","data":{"presets":["x²−4y=0","x²−4=0","(x+y)²=0"],"discriminants":[0,0,0],"loci":["parabola","two parallel lines","double line"]},"behavior":"切换同判别式的三种方程，显示一次项、可因式分解时的因子、实点集及文字名称。","staticText":{"en":"A parabola, two parallel lines, and a double line can all have discriminant zero.","zh":"抛物线、两条平行线、一条二重直线的二次项判别式都可为零。"},"a11y":{"en":"A parabola, two parallel lines, and a double line can all have discriminant zero.","zh":"抛物线、两条平行线、一条二重直线的二次项判别式都可为零。"}}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**跟着算一遍**

$x^2-4y=0$ 与 $x^2-4=0$ 都有 $\Delta=0$。前者含 $y$ 的一次项，得到抛物线 $y=x^2/4$。后者不限制 $y$，且 $x=\pm2$，给出两条平行线。

**数值对照。** 抛物线、两条平行线、一条二重直线的二次项判别式都可为零。

</details>

<!-- site:block boundary -->

##### Where the rule changes

When $\Delta>0$, a translated zero level can give intersecting lines. When $\Delta<0$, an impossible sum of squares can give an empty real locus.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**边界与易错点**

$\Delta>0$ 时，平移后的零水平集可能是一对相交直线。$\Delta<0$ 时，平方和若被要求等于负数，实点集可能为空。

</details>

<!-- site:block check -->

##### Check your understanding

Classify the real set $x^2+2xy+y^2=0$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

判断 $x^2+2xy+y^2=0$ 的实点集。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

It factors as $(x+y)^2=0$. The locus is one line $x+y=0$ counted twice algebraically, a degenerate parabolic-type conic.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

因式分解得 $(x+y)^2=0$。实点集是一条直线 $x+y=0$，代数上计二重，属于抛物型的退化情形。

</details>

</details>

<a id="la-conic-focus"></a>

#### Read foci and directrices from standard equations / 从标准方程读出焦点或准线

<!-- site:lesson {"id":"la-conic-focus","status":"deep","phase":1,"prerequisites":["la-conic-classification","la-point-distances"]} -->

<!-- site:block why -->

##### Start here

After reaching standard form, what geometric features can you read besides the curve's name? Match the equation to its focal distance property.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**从问题出发**

化为标准形后，除了曲线名字还能读出什么？还可以从方程识别它的焦点距离关系。

</details>

<!-- site:block rule -->

##### Definition or rule

For an ellipse $x^2/a^2+y^2/b^2=1$ with $a>b>0$, foci are $(\pm c,0)$ with $c^2=a^2-b^2$ and the sum of focal distances is $2a$. For the hyperbola $x^2/a^2-y^2/b^2=1$, $c^2=a^2+b^2$ and the absolute distance difference is $2a$. For $y^2=4px$, $p\ne0$, distances to focus $(p,0)$ and directrix $x=-p$ agree.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与条件**

椭圆 $x^2/a^2+y^2/b^2=1$（$a>b>0$）的焦点为 $(\pm c,0)$，满足 $c^2=a^2-b^2$，到两焦点距离之和为 $2a$。对双曲线 $x^2/a^2-y^2/b^2=1$，有 $c^2=a^2+b^2$，到两焦点距离之差的绝对值为 $2a$。对 $y^2=4px$、$p\ne0$，点到焦点 $(p,0)$ 与准线 $x=-p$ 的距离相同。

</details>

<!-- site:block steps -->

##### Worked example

For $y^2=8x$, matching coefficients gives $p=2$. At the point $(2,4)$ the distance to focus $(2,0)$ is $4$ and the perpendicular distance to $x=-2$ is also $4$. This recovers the defining property using the distance formula.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**跟着算一遍**

对 $y^2=8x$，比较系数得 $p=2$。点 $(2,4)$ 到焦点 $(2,0)$ 的距离为 $4$，到准线 $x=-2$ 的垂距也为 $4$，和抛物线的定义吻合。

</details>

<!-- site:block boundary -->

##### Where the rule changes

The denominators in the ellipse or hyperbola equations are squared semiaxis lengths. For a translated or rotated conic, carry the focal points back through the same coordinate changes.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**边界与易错点**

椭圆或双曲线的分母是半轴长的平方。若曲线经历平移或转轴，求得的焦点也要通过同一坐标关系换回原坐标。

</details>

<!-- site:block check -->

##### Check your understanding

Find the foci of $x^2/9-y^2/16=1$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

求 $x^2/9-y^2/16=1$ 的两个焦点。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

Here $a=3,b=4$ and $c=\sqrt{9+16}=5$. The positive square is horizontal, so the foci are $(-5,0)$ and $(5,0)$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

此处 $a=3,b=4$，$c=\sqrt{9+16}=5$。正平方项在水平方向，故两焦点为 $(-5,0)$ 与 $(5,0)$。

</details>

</details>


<a id="section-7-3-2"></a>

### 7.3.2 Quadric Surfaces / 二次曲面

<a id="la-quadric-signs"></a>

#### Classify central quadrics by signs and slices / 用符号与截面识别中心二次曲面

<!-- site:lesson {"id":"la-quadric-signs","status":"deep","phase":1,"prerequisites":["la-definiteness","la-surface-traces","la-conic-axes"]} -->

<!-- site:block why -->

##### Start here

The equations of a cone and two different hyperboloids can share exactly the same quadratic part. What information distinguishes them?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**从问题出发**

一个锥面与两种双曲面可以有完全相同的二次部分。是哪一项决定它们不同？

</details>

<!-- site:block rule -->

##### Definition or rule

After rotating, translating, and scaling the equation, three positive squared terms summing to one give an ellipsoid. Two positive terms and one negative, with right side one, give a one-sheet hyperboloid. One positive and two negative give two sheets. Mixed signs with right side zero give an elliptic cone in the full-rank case.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与条件**

转轴、平移并整理常数后，三个正平方项之和等于一得到椭球面。右端为一时，两正一负得到单叶双曲面，一正两负得到双叶双曲面。满秩、符号混合而右端为零时得到椭圆锥面。

</details>

<!-- site:block steps -->

##### Worked example

Compare $x^2+y^2-z^2=k$. At height $z=h$, the horizontal trace has $x^2+y^2=k+h^2$. For $k=1$ every height has a circle. For $k=-1$ there are points only when $|h|\ge1$, producing two sheets. For $k=0$ the radius is $|h|$ and collapses at the cone vertex.

**Compare the values.** At level k = −1, heights 0, 1, and 2 give no real trace, one point, and a circle of radius √3.

<!-- site:visual
{"id":"la-visual-quadric-signs","lessonId":"la-quadric-signs","kind":"quadric-slices","mountBlock":"steps","data":{"levelSet":"x²+y²−z²=k","k":[1,0,-1],"heights":[-2,-1,0,1,2],"initial":{"k":-1,"h":0},"profile":"radiusSquared=k+h*h"},"behavior":"界面联动曲面与水平截线。半径平方小于零时报无实截线，等于零显示一个点，大于零显示圆及半径。","staticText":{"en":"At level k = −1, heights 0, 1, and 2 give no real trace, one point, and a circle of radius √3.","zh":"取 k = −1 时，高度 0、1、2 的截面依次为空、一个点、半径为 √3 的圆。"},"a11y":{"en":"At level k = −1, heights 0, 1, and 2 give no real trace, one point, and a circle of radius √3.","zh":"取 k = −1 时，高度 0、1、2 的截面依次为空、一个点、半径为 √3 的圆。"}}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**跟着算一遍**

比较 $x^2+y^2-z^2=k$。在高度 $z=h$，水平截线满足 $x^2+y^2=k+h^2$。若 $k=1$，每个高度都有圆。若 $k=-1$，仅 $|h|\ge1$ 时有点，故分成两叶。若 $k=0$，半径为 $|h|$，到锥顶收为一点。

**数值对照。** 取 k = −1 时，高度 0、1、2 的截面依次为空、一个点、半径为 √3 的圆。

</details>

<!-- site:block boundary -->

##### Where the rule changes

Divide by a negative right-hand side before counting signs in the normalized equation. With all quadratic coefficients of one sign, zero and incompatible levels give a point and an empty set respectively.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**边界与易错点**

右端为负时，应先把右端化为正一再数符号。二次项全同号时，零水平集可能是一个点，符号不相容的水平集则为空。

</details>

<!-- site:block check -->

##### Check your understanding

What real surface is $x^2-y^2-z^2=4$ and along which axis do the sheets separate?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

$x^2-y^2-z^2=4$ 是什么实曲面？两叶沿哪条轴分离？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

Normalize by $4$. Only the horizontal $x$ square is positive, and $x^2=4+y^2+z^2$ forces $|x|\ge2$. It is a two-sheet hyperboloid opening along the first axis.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

两边同除以 $4$。只有 $x$ 的平方项为正。$x^2=4+y^2+z^2$ 迫使 $|x|\ge2$，故为沿第一坐标轴张开的双叶双曲面。

</details>

</details>

<a id="la-quadric-free-direction"></a>

#### Tell paraboloids and cylinders apart / 从零特征值方向分辨抛物面与柱面

<!-- site:lesson {"id":"la-quadric-free-direction","status":"deep","phase":1,"prerequisites":["la-quadric-signs","la-conic-classification"]} -->

<!-- site:block why -->

##### Start here

When the quadratic part misses one squared coordinate, does that create a cylinder? Inspect whether the same coordinate occurs linearly.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**从问题出发**

二次部分缺少一个坐标的平方项，就一定是柱面吗？还得看该坐标是否以一次项出现。

</details>

<!-- site:block rule -->

##### Definition or rule

In principal coordinates, an absent variable gives a cylinder over the curve in the remaining variables. If a zero-eigenvalue coordinate enters linearly, solve for it. Two squared terms with the same sign then give an elliptic paraboloid, and opposite signs give a hyperbolic paraboloid when both coefficients are nonzero.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与条件**

在主轴坐标中，若变量完全缺席，就沿该方向把其余变量的曲线平移成柱面。若零特征值方向仍有一次项，将该变量解出来。另两个二次项系数非零时，同号给椭圆抛物面，异号给双曲抛物面。

</details>

<!-- site:block steps -->

##### Worked example

The surface $z=x^2-y^2$ has trace $z=x^2$ in $y=0$ and $z=-y^2$ in $x=0$. One goes up and the other down, explaining the saddle. By contrast $x^2-y^2=1$ leaves the vertical variable free and repeats the same hyperbola at each height.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**跟着算一遍**

曲面 $z=x^2-y^2$ 在 $y=0$ 中的截线为 $z=x^2$，在 $x=0$ 中的截线为 $z=-y^2$。一条向上、一条向下，形成鞍形。而 $x^2-y^2=1$ 让竖直变量自由，每个高度都重复同一条双曲线，得到双曲柱面。

</details>

<!-- site:block boundary -->

##### Where the rule changes

The rank of the quadratic part alone cannot settle the classification. Inspect remaining linear terms, constants, and possible degeneracies after the coordinate change.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**边界与易错点**

只凭二次部分的秩不足以定类，还需检查换坐标后保留的一次项、常数与可能的退化情形。

</details>

<!-- site:block check -->

##### Check your understanding

Classify $x^2+4y^2-2z+6=0$ and locate its vertex.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

判断 $x^2+4y^2-2z+6=0$ 的类型并找顶点。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

Rearrange to $z=3+x^2/2+2y^2$. Both squared coefficients are positive, giving an upward elliptic paraboloid with vertex $(0,0,3)$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

整理得 $z=3+x^2/2+2y^2$。两个平方项系数均正，因此为向上开口的椭圆抛物面，顶点 $(0,0,3)$。

</details>

</details>

<a id="la-quadric-rotation"></a>

#### Carry principal axes back to the original coordinates / 把曲面的主轴换回原坐标

<!-- site:lesson {"id":"la-quadric-rotation","status":"deep","phase":1,"prerequisites":["la-quadric-free-direction","la-spectral-theorem"]} -->

<!-- site:block why -->

##### Start here

A surface is recognizable in diagonal coordinates, but where is its long axis in the original room? The eigenvectors used for the rotation answer that question.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**从问题出发**

在主轴坐标中能认出曲面，但它的长轴在原空间中朝哪里？可以回到转轴时选的特征向量。

</details>

<!-- site:block rule -->

##### Definition or rule

For a positive definite quadratic part centered at $h$, the level $(x-h)^TA(x-h)=c$ with $c>0$ has semiaxis lengths $\sqrt{c/\lambda_i}$ along unit eigenvectors $q_i$. An axis endpoint is $h\pm\sqrt{c/\lambda_i}\,q_i$. A repeated eigenvalue permits any orthonormal axes in its eigenspace.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与条件**

对中心为 $h$、二次部分正定的曲面 $(x-h)^TA(x-h)=c$，当 $c>0$ 时，沿单位特征向量 $q_i$ 的半轴长为 $\sqrt{c/\lambda_i}$。相应端点为 $h\pm\sqrt{c/\lambda_i}\,q_i$。重复特征值的特征空间内可以任选正交单位方向作为轴。

</details>

<!-- site:block steps -->

##### Worked example

Consider $3x^2+4xy+3y^2+2z^2=10$. The planar block has eigenvalues $5,1$ along $(1,1,0)/\sqrt2$ and $(-1,1,0)/\sqrt2$. The vertical direction has eigenvalue $2$. Hence the semiaxes have lengths $\sqrt2,\sqrt{10},\sqrt5$ in that order. The longest follows the second diagonal direction.

$$
5s^2+t^2+2z^2=10,\qquad s=\frac{x+y}{\sqrt2},\quad t=\frac{-x+y}{\sqrt2}
$$

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**跟着算一遍**

对 $3x^2+4xy+3y^2+2z^2=10$，平面子块的特征值 $5,1$ 分别对应 $(1,1,0)/\sqrt2$ 与 $(-1,1,0)/\sqrt2$。竖直方向的特征值为 $2$。三个方向的半轴长依次为 $\sqrt2,\sqrt{10},\sqrt5$，最长者沿第二个对角方向。

$$
5s^2+t^2+2z^2=10,\qquad s=\frac{x+y}{\sqrt2},\quad t=\frac{-x+y}{\sqrt2}
$$

</details>

<!-- site:block boundary -->

##### Where the rule changes

Multiplying an axis length by an unnormalized eigenvector gives the wrong endpoint. Eigenvalues and their corresponding directions must remain paired.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**边界与易错点**

将半轴长乘未单位化的特征向量，会把端点放错。特征值也要始终与其对应方向配对。

</details>

<!-- site:block check -->

##### Check your understanding

Give one endpoint of the longest axis in the example, then verify the original equation.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

给出上例长轴的一个端点，代回原方程验证。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

Take $\sqrt{10}(-1,1,0)/\sqrt2=(-\sqrt5,\sqrt5,0)$. Substitution gives $15-20+15=10$. Negating the point gives the other endpoint.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

取 $\sqrt{10}(-1,1,0)/\sqrt2=(-\sqrt5,\sqrt5,0)$。代入得 $15-20+15=10$。将此点取负便得另一个端点。

</details>

</details>
