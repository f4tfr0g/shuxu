// 解题方法独立知识卡片库（共16种，全部来自9道真题的真实提炼，绝不凑数）
window.YN_METHODS = [
  {
    id: 'm1',
    name: '连半径，证垂直（圆的切线判定通法）',
    category: '几何解题方法',
    subCategory: '圆的辅助线',
    definition: '当已知直线经过圆上某一点（即切点明确）时，连接圆心与该点的半径，通过角互余、全等、相似或平行关系证明所连半径与该直线垂直，从而判定直线为圆的切线。',
    conditions: '① 直线与圆有明确公共点（切点在圆上）；② 需证明该直线与圆相切。',
    trigger: '看到“证明直线 $l$ 是 $\\odot O$ 的切线”且交点 $A$ 已在圆上 $\\implies$ 第一时间连接 $OA$，目标锁定 $\\angle OAl = 90^\\circ$！',
    construction: '连接圆心 $O$ 与已知圆上点 $A$（或 $C, D$），将未知角拆分成“半径等腰三角形底角 + 已知/可证角”，凑出 $90^\\circ$。',
    steps: [
      '确认公共点在圆上，连接圆心与该点得到半径；',
      '利用半径相等构造等腰三角形（如 $OA=OC \\implies \\angle OAC=\\angle OCA$）；',
      '结合直径所对圆周角为 $90^\\circ$ 或相似/全等转化角度，凑出夹角为 $90^\\circ$；',
      '规范书写结论：“又因为点在圆上，故该直线是圆的切线”。'
    ],
    principle: '切线的判定定理：经过半径的外端并且垂直于这条半径的直线是圆的切线。',
    application: '本套 11 道真题中有 6 道圆压轴题全部考查了切线证明！如真题 07 连 $OA$、真题 09 连 $OC$、真题 10（2021云南22题）连 $OC$、真题 01 连 $OD$ 证双切线、真题 02 直接用直径 $BD$ 证 $BD \\perp DE$。',
    pitfalls: '① 忘记写“点在圆上”或“$OA$ 是半径”导致扣分；② 当切点未知时不可硬连半径，应改用“作垂直，证半径”。',
    transfer: '遇到“过圆上一点的直线 + 已知等积式/等角/平行”，几乎 100% 都要走“连半径 $\\to$ 导角凑 $90^\\circ$”路线。',
    problems: ['q1', 'q2', 'q7', 'q8', 'q9', 'q10']
  },
  {
    id: 'm2',
    name: '等积式化比例构造 SAS 相似（母子相似 / 切割线逆定理）',
    category: '几何解题方法',
    subCategory: '相似三角形',
    definition: '将题目给出的线段乘积等式（如 $BD^2 = BC \\cdot BE$、$PC^2 = PA \\cdot PB$、$AM \\cdot BM = AB \\cdot MN$）改写为比例式，结合公共角或已知等角判定两个三角形相似，进而获取关键等角（特别是 $90^\\circ$ 或弦切角）。',
    conditions: '题设出现四条线段的乘积等式 $a \\cdot b = c \\cdot d$ 或平方等式 $a^2 = b \\cdot c$，且相邻线段夹有公共角或等角。',
    trigger: '看到 $x^2 = y \\cdot z$ 或 $a \\cdot b = c \\cdot d$ $\\implies$ 立刻改写比例式并寻找共角三角形，90% 是 SAS 相似！',
    construction: '把等积式变形为 $\\frac{a}{c} = \\frac{d}{b}$，分别检查分子两条线段和分母两条线段所夹的角是否相等或公共。',
    steps: [
      '将乘积等式写成比例式，尝试两种配对方式找到能组成三角形的组合；',
      '寻找两个三角形的公共角、已知等角或已知直角；',
      '用 SAS 判定相似，严格对齐对应顶点；',
      '提取对应角相等（如证切线所需的 $90^\\circ$ 或互余角）。'
    ],
    principle: '相似三角形判定定理（SAS）：两边成比例且夹角相等的两个三角形相似。',
    application: '云南中考圆压轴题高频起手式！真题 01（$AM\\cdot BM=AB\\cdot MN$ 证 $\\angle BAM=90^\\circ$）、真题 02（$BD^2=BC\\cdot BE$）、真题 07（$DA\\cdot AC=DC\\cdot AB$）、真题 09（$PC^2=PA\\cdot PB$）全部采用此法！',
    pitfalls: '① 比例式对应边写反导致顶点错位（如真题 01 必须对应 $\\triangle MAN \\sim \\triangle BMA$）；② 漏掉夹角条件直接断言相似。',
    transfer: '不仅用于证切线，也是推导线段比例、求面积比和证明二次等积式（如射影定理）的核心工具。',
    problems: ['q1', 'q2', 'q7', 'q9']
  },
  {
    id: 'm3',
    name: '延长线段构造直角三角形斜边中点与平行比例（双切线中点模型）',
    category: '几何解题方法',
    subCategory: '构造中点与平行',
    definition: '当圆有两条切线（其中一条过直径端点）且存在垂直于直径的垂线段中点时，通过延长另一条弦交切线延长线，构造出以切点外点为斜边中点的直角三角形，再借助平行线分线段成比例将中点性质传递到目标垂线段上。',
    conditions: '① 直径端点处有切线；② 圆外点引双切线（或 $CA=CD$）；③ 存在垂径/垂线段中点，要求证三点共线或线段平分。',
    trigger: '看到“直径 $AB$ + 端点切线 $CA$ + $CA=CD$ + $DH \\perp AB$ 中点 $E$” $\\implies$ 延长 $BD$ 交 $AC$ 延长线于 $G$，必出 $C$ 为 $AG$ 中点！',
    construction: '连接 $AD, BD$，延长 $BD$ 交直线 $CA$ 于点 $G$，形成 $\\text{Rt}\\triangle ADG$ 且 $DH \\parallel AG$。',
    steps: [
      '先证双切线或利用 $CA=CD$ 与 $\\angle ADB = 90^\\circ$；',
      '在 $\\text{Rt}\\triangle ADG$ 中由等角的余角相等证 $CD = CG$，从而 $CA = CG$（$C$ 为 $AG$ 中点）；',
      '利用 $DH \\parallel AG$（均垂直于直径 $AB$），由平行线分线段成比例证直线 $BC$ 必平分 $DH$；',
      '由中点唯一性得 $C, E, B$ 三点共线。'
    ],
    principle: '直径所对圆周角为直角 + 等角余角相等 + 平行线分线段成比例（A字相似）。',
    application: '真题 01 第 (3) 问的破局神技！完美证明 $C, E, B$ 严格共线，直接破解 $CE + EB = CB$。',
    pitfalls: '直接凭视觉猜测 $CE+EB>CB$ 是最大陷阱；书写时要严密使用“设 $BC$ 交 $DH$ 于 $E\'$，证 $E\'$ 与 $E$ 重合”的同一法。',
    transfer: '凡是“平行线 + 中点 + 三点共线”结构（如梯形中点、圆切线与垂径），都可用“同一法 + 平行比例传递中点”解决。',
    problems: ['q1']
  },
  {
    id: 'm4',
    name: '截长补短与旋转全等（鸡爪模型 / 半角思想）',
    category: '几何解题方法',
    subCategory: '全等与旋转构造',
    definition: '当图形中存在共顶点、等邻边、定夹角（如正方形 $90^\\circ$、等边三角形 $60^\\circ$），且结论涉及两条不共线线段之和与第三条线段的倍数关系（如 $PA + PC = \\sqrt{2} PD$）时，通过延长一条线段截取另一条线段（等价于绕公共顶点旋转一个三角形），将分散线段拼接成直线段并构造特殊等腰三角形。',
    conditions: '① 存在共顶点等线段（如正方形 $DA=DC$）；② 待证式含 $PA + PC = k \\cdot PD$；③ 四点共圆提供对角互补。',
    trigger: '看到“正方形外接圆 + $PA + PC = \\sqrt{2}PD$” $\\implies$ 立刻触发“鸡爪旋转”：延长 $PA$ 截 $AQ=PC$，连 $DQ$ 造等腰直角 $\\triangle QDP$！',
    construction: '延长 $PA$ 至点 $Q$，使 $AQ = PC$，连接 $DQ$（等价于将 $\\triangle PCD$ 绕点 $D$ 顺时针旋转 $90^\\circ$）。',
    steps: [
      '沿需要求和的其中一条线段延长，截取长度等于另一条线段；',
      '利用圆内接四边形对角互补（外角等于内对角）证明夹角相等；',
      '由 SAS 证明两个三角形全等，得等腰与等角；',
      '拼角得到特殊顶角（$90^\\circ$ 或 $60^\\circ$），直接算出斜边与腰的比值（$\\sqrt{2}$ 或 $1$）。'
    ],
    principle: '图形旋转不变性 + SAS 全等 + 圆内接四边形对角互补 + 等腰直角三角形三边比 $1:1:\\sqrt{2}$。',
    application: '2022 云南第 23 题（真题 02）第 (2) 问核心方法，1 条辅助线直接秒杀 $\\frac{PA+PC}{PD}=\\sqrt{2}$。',
    pitfalls: '① 容易漏证 $\\angle QAD = \\angle PCD$（必须引用圆内接四边形对角互补）；② 若点 $P$ 换到另一段弧上，加号可能变减号，需分弧讨论。',
    transfer: '等边三角形外接圆中 $PA + PB = PC$、正六边形外接圆、正方形内半角模型均可直接复用此招！',
    problems: ['q2']
  },
  {
    id: 'm5',
    name: '过切点作直径证切线（弦切角逆定理通法）',
    category: '几何解题方法',
    subCategory: '圆的辅助线',
    definition: '当题目给出直线与圆上某弦的夹角等于该弦所对的圆周角（如 $\\angle ACF = \\angle AEC$）时，过公共点作圆的直径并连接另一端点与弦端点，构造含直径的直角三角形，利用同弧圆周角相等将角转移到直角三角形中凑出 $90^\\circ$。',
    conditions: '① 已知弦切角条件（直线与弦的夹角 = 所夹弧对的圆周角）；② 需要无死角证明直线为切线。',
    trigger: '看到“圆周角 $\\angle AEC = $ 外部夹角 $\\angle ACF$，求证 $CF$ 是切线” $\\implies$ 过 $C$ 作直径 $CG$，连 $AG$，一步导角得 $90^\\circ$！',
    construction: '连接 $CO$ 并延长交 $\\odot O$ 于点 $G$，连接 $AG$。',
    steps: [
      '过切点 $C$ 作直径 $CG$，连接 $AG$；',
      '由直径所对圆周角得 $\\angle CAG = 90^\\circ$，故 $\\angle ACG + \\angle AGC = 90^\\circ$；',
      '由同弧所对圆周角相等得 $\\angle AGC = \\angle AEC$；',
      '等量代换得 $\\angle ACG + \\angle ACF = 90^\\circ$，即 $CG \\perp CF$，证得相切。'
    ],
    principle: '直径所对圆周角为直角 + 同弧所对圆周角相等 + 切线判定定理。',
    application: '真题 08 第 (2) 问的标准教科书证法，比“连双半径用圆心角法”更严谨，无需区分优弧劣弧！',
    pitfalls: '使用圆心角法 $\\angle AEC = \\frac{1}{2}\\angle AOC$ 时若弦 $AC$ 跨过圆心会失效，而作直径 $CG$ 法始终成立。',
    transfer: '任何需要用弦切角定理或逆定理的初中考题（因现行初中教材不直接把弦切角作为公理使用），都可用“作直径”3 行补证。',
    problems: ['q8']
  },
  {
    id: 'm6',
    name: '圆内角平分线双相似与线段拆拼法',
    category: '几何解题方法',
    subCategory: '相似三角形',
    definition: '当圆内接四边形/多边形中出现一条对角线平分某内角（如 $AC$ 平分 $\\angle BAE$），要求证明平方和积恒等式 $AC^2 = a BC\\cdot CE + b AB\\cdot AE$ 时，利用角平分线交另一条弦于点 $K$，把 $AC^2$ 拆分为 $AC \\cdot AK + AC \\cdot KC$，分别通过两组圆周角相似配对相加。',
    conditions: '① 四点共圆；② 对角线平分内角（自动推出等弦 $BC = CE$）；③ 出现形如 $AC^2 = BC\\cdot CE + AB\\cdot AE$ 的乘积和恒等式。',
    trigger: '看到“圆内角平分线 + $AC^2 = BC\\cdot CE + AB\\cdot AE$” $\\implies$ 标出对角线交点 $K$，拆 $AC = AK + KC$，配两对 AA 相似！',
    construction: '无需新增线条，直接设 $AC$ 与 $BE$ 的交点为 $K$，锁定 $\\triangle ABC \\sim \\triangle AKE$ 与子母相似 $\\triangle KBC \\sim \\triangle BAC$。',
    steps: [
      '由角平分线在圆中推得等弧等弦：$BC = CE$；',
      '利用角平分线与同弧圆周角证 $\\triangle ABC \\sim \\triangle AKE \\implies AB\\cdot AE = AC\\cdot AK$；',
      '利用公共角与等弧圆周角证 $\\triangle KBC \\sim \\triangle BAC \\implies BC^2 = BC\\cdot CE = AC\\cdot CK$；',
      '两式相加合并公因式 $AC(AK + CK) = AC^2$。'
    ],
    principle: '圆周角定理 + AA 相似判定 + 乘法分配律（线段拆拼思想）。',
    application: '真题 08 第 (3) 问压轴核心方法，直接证得常数 $a=1, b=1$。',
    pitfalls: '相似三角形对应顶点极易写混（注意 $\\triangle ABC$ 对应 $\\triangle AKE$ 而非 $\\triangle AEK$）。',
    transfer: '可推广到一般三角形外接圆的角平分线长公式 $l^2 = ab - mn$ 及托勒密定理的初中证明。',
    problems: ['q8']
  },
  {
    id: 'm7',
    name: '直角三角形斜边中线与中位线联合模型',
    category: '几何解题方法',
    subCategory: '中点构造',
    definition: '当图形中同时出现直角三角形和斜边中点（或直径中点圆心 $O$ 与另一边中点 $M$）时，立即联动触发“斜边中线等于斜边一半”和“三角形中位线平行且等于第三边一半”，往往能连锁推出等腰、垂直、全等甚至第二条切线！',
    conditions: '① 直角三角形（常由直径所对圆周角或垂线产生）；② 斜边上存在中点，或同时存在两个中点。',
    trigger: '看到“直角 + 斜边中点” $\\implies$ 立刻标出三条等线段 $MA = MB = MC$；看到“双中点（如圆心 $O$ + 中点 $M$）” $\\implies$ 立刻连中位线 $OM$ 得平行与垂直！',
    construction: '连接斜边中线（如真题 04 的 $HE, HF$，真题 09 的 $MC$）及双中点连线（真题 09 的 $OM$）。',
    steps: [
      '识别直角三角形及其斜边中点；',
      '写出斜边中线等于斜边一半的等量关系；',
      '若存在另一中点（特别是圆心 $O$），连线得中位线，导出平行线与垂直关系；',
      '利用所得等线段与垂直推导全等（如真题 09 证出 $BM \\perp AB$）或菱形判定。'
    ],
    principle: '直角三角形斜边中线定理 + 三角形中位线定理。',
    application: '真题 04 第 (1) 问（双直角共斜边中点 $H$ 得 $HE=HF=\\frac{1}{2}AC$）与真题 09 第 (2)(3) 问（$M$ 是 $\\text{Rt}\\triangle BCE$ 斜边中点，连锁导出 $BM=MC$、$BM\\perp AB$、$OM\\perp BC$）！',
    pitfalls: '在圆题中极易忽略“圆心 $O$ 就是直径 $AB$ 的中点”这一隐含中点身份！',
    transfer: '凡是“直径 + 中点”的圆压轴题，把圆心 $O$ 当中点去构中位线几乎是必考动作。',
    problems: ['q4', 'q9']
  },
  {
    id: 'm8',
    name: '双全等（AAS + HL）与等高面积比较法',
    category: '几何解题方法',
    subCategory: '全等与面积转化',
    definition: '当两个三角形的高或底隐藏在两条垂直线与同心圆半径中时，先借助半径相等与公共角构造 AAS 全等得到对应直角边相等，再利用公共斜边构造 HL 全等证明两条高相等（等价于角平分线性质），从而将面积比较转化为最简单的“斜边大于直角边”！',
    conditions: '① 两个待比较面积的三角形共享某条边或顶点；② 存在两条由半径/垂线构成的双直角结构。',
    trigger: '看到“比较 $S_{\\triangle OFD}$ 与 $S_{\\triangle OFH}$，且有 $OM \\perp BC$ 与 $DH \\perp AB$” $\\implies$ 找半径等斜边证 AAS 全等，再借公共斜边 $OF$ 证 HL 全等得等高 $FN=FH$！',
    construction: '无需添新线，利用已有垂足 $N, H$ 识别 $\\triangle ONB \\cong \\triangle OHD$ (AAS) 与 $\\text{Rt}\\triangle ONF \\cong \\text{Rt}\\triangle OHF$ (HL)。',
    steps: [
      '确认两处直角（如 $OM \\perp BC$ 于 $N$，$DH \\perp AB$ 于 $H$）；',
      '利用半径 $OB = OD$ 和公共角证 $\\triangle ONB \\cong \\triangle OHD$ (AAS) 得 $ON = OH$；',
      '利用公共斜边 $OF$ 证 $\\text{Rt}\\triangle ONF \\cong \\text{Rt}\\triangle OHF$ (HL) 得 $FN = FH$；',
      '写出 $S_1 = \\frac{1}{2}OD\\cdot FN, S_2 = \\frac{1}{2}OH\\cdot FH$，由斜边 $OD > OH$ 立得 $S_1 > S_2$。'
    ],
    principle: '全等三角形判定（AAS / HL）+ 直角三角形斜边大于直角边 + 三角形面积公式。',
    application: '真题 09 第 (3) 问的绝杀证法，零额外辅助线、纯初等推理证明 $S_1 > S_2$。',
    pitfalls: '容易把 $\\triangle OFD$ 看成只以 $DF$ 为底，而没意识到 $FN \\perp OD$ 正是 $\\triangle OFD$ 以半径 $OD$ 为底的高！',
    transfer: '同心/共顶点双垂直模型中，优先检查是否存在“角平分线 + 双垂线等距”结构。',
    problems: ['q9']
  },
  {
    id: 'm9',
    name: '平行线（A字相似）桥梁面积比转化法',
    category: '几何解题方法',
    subCategory: '相似与面积转化',
    definition: '当所求两个分散三角形的面积比（如 $S_2 / S_1$）各自与同一个“桥梁三角形”存在同高或双边平行比例关系时，分别算出它们占桥梁三角形面积的比例，直接相除消去未知边长和无理根号！',
    conditions: '① 求两个三角形的面积之比；② 存在共线底边（同高）以及平行线带来的两条直角边/邻边比例。',
    trigger: '看到“已知 $BC = BE$，求 $S_2 = m S_1$”且已证 $OA \\parallel CD$ $\\implies$ 选 $\\triangle OAE$ 为桥梁，分别表示 $S_1$ 和 $S_2$，免算根号直接约分！',
    construction: '连接半径 $OA$ 后自然形成 $OA \\parallel CD$（双垂直于切线 $ED$），锁定核心桥梁 $\\triangle OAE$。',
    steps: [
      '选定同时与两目标三角形关联的桥梁三角形（如 $\\triangle OAE$）；',
      '利用等高面积比等于底之比，写出 $S_1 = \\frac{BE}{OE} S_{\\triangle OAE}$；',
      '利用平行线分线段成比例，写出 $S_2$ 两条直角边与桥梁直角边之比，乘积即面积比；',
      '两式相除消去 $S_{\\triangle OAE}$，秒出精确有理比值。'
    ],
    principle: '等高三角形面积比等于底之比 + 平行线分线段成比例定理。',
    application: '真题 07（2023云南23题）第 (2) 问连 $OA \\parallel CD$ 求面积比 $m=\\frac{2}{3}$；真题 10（2021云南22题）第 (2) 问连 $OC \\parallel BE$ 设份数 $k$ 速求 $DA = \\frac{9}{10}$！',
    pitfalls: '审题务必看清比例对象：2023 年是 $BC = BE$（得 $OE = 3r$），2021 年是 $\\frac{OA}{OD} = \\frac{2}{3}$（得 $BD = 5k$），一字之差结果全错！',
    transfer: '凡出现“切线 + 过直径端点的垂线”，连半径必出双垂直平行 A 字相似，既能秒求线段又能秒求面积比。',
    problems: ['q7', 'q10']
  },
  {
    id: 'm10',
    name: '轴对称转化最短路径（将军饮马模型）',
    category: '几何解题方法',
    subCategory: '对称与最值',
    definition: '求定直线上动点到同侧两定点的距离之和最小值（或周长最小值）时，作其中一个定点关于该定直线的对称点，连接对称点与另一定点，其与定直线的交点即为使折线拉直的最优动点。',
    conditions: '① 动点在定直线（特别是抛物线对称轴）上运动；② 求 $FA + FC$ 或 $\\triangle ACF$ 周长最小值。',
    trigger: '看到“点 $F$ 在抛物线对称轴上，$\\triangle ACF$ 周长最小” $\\implies$ 立刻用 $A$ 的天然对称点 $B$ 替换，$F$ 就是直线 $BC$ 与对称轴的交点！',
    construction: '连接 $BC$（因为抛物线与 $x$ 轴两交点 $A, B$ 天然关于对称轴对称），求直线 $BC$ 与对称轴交点。',
    steps: [
      '剥离周长中的定值边（如 $AC$），转化为求 $FA + FC$ 最小值；',
      '利用抛物线对称性直接找到 $A$ 关于对称轴的对称点 $B$，得 $FA = FB$；',
      '由“两点之间线段最短”知 $FB + FC \\ge BC$，三点共线取等号；',
      '联立直线 $BC$ 解析式与对称轴方程，解出点 $F$ 坐标。'
    ],
    principle: '轴对称性质（对称轴上任意点到对称点距离相等）+ 两点之间线段最短。',
    application: '真题 05 第 (2) 问，利用 $A(-1,0)$ 与 $B(3,0)$ 对称，直接把 $x=1$ 代入 $BC: y=x-3$ 秒得 $F(1,-2)$。',
    pitfalls: '确认两定点是否在对称轴同侧；若已在异侧则直接连线即可，不需要再作对称点。',
    transfer: '二次函数压轴题中“对称轴上找点使周长最小”几乎是送分高频模型，也常变式为“求 $|FA - FC|$ 最大值”（同侧直接连线延长）。',
    problems: ['q5']
  },
  {
    id: 'm11',
    name: '铅垂线段与相似转化点到直线距离（化斜为直）',
    category: '代数与函数解题方法',
    subCategory: '数形结合与动点',
    definition: '在坐标系中，当需要比较或计算动点与定轴垂足到同一条斜直线的距离之比时，过两点分别作斜直线的垂线，利用铅垂线与斜直线交点构造相似直角三角形，将难算的“斜距比”等价转化为极其好算的“铅垂线段纵坐标差之比”。',
    conditions: '① 点 $P, D, E$ 同在铅垂线 $x = t$ 上；② 点 $E$ 在斜直线 $BC$ 上；③ 涉及点 $P$ 与点 $D$ 到直线 $BC$ 的距离关系。',
    trigger: '看到“过 $P$ 作 $PD \\perp x$ 轴交 $BC$ 于 $E$，点 $P$ 到 $BC$ 距离是 $D$ 到 $BC$ 距离的 $k$ 倍” $\\implies$ 立刻转化成铅垂比 $\\frac{PE}{DE} = k$！',
    construction: '过 $P$ 作 $PM \\perp BC$ 于 $M$，过 $D$ 作 $DN \\perp BC$ 于 $N$，形成 $\\triangle PME \\sim \\triangle DNE$。',
    steps: [
      '作出两条垂线段 $PM, DN$，利用对顶角与直角证明 $\\triangle PME \\sim \\triangle DNE$；',
      '得出核心转化：$\\frac{PM}{DN} = \\frac{PE}{DE}$；',
      '设动点横坐标为 $t$，用含 $t$ 的代数式分别表示 $y_P, y_E, y_D$；',
      '结合象限范围确定 $P, E, D$ 上下顺序（必要时加绝对值分类讨论），解方程求 $t$ 并检验象限。'
    ],
    principle: 'AA 相似三角形对应边成比例 + 坐标系铅垂线段长度公式 $|y_1 - y_2|$。',
    application: '真题 05 第 (3) 问核心转化技巧！把距离 5 倍瞬间化简为 $t(t-3) = 5(t-3)$，结合第一象限 $t>3$ 秒解 $P(5,12)$。',
    pitfalls: '① 漏掉象限限制把非第一象限解（如 $t=-5$）写进答案；② 没判断 $y_P$ 与 $y_E$ 谁在上导致少解或符号错。',
    transfer: '不仅适用于点到直线距离倍数，更是坐标系求斜三角形面积最值（铅垂高 $\\times$ 水平宽 $\\div 2$）的通用基石！',
    problems: ['q5']
  },
  {
    id: 'm12',
    name: '二次函数交点个数与临界顶点分析（数形结合）',
    category: '代数与函数解题方法',
    subCategory: '函数图像分析',
    definition: '当抛物线上满足某种面积或距离定值的动点个数被精确限定（如“恰好有 3 个点”）时，把条件等价翻译为两条关于 $x$ 轴对称的水平线 $y = \\pm h$ 与抛物线的交点总数问题，通过观察水平线上下平移捕捉与顶点相切的临界状态。',
    conditions: '① 动点在抛物线上，底边固定在 $x$ 轴上；② 给定面积 $S = m$ 的动点恰好有 3 个（或 1 个、2 个、4 个）。',
    trigger: '看到“使 $S_{\\triangle ABM} = m$ 成立的点 $M$ 恰好有三个” $\\implies$ 立刻画两条水平线 $y = \\pm h$，上面那条必过抛物线顶点！',
    construction: '配方法求出抛物线顶点纵坐标 $y_{\\text{顶}}$，在坐标系中画出 $y = +h$ 与 $y = -h$ 两条平行于 $x$ 轴的辅助直线。',
    steps: [
      '把三角形面积公式写成 $S = \\frac{1}{2}AB \\cdot |y_M| = m$，转化出 $|y_M| = h$；',
      '分析开口方向：开口向下时 $y = -h$ 恒有 2 个交点；',
      '要凑足 3 个交点，另一条线 $y = h$ 必须与抛物线相切于顶点，故 $h = y_{\\max}$；',
      '列出全部 3 个点的纵坐标 $(+h, -h, -h)$，按题目要求求和或求坐标。'
    ],
    principle: '数形结合思想 + 二次函数极值（顶点）性质。',
    application: '2022 云南第 24 题（真题 03）第 (2) 问，一步锁定 $h = \\frac{11}{4}$，求出 $T = -\\frac{11}{4}$。',
    pitfalls: '容易忘记 $x$ 轴下方有两个点（纵坐标都是 $-\\frac{11}{4}$），或者把 $T$ 误算成 $+\\frac{11}{4}$！',
    transfer: '同类型还有“与斜直线距离相等的抛物线上的点恰有 3 个”（同样是平行直线与抛物线相切求临界！）。',
    problems: ['q3']
  },
  {
    id: 'm13',
    name: '方程根的倒数配对整体降幂法',
    category: '代数与函数解题方法',
    subCategory: '整体代换与代数变形',
    definition: '已知 $k$ 是一元二次方程 $ak^2 + bk + c = 0$（$c \\neq 0$）的根，求对称结构的高次分式值时，先检验 $k \\neq 0$，将方程同除以 $k$ 构造倒数对 $k \\pm \\frac{p}{k}$，再将所求分式分子分母同除以中间次幂 $k^n$，通过连续平方配对直接整体求值。',
    conditions: '① 已知 $k$ 满足无理根二次方程；② 所求高次分式分母系数呈对称幂次结构（如 $1, 1, 2, 4, 16$ 对应 $2^0, 2^2, 2^4$）。',
    trigger: '看到无理根 $k$ 的 8 次高次分式 $\\frac{k^4}{k^8 + k^6 + 2k^4 + 4k^2 + 16}$ $\\implies$ 绝对不要代入求根公式！分子分母同除 $k^4$ 配对 $(k^4+\\frac{16}{k^4})$ 与 $(k^2+\\frac{4}{k^2})$！',
    construction: '方程两边同除 $k$ 得 $k - \\frac{2}{k} = -\\sqrt{3}$；分式上下同除 $k^4$ 配成对称和。',
    steps: [
      '代入方程得 $k^2 + \\sqrt{3}k - 2 = 0$，确认 $k \\neq 0$；',
      '两边同除 $k$ 构造一次倒数和/差：$k - \\frac{2}{k} = -\\sqrt{3}$；',
      '连续两次完全平方求得 $k^2 + \\frac{4}{k^2} = 7$ 与 $k^4 + \\frac{16}{k^4} = 41$；',
      '分式上下同除 $k^4$，整体代入秒出答案 $\\frac{1}{50}$。'
    ],
    principle: '一元二次方程根的定义 + 完全平方公式 $(a \\pm b)^2 = a^2 \\pm 2ab + b^2$ + 整体代换思想。',
    application: '2022 云南第 24 题（真题 03）第 (3) 问与 2021 云南第 23 题（真题 11）第 (2) 问，连续两年云南压轴神题同出一源！',
    pitfalls: '① 平方展开时容易把中间交叉项 $2 \\cdot k \\cdot \\frac{2}{k} = 4$ 错算成 $2$；② 未说明 $k \\neq 0$ 直接同除 $k$ 会被扣步骤分。',
    transfer: '所有“已知二次方程的根，求高次多项式或分式值”的压轴题，优先检查倒数配对法或移项平方降幂法！',
    problems: ['q3', 'q11']
  },
  {
    id: 'm14',
    name: '含参函数分类讨论与判别式完全平方式法',
    category: '代数与函数解题方法',
    subCategory: '分类讨论与方程结合',
    definition: '面对二次项系数含有参数的函数 $y = A(a)x^2 + B(a)x + C(a)$，题目仅称“函数”而未指明“二次函数”时，必须按 $A(a) = 0$（退化为一次函数）与 $A(a) \\neq 0$（二次函数，用判别式 $\\Delta \\ge 0$）两类严格讨论。',
    conditions: '① 题干写“函数 $y = (ma+n)x^2 + \\dots$”而非“二次函数”；② 求证与 $x$ 轴总有公共点。',
    trigger: '看到“设函数 $y = (4a+2)x^2 + \\dots$”且没写“二次”二字 $\\implies$ 红色警报！必须先讨论 $4a+2 = 0$！',
    construction: '分两类写出：① $4a+2 = 0$ 直接解一次方程；② $4a+2 \\neq 0$ 展开 $\\Delta$ 并配方成完全平方式 $(10a-7)^2 \\ge 0$。',
    steps: [
      '分类①：令二次项系数为 $0$，代入求一次函数解析式并验证与 $x$ 轴交点；',
      '分类②：令二次项系数不为 $0$，计算一元二次方程判别式 $\\Delta = b^2 - 4ac$；',
      '将 $\\Delta$ 整理配方为非负形式（如 $(10a-7)^2 \\ge 0$）；',
      '综合两类得出“无论参数取何实数总有公共点”的严谨结论。'
    ],
    principle: '分类讨论思想 + 一次函数性质 + 一元二次方程根的判别式定理。',
    application: '真题 06 第 (1) 问的经典满分模板。',
    pitfalls: '直接默认它是二次函数算 $\\Delta$，漏掉 $a = -\\frac{1}{2}$ 的一次函数情况，是最惨痛的丢分重灾区！',
    transfer: '凡涉及含参方程/函数“有实根 / 有公共点”，永远先盯死最高次项系数能否为 $0$！',
    problems: ['q6']
  },
  {
    id: 'm15',
    name: '参数分离恒过定点与分离常数求整点法',
    category: '代数与函数解题方法',
    subCategory: '参数法与整除分析',
    definition: '将含参函数按参数 $a$ 合并同类项并提取公因式，一步发现与参数无关的“恒过定点”；求整数参数使分式根为整数时，用长除法/凑项法做“分离常数”，将分子化为纯常数，通过整除约数与奇偶性穷举全部整数解。',
    conditions: '① 含参函数求定点或恒有交点；② 含参一次分式 $\\frac{pa+q}{ra+s}$ 要求结果为整数（整点问题）。',
    trigger: '看到“无论 $a$ 取何值总有公共点” $\\implies$ 按 $a$ 分组提公因式找定点；看到“整数 $a$ 使 $\\frac{4a-4}{2a+1}$ 为整数” $\\implies$ 立刻分离常数 $2 - \\frac{6}{2a+1}$！',
    construction: '分组分解：$y = (2x+1)[(2a+1)x + 4 - 4a]$；分离常数：$x_2 = \\frac{2(2a+1)-6}{2a+1} = 2 - \\frac{6}{2a+1}$。',
    steps: [
      '将含 $a$ 项与不含 $a$ 项分组，各自因式分解，提取公共含 $x$ 因式找出定点；',
      '写出另一个根 $x_2$ 关于 $a$ 的分式表达式；',
      '用分子凑分母倍数分离出常数项，使分子不含变量 $a$；',
      '列出常数分子的全部正负约数，结合分母奇偶性（如 $2a+1$ 必为奇数）筛出全部整数 $a$。'
    ],
    principle: '主元变换（参数分离）+ 十字相乘因式分解 + 整数整除约数定理。',
    application: '真题 06 第 (1)(2) 问通杀神技，既秒证定点 $(-\\frac{1}{2},0)$ 又精准锁定 $a \\in \\{-2,-1,0,1\\}$。',
    pitfalls: '① 忘记负约数（漏掉 $-1, -3$ 导致漏解 $a=-1, -2$）；② 忽略 $2a+1$ 必须为奇数而把 $2a+1=\\pm 2, \\pm 6$ 解出分数。',
    transfer: '高中恒过定点问题、初中含参方程整数根问题全部通用！',
    problems: ['q6']
  },
  {
    id: 'm16',
    name: '几何设元勾股方程法（几何代数化）',
    category: '代数与函数解题方法',
    subCategory: '方程与几何结合',
    definition: '当几何图形中已知部分高/面积，而所求菱形或三角形边长与某条直角边存在和差关系时，设目标边长为 $x$，把同一个直角三角形的三条边全部用 $x$ 和已知数表示，利用勾股定理建立一元一次或一元二次方程求解。',
    conditions: '① 存在直角三角形；② 已知一条直角边及另两边的和/差关系。',
    trigger: '看到“已知 $CE=4, AE=8$，菱形边长 $AB = BC$ 且 $E$ 在 $AB$ 延长线上” $\\implies$ 设 $AB = BC = x$，在 $\\text{Rt}\\triangle BCE$ 中列 $(8-x)^2 + 4^2 = x^2$！',
    construction: '锁定关键直角三角形 $\\text{Rt}\\triangle BCE$，标注三边 $x, 8-x, 4$。',
    steps: [
      '由已知面积反求出总线段长（如 $AE = 8$）；',
      '设所求核心边长为 $x$，利用等边性质与线段和差表示直角三角形其余两边；',
      '代入勾股定理列方程并化简求解（常自动消去 $x^2$ 成一元一次方程）；',
      '检验几何合理性（如 $0 < x < 8$）并代回求目标面积。'
    ],
    principle: '勾股定理 + 方程思想（数形结合）。',
    application: '真题 04 第 (2) 问，一步列出 $(8-x)^2 + 4^2 = x^2$ 解得 $x=5$，得出菱形面积 $20$。',
    pitfalls: '误把第 (1) 问的附加条件 $\\angle BAD = 60^\\circ$ 带入第 (2) 问，导致全问零分！',
    transfer: '折叠问题、梯形/菱形高计算、圆垂径定理求半径（$r^2 = (r-d)^2 + a^2$）全都是这一同一方程模式！',
    problems: ['q4']
  },
  {
    id: 'm17',
    name: '高次分式整体代换分离常数与“负负得正”符号判定法',
    category: '代数与函数解题方法',
    subCategory: '整体代换与不等式比较',
    definition: '面对与 $1$（或常数）比大小的高次复杂分式（如 $m = \\frac{r^9+r^7-2r^5+r^3+r-1}{r^9+60r^5-1}$），先调用前问证明的高次降幂恒等式（如 $60r^2 = r^4-2r^2+1$）乘以适当幂次做整体替换，将分式分离为 $1 + \\frac{\\text{余项}}{\\text{分母}}$，再借助方程两根符号（韦达定理/求根）判断分子与分母的正负号，精准比较大小。',
    conditions: '① 压轴题前一小问特意要求证明一个高次恒等式；② 后一小问出现系数高度呼应的高次分式，要求判断 $m<1, m=1, m>1$。',
    trigger: '看到第 (2) 问刚证完 $r^4-2r^2+1=60r^2$，第 (3) 问分母马上出现 $60r^5$ $\\implies$ 立刻两边同乘 $r^3$ 做整体替换，把分式劈成 $1 + \\frac{r}{\\text{分母}}$！',
    construction: '将 $60r^5 = r^7 - 2r^5 + r^3$ 代入分子，化成 $m = 1 + \\frac{r}{r^9 + 60r^5 - 1}$。',
    steps: [
      '观察前问恒等式与分式系数的对应倍数（乘以 $r^3$）；',
      '做整体代换并分离出常数 $1$（等价于作差 $m - 1$）；',
      '利用原二次方程判断根 $r$ 的正负号（$r^2+8r+1=0 \\implies$ 两根全负）；',
      '由“负数的奇次幂为负”判定分母为负，结合分子 $r < 0$ 得“负负得正”，锁定 $m > 1$。'
    ],
    principle: '整体代换思想 + 作差法比大小 + 一元二次方程根的符号判定 + 奇次幂保号性。',
    application: '2021 云南第 23 题（真题 11）第 (3) 问核心绝杀技，完美规避 $r_1 \\approx -7.873$ 处 $m \\approx 1.00000007$ 的数值四舍五入陷阱！',
    pitfalls: '① 看到分子多了个 $+r$ 且 $r < 0$ 就草率以为 $m < 1$，忘了分母也是负数（负负得正！）；② 用计算器估算 $r_1$ 时误判 $m = 1$。',
    transfer: '凡是多问递进的代数压轴题，第 (2) 问的恒等式几乎 100% 是第 (3) 问整体替换的专属模块！',
    problems: ['q11']
  }
];

// 辅助线专题方法数据库（含完整五步思维链条）
window.YN_AUX_LINES = [
  {
    id: 'aux1',
    type: '连接圆心与圆上点（连半径）',
    trigger: '证明过圆上已知点的直线为圆的切线，或需构造等腰三角形导角 / 平行线',
    construction: '连接 $OA$、$OC$ 或 $OD$',
    solves: '证明半径与直线垂直（切线判定）、利用双垂直得平行线（如 $OA \\parallel CD$）、构造全等证双切线',
    theorems: '切线的判定定理、同圆半径相等、等边对等角',
    chain: [
      '题目条件：点 $A/C$ 在 $\\odot O$ 上，要证直线 $l$ 相切（或已知 $CA=CD$）',
      '思维联想：切点已知，“连半径，证垂直”是唯一标准起手式',
      '辅助线构造：连接半径 $OA$（真题 07）、$OC$（真题 09）、$OD, OC$（真题 01）',
      '新图形关系：出现等腰 $\\triangle OAC$（底角相等）以及新直角/平行线 $OA \\parallel CD$',
      '解题突破口：底角 + 相似角 = $90^\\circ$ 证切线，并开启后续平行相似或 SSS 全等'
    ],
    demoProblemId: 'q7',
    demoStep: 1,
    problems: ['q1', 'q7', 'q8', 'q9', 'q10']
  },
  {
    id: 'aux2',
    type: '连接直径所对圆周角边（造直角）',
    trigger: '已知直径与圆上一点，需要 $90^\\circ$ 角配合等积式证相似或证互余',
    construction: '连接 $CD$、$AD$、$BD$ 或 $AC$（构成以直径为斜边的圆内接三角形）',
    solves: '提供关键的 $90^\\circ$ 基准角，为后续 SAS 相似（真题 02）或互余导角（真题 01, 07, 09）奠基',
    theorems: '直径所对的圆周角是直角（圆周角定理推论）',
    chain: [
      '题目条件：给出直径（如 $AB$ 或 $BD$）及圆上点',
      '思维联想：见直径，必造直角！',
      '辅助线构造：连接弦使直径成为三角形斜边（如真题 01 连 $AD, BD$，真题 02 看 $\\angle BCD=90^\\circ$）',
      '新图形关系：得到直角三角形，获得两锐角互余关系',
      '解题突破口：通过相似把 $90^\\circ$ 转移到目标切线处，或结合等腰导角'
    ],
    demoProblemId: 'q2',
    demoStep: 0,
    problems: ['q1', 'q2', 'q7', 'q9', 'q10']
  },
  {
    id: 'aux3',
    type: '延长弦与切线相交构造直角三角形中点',
    trigger: '直径端点切线 + 双切线（$CA=CD$）+ 垂径中点 $E$，需证三点共线或线段等分',
    construction: '延长 $BD$ 交 $AC$ 的延长线于点 $G$',
    solves: '把孤立的双切线点 $C$ 转化为大线段 $AG$ 的中点，借助平行线 $DH \\parallel AG$ 证 $CB$ 必过 $DH$ 中点 $E$',
    theorems: '直径所对圆周角为直角、等角余角相等、平行线分线段成比例',
    chain: [
      '题目条件：$CA=CD$ 且 $CA \\perp AB$，$DH \\perp AB$，$E$ 是 $DH$ 中点',
      '思维联想：$DH \\parallel CA$ 已具备，若能把 $C$ 变成某条与 $DH$ 平行线段的中点，就能把中点直接传给 $E$！',
      '辅助线构造：延长 $BD$ 交 $AC$ 延长线于点 $G$',
      '新图形关系：在 $\\text{Rt}\\triangle ADG$ 中证得 $CD=CG$，故 $CA = CG$（$C$ 为 $AG$ 中点）',
      '解题突破口：由 $DH \\parallel AG$ 推得直线 $BC$ 必平分 $DH$，故 $E$ 在 $CB$ 上，$CE+EB=CB$'
    ],
    demoProblemId: 'q1',
    demoStep: 4,
    problems: ['q1']
  },
  {
    id: 'aux4',
    type: '延长线段截取等长线段（截长补短 / 旋转构造）',
    trigger: '正方形/等边三角形外接圆中出现 $PA + PC = \\sqrt{2} PD$ 型两条不共线线段之和',
    construction: '延长 $PA$ 至点 $Q$，使 $AQ = PC$，连接 $DQ$',
    solves: '将分散的 $PA$ 和 $PC$ 拼接为单条线段 $PQ$，并构造等腰直角 $\\triangle QDP$',
    theorems: '圆内接四边形对角互补、SAS 全等三角形、等腰直角三角形三边比',
    chain: [
      '题目条件：正方形 $ABCD$ 外接圆，求证 $PA + PC = \\sqrt{2} PD$',
      '思维联想：系数 $\\sqrt{2}$ 提示构造等腰直角三角形，$PA+PC$ 提示把 $PC$ 接到 $PA$ 上！',
      '辅助线构造：延长 $PA$ 至 $Q$ 使 $AQ = PC$，连接 $DQ$',
      '新图形关系：圆内接四边形外角等于内对角 $\\implies \\triangle QAD \\cong \\triangle PCD$，推出 $DQ=DP$ 且 $\\angle QDP = 90^\\circ$',
      '解题突破口：在等腰直角 $\\triangle QDP$ 中直接读出 $PQ = \\sqrt{2}PD$，即 $\\frac{PA+PC}{PD}=\\sqrt{2}$'
    ],
    demoProblemId: 'q2',
    demoStep: 4,
    problems: ['q2']
  },
  {
    id: 'aux11',
    type: '过切点作圆的直径并连弦（弦切角转移）',
    trigger: '已知弦与外部直线夹角等于所夹弧对的圆周角（如 $\\angle ACF = \\angle AEC$），求证切线',
    construction: '连接 $CO$ 并延长交 $\\odot O$ 于点 $G$，连接 $AG$',
    solves: '无死角证明切线，彻底回避优弧/劣弧分类讨论',
    theorems: '直径所对圆周角为直角、同弧所对圆周角相等、切线判定定理',
    chain: [
      '题目条件：$\\angle AEC = \\angle ACF$，求证 $CF$ 是 $\\odot O$ 切线',
      '思维联想：要把圆周角 $\\angle AEC$ 搬进一个包含 $OC$ 的直角三角形里凑互余',
      '辅助线构造：过点 $C$ 作直径 $CG$，连接 $AG$',
      '新图形关系：$\\angle CAG = 90^\\circ$ 且同弧得 $\\angle AGC = \\angle AEC = \\angle ACF$',
      '解题突破口：$\\angle GCF = \\angle ACG + \\angle ACF = \\angle ACG + \\angle AGC = 90^\\circ$'
    ],
    demoProblemId: 'q8',
    demoStep: 1,
    problems: ['q8']
  },
  {
    id: 'aux5',
    type: '利用双垂直构造平行线（A字相似通道）',
    trigger: '已知外侧垂线 $CD \\perp EA$，连半径得 $OA \\perp EA$，求两三角形面积比',
    construction: '连接半径 $OA$ 触发 $OA \\parallel CD$（无需另作平行线）',
    solves: '将分散的 $AD, CD$ 与已知半径 $OA$、切线 $EA$ 建立清晰有理比例关系',
    theorems: '同垂直于一条直线的两直线平行、平行线分线段成比例',
    chain: [
      '题目条件：$CD \\perp EA$，且第 (1) 问证得 $OA \\perp EA$，$BC = BE$',
      '思维联想：同垂直于 $EA$ 必平行！平行线立刻给出精确的线段比例！',
      '辅助线构造：紧盯辅助半径 $OA$ 与已知垂线 $CD$ 构成的 A 字平行形',
      '新图形关系：$\\frac{CD}{OA} = \\frac{CE}{OE} = \\frac{4}{3}$，且 $\\frac{AD}{AE} = \\frac{OC}{OE} = \\frac{1}{3}$',
      '解题突破口：以 $\\triangle OAE$ 为桥梁，$S_2 = \\frac{4}{9}S_{\\triangle OAE}, S_1 = \\frac{2}{3}S_{\\triangle OAE}$，立得 $m = \\frac{2}{3}$'
    ],
    demoProblemId: 'q7',
    demoStep: 2,
    problems: ['q7', 'q10']
  },
  {
    id: 'aux6',
    type: '连接斜边中线与双中点中位线',
    trigger: '出现直角三角形斜边中点（或圆心 $O$ + 另一边中点 $M$）',
    construction: '连接斜边中线 $HE, HF$（真题 04）或中位线 $OM$（真题 09，原图已连需识别激活）',
    solves: '导出等线段（斜边一半）与平行/垂直关系（中位线），解锁双切线与双全等',
    theorems: '直角三角形斜边中线定理、三角形中位线定理',
    chain: [
      '题目条件：$\\text{Rt}\\triangle BCE$ 中 $M$ 为 $BE$ 中点，且 $O$ 为直径 $AB$ 中点',
      '思维联想：单中点配直角出斜边中线，双中点配连线出中位线！',
      '辅助线构造：激活 $MC = MB = \\frac{1}{2}BE$ 与中位线 $OM \\parallel AE$',
      '新图形关系：SSS 全等得 $BM \\perp AB$；由 $AE \\perp BC$ 得 $OM \\perp BC$ 于 $N$',
      '解题突破口：同时打通第 (2) 问 $\\triangle PCO \\sim \\triangle PBM$ 与第 (3) 问 AAS+HL 双全等！'
    ],
    demoProblemId: 'q9',
    demoStep: 4,
    problems: ['q4', 'q9']
  },
  {
    id: 'aux7',
    type: '作轴对称点连线段（将军饮马辅助线）',
    trigger: '动点在定直线（抛物线对称轴）上运动，求两线段之和或三角形周长最小值',
    construction: '利用 $A, B$ 对称性，直接连接 $BC$ 与对称轴相交',
    solves: '将折线和 $FA + FC$ 拉直为直线段 $BC$，精准确定最小值点坐标',
    theorems: '轴对称性质、两点之间线段最短',
    chain: [
      '题目条件：点 $F$ 在对称轴 $x=1$ 上，求 $\\triangle ACF$ 周长最小',
      '思维联想：同侧两定点 $A, C$ 到对称轴折线最短 $\\implies$ 将军饮马！',
      '辅助线构造：找 $A(-1,0)$ 的天然对称点 $B(3,0)$，连接直线段 $BC$',
      '新图形关系：$FA = FB$，故 $FA + FC = FB + FC \\ge BC$',
      '解题突破口：三点共线时取等，求直线 $BC$ 与 $x=1$ 交点即得 $F(1,-2)$'
    ],
    demoProblemId: 'q5',
    demoStep: 1,
    problems: ['q5']
  },
  {
    id: 'aux8',
    type: '过动点与垂足向斜直线作双垂线（化斜距为铅垂距）',
    trigger: '坐标系中涉及铅垂线上两点到同一条斜直线的距离倍数关系',
    construction: '过 $P$ 作 $PM \\perp BC$ 于 $M$，过 $D$ 作 $DN \\perp BC$ 于 $N$',
    solves: '借助相似直角三角形把难算的斜垂距比转化为铅垂线段长之比',
    theorems: 'AA 相似三角形、对顶角相等',
    chain: [
      '题目条件：$P, D, E$ 共铅垂线，$E$ 在 $BC$ 上，$d(P,BC) = 5 d(D,BC)$',
      '思维联想：点到斜线距离不好直接写，但画出垂线后必与铅垂线构成相似直角三角形！',
      '辅助线构造：作 $PM \\perp BC$ 于 $M$，$DN \\perp BC$ 于 $N$',
      '新图形关系：$\\triangle PME \\sim \\triangle DNE \\implies \\frac{PM}{DN} = \\frac{PE}{DE}$',
      '解题突破口：转化为代数方程 $t(t-3) = 5(t-3)$，结合第一象限 $t>3$ 唯一解出 $P(5,12)$'
    ],
    demoProblemId: 'q5',
    demoStep: 3,
    problems: ['q5']
  },
  {
    id: 'aux9',
    type: '作对称水平辅助线 $y = \\pm h$（面积临界交点线）',
    trigger: '抛物线上满足 $\\triangle ABM$ 面积等于定值 $m$ 的动点恰好有 3 个',
    construction: '在坐标系中作平行于 $x$ 轴的两条对称直线 $y = h$ 与 $y = -h$',
    solves: '直观揭示交点个数从 $4 \\to 3 \\to 2$ 的临界突变时刻',
    theorems: '等底三角形面积由高 $|y_M|$ 决定、二次函数顶点极值性质',
    chain: [
      '题目条件：使 $S_{\\triangle ABM} = m$ 成立的抛物线上点 $M$ 恰有 3 个',
      '思维联想：底 $AB$ 固定，面积相等即到 $x$ 轴距离 $|y_M| = h$ 相等！',
      '辅助线构造：作水平直线 $y = h$ 与 $y = -h$',
      '新图形关系：下方 $y = -h$ 必有 2 交点，故上方 $y = h$ 必须恰切于顶点（1 交点）',
      '解题突破口：立得 $h = y_{\\max} = \\frac{11}{4}$，三点纵坐标和 $T = -\\frac{11}{4}$'
    ],
    demoProblemId: 'q3',
    demoStep: 1,
    problems: ['q3']
  },
  {
    id: 'aux10',
    type: '锁定含参函数族的恒定锚点（几何定点可视化）',
    trigger: '证明含参函数图象无论参数取何实数都与 $x$ 轴有公共点',
    construction: '将解析式按参数分离因式分解，在 $x$ 轴上标出定点 $(-\\frac{1}{2}, 0)$',
    solves: '直观展现所有抛物线与退化直线 $y=12x+6$ 均绕该定点旋转',
    theorems: '主元分离思想、含参方程有理根结构',
    chain: [
      '题目条件：函数 $y = (4a+2)x^2 + (9-6a)x - 4a + 4$ 无论 $a$ 取何实数与 $x$ 轴总有公共点',
      '思维联想：既然对一切 $a$ 都成立，是否消去 $a$ 的系数就能发现不动点？',
      '辅助线/代数构造：按 $a$ 分组提公因式得 $y = (2x+1)[(2a+1)x + 4 - 4a]$',
      '新图形关系：图象族恒过 $x$ 轴上定点 $(-\\frac{1}{2}, 0)$，另一交点为 $(\\frac{4a-4}{2a+1}, 0)$',
      '解题突破口：一步证完第 (1) 问，并直接用分离常数 $2 - \\frac{6}{2a+1}$ 锁定全部整点！'
    ],
    demoProblemId: 'q6',
    demoStep: 0,
    problems: ['q6']
  }
];

// 8 大经典高频模型专题库（均严格以本次上传的 9 道真题为依据）
window.YN_MODELS = [
  {
    id: 'mod1',
    name: '圆的切线判定全路径模型（云南压轴头号高频）',
    category: '圆与几何综合模型',
    frequency: '极高频（6/11 道真题考查）',
    summary: '在 2020–2026 年共 11 道云南压轴题中，有 6 道是圆综合压轴题，且**100% 在第 (1) 或第 (2) 问考查了切线证明**！六道题完整覆盖了初中证切线的全部核心路径：等角连半径（2021）、直径+母子相似（2022）、连半径+SAS相似（2023）、邻补角相似（2024）、作直径弦切角逆定理（2025）、连半径+切割线逆定理（2026）。',
    structure: '核心判断铁律：切点在圆上 $\\implies$ “连半径，证垂直”；证垂直的导角引擎则来自题设给的等积式（SAS相似）或等角（等角代换/弦切角逆定理）。',
    problems: ['q10', 'q2', 'q7', 'q1', 'q8', 'q9'],
    keyFormula: 'OA \\text{ 为半径} \\land OA \\perp l \\iff l \\text{ 为 } \\odot O \\text{ 切线}'
  },
  {
    id: 'mod2',
    name: '圆内接多边形“鸡爪旋转”与角平分线双相似模型',
    category: '全等与相似三角形模型',
    frequency: '高频压轴（2/11 道）',
    summary: '当圆内接正方形或五边形中出现角平分线（或等邻边）与多条弦的和/平方关系时，两条经典破局主线分别是：① **截长补短旋转全等**（2022 云南第 23 题）；② **对角线交点双相似拆拼**（真题 08 第 27 题），两者背后均隐含托勒密定理的思想精髓。',
    structure: '看到 $PA + PC = \\sqrt{2}PD$ 走旋转全等；看到 $AC^2 = BC\\cdot CE + AB\\cdot AE$ 走交点 $K$ 双相似拆拼 $AC(AK+KC)$。',
    problems: ['q2', 'q8'],
    keyFormula: '\\frac{PA+PC}{PD}=\\sqrt{2},\\qquad AC^2 = BC\\cdot CE + AB\\cdot AE'
  },
  {
    id: 'mod3',
    name: '直角三角形斜边中线 + 中位线 + 双切线联合模型',
    category: '几何综合模型',
    frequency: '高频压轴（3/11 道）',
    summary: '只要图形中同时出现“直角”和“中点”（尤其是直径端点圆心 $O$ 与另一中点），立刻触发斜边中线相等与中位线平行垂直的连锁反应！在圆中还能进一步与切线形成对称双切线结构。',
    structure: '真题 04 用双直角共斜边中点证菱形；真题 01 用双切线构造斜边中点 $C$ 证三点共线；真题 09 用斜边中点 $M$ 连锁导出 $OM \\perp BC$ 与 $BM \\perp AB$。',
    problems: ['q1', 'q4', 'q9'],
    keyFormula: 'CM = BM = \\frac{1}{2}BE,\\quad OM \\parallel AE \\Rightarrow OM \\perp BC'
  },
  {
    id: 'mod4',
    name: '动点最值与临界个数模型（将军饮马 & 顶点相切）',
    category: '动点与最值问题模型',
    frequency: '高频（2/11 道）',
    summary: '覆盖二次函数动点最值的两大经典考法：① **将军饮马周长最小**（利用抛物线轴对称天然对称点 $A, B$ 一步拉直，真题 05）；② **面积定值交点个数临界问题**（利用 $y = \\pm h$ 与顶点相切锁定 3 个交点，2022 云南第 24 题）。',
    structure: '最值看轴对称拉直，个数看水平线平移相切顶点。',
    problems: ['q3', 'q5'],
    keyFormula: 'FA + FC = FB + FC \\ge BC,\\qquad h = y_{\\max} = \\frac{11}{4}'
  },
  {
    id: 'mod5',
    name: '铅垂法转化几何距离与存在性模型',
    category: '二次函数与存在性模型',
    frequency: '高频（2/11 道）',
    summary: '二次函数压轴题遇到动点到斜直线距离倍数或斜三角形面积，首选过动点作铅垂线 $PD \\perp x$ 轴交斜直线于 $E$，利用 $\\triangle PME \\sim \\triangle DNE$ 把斜距比直接化为铅垂线段纵坐标差之比 $\\frac{PE}{DE}$，降维成一元方程！',
    structure: '化斜为直，列方程后**务必回归象限/区间条件检验取舍**。',
    problems: ['q5', 'q3'],
    keyFormula: '\\frac{d(P,BC)}{d(D,BC)} = \\frac{PE}{DE} = \\frac{|y_P - y_E|}{|y_E - y_D|}'
  },
  {
    id: 'mod6',
    name: '含参函数分类讨论、恒过定点与整点分离常数模型',
    category: '分类讨论与代数综合模型',
    frequency: '压轴特色（1/11 道，极具区分度）',
    summary: '融合“二次项系数可为零的分类讨论”、“参数分离找恒过定点”、“判别式完全平方式”与“分离常数+奇偶约数求整点”四大代数核心技巧，是云南中考数形结合代数压轴的标杆题型。',
    structure: '一看“函数”防退化（$4a+2=0$）；二看分组提公因式找定点；三看分离常数 $2 - \\frac{6}{2a+1}$ 枚举奇约数。',
    problems: ['q6'],
    keyFormula: 'y = (2x+1)[(2a+1)x + 4 - 4a],\\quad x_2 = 2 - \\frac{6}{2a+1}'
  },
  {
    id: 'mod7',
    name: '方程根的高次对称降幂与整体代换模型（2021 & 2022 双璧）',
    category: '几何与代数综合模型',
    frequency: '连续两年压轴特色（2/11 道）',
    summary: '2021 年第 23 题与 2022 年第 24 题堪称云南中考高次代数压轴“亲兄弟”！均从二次函数与 $x$ 轴交点横坐标引出无理根二次方程：2021 年通过移项平方证 $r^4-2r^2+1=60r^2$ 再整体代换结合负负得正证 $m>1$；2022 年通过同除 $k^4$ 倒数配对速求 8 次分式 $\\frac{1}{50}$。',
    structure: '见无理根高次分式绝不硬代入！优先“移项平方消奇次项”或“同除 $k^n$ 构造倒数对”，再配合整体代换与符号分析。',
    problems: ['q11', 'q3'],
    keyFormula: 'r^4-2r^2+1=60r^2 \\Rightarrow m = 1+\\frac{r}{r^9+60r^5-1}>1'
  },
  {
    id: 'mod8',
    name: '几何图形面积转化与大小比较三剑客',
    category: '几何综合与面积模型',
    frequency: '高频（4/11 道）',
    summary: '系统归纳三道真题的面积处理策略：① **设元勾股求底算面积**（真题 04 菱形）；② **桥梁三角形 + A字平行面积比**（真题 07，$m=\\frac{2}{3}$）；③ **双全等（AAS+HL）证等高，借斜边大于直角边比大小**（真题 09，$S_1 > S_2$）。',
    structure: '能用比例绝不硬算，能证等高就只比底！',
    problems: ['q4', 'q7', 'q9'],
    keyFormula: 'S_1 = \\frac{1}{2}OD\\cdot FN > \\frac{1}{2}OH\\cdot FH = S_2'
  }
];

// 横向对比专题数据
window.YN_COMPARISONS = {
  tangentMatrix: [
    { problemId: 'q1', label: '真题 01（2024云南27题）', givenSignal: '$AM \\cdot BM = AB \\cdot MN$，$\\angle AMN = \\angle ABM$', auxLine: '无需添线（直接看邻补角）', coreBridge: '$\\triangle MAN \\sim \\triangle BMA$ (SAS) $\\implies \\angle MAN = \\angle BAM = 90^\\circ$', feature: '唯一通过“邻补角相等必为 $90^\\circ$”直接证垂直的切线题！' },
    { problemId: 'q10', label: '真题 10（2021云南22题）', givenSignal: '$AB$ 为直径，$\\angle DCA = \\angle ABC$，$BE \\perp DC$', auxLine: '连接半径 $OC$', coreBridge: '$\\angle DCA = \\angle ABC = \\angle OCB$，与 $\\angle ACO$ 凑出 $\\angle ACB = 90^\\circ$', feature: '最纯正的“连半径+等角代换”，同时顺势触发 $OC \\parallel BE$ 秒解第 (2) 问！' },
    { problemId: 'q2', label: '真题 02（2022云南23题）', givenSignal: '$BD$ 为直径，$BD^2 = BC \\cdot BE$', auxLine: '利用已有弦 $CD$（直径造 $\\angle BCD=90^\\circ$）', coreBridge: '$\\triangle BCD \\sim \\triangle BDE$ (SAS) $\\implies \\angle BDE = \\angle BCD = 90^\\circ$', feature: '标准“共角母子相似”把圆周直角直接搬到圆外切线处。' },
    { problemId: 'q7', label: '真题 07（2023云南23题）', givenSignal: '$BC$ 为直径，$EA \\perp CD$，$DA\\cdot AC = DC\\cdot AB$', auxLine: '连接半径 $OA$', coreBridge: '$\\triangle ADC \\sim \\triangle BAC$ (SAS) $\\implies \\angle DAC = \\angle ABC$，配 $\\angle OAC=\\angle ACB$ 凑 $90^\\circ$', feature: '连半径后同时触发 $OA \\parallel CD$，一箭双雕解决第 (2) 问！' },
    { problemId: 'q8', label: '真题 08（2025云南27题）', givenSignal: '五边形外接圆，$\\angle AEC = \\angle ACF$', auxLine: '过切点 $C$ 作直径 $CG$，连接 $AG$', coreBridge: '同弧得 $\\angle AGC = \\angle AEC = \\angle ACF$，与 $\\angle ACG$ 互余得 $90^\\circ$', feature: '经典“弦切角逆定理”的初中标准补证范本。' },
    { problemId: 'q9', label: '真题 09（2026云南27题）', givenSignal: '$AB$ 为直径，$PC^2 = PA \\cdot PB$', auxLine: '连接半径 $OC$', coreBridge: '$\\triangle PAC \\sim \\triangle PCB$ (SAS) $\\implies \\angle PCA = \\angle ABC$，配 $\\angle OCA=\\angle BAC$ 凑 $90^\\circ$', feature: '经典“切割线逆定理”，与 2023 年真题 07 导角结构高度呼应！' }
  ],
  confusablePairs: [
    {
      pair: '视觉近似 vs 严格几何性质（真题 01 & 真题 09）',
      diff: '真题 01 中 $C, E, B$ 看似可能微弯，实则严格共线（$CE+EB=CB$）；真题 09 中当切点 $C$ 靠近 $A$ 时 $S_1$ 与 $S_2$ 肉眼几乎相等，实则严格 $S_1 > S_2$！',
      advice: '压轴题的“看一看，想一想，证一证”专门打击“肉眼猜题党”，必须通过拖动验证不变量 + 严格演绎证明下结论！'
    },
    {
      pair: '“函数” vs “二次函数”（真题 06）',
      diff: '题干写“设函数 $y=(4a+2)x^2+\\dots$”允许 $4a+2=0$（退化为一次函数直线）；写“二次函数”才隐含 $4a+2 \\neq 0$。',
      advice: '审题圈画“函数”二字，见到含参二次项系数立刻条件反射做分类讨论！'
    },
    {
      pair: '截长补短旋转全等（真题 02） vs 圆内角平分线双相似（真题 08）',
      diff: '两者都在圆内接多边形中出现，但真题 02 是**一次线段和** $PA+PC=\\sqrt{2}PD$（优先旋转拼接全等），真题 08 是**二次乘积和** $AC^2 = BC\\cdot CE + AB\\cdot AE$（优先标交点拆拼双相似）。',
      advice: '看结论齐次次数：一次和差想全等/旋转，二次乘积和想相似拆拼！'
    },
    {
      pair: '独立小问条件边界（真题 04）',
      diff: '真题 04 第 (1) 问有“若 $\\angle BAD = 60^\\circ$”，第 (2) 问另起“若 $CE=4, S_{\\triangle ACE}=16$”，两问条件完全独立！',
      advice: '大题中凡是以“若……”开头的独立分问条件，绝对不能自动带入下一问使用！'
    }
  ]
};
