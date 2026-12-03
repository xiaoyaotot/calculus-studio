# Chapter 4 Analytic Geometry / 解析几何

[Course outline / 课程目录](../outline.md)

In Euclidean space a geometric question can often be reduced to an algebraic condition on displacement vectors. The dot product measures the component of a vector in a given direction, the cross product produces a normal in three dimensions, and the scalar triple product tests coplanarity. These operations give criteria for intersections and formulas for distances.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

在欧氏空间中，几何问题常可化为位移向量满足的代数条件。点积可用于计算向量在给定方向上的分量，三维空间中的叉积给出法向量，标量三重积则可检验共面性。利用这些运算，可以判别直线与平面的位置关系并求出距离。

</details>

## Topics / 本章知识点

- **4.1 Analytic Geometry and Cartesian Coordinates / 解析几何与直角坐标系**
  - [Cartesian coordinates and distance in the plane / 平面直角坐标与两点间的距离](#la-plane-coordinates)
  - [Cartesian coordinates and coordinate planes in space / 空间直角坐标与坐标平面](#la-space-coordinates)
  - [Position vectors and displacement vectors / 位置向量与位移向量](#la-displacement)
- **4.2 Algebra in Euclidean Geometry / 欧氏几何中的代数**
  - [The Euclidean norm and unit vectors / 欧氏范数与单位向量](#la-norm)
  - [The angle between two vectors / 两向量的夹角](#la-angle)
  - [The geometry of vector addition and scalar multiplication / 向量加法与数乘的几何意义](#la-vector-geometry)
  - [Orthogonal projection onto a line / 向量在直线上的正交投影](#la-projection-line)
  - [Properties of the dot product and the Cauchy–Schwarz inequality / 点积的性质与柯西–施瓦茨不等式](#la-dot-product)
  - [The cross product, normal vectors, and area / 向量积、法向量与面积](#la-cross-product)
  - [The scalar triple product and coplanarity / 混合积与向量共面判据](#la-triple-product)
- **4.3 Planes and Lines / 空间中的平面与直线**
  - [Plane sections of a surface / 曲面的平面截线](#la-surface-traces)
  - [The point–normal equation of a plane / 平面的点法式方程](#la-plane-equation)
  - [Relative positions, intersection, and angle of two planes / 两平面的位置关系、交线与夹角](#la-plane-pairs)
  - [Vector and parametric equations of a line in space / 空间直线的向量方程与参数方程](#la-line-equation)
  - [Relative positions of two lines in space / 空间中两条直线的位置关系](#la-line-pairs)
  - [Relative position and angle of a line and a plane / 直线与平面的位置关系及夹角](#la-line-plane)
  - [Distance from a point to a plane or a line / 点到平面或直线的距离](#la-point-distances)

<a id="section-4-1"></a>

## 4.1 Analytic Geometry and Cartesian Coordinates / 解析几何与直角坐标系


<a id="section-4-1-1"></a>

### 4.1.1 Cartesian Coordinates in the Plane / 平面直角坐标系

<a id="la-plane-coordinates"></a>

#### Cartesian coordinates and distance in the plane / 平面直角坐标与两点间的距离

<!-- site:lesson {"id":"la-plane-coordinates","status":"deep","phase":1,"prerequisites":["la-euclidean-space"],"aliases":["Locate points and measure separation in the plane","在平面坐标中定位和测距"]} -->

<!-- site:block why -->

##### Motivation

Two points have signed coordinates, possibly negative. Why does their distance depend only on the differences?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

两个点的坐标都有正负，为什么它们之间的距离只由坐标差决定？

</details>

<!-- site:block rule -->

##### Concepts and results

Choose an origin and perpendicular unit axes. For $P=(x_1,y_1)$ and $Q=(x_2,y_2)$, their displacement is $(x_2-x_1,y_2-y_1)$ and their distance is $\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$. The horizontal and vertical displacements are legs of a right triangle.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

选定原点与两条相互垂直的单位坐标轴。对 $P=(x_1,y_1)$、$Q=(x_2,y_2)$，从前者到后者的位移为 $(x_2-x_1,y_2-y_1)$，距离为 $\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$。水平、竖直位移构成直角三角形的两条直角边。

</details>

<!-- site:block steps -->

##### Worked example

For $P=(-1,2)$ and $Q=(3,-1)$, moving from the first point to the second goes four units right and three down. The distance is $5$ and the midpoint is $(1,1/2)$, the average of the corresponding coordinates.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

从 $P=(-1,2)$ 到 $Q=(3,-1)$，向右走四、向下走三。距离为 $5$。逐坐标取平均得中点 $(1,1/2)$。

</details>

<!-- site:block boundary -->

##### Scope and cautions

The Pythagorean formula assumes perpendicular axes with the stated unit scale. On a slanted grid two coordinate steps need not make a right triangle.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

这个勾股公式依赖坐标轴垂直，且以给定单位计量。斜坐标网格中的两个步长未必构成直角。

</details>

<!-- site:block check -->

##### Self-check

Translate both points by $(2,3)$. What changes in their displacement?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

把两点同时平移 $(2,3)$。它们之间的位移会怎样变化？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Write the translated start and end points and cancel the common translation in their difference.

**Solution**

$$
(Q+d)-(P+d)=Q-P,\quad d=(2,3),\qquad \|(4,-3)\|=\sqrt{4^2+(-3)^2}=5
$$

The added coordinates cancel when subtracting. The displacement remains $(4,-3)$, so the distance remains $5$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

分别写出平移后的起点和终点，在坐标差中约去共同的平移向量。

**解答**

$$
(Q+d)-(P+d)=Q-P,\quad d=(2,3),\qquad \|(4,-3)\|=\sqrt{4^2+(-3)^2}=5
$$

做坐标差时，同加的量相消。位移仍为 $(4,-3)$，距离仍为 $5$。

</details>

</details>


<a id="section-4-1-2"></a>

### 4.1.2 Cartesian Coordinates in Space / 空间直角坐标系

<a id="la-space-coordinates"></a>

#### Cartesian coordinates and coordinate planes in space / 空间直角坐标与坐标平面

<!-- site:lesson {"id":"la-space-coordinates","status":"deep","phase":1,"prerequisites":["la-plane-coordinates"],"aliases":["Read coordinate planes and traces in space","识别三维坐标平面与截线"]} -->

<!-- site:block why -->

##### Motivation

What does specifying just one coordinate of a point in space leave free?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

在空间中只指定一个坐标，仍留下几个自由量？

</details>

<!-- site:block rule -->

##### Concepts and results

In a right-handed orthonormal frame the coordinate planes have equations $z=0$, $y=0$, and $x=0$. Fixing one coordinate locates a parallel plane. Fixing two locates a line parallel to the remaining axis.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

在右手正交单位坐标系中，三个坐标平面分别满足 $z=0$、$y=0$、$x=0$。固定一个坐标得到与某坐标面平行的平面。固定两个坐标则得到平行于剩余坐标轴的直线。

</details>

<!-- site:block steps -->

##### Worked example

The point $P=(-2,1,3)$ has perpendicular foot $(-2,1,0)$ on the $xy$-plane. Its perpendicular distance to that plane is $|3|=3$. On the line $x=-2,y=1$, the free coordinate $z$ ranges over all reals.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

点 $P=(-2,1,3)$ 在 $xy$ 平面上的垂足为 $(-2,1,0)$，距离是 $|3|=3$。在直线 $x=-2,y=1$ 上，坐标 $z$ 可以取任意实数。

</details>

<!-- site:block boundary -->

##### Scope and cautions

A point with one zero coordinate generally lies in a coordinate plane. To lie on a coordinate axis it must satisfy two coordinate equations.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

一个坐标为零通常只能说明点在坐标平面上。要在某条坐标轴上，需要同时满足两个坐标方程。

</details>

<!-- site:block check -->

##### Self-check

Describe the common set $y=0$ and $z=2$. Does it contain the origin?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

同时满足 $y=0$ 与 $z=2$ 的点组成什么图形？经过原点吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Insert the two fixed coordinates into a parametrization and leave the remaining coordinate free.

**Solution**

$(x,y,z)=(0,0,2)+t(1,0,0),\qquad t\in\mathbb R.$

It is the line $(t,0,2)$ parallel to the first axis. Every point on it has third coordinate two, so the origin lies off it.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

将固定的两个坐标直接写入参数式，其余坐标自由取值。

**解答**

$(x,y,z)=(0,0,2)+t(1,0,0),\qquad t\in\mathbb R.$

是平行于第一坐标轴的直线 $(t,0,2)$。线上点的第三坐标恒为二，故它不过原点。

</details>

</details>


<a id="section-4-1-3"></a>

### 4.1.3 Vectors in Cartesian Coordinates / 直角坐标系中的向量

<a id="la-displacement"></a>

#### Position vectors and displacement vectors / 位置向量与位移向量

<!-- site:lesson {"id":"la-displacement","status":"deep","phase":1,"prerequisites":["la-space-coordinates"],"aliases":["Distinguish a point from a displacement","点与位移向量的区别"]} -->

<!-- site:block why -->

##### Motivation

Does an arrow change when you slide its tail and tip by the same amount? Its displacement is measured by subtracting endpoints.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

把箭头的起点和终点同时平移，位移会改变吗？位移是用终点减起点得到的。

</details>

<!-- site:block rule -->

##### Concepts and results

For points $P,Q$ in Cartesian coordinates, $\overrightarrow{PQ}=Q-P$. A displacement has a magnitude and direction independent of its tail. A position vector $\overrightarrow{OP}$ also specifies a point once the origin has been fixed.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

对直角坐标系中的点 $P,Q$，有 $\overrightarrow{PQ}=Q-P$。位移的大小和方向与箭头起点无关。选定原点后，位置向量 $\overrightarrow{OP}$ 还可指定一个点。

</details>

<!-- site:block steps -->

##### Worked example

Take $P=(1,-2,0)$ and $Q=(3,1,4)$. Then $Q-P=(2,3,4)$. Starting at $S=(-1,0,1)$ and applying the same displacement ends at $(1,3,5)$, though the endpoint name has changed.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

取 $P=(1,-2,0)$、$Q=(3,1,4)$，则 $Q-P=(2,3,4)$。从 $S=(-1,0,1)$ 出发沿同一位移到达 $(1,3,5)$，终点不同，位移相同。

</details>

<!-- site:block boundary -->

##### Scope and cautions

Reversing the order of subtraction reverses direction. It preserves length, which is why a sign error may escape a distance-only check.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

颠倒相减顺序会反转方向，却不改变长度，因此只验算距离可能发现不了符号错。

</details>

<!-- site:block check -->

##### Self-check

Given $P=(2,1,-1)$ and $\overrightarrow{QP}=(1,0,2)$, find $Q$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

若 $P=(2,1,-1)$ 且 $\overrightarrow{QP}=(1,0,2)$，求 $Q$。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

The displacement runs from $Q$ to $P$, so recover the starting point by subtraction.

**Solution**

$Q=P-\overrightarrow{QP}=(2-1,1-0,-1-2).$

Since $P-Q=(1,0,2)$, subtract the displacement from $P$ to get $Q=(1,1,-3)$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

位移从 $Q$ 指向 $P$，所以应从终点减去位移求起点。

**解答**

$Q=P-\overrightarrow{QP}=(2-1,1-0,-1-2).$

因为 $P-Q=(1,0,2)$，从 $P$ 减去这个位移，得 $Q=(1,1,-3)$。

</details>

</details>


<a id="section-4-2"></a>

## 4.2 Algebra in Euclidean Geometry / 欧氏几何中的代数


<a id="section-4-2-1"></a>

### 4.2.1 Euclidean Length / 欧氏长度

<a id="la-norm"></a>

#### The Euclidean norm and unit vectors / 欧氏范数与单位向量

<!-- site:lesson {"id":"la-norm","status":"deep","phase":1,"prerequisites":["la-displacement"],"aliases":["Measure length and construct a unit direction","测量长度并构造单位方向"]} -->

<!-- site:block why -->

##### Motivation

How can you keep the direction of $(2,-1,2)$ while making the arrow exactly one unit long?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

怎样保留 $(2,-1,2)$ 的方向，同时把箭头的长度改为一？

</details>

<!-- site:block rule -->

##### Concepts and results

The Euclidean norm is $\|u\|=\sqrt{\sum_i u_i^2}$. It is nonnegative, is zero only for the zero vector, and obeys $\|cu\|=|c|\,\|u\|$. For $u\ne0$, its unit direction is $u/\|u\|$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

欧氏范数为 $\|u\|=\sqrt{\sum_i u_i^2}$。它非负，只有零向量的范数为零，并满足 $\|cu\|=|c|\,\|u\|$。当 $u\ne0$ 时，对应的同向单位向量是 $u/\|u\|$。

</details>

<!-- site:block steps -->

##### Worked example

For $u=(2,-1,2)$ the sum of squares is $4+1+4=9$. Divide all coordinates by $3$ to obtain $(2/3,-1/3,2/3)$. Its squared length is $1$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $u=(2,-1,2)$，分量平方和为 $4+1+4=9$。各分量同除以 $3$ 得 $(2/3,-1/3,2/3)$，其长度的平方为 $1$。

</details>

<!-- site:block boundary -->

##### Scope and cautions

Using the squared norm as divisor generally produces the wrong length. The zero vector has no distinguished unit direction.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

把平方和直接当成除数通常得不到单位长度。零向量也没有确定的单位方向。

</details>

<!-- site:block check -->

##### Self-check

Give both unit vectors parallel to $(0,-4,3)$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

求平行于 $(0,-4,3)$ 的两个单位向量。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Write a parallel vector as a scalar multiple and impose unit length.

**Solution**

$$
\|\lambda(0,-4,3)\|=|\lambda|\sqrt{16+9}=1\Rightarrow \lambda=\pm1/5
$$

The length is $5$. Dividing by it gives $(0,-4/5,3/5)$. Negating gives $(0,4/5,-3/5)$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

平行向量都是原向量的数乘，用长度为一来确定倍数。

**解答**

$$
\|\lambda(0,-4,3)\|=|\lambda|\sqrt{16+9}=1\Rightarrow \lambda=\pm1/5
$$

长度为 $5$。同向单位向量为 $(0,-4/5,3/5)$，反向单位向量为 $(0,4/5,-3/5)$。

</details>

</details>


<a id="section-4-2-2"></a>

### 4.2.2 The Angle Between Two Vectors / 两向量的夹角

<a id="la-angle"></a>

#### The angle between two vectors / 两向量的夹角

<!-- site:lesson {"id":"la-angle","status":"deep","phase":1,"prerequisites":["la-norm","la-euclidean-space"],"aliases":["Recover an angle from coordinates","从坐标求夹角"]} -->

<!-- site:block why -->

##### Motivation

For two nonzero vectors, can you decide whether their opening angle is acute before taking an inverse cosine?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

给定两个非零向量，在计算反余弦以前，能否先判断夹角是否为锐角？

</details>

<!-- site:block rule -->

##### Concepts and results

For nonzero $u,v$, their angle $\theta\in[0,\pi]$ satisfies $\cos\theta=(u^Tv)/(\|u\|\,\|v\|)$. The sign distinguishes acute, right, and obtuse angles for noncollinear vectors. Parallel directions give the endpoints of the interval.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

非零向量 $u,v$ 的夹角 $\theta\in[0,\pi]$ 满足 $\cos\theta=(u^Tv)/(\|u\|\,\|v\|)$。对非共线向量，点积的正、零、负分别表示锐角、直角、钝角。共线时夹角可能落在区间端点。

</details>

<!-- site:block steps -->

##### Worked example

For $u=(1,0)$ and $v=(-1,1)$ the dot product is $-1$ and the lengths are $1$ and $\sqrt2$. Thus $\cos\theta=-1/\sqrt2$ and $\theta=3\pi/4$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $u=(1,0)$、$v=(-1,1)$，点积为 $-1$，长度分别为 $1$、$\sqrt2$。故 $\cos\theta=-1/\sqrt2$，得 $\theta=3\pi/4$。

</details>

<!-- site:block boundary -->

##### Scope and cautions

A zero vector has dot product zero with everything, yet the angle formula has a zero denominator. Its angle with another vector is undefined.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

零向量与任意向量的点积为零，但夹角公式的分母为零，因此此时夹角无定义。

</details>

<!-- site:block check -->

##### Self-check

If $v$ is replaced by $-2v$ in the example, what is the new angle?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

若把上例的 $v$ 换成 $-2v$，新夹角是多少？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Reversal gives the supplementary angle, as the normalized dot product also shows.

**Solution**

$$
\cos\theta'=\dfrac{-2u^Tv}{2\|u\|\|v\|}=-\cos(3\pi/4)=\frac1{\sqrt2}
$$

The cosine changes sign because the negative factor reverses direction and its magnitude cancels on normalization. The new angle is $\pi/4$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

方向反转时原角与新角互补，也可以直接比较归一化后的点积。

**解答**

$$
\cos\theta'=\dfrac{-2u^Tv}{2\|u\|\|v\|}=-\cos(3\pi/4)=\frac1{\sqrt2}
$$

负号使方向反转，倍数的绝对值在归一化时约掉，所以余弦变号，新夹角为 $\pi/4$。

</details>

</details>


<a id="section-4-2-3"></a>

### 4.2.3 Geometric Interpretation of Vector Operations / 向量运算的几何解释

<a id="la-vector-geometry"></a>

#### The geometry of vector addition and scalar multiplication / 向量加法与数乘的几何意义

<!-- site:lesson {"id":"la-vector-geometry","status":"deep","phase":1,"prerequisites":["la-displacement","la-norm"],"aliases":["Add arrows head to tail","用首尾相接解释向量运算"]} -->

<!-- site:block why -->

##### Motivation

Two successive movements carry you from $P$ to $Q$ and then to $R$. What single arrow has the same effect?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

先从 $P$ 到 $Q$，再到 $R$，哪一个箭头能替代这两步？

</details>

<!-- site:block rule -->

##### Concepts and results

Head-to-tail addition gives $\overrightarrow{PQ}+\overrightarrow{QR}=\overrightarrow{PR}$. With a common tail, a parallelogram diagonal gives the sum. Subtraction adds a reversed arrow. Multiplying by $c$ scales length by $|c|$ and reverses direction if $c<0$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

首尾相接得到 $\overrightarrow{PQ}+\overrightarrow{QR}=\overrightarrow{PR}$。共起点作平行四边形，其从起点出发的对角线给出和向量。减法等于加反向箭头。乘 $c$ 将长度变为 $|c|$ 倍，若 $c<0$ 则反转方向。

</details>

<!-- site:block steps -->

##### Worked example

For $u=(2,1)$ and $v=(-1,2)$, move to $(2,1)$ and then to $(1,3)$. Starting with $v$ reaches the same point because the opposite sides of the parallelogram are equal displacements.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $u=(2,1)$ 与 $v=(-1,2)$，先到 $(2,1)$，再到 $(1,3)$。若先走 $v$，再走另一个位移，也会到同一终点，因为平行四边形对边对应相同位移。

</details>

<!-- site:block boundary -->

##### Scope and cautions

Generally $\|u+v\|\le\|u\|+\|v\|$. Equality for two nonzero vectors requires the same direction. Walking in opposite directions can cancel distance in the resultant displacement.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

一般有 $\|u+v\|\le\|u\|+\|v\|$。两个非零向量要取等号，必须同向。反向行走时，合位移的长度可能因抵消而变小。

</details>

<!-- site:block check -->

##### Self-check

If $u$ and $v$ have a common tail, which arrow is $v-u$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

$u$ 与 $v$ 共起点时，$v-u$ 是哪一个箭头？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Use the head-to-tail rule to find the displacement that completes the trip to the tip of $v$.

**Solution**

$O+u=P,\quad O+v=Q,\qquad \overrightarrow{PQ}=Q-P=(O+v)-(O+u).$

It points from the tip of $u$ to the tip of $v$. Adding it to $u$ gives exactly $v$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

用首尾相接法找使总位移恰好为 $v$ 的第二段位移。

**解答**

$O+u=P,\quad O+v=Q,\qquad \overrightarrow{PQ}=Q-P=(O+v)-(O+u).$

它从 $u$ 的终点指向 $v$ 的终点。把它接在 $u$ 后面，恰好得到 $v$。

</details>

</details>


<a id="section-4-2-4"></a>

### 4.2.4 Vector Projection / 向量的投影

<a id="la-projection-line"></a>

#### Orthogonal projection onto a line / 向量在直线上的正交投影

<!-- site:lesson {"id":"la-projection-line","status":"deep","phase":1,"prerequisites":["la-angle","la-vector-geometry"],"aliases":["Find the closest point on a vector line","用垂直残差求直线上的最近点"]} -->

<!-- site:block why -->

##### Motivation

To approximate an arrow $v$ by a multiple of $u$, how large should that multiple be? Slide the tip along the line until the remaining error is perpendicular to it.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

用 $u$ 的某个倍数逼近 $v$，倍数应该多大？沿直线移动终点，直到误差垂直于直线。

</details>

<!-- site:block rule -->

##### Orthogonal projection onto a line

Let $u\ne0$ and $v$ lie in $\mathbb R^n$ with its Euclidean dot product. Seek a point $p=\alpha u$ on the line $\operatorname{span}(u)$ such that $v-p$ is perpendicular to $u$. The equation $u^T(v-\alpha u)=0$ gives $\alpha=(u^Tv)/(u^Tu)$, since $u^Tu=\|u\|^2>0$. Thus the orthogonal projection is $p=\alpha u$. Its signed scalar component in the direction $u/\|u\|$ is $u^Tv/\|u\|$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**直线上的正交投影**

设 $u,v\in\mathbb R^n$，$u\ne0$，采用欧氏内积。在直线 $\operatorname{span}(u)$ 上求点 $p=\alpha u$，使 $v-p$ 垂直于 $u$。由 $u^T(v-\alpha u)=0$ 及 $u^Tu=\|u\|^2>0$，解得 $\alpha=(u^Tv)/(u^Tu)$，故正交投影向量为 $p=\alpha u$。$v$ 沿单位方向 $u/\|u\|$ 的有向标量投影是 $u^Tv/\|u\|$。

</details>

<!-- site:block steps -->

##### Worked example

For $v=(2,0)$ and $u=(1,1)$ the coefficient is $2/2=1$, so $p=(1,1)$. The residual is $(1,-1)$ with dot product zero against $u$. At another point $tu$, the squared distance is $(2-t)^2+t^2=2(t-1)^2+2$, smallest at $t=1$.

**Compare the values.** Scaling the direction by 1, 3, or −1 gives coefficients 1, 1/3, or −1. The foot stays at (1, 1).

<!-- site:visual
{"id":"la-visual-projection-line","lessonId":"la-projection-line","kind":"projection-foot","mountBlock":"steps","data":{"point":[2,0],"direction":[1,1],"directionScale":[1,3,-1],"foot":[1,1],"residual":[1,-1]},"behavior":"切换方向向量的倍数，在共同的垂足处标直角；分别显示投影系数、向量投影及残差。","staticText":{"en":"Scaling the direction by 1, 3, or −1 gives coefficients 1, 1/3, or −1. The foot stays at (1, 1).","zh":"将方向乘 1、3、−1，系数分别为 1、1/3、−1。垂足均为 (1, 1)。"},"a11y":{"en":"Scaling the direction by 1, 3, or −1 gives coefficients 1, 1/3, or −1. The foot stays at (1, 1).","zh":"将方向乘 1、3、−1，系数分别为 1、1/3、−1。垂足均为 (1, 1)。"}}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $v=(2,0)$、$u=(1,1)$，投影系数为 $2/2=1$，故 $p=(1,1)$。残差 $(1,-1)$ 与 $u$ 的点积为零。若改取直线上另一点 $tu$，距离平方为 $(2-t)^2+t^2=2(t-1)^2+2$，在 $t=1$ 处最小。

**数值对照。** 将方向乘 1、3、−1，系数分别为 1、1/3、−1。垂足均为 (1, 1)。

</details>

<!-- site:block proof -->

##### Justification

For any other point on the line, $v-tu=(v-p)+(p-tu)$ has perpendicular summands. The squared norm is $\|v-p\|^2+\|p-tu\|^2$, minimized only when $tu=p$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**论证**

对直线上任一点，$v-tu=(v-p)+(p-tu)$ 的两项相互垂直。故距离平方为 $\|v-p\|^2+\|p-tu\|^2$，仅在 $tu=p$ 时取最小。

</details>

<!-- site:block boundary -->

##### Scope and cautions

The unit-vector shortcut $(v^Tu)u$ assumes $\|u\|=1$. An unnormalized direction requires the denominator $u^Tu$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

简式 $(v^Tu)u$ 要求 $\|u\|=1$。方向向量未单位化时，必须保留分母 $u^Tu$。

</details>

<!-- site:block check -->

##### Self-check

Project $(2,0)$ onto the direction $(3,3)$. Does rescaling the direction move the foot?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

把 $(2,0)$ 投影到方向 $(3,3)$ 上。将方向向量乘三会移动垂足吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Project the point onto the direction vector and verify the foot by orthogonality.

**Solution**

$$
\operatorname{proj}_{d}p=\dfrac{p\cdot d}{d\cdot d}d,\quad p-(1,1)=(1,-1),\quad (1,-1)\cdot(3,3)=0
$$

The coefficient is $6/18=1/3$. It multiplies $(3,3)$ to give $(1,1)$ again. The line is unchanged.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

求点在直线方向上的向量投影，再以垂直性检查垂足。

**解答**

$$
\operatorname{proj}_{d}p=\dfrac{p\cdot d}{d\cdot d}d,\quad p-(1,1)=(1,-1),\quad (1,-1)\cdot(3,3)=0
$$

系数为 $6/18=1/3$，乘 $(3,3)$ 仍得 $(1,1)$。方向向量的长度变了，所张成的直线相同。

</details>

</details>


<a id="section-4-2-5"></a>

### 4.2.5 Inner Product / 内积

<a id="la-dot-product"></a>

#### Properties of the dot product and the Cauchy–Schwarz inequality / 点积的性质与柯西–施瓦茨不等式

<!-- site:lesson {"id":"la-dot-product","status":"deep","phase":1,"prerequisites":["la-projection-line","la-outer-product"],"aliases":["Use the dot product to split lengths and test perpendicularity","用内积分解长度并判断垂直","格拉姆矩阵","Gram matrix"]} -->

<!-- site:block why -->

##### Motivation

How much longer is the sum of two arrows than Pythagoras predicts? The extra term measures their alignment.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

两个箭头相加时，长度平方比勾股关系多出多少？这项差额反映方向之间的关系。

</details>

<!-- site:block rule -->

##### Concepts and results

For real coordinate vectors the dot product is symmetric and linear in each input. In particular $\|u+v\|^2=\|u\|^2+2u^Tv+\|v\|^2$. The Cauchy–Schwarz bound $|u^Tv|\le\|u\|\|v\|$ follows by comparing a projection length to the original length.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

实坐标向量的点积对称，并且对每个变量分别线性。特别有 $\|u+v\|^2=\|u\|^2+2u^Tv+\|v\|^2$。投影长度不超过原向量长度，从而得到柯西–施瓦茨不等式 $|u^Tv|\le\|u\|\|v\|$。

</details>

<!-- site:block steps -->

##### Worked example

For $u=(1,2,-1)$ and $v=(2,0,2)$, $u^Tv=2+0-2=0$. The squared lengths are $6$ and $8$. Their sum $(3,2,1)$ has squared length $14$, as the identity predicts.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $u=(1,2,-1)$、$v=(2,0,2)$，有 $u^Tv=2+0-2=0$。长度平方分别为 $6$ 与 $8$。和向量 $(3,2,1)$ 的长度平方是 $14$，与恒等式吻合。

</details>

<!-- site:block proof -->

##### Justification

For $u\ne0$ let $p$ be the projection of $v$ onto its line. Pythagoras gives $\|p\|^2+\|v-p\|^2=\|v\|^2$. Substitute $\|p\|=|u^Tv|/\|u\|$ and multiply by $\|u\|$ to obtain Cauchy–Schwarz. Equality occurs when the residual is zero. If either vector is zero, equality holds directly.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**论证**

若 $u\ne0$，以 $p$ 表示 $v$ 在该直线上的投影。由勾股关系 $\|p\|^2+\|v-p\|^2=\|v\|^2$，投影长度不超过原长度。代入 $\|p\|=|u^Tv|/\|u\|$，再乘 $\|u\|$ 就得到柯西–施瓦茨不等式。残差为零时取等号。若有零向量，直接代入也取等号。

</details>

<!-- site:block boundary -->

##### Coordinate formulas in a general basis

The coordinate formula $u^Tv$ for the Euclidean inner product holds in every orthonormal basis. For a general basis $B=(b_1,\ldots,b_n)$, let $G$ be the Gram matrix with entries $G_{ij}=b_i^Tb_j$. Expanding the two vectors in $B$ gives $\langle u,v\rangle=[u]_B^T G[v]_B$. For example, in the basis $((2,0),(0,1))$ the first basis vector has coordinates $(1,0)$ but squared length $4$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**一般基下的内积公式**

欧氏内积的逐坐标乘积求和公式在任意标准正交基下都成立。对一般基 $B=(b_1,\ldots,b_n)$，令 $G_{ij}=b_i^Tb_j$。把两向量各自按 $B$ 展开，可得 $\langle u,v\rangle=[u]_B^T G[v]_B$，其中 $G$ 称为格拉姆矩阵。例如，取基 $((2,0),(0,1))$，第一个基向量在该基下的坐标是 $(1,0)$，但其长度平方为 $4$。

</details>

<!-- site:block check -->

##### Self-check

If $\|u\|=\|v\|$, what is $(u+v)^T(u-v)$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

若 $\|u\|=\|v\|$，求 $(u+v)^T(u-v)$。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Expand all four dot products and use symmetry to cancel the cross terms.

**Solution**

$(u+v)^T(u-v)=u^Tu-u^Tv+v^Tu-v^Tv,\qquad u^Tv=v^Tu.$

Expanding cancels the mixed terms by symmetry, leaving $\|u\|^2-\|v\|^2=0$. This proves orthogonality of the two diagonals of the parallelogram with equal-length sides.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

先展开四个点积，再用对称性抵消交叉项。

**解答**

$(u+v)^T(u-v)=u^Tu-u^Tv+v^Tu-v^Tv,\qquad u^Tv=v^Tu.$

展开后，两个交叉项由对称性相消，留下 $\|u\|^2-\|v\|^2=0$。故由等长邻边构成的平行四边形的两条对角线相互正交。

</details>

</details>


<a id="section-4-2-6"></a>

### 4.2.6 Cross Product / 叉积

<a id="la-cross-product"></a>

#### The cross product, normal vectors, and area / 向量积、法向量与面积

<!-- site:lesson {"id":"la-cross-product","status":"deep","phase":1,"prerequisites":["la-dot-product","la-det-three"],"aliases":["Find a normal and an area with the cross product","用叉积求法向量与面积"]} -->

<!-- site:block why -->

##### Motivation

Two independent spatial directions determine a plane. Which vector is perpendicular to both, and how should its sign be chosen?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

两个无关的空间方向张成一个平面。哪个向量垂直于二者，方向的正负怎样确定？

</details>

<!-- site:block rule -->

##### Concepts and results

In right-handed $\mathbb R^3$, $u\times v=(u_2v_3-u_3v_2,\ u_3v_1-u_1v_3,\ u_1v_2-u_2v_1)$. Its direction follows the right-hand rule when nonzero. Its length $\|u\|\,\|v\|\sin\theta$ is the parallelogram area for nonzero inputs.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

在右手系 $\mathbb R^3$ 中，$u\times v=(u_2v_3-u_3v_2,\ u_3v_1-u_1v_3,\ u_1v_2-u_2v_1)$。非零时方向由右手定则给出，其长度 $\|u\|\,\|v\|\sin\theta$ 是两个非零向量张成的平行四边形面积。

</details>

<!-- site:block steps -->

##### Worked example

For $u=(1,0,1)$ and $v=(0,2,0)$, $u\times v=(-2,0,2)$. Dotting with either input gives zero. The triangle formed by the two edges has half the parallelogram area, namely $\sqrt2$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

取 $u=(1,0,1)$、$v=(0,2,0)$，得 $u\times v=(-2,0,2)$。与任一输入作点积都为零。两条边构成的三角形面积是平行四边形的一半，即 $\sqrt2$。

</details>

<!-- site:block boundary -->

##### Scope and cautions

Swapping the order negates the vector. For parallel inputs the cross product is zero and supplies no normal direction, although normals to the common line exist.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

交换顺序会使结果反向。平行向量的叉积为零，无法据此选定法向量，尽管公共直线有许多法向量。

</details>

<!-- site:block check -->

##### Self-check

Take $u=(1,0,0)$ and $v=(0,0,1)$. Which way does $u\times v$ point?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

取 $u=(1,0,0)$、$v=(0,0,1)$，$u\times v$ 指向何方？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Apply the right-handed component formula in the specified order.

**Solution**

$u\times v=(0\cdot1-0\cdot0,\;0\cdot0-1\cdot1,\;1\cdot0-0\cdot0).$

Substitution gives $(0,-1,0)$. The order is the reverse of $e_3\times e_1=e_2$, explaining the negative sign.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

按给定向量顺序使用右手系的分量公式。

**解答**

$u\times v=(0\cdot1-0\cdot0,\;0\cdot0-1\cdot1,\;1\cdot0-0\cdot0).$

代入得 $(0,-1,0)$。其顺序与 $e_3\times e_1=e_2$ 相反，故为负方向。

</details>

</details>


<a id="section-4-2-7"></a>

### 4.2.7 The Scalar Triple Product / 标量三重积（混合积）

<a id="la-triple-product"></a>

#### The scalar triple product and coplanarity / 混合积与向量共面判据

<!-- site:lesson {"id":"la-triple-product","status":"deep","phase":1,"prerequisites":["la-cross-product","la-det-three"],"aliases":["Test coplanarity with signed volume","用有向体积检验共面"]} -->

<!-- site:block why -->

##### Motivation

Three edges start at a common corner. How can you use the area of the base and a signed height to compute their volume?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

三条棱从同一顶点出发，怎样由底面积和有向高度算出体积？

</details>

<!-- site:block rule -->

##### The scalar triple product

The scalar triple product is $(u\times v)^Tw=\det[u\ v\ w]$. Its absolute value is parallelepiped volume. It vanishes precisely when the three directions are linearly dependent, equivalently coplanar through the origin.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**混合积**

标量三重积为 $(u\times v)^Tw=\det[u\ v\ w]$，绝对值就是平行六面体体积。它为零当且仅当三向量线性相关，等价于它们落在同一过原点的平面内。

</details>

<!-- site:block steps -->

##### Worked example

Choose $u=(1,0,0)$, $v=(0,2,0)$, $w=(1,1,3)$. The base normal is $(0,0,2)$. Dotting with $w$ gives $6$. Its horizontal components do not contribute to the signed height.

$$
\det\begin{pmatrix}1&0&1\\0&2&1\\0&0&3\end{pmatrix}=6
$$

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

取 $u=(1,0,0)$、$v=(0,2,0)$、$w=(1,1,3)$，底面法向量为 $(0,0,2)$。与 $w$ 点乘得 $6$。最后一条棱的水平分量对有向高度没有贡献。

$$
\det\begin{pmatrix}1&0&1\\0&2&1\\0&0&3\end{pmatrix}=6
$$

</details>

<!-- site:block boundary -->

##### Scope and cautions

For four endpoints, first take three displacements from the same endpoint. Using three position vectors from an unrelated origin tests a different configuration.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

判断四点是否共面，应从其中同一点引出三个差向量。直接取相对其他原点的三个位置向量，检验的可能是另一组对象。

</details>

<!-- site:block check -->

##### Self-check

Keeping the first two edges above, which values of $s$ make $w=(1,1,s)$ coplanar with them?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

保持上例前两条棱不变，$s$ 取何值时 $w=(1,1,s)$ 与它们共面？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

The base normal is nonzero, so coplanarity is equivalent to its dot product with the third edge vanishing.

**Solution**

$u\times v=(0,0,2),\qquad (u\times v)^Tw=0\cdot1+0\cdot1+2s.$

The triple product is $2s$, which vanishes exactly at $s=0$. The third endpoint then lies in the base plane.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

底面法向量非零，因此用第三条棱与它的点积检验共面。

**解答**

$u\times v=(0,0,2),\qquad (u\times v)^Tw=0\cdot1+0\cdot1+2s.$

混合积为 $2s$，当且仅当 $s=0$ 时等于零，此时第三条棱的终点落在底面内。

</details>

</details>


<a id="section-4-3"></a>

## 4.3 Planes and Lines / 空间中的平面与直线


<a id="section-4-3-1"></a>

### 4.3.1 Equations and Graphs of Surfaces / 空间曲面的方程与图形

<a id="la-surface-traces"></a>

#### Plane sections of a surface / 曲面的平面截线

<!-- site:lesson {"id":"la-surface-traces","status":"deep","phase":1,"prerequisites":["la-space-coordinates"],"aliases":["Sketch a surface by taking traces","用截线识别空间曲面"]} -->

<!-- site:block why -->

##### Motivation

A single equation in three unknowns often describes a surface. How could you inspect its shape without drawing in three dimensions first?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

三元方程常描述曲面。不先画立体图，怎样获得它的形状信息？

</details>

<!-- site:block rule -->

##### Concepts and results

The solution set of $F(x,y,z)=0$ is a locus in space. Fix a coordinate, such as $z=c$, and solve the remaining planar equation to obtain a trace. Repeat at several values and in more than one coordinate direction.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

$F(x,y,z)=0$ 的解集是空间中的点集。固定一个坐标，例如令 $z=c$，再解剩下的平面方程，就得到截线。改变截取的值，并换方向再截，可获得更多形状信息。

</details>

<!-- site:block steps -->

##### Worked example

For $x^2+y^2=z$, the trace at $z=1$ is a unit circle. At $z=4$ it has radius two, at zero it is a single point, and below zero it is empty. The vertical trace $y=0$ reads $z=x^2$. Together these describe an upward-opening paraboloid.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $x^2+y^2=z$，$z=1$ 的截线是单位圆，$z=4$ 的截线半径为二，零高度缩为一点，负高度无实点。再取竖直截面 $y=0$ 得 $z=x^2$，可识别为向上开口的抛物面。

</details>

<!-- site:block boundary -->

##### Scope and cautions

A missing coordinate indicates translation invariance in that direction. Certain equations have only a line, one point, or the empty set of real solutions.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

某个坐标缺席时，沿该方向平移仍满足原式。有些方程的实解集只是一条线、一个点，甚至是空集。

</details>

<!-- site:block check -->

##### Self-check

What is $x^2+y^2=1$ in three-dimensional space?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

在三维空间中，$x^2+y^2=1$ 表示什么？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Identify the cross section at a fixed height and then allow every real height.

**Solution**

$$
(x,y,z)=(\cos\theta,\sin\theta,t),\qquad 0\le\theta<2\pi,\quad t\in\mathbb R
$$

Every horizontal slice is the same unit circle, and $z$ is unrestricted. Stacking the circles produces the circular cylinder about the vertical axis.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

固定高度判别水平截线，再让高度遍历所有实数。

**解答**

$$
(x,y,z)=(\cos\theta,\sin\theta,t),\qquad 0\le\theta<2\pi,\quad t\in\mathbb R
$$

每个水平截面都是同一单位圆，$z$ 可任意取值。把这些圆叠起来便得到以竖轴为轴的圆柱面。

</details>

</details>


<a id="section-4-3-2"></a>

### 4.3.2 Equations of a Plane / 平面方程

<a id="la-plane-equation"></a>

#### The point–normal equation of a plane / 平面的点法式方程

<!-- site:lesson {"id":"la-plane-equation","status":"deep","phase":1,"prerequisites":["la-cross-product","la-displacement"],"aliases":["Write a plane from a point and a normal","由一点与法向量写平面方程"]} -->

<!-- site:block why -->

##### Motivation

How can one scalar equation say that every displacement from a fixed point lies within a plane? Require all such displacements to be perpendicular to its normal.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

怎样用一个标量方程要求从固定点出发的位移都落在平面内？可以要求位移都与法向量垂直。

</details>

<!-- site:block rule -->

##### Concepts and results

A plane through $P_0$ with nonzero normal $n=(a,b,c)$ has equation $n^T(X-P_0)=0$, equivalently $ax+by+cz=d$ with $d=n^TP_0$. Three noncollinear points give a normal by crossing two displacements from one of them.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

过 $P_0$、以非零 $n=(a,b,c)$ 为法向量的平面满足 $n^T(X-P_0)=0$，也即 $ax+by+cz=d$，其中 $d=n^TP_0$。给定三个不共线点，从同一点引出两个位移并作叉积可得法向量。

</details>

<!-- site:block steps -->

##### Worked example

Use points $P=(1,0,0)$, $Q=(0,1,0)$, $R=(0,0,1)$. The displacements $(-1,1,0)$ and $(-1,0,1)$ have cross product $(1,1,1)$. Substitution gives the plane $x+y+z=1$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

取 $P=(1,0,0)$、$Q=(0,1,0)$、$R=(0,0,1)$。位移 $(-1,1,0)$ 与 $(-1,0,1)$ 的叉积为 $(1,1,1)$。代入任一点，得平面 $x+y+z=1$。

</details>

<!-- site:block boundary -->

##### Scope and cautions

Three collinear points supply a zero cross product and do not determine a unique plane. A normal does not specify the offset without a point or constant.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

三点共线时叉积为零，不能唯一确定平面。法向量本身也未给出平面的偏移量，还需要一点或常数项。

</details>

<!-- site:block check -->

##### Self-check

Find the plane through $(2,0,-1)$ with normal $(1,2,3)$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

求过 $(2,0,-1)$、法向量为 $(1,2,3)$ 的平面。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Require the displacement from the known plane point to any point on the plane to be orthogonal to the normal.

**Solution**

$(1,2,3)\cdot(x-2,y,z+1)=(x-2)+2y+3(z+1)=0.$

The constant is $2+0-3=-1$, so $x+2y+3z=-1$. Rescaling both sides by the same nonzero scalar describes the same plane.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

从已知平面点指向任意点的位移必须与法向量正交。

**解答**

$(1,2,3)\cdot(x-2,y,z+1)=(x-2)+2y+3(z+1)=0.$

常数为 $2+0-3=-1$，平面方程为 $x+2y+3z=-1$。等式两边同乘非零常数，表示的平面相同。

</details>

</details>


<a id="section-4-3-3"></a>

### 4.3.3 Relative Positions of Planes / 平面与平面的位置关系

<a id="la-plane-pairs"></a>

#### Relative positions, intersection, and angle of two planes / 两平面的位置关系、交线与夹角

<!-- site:lesson {"id":"la-plane-pairs","status":"deep","phase":1,"prerequisites":["la-plane-equation"],"aliases":["Classify two planes before finding their intersection","先分类两平面，再求交线"]} -->

<!-- site:block why -->

##### Motivation

Can two different planes in three dimensions meet at just one point? Their normals determine the possible cases.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

空间中两个不同平面能恰好交于一个点吗？先看法向量的关系。

</details>

<!-- site:block rule -->

##### Concepts and results

With nonzero normals $n_1,n_2$, nonparallel normals give an intersection line with direction $n_1\times n_2$. For proportional normals, compare the constants using the same ratio to distinguish coincident and disjoint parallel planes. Their smaller angle satisfies $\cos\theta=|n_1^Tn_2|/(\|n_1\|\|n_2\|)$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

两法向量 $n_1,n_2$ 均非零时，若不平行便相交于直线，方向为 $n_1\times n_2$。法向量成比例时，用同一比例比较常数项以区分重合与平行相离。两平面的较小夹角满足 $\cos\theta=|n_1^Tn_2|/(\|n_1\|\|n_2\|)$。

</details>

<!-- site:block steps -->

##### Worked example

For $x+y=1$ and $y+z=1$, the normals are $(1,1,0)$, $(0,1,1)$. The cross product is $(1,-1,1)$. Setting $y=0$ gives $(1,0,1)$ on both planes, so the entire intersection is $(1,0,1)+t(1,-1,1)$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $x+y=1$ 和 $y+z=1$，法向量为 $(1,1,0)$、$(0,1,1)$，叉积为 $(1,-1,1)$。令 $y=0$，得公共点 $(1,0,1)$，故交线为 $(1,0,1)+t(1,-1,1)$。

</details>

<!-- site:block boundary -->

##### Scope and cautions

Parallel normals alone do not tell you whether the planes coincide. Scale the entire equation including its constant.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

只看法向量平行不能区分重合与相离，比较时要连常数项一起按比例缩放。

</details>

<!-- site:block check -->

##### Self-check

Compare $x+2y-z=3$ with $2x+4y-2z=7$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

判断 $x+2y-z=3$ 与 $2x+4y-2z=7$ 的位置关系。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Double the whole first equation and compare both sides with the second.

**Solution**

$2(x+2y-z)=6,\qquad 2x+4y-2z=7,\qquad 6\ne7.$

The second normal doubles the first but the doubled constant would be $6$. The planes are parallel and disjoint.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

将第一个方程整体加倍，比较左端和右端是否一起成比例。

**解答**

$2(x+2y-z)=6,\qquad 2x+4y-2z=7,\qquad 6\ne7.$

第二个法向量是第一个的两倍，但第一式常数加倍应为 $6$，故两平面平行且相离。

</details>

</details>


<a id="section-4-3-4"></a>

### 4.3.4 Equations of a Line / 直线方程

<a id="la-line-equation"></a>

#### Vector and parametric equations of a line in space / 空间直线的向量方程与参数方程

<!-- site:lesson {"id":"la-line-equation","status":"deep","phase":1,"prerequisites":["la-displacement","la-plane-pairs"],"aliases":["Describe a line using one parameter","用一个参数写空间直线"]} -->

<!-- site:block why -->

##### Motivation

How many free coordinates remain when a point is restricted to move in one fixed direction?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

点只能沿固定方向移动时，还有几个可自由选择的量？

</details>

<!-- site:block rule -->

##### Concepts and results

A line through $P$ with direction $d\ne0$ has vector equation $X=P+td$, $t\in\mathbb R$. For nonzero direction components one may set the corresponding coordinate ratios equal. A zero direction component fixes that coordinate.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

过 $P$、方向向量为 $d\ne0$ 的直线为 $X=P+td$，其中 $t\in\mathbb R$。方向分量非零时，可把相应的坐标差与方向分量之比相等。某个分量为零，则对应坐标固定。

</details>

<!-- site:block steps -->

##### Worked example

Through $P=(1,2,-1)$ and $Q=(3,2,5)$ take $d=Q-P=(2,0,6)$. Then $x=1+2t$, $y=2$, $z=-1+6t$. Its symmetric description is $(x-1)/2=(z+1)/6$ together with $y=2$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

过 $P=(1,2,-1)$、$Q=(3,2,5)$，取 $d=Q-P=(2,0,6)$。参数式为 $x=1+2t$、$y=2$、$z=-1+6t$。对称式可写成 $(x-1)/2=(z+1)/6$，另附 $y=2$。

</details>

<!-- site:block boundary -->

##### Scope and cautions

Dividing by a zero component is undefined. Different nonzero multiples of a direction describe the same line with different parameter speeds.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

不能用零方向分量作分母。方向向量乘非零数后，直线相同，参数经过同一段路的速度会改变。

</details>

<!-- site:block check -->

##### Self-check

Does $(4,2,8)$ lie on the example line?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

点 $(4,2,8)$ 在上例的直线上吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Solve for the parameter using one changing coordinate and test the others at that same parameter.

**Solution**

$(1,2,-1)+\tfrac32(2,0,6)=(1+3,2,-1+9).$

The first coordinate gives $t=3/2$. The third then gives $-1+6(3/2)=8$, and the second is exactly $2$. A single common parameter satisfies all three equations.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

用一个变化的坐标反求参数，其余坐标必须在同一参数下吻合。

**解答**

$(1,2,-1)+\tfrac32(2,0,6)=(1+3,2,-1+9).$

第一分量给出 $t=3/2$，第三分量随之为 $-1+6(3/2)=8$，第二分量也恰为 $2$。同一个参数满足三式，故点在线上。

</details>

</details>


<a id="section-4-3-5"></a>

### 4.3.5 Relative Positions of Lines / 空间两直线的位置关系

<a id="la-line-pairs"></a>

#### Relative positions of two lines in space / 空间中两条直线的位置关系

<!-- site:lesson {"id":"la-line-pairs","status":"deep","phase":1,"prerequisites":["la-line-equation","la-triple-product"],"aliases":["Distinguish intersecting, parallel, and skew lines","区分相交、平行、重合与异面直线"]} -->

<!-- site:block why -->

##### Motivation

A pair of lines appears to cross in a flat drawing. Could one actually pass behind the other?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

两条直线在纸面投影上相交，空间里会不会一条从另一条后方经过？

</details>

<!-- site:block rule -->

##### Concepts and results

Write $L_1=P+su$, $L_2=Q+tv$ with nonzero directions. Parallel directions give either the same line or disjoint parallel lines, decided by whether $Q-P$ is parallel to $u$ (including zero displacement). For nonparallel directions the lines intersect exactly when $(Q-P)^T(u\times v)=0$. Otherwise they are skew.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

写 $L_1=P+su$、$L_2=Q+tv$，方向向量均非零。方向平行时，检查 $Q-P$ 是否在 $u$ 张成的直线上（包括零位移），以区分重合与平行相离。方向不平行时，相交当且仅当 $(Q-P)^T(u\times v)=0$。否则异面。

</details>

<!-- site:block steps -->

##### Worked example

For $L_1=(s,0,0)$ and $L_2=(0,t,1)$ the directions have cross product $(0,0,1)$. From the first base point to the second the displacement is $(0,0,1)$, giving triple product $1$. The distinct heights certify skewness.

**Compare the values.** With the first line on the x-axis, the line (0, t, h) is skew to it at h = 1 and meets it at the origin at h = 0. Both cases have the same plan view.

<!-- site:visual
{"id":"la-visual-line-pairs","lessonId":"la-line-pairs","kind":"line-position","mountBlock":"steps","data":{"first":{"point":[0,0,0],"direction":[1,0,0]},"second":{"point":[0,0,1],"direction":[0,1,0]},"heights":[1,0],"initial":1},"behavior":"在俯视图与侧视图间切换；第二条直线的高度可取 0、1；同步报告是否有共同点。","staticText":{"en":"With the first line on the x-axis, the line (0, t, h) is skew to it at h = 1 and meets it at the origin at h = 0. Both cases have the same plan view.","zh":"第一条直线为 x 轴。直线 (0, t, h) 在 h = 1 时与它异面，在 h = 0 时与它相交于原点。两次的俯视图相同。"},"a11y":{"en":"With the first line on the x-axis, the line (0, t, h) is skew to it at h = 1 and meets it at the origin at h = 0. Both cases have the same plan view.","zh":"第一条直线为 x 轴。直线 (0, t, h) 在 h = 1 时与它异面，在 h = 0 时与它相交于原点。两次的俯视图相同。"}}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $L_1=(s,0,0)$ 和 $L_2=(0,t,1)$，方向向量的叉积为 $(0,0,1)$，从第一基点到第二基点的位移为 $(0,0,1)$，混合积为 $1$。两者高度不同，故为异面直线。

**数值对照。** 第一条直线为 x 轴。直线 (0, t, h) 在 h = 1 时与它异面，在 h = 0 时与它相交于原点。两次的俯视图相同。

</details>

<!-- site:block proof -->

##### Justification

If the directions are nonparallel, they span a plane and $u\times v$ is a nonzero normal. A zero triple product means $Q-P$ lies in that plane. Write $Q-P=su-tv$ and rearrange to $P+su=Q+tv$, obtaining a common point. The converse follows by subtracting the two expressions at an intersection.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**论证**

两方向不平行时张成一个平面，$u\times v$ 是其非零法向量。混合积为零表明 $Q-P$ 在该平面内，于是可写成 $Q-P=su-tv$，移项得 $P+su=Q+tv$，这就得到了公共点。反过来，在交点处令两种表示相等并相减，即得共面条件。

</details>

<!-- site:block boundary -->

##### Scope and cautions

Use separate parameters when solving for an intersection. Requiring the two parameter values to be equal can miss a genuine intersection.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

求交点时两直线各用自己的参数。强制两个参数同值可能漏掉真正的交点。

</details>

<!-- site:block check -->

##### Self-check

Replace the second line by $(1,t,0)$. Where do the lines intersect and at what parameter values?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

把第二条改为 $(1,t,0)$。交点在哪里？各自参数是多少？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Equate general points on the two lines and solve for each line’s own parameter.

**Solution**

$(s,0,0)=(1,t,0)\Longleftrightarrow s=1,\ t=0.$

Matching coordinates gives $s=1$ and $t=0$, so the common point is $(1,0,0)$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

令两条直线的一般点相等，两个参数分别由第一、第二坐标确定。

**解答**

$(s,0,0)=(1,t,0)\Longleftrightarrow s=1,\ t=0.$

比较坐标得 $s=1$、$t=0$，因此公共点是 $(1,0,0)$。

</details>

</details>


<a id="section-4-3-6"></a>

### 4.3.6 A Line Relative to a Plane / 直线与平面的位置关系

<a id="la-line-plane"></a>

#### Relative position and angle of a line and a plane / 直线与平面的位置关系及夹角

<!-- site:lesson {"id":"la-line-plane","status":"deep","phase":1,"prerequisites":["la-plane-equation","la-line-equation"],"aliases":["Find how a line meets a plane","判断线面关系并求交点"]} -->

<!-- site:block why -->

##### Motivation

How does the plane equation change as you move one step along a line? Its rate of change is a single dot product.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

沿直线前进一步，平面方程左端会改变多少？这个变化由一个点积决定。

</details>

<!-- site:block rule -->

##### Intersection and angle between a line and a plane

In $\mathbb R^3$, let the line be $X=P+td$ with $d\ne0$ and the plane be $n^TX=c$ with $n\ne0$. Substitution gives $t(n^Td)=c-n^TP$. If $n^Td\ne0$, there is one intersection at $t=(c-n^TP)/(n^Td)$. If $n^Td=0$, every point of the line satisfies the plane equation when $n^TP=c$, and none does otherwise.

The angle $\theta\in[0,\pi/2]$ between the line and the plane is complementary to the smaller angle between $d$ and the normal direction. Thus $\sin\theta=|n^Td|/(\|n\|\|d\|)$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**直线与平面的交点和夹角**

在 $\mathbb R^3$ 中，设直线为 $X=P+td$，其中 $d\ne0$。设平面为 $n^TX=c$，其中 $n\ne0$。将直线代入平面方程得 $t(n^Td)=c-n^TP$。若 $n^Td\ne0$，则恰有一个交点，对应 $t=(c-n^TP)/(n^Td)$。若 $n^Td=0$，则当 $n^TP=c$ 时整条直线在平面内，否则直线与平面平行且相离。

直线与平面的夹角 $\theta\in[0,\pi/2]$ 与直线方向和法线方向所成的较小夹角互余，故 $\sin\theta=|n^Td|/(\|n\|\|d\|)$。

</details>

<!-- site:block steps -->

##### Worked example

Take the line $(1,0,2)+t(0,1,-1)$ and plane $z=0$. Its height is $2-t$. Setting this to zero gives $t=2$ and the intersection $(1,2,0)$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

直线为 $(1,0,2)+t(0,1,-1)$，平面为 $z=0$。直线的高度是 $2-t$。令其为零得 $t=2$，于是交点是 $(1,2,0)$。

</details>

<!-- site:block boundary -->

##### Scope and cautions

A direction parallel to a plane need not put the entire line in the plane. The base point settles that distinction.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

方向平行于平面时，整条直线仍可能在平面之外。需检查直线上的基点。

</details>

<!-- site:block check -->

##### Self-check

Compare the lines $(1,0,2)+t(0,1,0)$ and $(1,0,0)+t(0,1,0)$ with $z=0$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对 $z=0$，比较 $(1,0,2)+t(0,1,0)$ 与 $(1,0,0)+t(0,1,0)$ 两条直线的位置关系。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Substitute each line into the plane equation and distinguish an identity from an inconsistent equation.

**Solution**

$z_1(t)=2+t\cdot0=2,\qquad z_2(t)=0+t\cdot0=0\quad(\forall t).$

The first stays at height $2$ and misses the plane. The second stays at height $0$ and lies wholly in it. Both directions have zero dot product with the plane normal.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

将参数式代入平面方程，区分对所有参数都成立与没有参数可行。

**解答**

$z_1(t)=2+t\cdot0=2,\qquad z_2(t)=0+t\cdot0=0\quad(\forall t).$

第一条高度恒为 $2$，与平面相离。第二条高度恒为 $0$，整条都在平面内。二者的方向和法向量的点积同为零。

</details>

</details>


<a id="section-4-3-7"></a>

### 4.3.7 Distances from a Point to a Plane or Line / 点到平面和直线的距离

<a id="la-point-distances"></a>

#### Distance from a point to a plane or a line / 点到平面或直线的距离

<!-- site:lesson {"id":"la-point-distances","status":"deep","phase":1,"prerequisites":["la-projection-line","la-plane-equation","la-line-equation"],"aliases":["Measure the perpendicular distance to a plane or line","求点到平面与直线的垂距"]} -->

<!-- site:block why -->

##### Motivation

A slanted segment from a point to a plane reaches it, but how long is the shortest such segment? Keep only the part pointing along the normal.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

从点斜着走到平面也能到达，但最短路程有多长？只保留位移在法向量方向上的投影。

</details>

<!-- site:block rule -->

##### Formula and hypotheses

For $n^TX=c$ with $n\ne0$, the distance from $X$ is $|n^TX-c|/\|n\|$. For a spatial line $P+td$ with $d\ne0$, the distance is $\|(X-P)\times d\|/\|d\|$. The first is a normal component. The second is parallelogram area divided by base length.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**公式及其条件**

对 $n^TX=c$、$n\ne0$，点 $X$ 到平面的距离是 $|n^TX-c|/\|n\|$。对空间直线 $P+td$、$d\ne0$，点到线的距离是 $\|(X-P)\times d\|/\|d\|$。前者取法向分量，后者用平行四边形面积除以底边长度。

</details>

<!-- site:block steps -->

##### Worked example

From $X=(1,2,3)$ to $x+y+z=0$ the distance is $6/\sqrt3=2\sqrt3$. Its perpendicular foot is $X-2(1,1,1)=(-1,0,1)$. To the vertical axis the same point has distance $\sqrt{1^2+2^2}=\sqrt5$, with foot $(0,0,3)$.

$$
\frac{1+2+3}{\sqrt{1^2+1^2+1^2}}=2\sqrt3,\qquad (1,2,3)-2(1,1,1)=(-1,0,1)
$$

**Compare the values.** The foot (−1, 0, 1) lies on the plane. The difference (2, 2, 2) is twice its normal and has squared length 12.

<!-- site:visual
{"id":"la-visual-point-distances","lessonId":"la-point-distances","kind":"distance-to-plane","mountBlock":"steps","data":{"point":[1,2,3],"normal":[1,1,1],"rhs":0,"foot":[-1,0,1],"distanceSquared":12},"behavior":"在空间示意图旁并列展示垂足满足平面方程、连接向量平行于法线两次检验。","staticText":{"en":"The foot (−1, 0, 1) lies on the plane. The difference (2, 2, 2) is twice its normal and has squared length 12.","zh":"垂足 (−1, 0, 1) 在平面内。位移差 (2, 2, 2) 是法向量的两倍，长度平方为 12。"},"a11y":{"en":"The foot (−1, 0, 1) lies on the plane. The difference (2, 2, 2) is twice its normal and has squared length 12.","zh":"垂足 (−1, 0, 1) 在平面内。位移差 (2, 2, 2) 是法向量的两倍，长度平方为 12。"}}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

点 $X=(1,2,3)$ 到 $x+y+z=0$ 的距离为 $6/\sqrt3=2\sqrt3$，垂足是 $X-2(1,1,1)=(-1,0,1)$。同一点到竖直坐标轴的距离为 $\sqrt{1^2+2^2}=\sqrt5$，垂足为 $(0,0,3)$。

$$
\frac{1+2+3}{\sqrt{1^2+1^2+1^2}}=2\sqrt3,\qquad (1,2,3)-2(1,1,1)=(-1,0,1)
$$

**数值对照。** 垂足 (−1, 0, 1) 在平面内。位移差 (2, 2, 2) 是法向量的两倍，长度平方为 12。

</details>

<!-- site:block boundary -->

##### Scope and cautions

An absolute value turns signed normal displacement into distance. The denominators make both formulas independent of how the normal or direction is scaled.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

绝对值将有向法线分量转为距离。两个分母保证法向量或方向向量换成其非零倍数时，算出的距离相同。

</details>

<!-- site:block check -->

##### Self-check

Find the distance from $(2,0,0)$ to the line through zero in direction $(1,1,0)$ using a projection.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

用投影求 $(2,0,0)$ 到过原点、方向为 $(1,1,0)$ 的直线的距离。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Resolve the point into its component along the line and its perpendicular residual; the latter’s length is the distance.

**Solution**

$$
\displaystyle t=\frac{(2,0,0)\cdot(1,1,0)}{1^2+1^2}=\frac22=1,\qquad (1,-1,0)\cdot(1,1,0)=0
$$

Its foot is $(1,1,0)$. Subtracting gives the perpendicular residual $(1,-1,0)$, of length $\sqrt2$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

将点分解为平行于直线的分量和垂直残差，距离就是残差长度。

**解答**

$$
\displaystyle t=\frac{(2,0,0)\cdot(1,1,0)}{1^2+1^2}=\frac22=1,\qquad (1,-1,0)\cdot(1,1,0)=0
$$

垂足为 $(1,1,0)$。给定点减去垂足，得到垂直残差 $(1,-1,0)$，其长度为 $\sqrt2$。

</details>

</details>
