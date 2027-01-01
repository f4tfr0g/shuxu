// 全 11 道云南中考压轴题精细分步证明分镜剧本（5~8步/题，共 74 帧量身定制）
// 每一步均严格绑定：subQ(所属小问)、title(步骤名)、why(为什么要这样做)、
// theorem(当前使用的定理/依据)、keyConclusion(本步关键结论)、proofLine(规范中考答题句)、formula(同步公式)
window.YN_STEP_SCRIPTS = {
  // =========================================================================
  // 真题 01（2024 云南第27题，高难综合，拆为 8 步）
  // =========================================================================
  q1: [
    {
      subQ: '第(1)问',
      title: '观察直径 $AB$ 与圆上点 $F$',
      why: '求 $\\angle AFB$ 的度数，先看它的两条边 $FA, FB$ 刚好对着直径 $AB$！',
      theorem: '圆周角定理推论：直径所对的圆周角是直角',
      keyConclusion: '$\\angle AFB = 90^\\circ$',
      proofLine: '(1) 解：$\\because AB$ 是 $\\odot O$ 的直径，点 $F$ 在 $\\odot O$ 上，$\\therefore \\angle AFB = 90^\\circ$。',
      formula: 'AB \\text{ 为直径} \\Rightarrow \\angle AFB = 90^\\circ'
    },
    {
      subQ: '第(2)问 · 步①',
      title: '将等积式化为比例，锁定 SAS 相似',
      why: '看到乘积等式 $AM \\cdot BM = AB \\cdot MN$，立即改写成比例式 $\\frac{MA}{BA} = \\frac{MN}{BM}$，发现夹角恰好是已知等角 $\\angle AMN = \\angle ABM$！',
      theorem: '相似三角形判定（SAS）：两边成比例且夹角相等',
      keyConclusion: '$\\triangle MAN \\sim \\triangle BMA \\implies \\angle MAN = \\angle BAM$',
      proofLine: '(2) 证明：$\\because AM \\cdot BM = AB \\cdot MN$，$\\therefore \\frac{MA}{BA} = \\frac{MN}{BM}$。又 $\\angle AMN = \\angle ABM$，$\\therefore \\triangle MAN \\sim \\triangle BMA$，$\\therefore \\angle MAN = \\angle BAM$。',
      formula: '\\frac{MA}{BA} = \\frac{MN}{BM},\\ \\angle AMN = \\angle ABM \\Rightarrow \\triangle MAN \\sim \\triangle BMA'
    },
    {
      subQ: '第(2)问 · 步②',
      title: '利用邻补角互补得 $90^\\circ$，证出切线 $CM$',
      why: '点 $N$ 在 $BA$ 延长线上，$\\angle MAN$ 与 $\\angle BAM$ 组成平角 $180^\\circ$，相等且互补必各为 $90^\\circ$！',
      theorem: '邻补角定义 + 切线的判定定理（过半径外端且垂直于半径）',
      keyConclusion: '$CM \\perp AB$ 于点 $A \\implies$ 直线 $CM$ 与 $\\odot O$ 相切',
      proofLine: '$\\because$ 点 $N$ 在 $BA$ 的延长线上，$\\therefore \\angle MAN + \\angle BAM = 180^\\circ$，$\\therefore \\angle BAM = 90^\\circ$，即 $CM \\perp AB$。又 $AB$ 为直径且点 $A$ 在 $\\odot O$ 上，$\\therefore$ 直线 $CM$ 与 $\\odot O$ 相切。',
      formula: '\\angle MAN = \\angle BAM = 90^\\circ \\Rightarrow CM \\text{ 与 } \\odot O \\text{ 相切}'
    },
    {
      subQ: '第(3)问 · 辅助线①',
      title: '连半径 $OD$ 与 $OC$，证 $CD$ 也是切线',
      why: '题设给出 $CA = CD$，结合 $OA = OD$、公共边 $OC$，连接 $OD, OC$ 可把孤立等线段升级为对称双切线结构！',
      theorem: '全等三角形判定（SSS）',
      keyConclusion: '$\\triangle OAC \\cong \\triangle ODC \\implies \\angle ODC = 90^\\circ$（$CD$ 也是切线）',
      proofLine: '(3) 解：结论 $CE + EB = CB$ 正确。理由如下：连接 $OD, OC$。在 $\\triangle OAC$ 和 $\\triangle ODC$ 中，$OA = OD, CA = CD, OC = OC$，$\\therefore \\triangle OAC \\cong \\triangle ODC\\ (\\text{SSS})$，$\\therefore \\angle ODC = \\angle OAC = 90^\\circ$。',
      formula: '\\triangle OAC \\cong \\triangle ODC\\ (\\text{SSS}) \\Rightarrow \\angle ODC = 90^\\circ'
    },
    {
      subQ: '第(3)问 · 辅助线②',
      title: '连 $AD, BD$ 并延长 $BD$ 交 $AC$ 延长线于 $G$',
      why: '已知 $DH \\perp AB$ 且 $CA \\perp AB$（即 $DH \\parallel CA$），若能把点 $C$ 变成某条竖直线段的中点，就能把中点传递给 $DH$！延长 $BD$ 交 $AC$ 延长线于 $G$ 恰好借直径造出 $\\text{Rt}\\triangle ADG$！',
      theorem: '直径所对的圆周角是直角（$\\angle ADB = 90^\\circ$）',
      keyConclusion: '构造出 $\\text{Rt}\\triangle ADG$（$\\angle ADG = 90^\\circ$）且 $DH \\parallel AG$',
      proofLine: '连接 $AD, BD$，延长 $BD$ 交 $AC$ 的延长线于点 $G$。$\\because AB$ 是 $\\odot O$ 的直径，$\\therefore \\angle ADB = 90^\\circ$，$\\therefore \\angle ADG = 90^\\circ$。',
      formula: 'AB \\text{ 为直径} \\Rightarrow \\angle ADB = \\angle ADG = 90^\\circ'
    },
    {
      subQ: '第(3)问 · 关键导角',
      title: '等角余角相等，锁定点 $C$ 为 $AG$ 中点',
      why: '在 $\\text{Rt}\\triangle ADG$ 中，等腰 $CA=CD$ 带来 $\\angle CAD = \\angle CDA$，它们的余角 $\\angle G$ 与 $\\angle CDG$ 必相等！',
      theorem: '等边对等角 + 等角的余角相等 + 等角对等边',
      keyConclusion: '$CA = CD = CG \\implies$ 点 $C$ 是线段 $AG$ 的中点！',
      proofLine: '$\\because CA = CD$，$\\therefore \\angle CAD = \\angle CDA$。又 $\\angle CAD + \\angle G = 90^\\circ$，$\\angle CDA + \\angle CDG = 90^\\circ$，$\\therefore \\angle CDG = \\angle G$，$\\therefore CD = CG$，从而 $CA = CG$。',
      formula: '\\angle CDG = \\angle G \\Rightarrow CD = CG = CA'
    },
    {
      subQ: '第(3)问 · 辅助线③',
      title: '连 $CB$，用平行比例将中点传递至 $E$',
      why: '已有 $DH \\parallel AG$ 且 $C$ 是 $AG$ 中点，用“同一法”设 $BC$ 交 $DH$ 于 $E\'$，借平行线分线段成比例证 $E\'$ 就是中点 $E$！',
      theorem: '平行线分线段成比例定理 + 线段中点唯一性',
      keyConclusion: '$DE\' = HE\' \\implies E\'$ 与 $E$ 重合 $\\implies C, E, B$ 共线，$CE + EB = CB$！',
      proofLine: '连接 $CB$ 交 $DH$ 于点 $E\'$。$\\because DH \\perp AB, AG \\perp AB$，$\\therefore DH \\parallel AG$，$\\therefore \\frac{DE\'}{CG} = \\frac{BE\'}{BC} = \\frac{HE\'}{CA}$。$\\because CG = CA$，$\\therefore DE\' = HE\'$，即 $E\'$ 为 $DH$ 中点。又点 $E$ 是 $DH$ 中点，$\\therefore E\'$ 与 $E$ 重合，即点 $E$ 在线段 $CB$ 上，$\\therefore CE + EB = CB$。',
      formula: 'DH \\parallel AG,\\ CG = CA \\Rightarrow DE = HE \\Rightarrow CE + EB = CB'
    },
    {
      subQ: '完整规范解答',
      title: '串联全部步骤，形成中考标准答题过程',
      why: '所有辅助线与关键结论已全部验证完毕，现在总览全图并串联规范答题过程（可继续拖动点 $D$ 或 $F$ 验证不变量）。',
      theorem: '全题核心链：直径造直角 → SAS相似证切线 → 双切线延弦造中点 → 平行比例证共线',
      keyConclusion: '(1) $90^\\circ$；(2) $CM$ 与 $\\odot O$ 相切；(3) $CE + EB = CB$',
      proofLine: '【全题推理闭环完成】',
      formula: '(1)\\ 90^\\circ \\quad (2)\\ CM \\perp AB \\quad (3)\\ CE + EB = CB',
      isFinal: true
    }
  ],

  // =========================================================================
  // 真题 02（2022 云南第23题，拆为 7 步）
  // =========================================================================
  q2: [
    {
      subQ: '第(1)问 · 步①',
      title: '聚焦直径 $BD$，锁定基准直角 $\\angle BCD$',
      why: '判断 $DE$ 与 $\\odot O$ 的位置关系，切点 $D$ 已是直径 $BD$ 的端点，只需证 $\\angle BDE = 90^\\circ$！先从直径 $BD$ 找出已有的 $90^\\circ$ 角。',
      theorem: '圆周角定理推论：直径所对的圆周角是直角',
      keyConclusion: '$\\angle BCD = 90^\\circ$',
      proofLine: '(1) 解：直线 $DE$ 与 $\\odot O$ 相切。证明如下：$\\because BD$ 是 $\\odot O$ 的直径，$\\therefore \\angle BCD = 90^\\circ$。',
      formula: 'BD \\text{ 为直径} \\Rightarrow \\angle BCD = 90^\\circ'
    },
    {
      subQ: '第(1)问 · 步②',
      title: '等积式化比例，母子相似搬运直角',
      why: '把 $BD^2 = BC \\cdot BE$ 改写为 $\\frac{BD}{BC} = \\frac{BE}{BD}$，发现两比例边夹着公共角 $\\angle CBD = \\angle DBE$！',
      theorem: '相似三角形判定（SAS）+ 切线的判定定理',
      keyConclusion: '$\\triangle BCD \\sim \\triangle BDE \\implies \\angle BDE = 90^\\circ \\implies DE$ 是切线',
      proofLine: '$\\because BD^2 = BC \\cdot BE$，$\\therefore \\frac{BD}{BC} = \\frac{BE}{BD}$。又 $\\angle CBD = \\angle DBE$，$\\therefore \\triangle BCD \\sim \\triangle BDE$，$\\therefore \\angle BDE = \\angle BCD = 90^\\circ$，即 $BD \\perp DE$。又 $BD$ 为直径，点 $D$ 在 $\\odot O$ 上，$\\therefore$ 直线 $DE$ 与 $\\odot O$ 相切。',
      formula: '\\triangle BCD \\sim \\triangle BDE \\Rightarrow \\angle BDE = \\angle BCD = 90^\\circ'
    },
    {
      subQ: '第(2)问 · 审题破眼',
      title: '聚焦正方形“旋转三要素”与目标 $\\sqrt{2}$',
      why: '正方形给出共顶点等邻边 $DA = DC$、定夹角 $\\angle ADC = 90^\\circ$；目标 $PA + PC = \\sqrt{2} PD$ 里的系数 $\\sqrt{2}$ 强烈提示构造**等腰直角三角形**！',
      theorem: '正方形性质 + 等腰直角三角形三边比 $1:1:\\sqrt{2}$',
      keyConclusion: '思路锁定：将分散的 $PA$ 与 $PC$ 拼接成一条线段，构造斜边为 $PA+PC$ 的等腰直角三角形！',
      proofLine: '(2) 解：当 $P$ 既不与 $C$ 重合也不与 $B$ 重合时，$\\frac{PA+PC}{PD} = \\sqrt{2}$ 仍然成立。证明如下：',
      formula: 'DA = DC,\\ \\angle ADC = 90^\\circ,\\ \\text{目标: } PA + PC = \\sqrt{2}PD'
    },
    {
      subQ: '第(2)问 · 辅助线①',
      title: '截长补短：延长 $PA$ 至 $Q$，使 $AQ = PC$',
      why: '$PA$ 与 $PC$ 不共线无法相加，延长 $PA$ 截取 $AQ = PC$，直接把它们拼成单条直线段 $PQ = PA + PC$！',
      theorem: '截长补短构造法（几何线段拼接）',
      keyConclusion: '$PQ = PA + AQ = PA + PC$',
      proofLine: '延长 $PA$ 至点 $Q$，使 $AQ = PC$，则 $PQ = PA + AQ = PA + PC$。',
      formula: 'AQ = PC \\Rightarrow PQ = PA + PC'
    },
    {
      subQ: '第(2)问 · 辅助线②',
      title: '连接 $DQ$，借四点共圆证 $\\triangle QAD \\cong \\triangle PCD$',
      why: '把新截取的 $AQ$ 纳入以 $D$ 为顶点的 $\\triangle QAD$ 中，与 $\\triangle PCD$ 配对！利用圆内接四边形外角等于内对角瞬间找到等角！',
      theorem: '圆内接四边形对角互补 + 全等三角形判定（SAS）',
      keyConclusion: '$\\triangle QAD \\cong \\triangle PCD \\implies DQ = DP$ 且 $\\angle QDA = \\angle PDC$',
      proofLine: '连接 $DQ$。$\\because$ 四边形 $APCD$ 内接于 $\\odot O$，$\\therefore \\angle PAD + \\angle PCD = 180^\\circ$。又 $\\angle PAD + \\angle QAD = 180^\\circ$，$\\therefore \\angle QAD = \\angle PCD$。在 $\\triangle QAD$ 和 $\\triangle PCD$ 中，$AQ = CP, \\angle QAD = \\angle PCD, AD = CD$，$\\therefore \\triangle QAD \\cong \\triangle PCD\\ (\\text{SAS})$，$\\therefore DQ = DP, \\angle QDA = \\angle PDC$。',
      formula: '\\triangle QAD \\cong \\triangle PCD\\ (\\text{SAS}) \\Rightarrow DQ = DP'
    },
    {
      subQ: '第(2)问 · 终极推导',
      title: '拼角证等腰直角 $\\triangle QDP$，得出定值 $\\sqrt{2}$',
      why: '把 $\\angle QDA = \\angle PDC$ 代换进 $\\angle QDP$，刚好还原出正方形直角 $\\angle ADC = 90^\\circ$！',
      theorem: '等量代换 + 等腰直角三角形性质（勾股定理）',
      keyConclusion: '$\\angle QDP = 90^\\circ,\\ DQ = DP \\implies PQ = \\sqrt{2}PD \\implies \\frac{PA+PC}{PD} = \\sqrt{2}$',
      proofLine: '$\\therefore \\angle QDP = \\angle QDA + \\angle ADP = \\angle PDC + \\angle ADP = \\angle ADC = 90^\\circ$。又 $DQ = DP$，$\\therefore \\triangle QDP$ 是等腰直角三角形，$\\therefore PQ = \\sqrt{2}PD$，即 $PA + PC = \\sqrt{2}PD$，$\\therefore \\frac{PA+PC}{PD} = \\sqrt{2}$。',
      formula: 'PQ = \\sqrt{2}PD \\Rightarrow \\frac{PA+PC}{PD} = \\sqrt{2}'
    },
    {
      subQ: '完整规范解答',
      title: '串联全部步骤，形成中考标准答题过程',
      why: '拖动劣弧 $BC$ 上动点 $P$，观察等腰直角 $\\triangle QDP$ 随动缩放而比值 $\\sqrt{2}$ 恒不变！',
      theorem: '全题核心链：母子相似证切线 → 截长补短旋转全等 → 拼角得等腰直角三角形',
      keyConclusion: '(1) $DE$ 与 $\\odot O$ 相切；(2) $\\frac{PA+PC}{PD} = \\sqrt{2}$ 恒成立',
      proofLine: '【全题推理闭环完成】',
      formula: '(1)\\ DE \\perp BD \\qquad (2)\\ \\frac{PA+PC}{PD} = \\sqrt{2}',
      isFinal: true
    }
  ],

  // =========================================================================
  // 真题 03（2022 云南第24题，拆为 6 步）
  // =========================================================================
  q3: [
    {
      subQ: '第(1)问',
      title: '代入 $(0,2)$ 求 $c$，配方定位顶点',
      why: '抛物线经过 $(0,2)$ 立得 $c=2$；为分析面积极值，先配方算出最高顶点纵坐标！',
      theorem: '待定系数法 + 二次函数配方法求顶点',
      keyConclusion: '$c = 2$，顶点为 $\\left(-\\frac{\\sqrt{3}}{2}, \\frac{11}{4}\\right)$，$y_{\\max} = \\frac{11}{4}$',
      proofLine: '(1) 解：将点 $(0,2)$ 代入 $y = -x^2 - \\sqrt{3}x + c$，得 $c = 2$。',
      formula: 'y = -x^2 - \\sqrt{3}x + 2 = -\\left(x + \\frac{\\sqrt{3}}{2}\\right)^2 + \\frac{11}{4}'
    },
    {
      subQ: '第(2)问 · 辅助线',
      title: '作对称水平线 $y = \\pm h$ 翻译面积条件',
      why: '$\\triangle ABM$ 底边 $AB$ 固定在 $x$ 轴上，面积 $S = \\frac{1}{2}AB \\cdot |y_M| = m$，故点 $M$ 必落在对称水平线 $y = +h$ 和 $y = -h$ 上！先看 $h=1.6$ 时有 4 个交点。',
      theorem: '数形结合思想（同底三角形面积由高 $|y_M|$ 决定）',
      keyConclusion: '面积定值问题 $\\iff$ 水平线 $y = \\pm h$ 与抛物线的交点个数问题',
      proofLine: '(2) 解：抛物线顶点纵坐标为 $\\frac{11}{4}$。设 $|y_M| = h > 0$，则直线 $y = -h$ 与开口向下的抛物线恒有 2 个交点。',
      formula: 'S_{\\triangle ABM} = \\frac{1}{2}AB \\cdot |y_M| = m \\iff y_M = \\pm h'
    },
    {
      subQ: '第(2)问 · 临界锁定',
      title: '水平线上移相切顶点，锁定恰有 3 个点',
      why: '下方 $y = -h$ 恒有 2 交点，要凑足“恰好 3 个点”，上方 $y = +h$ 必须恰好只交于顶点 1 个点！',
      theorem: '二次函数最大值临界相切条件',
      keyConclusion: '$h = \\frac{11}{4}$，三点纵坐标为 $+\\frac{11}{4}, -\\frac{11}{4}, -\\frac{11}{4} \\implies T = -\\frac{11}{4}$',
      proofLine: '要使满足条件的点 $M$ 恰好有 3 个，则直线 $y = h$ 必过顶点，即 $h = \\frac{11}{4}$。三点纵坐标分别为 $\\frac{11}{4}, -\\frac{11}{4}, -\\frac{11}{4}$，故 $T = \\frac{11}{4} - \\frac{11}{4} - \\frac{11}{4} = -\\frac{11}{4}$。',
      formula: 'T = \\frac{11}{4} + \\left(-\\frac{11}{4}\\right) + \\left(-\\frac{11}{4}\\right) = -\\frac{11}{4}'
    },
    {
      subQ: '第(3)问 · 步①',
      title: '聚焦根 $k$，两边同除 $k$ 构造倒数差',
      why: '硬算无理根的 8 次幂不可行！观察到常数项 $-2$ 与分母 $4=2^2, 16=2^4$ 呼应，确认 $k \\neq 0$ 后同除 $k$！',
      theorem: '一元二次方程根的定义 + 倒数整体构造法',
      keyConclusion: '$k - \\frac{2}{k} = -\\sqrt{3}$',
      proofLine: '(3) 解：$\\because k$ 是抛物线与 $x$ 轴交点的横坐标，$\\therefore -k^2 - \\sqrt{3}k + 2 = 0$，即 $k^2 + \\sqrt{3}k - 2 = 0$。易知 $k \\neq 0$，两边同除以 $k$ 得 $k - \\frac{2}{k} = -\\sqrt{3}$。',
      formula: 'k^2 + \\sqrt{3}k - 2 = 0 \\xrightarrow{\\div k} k - \\frac{2}{k} = -\\sqrt{3}'
    },
    {
      subQ: '第(3)问 · 步②',
      title: '连续两次完全平方，分式同除 $k^4$ 秒杀',
      why: '对 $k - \\frac{2}{k} = -\\sqrt{3}$ 连续平方两次，刚好生成分母配对所需的全部对称项！',
      theorem: '完全平方公式 + 分式基本性质（分子分母同除 $k^4$）',
      keyConclusion: '$k^2+\\frac{4}{k^2}=7,\\ k^4+\\frac{16}{k^4}=41 \\implies$ 原式 $= \\frac{1}{50}$',
      proofLine: '两边平方得 $k^2 - 4 + \\frac{4}{k^2} = 3 \\implies k^2 + \\frac{4}{k^2} = 7$；再平方得 $k^4 + 8 + \\frac{16}{k^4} = 49 \\implies k^4 + \\frac{16}{k^4} = 41$。原式分子分母同除以 $k^4$ 得 $\\frac{1}{(k^4+\\frac{16}{k^4}) + (k^2+\\frac{4}{k^2}) + 2} = \\frac{1}{41 + 7 + 2} = \\frac{1}{50}$。',
      formula: '\\frac{1}{41 + 7 + 2} = \\frac{1}{50}'
    },
    {
      subQ: '完整规范解答',
      title: '串联全部步骤，形成中考标准答题过程',
      why: '可继续上下拖动橙色水平线句柄 $h$，体验交点个数在 $4 \\to 3 \\to 2$ 之间的临界突变。',
      theorem: '全题核心链：配方定顶点 → 水平线相切临界 3 点 → 倒数配对降幂求值',
      keyConclusion: '(1) $c = 2$；(2) $T = -\\frac{11}{4}$；(3) $\\frac{1}{50}$',
      proofLine: '【全题推理闭环完成】',
      formula: '(1)\\ c=2 \\quad (2)\\ T=-\\frac{11}{4} \\quad (3)\\ \\frac{1}{50}',
      isFinal: true
    }
  ],

  // =========================================================================
  // 真题 04（2020 云南第22题，基础偏中，讲慢讲透，拆为 6 步）
  // =========================================================================
  q4: [
    {
      subQ: '审题建基',
      title: '聚焦菱形 $ABCD$ 与双垂足 $E, F$',
      why: '慢步审题：看到 $CE \\perp AB, CF \\perp AD$，立刻标出两个直角三角形 $\\text{Rt}\\triangle AEC$ 和 $\\text{Rt}\\triangle AFC$，它们共用同一条斜边 $AC$！',
      theorem: '垂直定义',
      keyConclusion: '$\\angle AEC = \\angle AFC = 90^\\circ$（双直角共斜边 $AC$）',
      proofLine: '(1) 证明：$\\because CE \\perp AB, CF \\perp AD$，$\\therefore \\angle AEC = \\angle AFC = 90^\\circ$。',
      formula: '\\angle AEC = \\angle AFC = 90^\\circ'
    },
    {
      subQ: '第(1)问 · 步①',
      title: '聚焦斜边中点 $H$，立得 $HE = HF = \\frac{1}{2}AC$',
      why: '直角三角形 + 斜边中点 $H$ 是初中几何头号条件反射：斜边上的中线等于斜边的一半！',
      theorem: '直角三角形斜边上的中线等于斜边的一半',
      keyConclusion: '$HE = HF = \\frac{1}{2}AC$（无论 $\\angle BAD$ 多大，此性质恒成立！）',
      proofLine: '$\\because$ 点 $H$ 为对角线 $AC$ 的中点，$\\therefore$ 在 $\\text{Rt}\\triangle AEC$ 和 $\\text{Rt}\\triangle AFC$ 中，$HE = \\frac{1}{2}AC,\\ HF = \\frac{1}{2}AC$。',
      formula: 'HE = HF = \\frac{1}{2}AC'
    },
    {
      subQ: '第(1)问 · 步②',
      title: '代入 $\\angle BAD = 60^\\circ$，由 $30^\\circ$ 角求 $CE, CF$',
      why: '菱形每条对角线平分一组对角！把 $\\angle BAD = 60^\\circ$ 平分出两个 $30^\\circ$ 角，立刻算出 $CE, CF$ 与斜边 $AC$ 的关系！',
      theorem: '菱形对角线平分内角 + 含 $30^\\circ$ 角的直角三角形性质',
      keyConclusion: '$\\angle CAE = \\angle CAF = 30^\\circ \\implies CE = CF = \\frac{1}{2}AC$',
      proofLine: '$\\because$ 四边形 $ABCD$ 是菱形且 $\\angle BAD = 60^\\circ$，$\\therefore \\angle CAE = \\angle CAF = \\frac{1}{2}\\angle BAD = 30^\\circ$。在 $\\text{Rt}\\triangle AEC$ 和 $\\text{Rt}\\triangle AFC$ 中，$CE = \\frac{1}{2}AC,\\ CF = \\frac{1}{2}AC$。',
      formula: '\\angle CAE = \\angle CAF = 30^\\circ \\Rightarrow CE = CF = \\frac{1}{2}AC'
    },
    {
      subQ: '第(1)问 · 步③',
      title: '四边全部等于 $\\frac{1}{2}AC$，判定四边形 $CEHF$ 是菱形',
      why: '比较前两步结论：$HE, HF, CE, CF$ 四条边全都等于 $\\frac{1}{2}AC$！直接用定义证菱形最干脆！',
      theorem: '菱形的判定定理：四条边都相等的四边形是菱形',
      keyConclusion: '$CE = CF = HE = HF \\implies$ 四边形 $CEHF$ 是菱形',
      proofLine: '$\\therefore CE = CF = HE = HF$，$\\therefore$ 四边形 $CEHF$ 是菱形。',
      formula: 'CE = CF = HE = HF \\Rightarrow \\text{四边形 } CEHF \\text{ 是菱形}'
    },
    {
      subQ: '第(2)问 · 设元勾股',
      title: '脱离 $60^\\circ$！锁定 $\\text{Rt}\\triangle BCE$ 列勾股方程',
      why: '⚠ 注意第(2)问已无 $60^\\circ$ 条件！先由面积算 $AE = 8$，设菱形边长 $AB = BC = x$，把三边 $x, 8-x, 4$ 装进 $\\text{Rt}\\triangle BCE$！',
      theorem: '三角形面积公式 + 勾股定理 + 菱形面积公式（底 $\\times$ 高）',
      keyConclusion: '$(8-x)^2 + 4^2 = x^2 \\implies x = 5 \\implies S_{\\text{菱形}ABCD} = 5 \\times 4 = 20$',
      proofLine: '(2) 解：$\\because S_{\\triangle ACE} = \\frac{1}{2} AE \\cdot CE = 16$ 且 $CE = 4$，$\\therefore AE = 8$。设菱形 $ABCD$ 的边长为 $x$，则 $AB = BC = x$，$BE = AE - AB = 8 - x$。在 $\\text{Rt}\\triangle BCE$ 中，由勾股定理得 $(8-x)^2 + 4^2 = x^2$，解得 $x = 5$。$\\therefore S_{\\text{菱形}ABCD} = AB \\cdot CE = 5 \\times 4 = 20$。',
      formula: '(8-x)^2 + 4^2 = x^2 \\Rightarrow x = 5,\\ S_{ABCD} = 20'
    },
    {
      subQ: '完整规范解答',
      title: '串联全部步骤，形成中考标准答题过程',
      why: '可拖动蓝色点 $B$ 改变 $\\angle BAD$，亲眼区分“恒成立的 $HE=HF$”与“仅 $60^\\circ$ 成立的菱形 $CEHF$”。',
      theorem: '全题核心链：双直角斜边中线 + 30°性质证菱形；独立设元勾股方程求面积',
      keyConclusion: '(1) 四边形 $CEHF$ 是菱形；(2) $S_{\\text{菱形}ABCD} = 20$',
      proofLine: '【全题推理闭环完成】',
      formula: '(1)\\ CEHF \\text{ 为菱形} \\qquad (2)\\ S_{ABCD} = 20',
      isFinal: true
    }
  ],

  // =========================================================================
  // 真题 05（2020 云南第23题，拆为 7 步）
  // =========================================================================
  q5: [
    {
      subQ: '第(1)问',
      title: '待定系数法求抛物线与直线 $BC$',
      why: '代入 $A(-1,0), C(0,-3)$ 立得解析式，顺手求出关键点 $B(3,0)$、对称轴 $x=1$ 和直线 $BC: y = x - 3$。',
      theorem: '待定系数法 + 抛物线对称轴公式',
      keyConclusion: '$b = -2,\\ c = -3$，$B(3,0)$，对称轴 $x = 1$，直线 $BC: y = x - 3$',
      proofLine: '(1) 解：将 $A(-1,0), C(0,-3)$ 代入 $y = x^2 + bx + c$，得 $c = -3$，$1 - b - 3 = 0$，解得 $b = -2$。故抛物线为 $y = x^2 - 2x - 3$，交 $x$ 轴于 $B(3,0)$，对称轴为直线 $x = 1$，直线 $BC$ 为 $y = x - 3$。',
      formula: 'y = x^2 - 2x - 3,\\quad B(3,0),\\quad \\text{直线 } BC:\\ y = x - 3'
    },
    {
      subQ: '第(2)问 · 辅助线',
      title: '将军饮马：连 $FB$，用对称点 $B$ 替换 $A$',
      why: '$\\triangle ACF$ 周长 $= AC + FA + FC$，$AC$ 定长，只需 $FA + FC$ 最小！因 $A, B$ 天然关于对称轴 $x=1$ 对称，连接 $FB$ 立得 $FA = FB$！',
      theorem: '轴对称性质（抛物线与 $x$ 轴两交点关于对称轴对称）',
      keyConclusion: '$FA = FB \\implies FA + FC = FB + FC$',
      proofLine: '(2) 解：$\\because A, B$ 关于对称轴 $x = 1$ 对称，$\\therefore FA = FB$，$\\therefore \\triangle ACF$ 周长 $= AC + FA + FC = AC + FB + FC$。',
      formula: 'FA = FB \\Rightarrow FA + FC = FB + FC'
    },
    {
      subQ: '第(2)问 · 最值锁定',
      title: '拉直折线：$F$ 落在 $BC$ 与对称轴交点处',
      why: '由“两点之间线段最短”，当 $B, F, C$ 三点共线时 $FB + FC$ 取最小值 $BC$！',
      theorem: '两点之间线段最短（将军饮马模型）',
      keyConclusion: '当 $x = 1$ 代入 $y = x - 3$ 得 **$F(1, -2)$**',
      proofLine: '由两点之间线段最短，当点 $F$ 为直线 $BC$ 与对称轴 $x = 1$ 的交点时周长最小，将 $x = 1$ 代入 $y = x - 3$ 得 $y = -2$，故点 $F$ 的坐标为 $(1, -2)$。',
      formula: 'FB + FC \\ge BC \\Rightarrow F(1, -2)'
    },
    {
      subQ: '第(3)问 · 辅助线',
      title: '作双垂线 $PM \\perp BC$ 与 $DN \\perp BC$',
      why: '要把抽象的“点到直线距离的 5 倍”画出来，才能看见它与铅垂线 $PDE$ 的几何联系！',
      theorem: '点到直线的距离定义',
      keyConclusion: '过 $P, D$ 向 $BC$ 作垂线，构成一对对顶直角三角形 $\\triangle PME$ 与 $\\triangle DNE$',
      proofLine: '(3) 解：存在。过点 $P$ 作 $PM \\perp BC$ 于点 $M$，过点 $D$ 作 $DN \\perp BC$ 于点 $N$。',
      formula: 'PM \\perp BC,\\ DN \\perp BC \\Rightarrow \\angle PME = \\angle DNE = 90^\\circ'
    },
    {
      subQ: '第(3)问 · 化斜为直',
      title: '相似转化：斜距之比 $=$ 铅垂线段之比！',
      why: '直接算斜垂线 $PM, DN$ 很麻烦，但 $\\triangle PME \\sim \\triangle DNE$ 瞬间把斜距比变成竖直铅垂线段比！',
      theorem: '相似三角形判定（AA）及性质',
      keyConclusion: '$\\triangle PME \\sim \\triangle DNE \\implies \\frac{PM}{DN} = \\frac{PE}{DE}$',
      proofLine: '$\\because \\angle PME = \\angle DNE = 90^\\circ$，$\\angle PEM = \\angle DEN$，$\\therefore \\triangle PME \\sim \\triangle DNE$，$\\therefore \\frac{PM}{DN} = \\frac{PE}{DE}$。',
      formula: '\\triangle PME \\sim \\triangle DNE \\Rightarrow \\frac{PM}{DN} = \\frac{PE}{DE}'
    },
    {
      subQ: '第(3)问 · 方程求解',
      title: '由第一象限锁定 $t > 3$，解得唯一解 $P(5, 12)$',
      why: '点 $P$ 在第一象限必有 $t > 3$，此时恒有 $y_P > y_E > 0$，无需绝对值讨论，直接列方程秒解！',
      theorem: '铅垂线段坐标差公式 + 一元方程求解与象限检验',
      keyConclusion: '$t(t-3) = 5(t-3) \\xrightarrow{t>3} t = 5 \\implies$ **$P(5, 12)$**',
      proofLine: '设 $P(t, t^2 - 2t - 3)$，因点 $P$ 在第一象限，则 $t > 3$，且 $E(t, t-3), D(t,0)$。$PE = (t^2-2t-3)-(t-3) = t(t-3)$，$DE = t-3$。由 $PM = 5DN$ 得 $PE = 5DE$，即 $t(t-3) = 5(t-3)$。$\\because t > 3$，$\\therefore t = 5$，$y_P = 5^2 - 10 - 3 = 12$，故点 $P$ 的坐标为 $(5, 12)$。',
      formula: 't(t-3) = 5(t-3)\\ (t>3) \\Rightarrow t = 5 \\Rightarrow P(5, 12)'
    },
    {
      subQ: '完整规范解答',
      title: '串联全部步骤，形成中考标准答题过程',
      why: '拖动紫色点 $F$ 与橙色点 $P$，亲身验证将军饮马最值与“铅垂比恒等于横坐标 $t$”的奇妙规律！',
      theorem: '全题核心链：轴对称拉直求最小周长 → 双垂线相似化斜距为铅垂距',
      keyConclusion: '(1) $b=-2, c=-3$；(2) $F(1,-2)$；(3) 存在，唯一坐标 $P(5, 12)$',
      proofLine: '【全题推理闭环完成】',
      formula: '(1)\\ b=-2,c=-3 \\quad (2)\\ F(1,-2) \\quad (3)\\ P(5,12)',
      isFinal: true
    }
  ],

  // =========================================================================
  // 真题 06（2023 云南第24题，拆为 6 步）
  // =========================================================================
  q6: [
    {
      subQ: '第(1)问 · 分类①',
      title: '红色警报：先讨论 $4a+2 = 0$（退化为直线！）',
      why: '题干说的是“函数”而非“二次函数”！当 $a = -\\frac{1}{2}$ 时二次项消失，抛物线瞬间拉直为一次函数直线，必须单独证明！',
      theorem: '分类讨论思想 + 一次函数与 $x$ 轴交点',
      keyConclusion: '当 $a = -\\frac{1}{2}$ 时，$y = 12x + 6$，交 $x$ 轴于 $\\left(-\\frac{1}{2}, 0\\right)$',
      proofLine: '(1) 证明：① 当 $4a + 2 = 0$，即 $a = -\\frac{1}{2}$ 时，函数为 $y = 12x + 6$，令 $y = 0$ 得 $x = -\\frac{1}{2}$，图象 $T$ 与 $x$ 轴有公共点 $(-\\frac{1}{2}, 0)$。',
      formula: 'a = -\\frac{1}{2} \\Rightarrow y = 12x + 6 \\Rightarrow \\text{过 } \\left(-\\frac{1}{2}, 0\\right)'
    },
    {
      subQ: '第(1)问 · 分类②',
      title: '当 $4a+2 \\neq 0$ 时，判别式配方为完全平方式',
      why: '对于二次函数情形，计算判别式 $\\Delta$ 惊喜发现它是完全平方式 $(10a-7)^2 \\ge 0$（同时因式分解可见恒过定点 $(-0.5, 0)$）！',
      theorem: '一元二次方程根的判别式 $\\Delta \\ge 0$ + 恒过定点思想',
      keyConclusion: '$\\Delta = (10a-7)^2 \\ge 0$，无论 $a$ 取何实数图象 $T$ 恒过 $(-\\frac{1}{2}, 0)$！',
      proofLine: '② 当 $4a + 2 \\neq 0$ 即 $a \\neq -\\frac{1}{2}$ 时，函数为二次函数，$\\Delta = (9-6a)^2 - 4(4a+2)(-4a+4) = 100a^2 - 140a + 49 = (10a-7)^2 \\ge 0$，方程总有实数根。综上，无论 $a$ 取什么实数，图象 $T$ 与 $x$ 轴总有公共点。',
      formula: '\\Delta = (10a - 7)^2 \\ge 0,\\quad y = (2x+1)[(2a+1)x + 4 - 4a]'
    },
    {
      subQ: '第(2)问 · 步①',
      title: '求出与 $x$ 轴两交点横坐标，聚焦第二根 $x_2$',
      why: '因 $a$ 是整数，$4a+2 \\neq 0$。由因式分解或求根公式解出两根，其中 $x_1 = -\\frac{1}{2}$ 必非整数，整点希望全在 $x_2$ 上！',
      theorem: '因式分解法 / 一元二次方程求根公式',
      keyConclusion: '$x_1 = -\\frac{1}{2}$（舍），$x_2 = \\frac{4a - 4}{2a + 1}$',
      proofLine: '(2) 解：存在。$\\because a$ 是整数，$\\therefore 4a + 2 \\neq 0$。令 $y = 0$，分解得 $(2x+1)[(2a+1)x + 4 - 4a] = 0$，解得 $x_1 = -\\frac{1}{2}$（非整数），$x_2 = \\frac{4a - 4}{2a + 1}$。',
      formula: 'x_1 = -\\frac{1}{2},\\qquad x_2 = \\frac{4a - 4}{2a + 1}'
    },
    {
      subQ: '第(2)问 · 步②',
      title: '分离常数法，结合奇偶性筛出奇约数',
      why: '分子分母都有 $a$ 没法看整除！用凑项法分离出常数 $2$，使分子变成纯常数 $6$，再利用“$2a+1$ 必为奇数”精准过滤！',
      theorem: '分式分离常数法 + 整数整除与奇偶性分析',
      keyConclusion: '$x_2 = 2 - \\frac{6}{2a+1} \\in \\mathbb{Z} \\iff 2a+1 \\in \\{-3, -1, 1, 3\\}$',
      proofLine: '化简得 $x_2 = \\frac{2(2a+1) - 6}{2a+1} = 2 - \\frac{6}{2a+1}$。要使公共点中有整点，则 $2a+1$ 必为 $6$ 的约数。又 $a$ 为整数，$2a+1$ 必为奇数，故 $2a+1$ 只能取 $\\pm 1, \\pm 3$。',
      formula: 'x_2 = 2 - \\frac{6}{2a+1},\\quad 2a+1 \\in \\{-3, -1, 1, 3\\}'
    },
    {
      subQ: '第(2)问 · 步③',
      title: '逐一求解并点亮 $x$ 轴上全部 4 个整点',
      why: '分别解四个一元一次方程，把 4 个整点 $(-4,0), (0,0), (4,0), (8,0)$ 全部标在坐标轴上验证！',
      theorem: '穷举检验法',
      keyConclusion: '所有满足条件的整数 $a$ 为 **$-2, -1, 0, 1$**',
      proofLine: '分别解 $2a+1 = -3, -1, 1, 3$，得 $a = -2, -1, 0, 1$（对应整点分别为 $(4,0), (8,0), (-4,0), (0,0)$）。故所有满足条件的整数 $a$ 的值为 $-2, -1, 0, 1$。',
      formula: 'a \\in \\{-2,\\ -1,\\ 0,\\ 1\\}'
    },
    {
      subQ: '完整规范解答',
      title: '串联全部步骤，形成中考标准答题过程',
      why: '可自由拖动底部参数滑块 $a$ 或点击快捷按钮，观察抛物线绕红点 $(-0.5, 0)$ 翻转并在 $a=-0.5$ 处平滑拉直。',
      theorem: '全题核心链：二次项为零分类讨论 → 判别式配方/定点分解 → 分离常数求奇约数',
      keyConclusion: '(1) 恒有公共点；(2) $a = -2, -1, 0, 1$',
      proofLine: '【全题推理闭环完成】',
      formula: '(1)\\ \\text{恒过 } (-\\frac{1}{2},0) \\qquad (2)\\ a \\in \\{-2,-1,0,1\\}',
      isFinal: true
    }
  ],

  // =========================================================================
  // 真题 07（2023 云南第23题，拆为 6 步）
  // =========================================================================
  q7: [
    {
      subQ: '第(1)问 · 步①',
      title: '由直径直角与等积式证 $\\triangle ADC \\sim \\triangle BAC$',
      why: '直径 $BC$ 给出 $\\angle BAC = 90^\\circ = \\angle D$；把 $DA \\cdot AC = DC \\cdot AB$ 写成比例 $\\frac{DA}{DC} = \\frac{AB}{AC}$，恰好是两直角的夹边！',
      theorem: '直径所对圆周角为直角 + 相似三角形判定（SAS）',
      keyConclusion: '$\\triangle ADC \\sim \\triangle BAC \\implies \\angle DAC = \\angle ABC$',
      proofLine: '(1) 解：直线 $EA$ 与 $\\odot O$ 相切。证明如下：$\\because BC$ 是 $\\odot O$ 的直径，$\\therefore \\angle BAC = 90^\\circ$。$\\because EA \\perp CD$，$\\therefore \\angle D = 90^\\circ = \\angle BAC$。又 $DA \\cdot AC = DC \\cdot AB$，$\\therefore \\frac{DA}{DC} = \\frac{AB}{AC}$，$\\therefore \\triangle ADC \\sim \\triangle BAC$，$\\therefore \\angle DAC = \\angle ABC$。',
      formula: '\\triangle ADC \\sim \\triangle BAC \\Rightarrow \\angle DAC = \\angle ABC'
    },
    {
      subQ: '第(1)问 · 辅助线',
      title: '连半径 $OA$，构造等腰 $\\triangle OAC$',
      why: '切点 $A$ 已在圆上，遵循铁律“连半径，证垂直”！连接 $OA$ 自动收获半径相等 $OA = OC$！',
      theorem: '同圆半径相等 + 等边对等角',
      keyConclusion: '$OA = OC \\implies \\angle OAC = \\angle ACB$',
      proofLine: '连接 $OA$。$\\because OA = OC$，$\\therefore \\angle OAC = \\angle ACB$。',
      formula: 'OA = OC \\Rightarrow \\angle OAC = \\angle ACB'
    },
    {
      subQ: '第(1)问 · 证切线与平行红利',
      title: '拼角凑 $90^\\circ$ 证相切，顺手解锁 $OA \\parallel CD$',
      why: '把前两步的等角代换进 $\\angle OAD$，刚好等于 $\\text{Rt}\\triangle ABC$ 两锐角之和 $90^\\circ$！而且 $OA$ 与 $CD$ 同垂直于 $ED$，白送平行线！',
      theorem: '切线的判定定理 + 同垂直于一条直线的两直线平行',
      keyConclusion: '$\\angle OAD = 90^\\circ \\implies EA$ 是切线，且 **$OA \\parallel CD$**！',
      proofLine: '在 $\\text{Rt}\\triangle ABC$ 中，$\\angle ABC + \\angle ACB = 90^\\circ$，$\\therefore \\angle OAD = \\angle OAC + \\angle DAC = \\angle ACB + \\angle ABC = 90^\\circ$，即 $OA \\perp EA$。又点 $A$ 在 $\\odot O$ 上，$\\therefore$ 直线 $EA$ 与 $\\odot O$ 相切。',
      formula: '\\angle OAD = 90^\\circ \\Rightarrow EA \\text{ 切 } \\odot O,\\quad OA \\parallel CD'
    },
    {
      subQ: '第(2)问 · 步①',
      title: '锁定 $BC = BE$，以 $\\triangle OAE$ 为桥梁表出 $S_1$',
      why: '设半径为 $r$，则 $OB=OC=r, BC=BE=2r, OE=3r, CE=4r$。先不急算根号！看 $\\triangle ABE$ 与桥梁 $\\triangle OAE$ 同高，底边比直接定面积比！',
      theorem: '等高三角形的面积比等于对应底边之比',
      keyConclusion: '$S_1 = \\frac{BE}{OE} S_{\\triangle OAE} = \\frac{2}{3} S_{\\triangle OAE}$',
      proofLine: '(2) 解：设 $\\odot O$ 半径为 $r$，则 $OA=OB=OC=r$，$BC=BE=2r$，$OE=3r$，$CE=4r$。$\\because \\triangle ABE$ 与 $\\triangle OAE$ 同高，$\\therefore S_1 = \\frac{BE}{OE} S_{\\triangle OAE} = \\frac{2}{3} S_{\\triangle OAE}$。',
      formula: 'S_1 = \\frac{BE}{OE} S_{\\triangle OAE} = \\frac{2}{3} S_{\\triangle OAE}'
    },
    {
      subQ: '第(2)问 · 步②',
      title: '用 $OA \\parallel CD$ 写出 $S_2$ 与桥梁之比，秒杀 $m$',
      why: '平行线 $OA \\parallel CD$ 直接把 $S_2$ 的两条直角边 $CD, AD$ 分别写成桥梁两条直角边 $OA, AE$ 的有理倍数，完全避开无理数！',
      theorem: '平行线分线段成比例定理（A字相似）',
      keyConclusion: '$S_2 = \\frac{1}{3} \\times \\frac{4}{3} S_{\\triangle OAE} = \\frac{4}{9} S_{\\triangle OAE} \\implies$ **$m = \\frac{2}{3}$**',
      proofLine: '$\\because OA \\perp ED, CD \\perp ED$，$\\therefore OA \\parallel CD$，$\\therefore \\frac{CD}{OA} = \\frac{CE}{OE} = \\frac{4}{3}$ 且 $\\frac{AD}{AE} = \\frac{OC}{OE} = \\frac{1}{3}$。$\\therefore S_2 = \\frac{1}{2} AD \\cdot CD = \\frac{1}{3} \\times \\frac{4}{3} \\cdot (\\frac{1}{2} AE \\cdot OA) = \\frac{4}{9} S_{\\triangle OAE}$。$\\therefore m = \\frac{S_2}{S_1} = \\frac{4/9}{2/3} = \\frac{2}{3}$。',
      formula: 'm = \\frac{S_2}{S_1} = \\frac{4/9}{2/3} = \\frac{2}{3}'
    },
    {
      subQ: '完整规范解答',
      title: '串联全部步骤，形成中考标准答题过程',
      why: '可左右拖动蓝色点 $E$，验证 $OA \\parallel CD$ 恒成立，且仅当 $BE=BC$ 时 $m = \\frac{2}{3}$。',
      theorem: '全题核心链：SAS相似 + 连半径证切线 → 双垂直平行 → 桥梁三角形面积比例法',
      keyConclusion: '(1) $EA$ 与 $\\odot O$ 相切；(2) $m = \\frac{2}{3}$',
      proofLine: '【全题推理闭环完成】',
      formula: '(1)\\ EA \\perp OA \\qquad (2)\\ m = \\frac{2}{3}',
      isFinal: true
    }
  ],

  // =========================================================================
  // 真题 08（2025 云南第27题，高难压轴，拆为 8 步）
  // =========================================================================
  q8: [
    {
      subQ: '第(1)问',
      title: '聚焦等腰 $\\triangle BCE$，有一个 $60^\\circ$ 角即等边',
      why: '已知 $CE = CB$ 且 $\\angle CBE = 60^\\circ$，直接判定等边三角形得出 $\\angle BCE = 60^\\circ$！',
      theorem: '等边三角形判定定理：有一个角是 $60^\\circ$ 的等腰三角形是等边三角形',
      keyConclusion: '$\\triangle BCE$ 是等边三角形 $\\implies \\angle BCE = 60^\\circ$',
      proofLine: '(1) 解：$\\because CE = CB$ 且 $\\angle CBE = 60^\\circ$，$\\therefore \\triangle BCE$ 是等边三角形，$\\therefore \\angle BCE = 60^\\circ$。',
      formula: 'CE = CB,\\ \\angle CBE = 60^\\circ \\Rightarrow \\angle BCE = 60^\\circ'
    },
    {
      subQ: '第(2)问 · 辅助线',
      title: '过切点 $C$ 作直径 $CG$，连接 $AG$',
      why: '已知弦切角条件 $\\angle AEC = \\angle ACF$，要把圆周角 $\\angle AEC$ 搬进一个含过 $C$ 半径的直角三角形里凑互余！过 $C$ 作直径 $CG$ 连 $AG$ 无死角通用！',
      theorem: '直径所对的圆周角是直角',
      keyConclusion: '构造 $\\text{Rt}\\triangle ACG$（$\\angle CAG = 90^\\circ$），得 $\\angle ACG + \\angle AGC = 90^\\circ$',
      proofLine: '(2) 证明：作 $\\odot O$ 的直径 $CG$，连接 $AG$。$\\because CG$ 是直径，$\\therefore \\angle CAG = 90^\\circ$，$\\therefore \\angle ACG + \\angle AGC = 90^\\circ$。',
      formula: 'CG \\text{ 为直径} \\Rightarrow \\angle CAG = 90^\\circ \\Rightarrow \\angle ACG + \\angle AGC = 90^\\circ'
    },
    {
      subQ: '第(2)问 · 导角证切线',
      title: '高亮同弧 $\\overset{\\frown}{ABC}$，搬角凑 $90^\\circ$ 证 $CF$ 相切',
      why: '点 $G$ 与 $E$ 在弦 $AC$ 同侧，同对弧 $\\overset{\\frown}{ABC}$，圆周角相等立刻把 $\\angle AGC$ 替换成 $\\angle ACF$！',
      theorem: '同弧所对的圆周角相等 + 切线的判定定理',
      keyConclusion: '$\\angle GCF = \\angle ACG + \\angle ACF = 90^\\circ \\implies$ 直线 $CF$ 是切线',
      proofLine: '$\\because \\angle AGC$ 与 $\\angle AEC$ 均为 $\\overset{\\frown}{ABC}$ 所对的圆周角，$\\therefore \\angle AGC = \\angle AEC$。又 $\\angle AEC = \\angle ACF$，$\\therefore \\angle AGC = \\angle ACF$。$\\therefore \\angle GCF = \\angle ACG + \\angle ACF = \\angle ACG + \\angle AGC = 90^\\circ$，即 $OC \\perp CF$，故直线 $CF$ 是 $\\odot O$ 的切线。',
      formula: '\\angle AGC = \\angle AEC = \\angle ACF \\Rightarrow \\angle GCF = 90^\\circ'
    },
    {
      subQ: '第(3)问 · 步①',
      title: '由角平分线 $AC$ 导出等弧等弦 $BC = CE$',
      why: '第(3)问新条件“$AC$ 平分 $\\angle BAE$”在圆里含金量极高：相等的圆周角对着相等的弧与相等的弦！',
      theorem: '圆周角定理推论：同圆中相等圆周角所对的弧相等、弦相等',
      keyConclusion: '$\\angle BAC = \\angle EAC \\implies \\overset{\\frown}{BC} = \\overset{\\frown}{EC} \\implies BC = CE$',
      proofLine: '(3) 解：存在，$a = 1, b = 1$。证明如下：$\\because AC$ 平分 $\\angle BAE$，$\\therefore \\angle BAC = \\angle EAC$，$\\therefore \\overset{\\frown}{BC} = \\overset{\\frown}{EC}$，$\\therefore BC = CE$。',
      formula: '\\angle BAC = \\angle EAC \\Rightarrow \\overset{\\frown}{BC} = \\overset{\\frown}{EC} \\Rightarrow BC = CE'
    },
    {
      subQ: '第(3)问 · 步②',
      title: '标出交点 $K$，确立 $AC = AK + KC$ 拆拼策略',
      why: '要把二次平方 $AC^2$ 拆成两项乘积之和，设 $AC$ 与 $BE$ 交于点 $K$，目标立即化为：$AB \\cdot AE = AC \\cdot AK$ 且 $BC \\cdot CE = AC \\cdot CK$！',
      theorem: '线段和差拆拼策略（逆向配对思维）',
      keyConclusion: '$AC^2 = AC(AK + CK) = AC \\cdot AK + AC \\cdot CK$',
      proofLine: '设线段 $AC$ 与 $BE$ 相交于点 $K$。',
      formula: 'AC = AK + CK \\Rightarrow AC^2 = AC \\cdot AK + AC \\cdot CK'
    },
    {
      subQ: '第(3)问 · 步③',
      title: '高亮第一组相似 $\\triangle ABC \\sim \\triangle AKE$，换出 $AB \\cdot AE$',
      why: '找分别含 $AB, AC$ 和 $AK, AE$ 的两个三角形！角平分线 + 同弧 $\\overset{\\frown}{AB}$ 所对圆周角 $\\angle ACB = \\angle AEK$ 瞬间 AA 相似！',
      theorem: '同弧所对圆周角相等 + 相似三角形判定（AA）',
      keyConclusion: '$\\triangle ABC \\sim \\triangle AKE \\implies$ **$AB \\cdot AE = AC \\cdot AK$**',
      proofLine: '在 $\\triangle ABC$ 和 $\\triangle AKE$ 中，$\\angle BAC = \\angle KAE$，$\\angle ACB = \\angle AEK$（同弧 $\\overset{\\frown}{AB}$ 所对圆周角），$\\therefore \\triangle ABC \\sim \\triangle AKE$，$\\therefore \\frac{AB}{AK} = \\frac{AC}{AE}$，即 $AB \\cdot AE = AC \\cdot AK$。',
      formula: '\\triangle ABC \\sim \\triangle AKE \\Rightarrow AB \\cdot AE = AC \\cdot AK'
    },
    {
      subQ: '第(3)问 · 步④',
      title: '高亮子母相似 $\\triangle KBC \\sim \\triangle BAC$ 并两式相加',
      why: '再用公共角 $\\angle BCK = \\angle ACB$ 与等弧角 $\\angle KBC = \\angle EAC = \\angle BAC$ 证第二组相似，换出 $BC^2 = BC \\cdot CE$！',
      theorem: '子母相似三角形（AA）+ 等式相加合并公因式',
      keyConclusion: '$BC \\cdot CE = AC \\cdot CK$，相加得 **$AC^2 = BC \\cdot CE + AB \\cdot AE$**（$a=1, b=1$）',
      proofLine: '在 $\\triangle KBC$ 和 $\\triangle BAC$ 中，$\\angle BCK = \\angle ACB$，$\\angle KBC = \\angle EBC = \\angle EAC = \\angle BAC$，$\\therefore \\triangle KBC \\sim \\triangle BAC$，$\\therefore \\frac{CK}{CB} = \\frac{CB}{CA}$，即 $BC^2 = AC \\cdot CK$。又 $BC = CE$，$\\therefore BC \\cdot CE = AC \\cdot CK$。两式相加得 $BC \\cdot CE + AB \\cdot AE = AC(CK + AK) = AC^2$，故 $a = 1, b = 1$。',
      formula: 'BC \\cdot CE + AB \\cdot AE = AC(CK + AK) = AC^2'
    },
    {
      subQ: '完整规范解答',
      title: '串联全部步骤，形成中考标准答题过程',
      why: '可拖动蓝色点 $A$ 与青色点 $E$（始终保持凸五边形且 $E$ 在 $D$ 上方），验证 $AC^2 = BC \\cdot CE + AB \\cdot AE$ 恒成立！',
      theorem: '全题核心链：等边判定 → 作直径补证弦切角逆定理 → 交点 $K$ 双相似拆拼',
      keyConclusion: '(1) $60^\\circ$；(2) $CF$ 是切线；(3) 存在，$a = 1, b = 1$',
      proofLine: '【全题推理闭环完成】',
      formula: '(1)\\ 60^\\circ \\quad (2)\\ CF \\perp OC \\quad (3)\\ a=1,\\ b=1',
      isFinal: true
    }
  ],

  // =========================================================================
  // 真题 09（2026 云南第27题，高难全等链巅峰压轴，拆为 8 步）
  // =========================================================================
  q9: [
    {
      subQ: '第(1)问 · 步①',
      title: '由切割线等积式 $PC^2 = PA \\cdot PB$ 证母子相似',
      why: '看到 $PC^2 = PA \\cdot PB$ 与公共角 $\\angle P$，立刻化比例 $\\frac{PC}{PA} = \\frac{PB}{PC}$ 证相似，搬运出圆外角 $\\angle PCA = \\angle ABC$！',
      theorem: '相似三角形判定（SAS，切割线逆定理思想）',
      keyConclusion: '$\\triangle PAC \\sim \\triangle PCB \\implies \\angle PCA = \\angle ABC$',
      proofLine: '(1) 证明：$\\because PC^2 = PA \\cdot PB$，$\\therefore \\frac{PC}{PA} = \\frac{PB}{PC}$。又 $\\angle APC = \\angle CPB$，$\\therefore \\triangle PAC \\sim \\triangle PCB$，$\\therefore \\angle PCA = \\angle ABC$。',
      formula: '\\triangle PAC \\sim \\triangle PCB \\Rightarrow \\angle PCA = \\angle ABC'
    },
    {
      subQ: '第(1)问 · 辅助线',
      title: '连半径 $OC$，借直径直角凑出 $\\angle OCP = 90^\\circ$',
      why: '切点 $C$ 已在圆上，连接半径 $OC$！直径 $AB$ 给出 $\\angle BAC + \\angle ABC = 90^\\circ$，等腰 $OA=OC$ 给出 $\\angle OCA = \\angle BAC$，一拼即 $90^\\circ$！',
      theorem: '直径所对圆周角为直角 + 等边对等角 + 切线判定定理',
      keyConclusion: '$\\angle OCP = \\angle OCA + \\angle PCA = 90^\\circ \\implies PC$ 是 $\\odot O$ 切线',
      proofLine: '连接 $OC$。$\\because AB$ 是直径，$\\therefore \\angle ACB = 90^\\circ$，$\\therefore \\angle BAC + \\angle ABC = 90^\\circ$。$\\because OA = OC$，$\\therefore \\angle OCA = \\angle BAC$，$\\therefore \\angle OCP = \\angle OCA + \\angle PCA = \\angle BAC + \\angle ABC = 90^\\circ$，即 $OC \\perp PC$。又点 $C$ 在 $\\odot O$ 上，$\\therefore$ 直线 $PC$ 是 $\\odot O$ 的切线。',
      formula: '\\angle OCP = \\angle OCA + \\angle PCA = 90^\\circ \\Rightarrow PC \\text{ 为切线}'
    },
    {
      subQ: '第(2)问 · 步①',
      title: '激活斜边中点 $M$，SSS 全等证出 $BM \\perp AB$',
      why: '因 $\\angle ACB = 90^\\circ$ 得 $\\angle BCE = 90^\\circ$，$M$ 是斜边 $BE$ 中点 $\\implies MC = MB = \\frac{1}{2}BE = 3\\sqrt{6}$！配半径 $OC=OB$ 立刻证出 $BM$ 也是切线！',
      theorem: '直角三角形斜边中线等于斜边一半 + SSS 全等三角形',
      keyConclusion: '$MC = MB = 3\\sqrt{6}$，且 $\\triangle OCM \\cong \\triangle OBM \\implies \\angle OBM = 90^\\circ$',
      proofLine: '(2) 解：$\\because \\angle ACB = 90^\\circ$，$\\therefore \\angle BCE = 90^\\circ$。$\\because M$ 为 $BE$ 中点，$\\therefore MC = MB = \\frac{1}{2}BE = 3\\sqrt{6}$。又 $OC = OB = \\frac{1}{2}AB = \\sqrt{21}$，$OM = OM$，$\\therefore \\triangle OCM \\cong \\triangle OBM\\ (\\text{SSS})$，$\\therefore \\angle OBM = \\angle OCM = 90^\\circ$。',
      formula: 'MC = MB = 3\\sqrt{6},\\quad \\triangle OCM \\cong \\triangle OBM \\Rightarrow BM \\perp AB'
    },
    {
      subQ: '第(2)问 · 步②',
      title: '高亮 $\\triangle PCO \\sim \\triangle PBM$，巧消 $PC$ 速求 $PA$',
      why: '两直角 + 公共角 $\\angle P$ 得相似 $\\frac{PC}{PB} = \\frac{OC}{BM}$；两边平方后直接代入题设 $PC^2 = PA \\cdot PB$，完美消去 $PC$！',
      theorem: '相似三角形判定（AA）+ 整体消元代换',
      keyConclusion: '$\\frac{PA}{PB} = \\frac{OC^2}{BM^2} = \\frac{7}{18} \\implies PA = \\frac{7}{11}AB =$ **$\\frac{14\\sqrt{21}}{11}$**',
      proofLine: '$\\because \\angle PCO = \\angle PBM = 90^\\circ, \\angle P = \\angle P$，$\\therefore \\triangle PCO \\sim \\triangle PBM$，$\\therefore \\frac{PC}{PB} = \\frac{OC}{BM} = \\frac{\\sqrt{21}}{3\\sqrt{6}}$。平方并代入 $PC^2 = PA \\cdot PB$ 得 $\\frac{PA}{PB} = \\frac{21}{54} = \\frac{7}{18}$。$\\because PB = PA + AB$，$\\therefore \\frac{PA}{AB} = \\frac{7}{11}$，$\\therefore PA = \\frac{7}{11} \\times 2\\sqrt{21} = \\frac{14\\sqrt{21}}{11}$。',
      formula: '\\frac{PA}{PB} = \\frac{21}{54} = \\frac{7}{18} \\Rightarrow PA = \\frac{14\\sqrt{21}}{11}'
    },
    {
      subQ: '第(3)问 · 步①',
      title: '激活双中点中位线 $OM \\parallel AE$，得 $OM \\perp BC$',
      why: '圆心 $O$ 是 $AB$ 中点、$M$ 是 $BE$ 中点，双中点触发中位线 $OM \\parallel AE$！结合 $AE \\perp BC$ 瞬间打通核心直角 $\\angle ONB = 90^\\circ$！',
      theorem: '三角形中位线定理 + 平行线垂直传递性',
      keyConclusion: '$OM \\parallel AE \\implies OM \\perp BC$（垂足为 $N$，即 $FN \\perp OD$！）',
      proofLine: '(3) 解：结论 $S_1 > S_2$ 正确。证明如下：$\\because O, M$ 分别为 $AB, BE$ 的中点，$\\therefore OM$ 是 $\\triangle ABE$ 的中位线，$\\therefore OM \\parallel AE$。$\\because \\angle ACB = 90^\\circ$，$\\therefore AE \\perp BC$，$\\therefore OM \\perp BC$，即 $\\angle ONB = 90^\\circ$。',
      formula: 'OM \\parallel AE,\\ AE \\perp BC \\Rightarrow OM \\perp BC\\ (\\angle ONB = 90^\\circ)'
    },
    {
      subQ: '第(3)问 · 第一组全等',
      title: '高亮 $\\triangle ONB \\cong \\triangle OHD$ (AAS)，证出 $ON = OH$',
      why: '把两处直角放一起看：$\\text{Rt}\\triangle ONB$ 与 $\\text{Rt}\\triangle OHD$ 共锐角 $\\angle HOD$，且斜边都是半径 $OB = OD$！',
      theorem: '全等三角形判定（AAS）',
      keyConclusion: '$\\triangle ONB \\cong \\triangle OHD \\implies$ **$ON = OH$**',
      proofLine: '在 $\\triangle ONB$ 和 $\\triangle OHD$ 中，$\\angle ONB = \\angle OHD = 90^\\circ$，$\\angle BON = \\angle DOH$，$OB = OD$，$\\therefore \\triangle ONB \\cong \\triangle OHD\\ (\\text{AAS})$，$\\therefore ON = OH$。',
      formula: '\\triangle ONB \\cong \\triangle OHD\\ (\\text{AAS}) \\Rightarrow ON = OH'
    },
    {
      subQ: '第(3)问 · 第二组全等与决胜',
      title: 'HL 全等得等高 $FN = FH$，由 $OD > OH$ 锁定 $S_1 > S_2$',
      why: '公共斜边 $OF$ + 刚证的 $ON = OH$ 触发 HL 全等得 $FN = FH$！而 $FN$ 恰是 $S_1$ 的高、$FH$ 恰是 $S_2$ 的高，两三角形等高只比底 $OD$ 与 $OH$！',
      theorem: '直角三角形全等判定（HL）+ 斜边大于直角边',
      keyConclusion: '$FN = FH$ 且斜边 $OD > OH \\implies S_1 = \\frac{1}{2}OD\\cdot FN > \\frac{1}{2}OH\\cdot FH = S_2$！',
      proofLine: '在 $\\text{Rt}\\triangle ONF$ 和 $\\text{Rt}\\triangle OHF$ 中，$ON = OH, OF = OF$，$\\therefore \\text{Rt}\\triangle ONF \\cong \\text{Rt}\\triangle OHF\\ (\\text{HL})$，$\\therefore FN = FH$。$\\because S_1 = \\frac{1}{2} OD \\cdot FN$，$S_2 = \\frac{1}{2} OH \\cdot FH$，而在 $\\text{Rt}\\triangle OHD$ 中斜边 $OD > OH$，$\\therefore S_1 > S_2$。',
      formula: 'FN = FH,\\ OD > OH \\Rightarrow S_1 > S_2'
    },
    {
      subQ: '完整规范解答',
      title: '串联全部步骤，形成中考标准答题过程',
      why: '拖动左上半圆切点 $C$，亲眼验证 $ON=OH$、$FN=FH$ 严格守恒且 $S_1 > S_2$ 永不反转！',
      theorem: '全题核心链：切割线证切线 → 斜边中线+中位线双切线 → AAS+HL双全等证等高比底',
      keyConclusion: '(1) $PC$ 是切线；(2) $PA = \\frac{14\\sqrt{21}}{11}$；(3) $S_1 > S_2$',
      proofLine: '【全题推理闭环完成】',
      formula: '(1)\\ PC \\perp OC \\quad (2)\\ PA = \\frac{14\\sqrt{21}}{11} \\quad (3)\\ S_1 > S_2',
      isFinal: true
    }
  ],

  // =========================================================================
  // 真题 10（2021 云南第22题，基础偏中，讲慢讲透，拆为 5 步）
  // =========================================================================
  q10: [
    {
      subQ: '第(1)问 · 步①',
      title: '聚焦直径 $AB$ 与已知等角 $\\angle DCA = \\angle ABC$',
      why: '慢步起手：直径 $AB$ 立刻提供 $\\angle ACB = 90^\\circ$，观察角 $\\angle DCA$ 与圆周角 $\\angle ABC$ 相等。',
      theorem: '圆周角定理推论：直径所对的圆周角是直角',
      keyConclusion: '$\\angle ACB = \\angle ACO + \\angle OCB = 90^\\circ$',
      proofLine: '(1) 证明：$\\because AB$ 是 $\\odot O$ 的直径，$\\therefore \\angle ACB = 90^\\circ$，即 $\\angle ACO + \\angle OCB = 90^\\circ$。',
      formula: '\\angle ACB = \\angle ACO + \\angle OCB = 90^\\circ'
    },
    {
      subQ: '第(1)问 · 辅助线',
      title: '连半径 $OC$，等角代换凑 $90^\\circ$ 证切线',
      why: '点 $C$ 在圆上，遵循“连半径，证垂直”！连 $OC$ 得等腰 $\\triangle OBC$（$\\angle OCB = \\angle ABC$），瞬间把 $\\angle DCA$ 换进直角中！',
      theorem: '等边对等角 + 切线的判定定理',
      keyConclusion: '$\\angle OCD = \\angle ACO + \\angle DCA = 90^\\circ \\implies DC$ 是 $\\odot O$ 切线',
      proofLine: '连接 $OC$。$\\because OB = OC$，$\\therefore \\angle OCB = \\angle ABC$。又 $\\angle DCA = \\angle ABC$，$\\therefore \\angle DCA = \\angle OCB$。$\\therefore \\angle OCD = \\angle ACO + \\angle DCA = \\angle ACO + \\angle OCB = 90^\\circ$，即 $OC \\perp DC$。又点 $C$ 在 $\\odot O$ 上，$\\therefore DC$ 是 $\\odot O$ 的切线。',
      formula: '\\angle OCD = 90^\\circ \\Rightarrow DC \\text{ 是 } \\odot O \\text{ 的切线}'
    },
    {
      subQ: '第(2)问 · 步①',
      title: '双垂直得平行 $OC \\parallel BE$，激活 A 字相似',
      why: '第(1)问刚证完 $OC \\perp DE$，题干又给 $BE \\perp DE$！两条线同垂直于切线 $DE$，必然平行！',
      theorem: '同垂直于一条直线的两直线平行 + A字形相似判定',
      keyConclusion: '$OC \\parallel BE \\implies \\triangle DOC \\sim \\triangle DBE \\implies \\frac{OC}{BE} = \\frac{OD}{BD}$',
      proofLine: '(2) 解：$\\because OC \\perp DE$，$BE \\perp DE$，$\\therefore OC \\parallel BE$，$\\therefore \\triangle DOC \\sim \\triangle DBE$，$\\therefore \\frac{OC}{BE} = \\frac{OD}{BD}$。',
      formula: 'OC \\parallel BE \\Rightarrow \\triangle DOC \\sim \\triangle DBE \\Rightarrow \\frac{OC}{BE} = \\frac{OD}{BD}'
    },
    {
      subQ: '第(2)问 · 步②',
      title: '设份数 $OA = 2k, OD = 3k$，代入比例秒求 $DA$',
      why: '遇到 $\\frac{OA}{OD} = \\frac{2}{3}$，设参数 $k$ 最稳妥：$OA = OB = OC = 2k, OD = 3k$，一眼看出 $DA = k$ 且 $BD = 5k$！',
      theorem: '比例参数设元法',
      keyConclusion: '$\\frac{2k}{3} = \\frac{3k}{5k} = \\frac{3}{5} \\implies DA = k =$ **$\\frac{9}{10}$**',
      proofLine: '$\\because \\frac{OA}{OD} = \\frac{2}{3}$，设 $OA = OB = OC = 2k$，$OD = 3k$（$k > 0$），则 $DA = OD - OA = k$，$BD = OD + OB = 5k$。代入比例得 $\\frac{2k}{3} = \\frac{3k}{5k} = \\frac{3}{5}$，解得 $k = \\frac{9}{10}$，故 $DA = \\frac{9}{10}$。',
      formula: '\\frac{2k}{3} = \\frac{3}{5} \\Rightarrow DA = k = \\frac{9}{10}'
    },
    {
      subQ: '完整规范解答',
      title: '串联全部步骤，形成中考标准答题过程',
      why: '可拖动蓝色点 $D$ 改变 $\\frac{OA}{OD}$，亲眼观察 $OC \\parallel BE$ 恒成立且相似比实时精确匹配。',
      theorem: '全题核心链：连半径等角代换证切线 → 双垂直平行 A 字相似 → 设份数 $k$ 求线段',
      keyConclusion: '(1) $DC$ 是切线；(2) $DA = \\frac{9}{10}$',
      proofLine: '【全题推理闭环完成】',
      formula: '(1)\\ DC \\perp OC \\qquad (2)\\ DA = \\frac{9}{10}',
      isFinal: true
    }
  ],

  // =========================================================================
  // 真题 11（2021 云南第23题，函数与高次代数压轴，拆为 6 步）
  // =========================================================================
  q11: [
    {
      subQ: '第(1)问',
      title: '单调性分界定对称轴 $x = -4$，求 $b, c$',
      why: '$x < -4$ 递增、$x > -4$ 递减说明顶点必在对称轴 $x = -4$ 上；过 $(0,-2)$ 立得 $c = -2$！',
      theorem: '二次函数单调性与对称轴公式 $x = -\\frac{b}{2a}$',
      keyConclusion: '$c = -2,\\ -\\frac{b}{-4} = -4 \\implies b = -16$，抛物线 $y = -2x^2 - 16x - 2$',
      proofLine: '(1) 解：将 $(0,-2)$ 代入 $y = -2x^2 + bx + c$ 得 $c = -2$。由增减性知抛物线对称轴为直线 $x = -4$，即 $-\\frac{b}{2\\times(-2)} = -4$，解得 $b = -16$。',
      formula: 'y = -2x^2 - 16x - 2 = -2(x+4)^2 + 30'
    },
    {
      subQ: '第(2)问 · 步①',
      title: '聚焦 $x$ 轴两交点根 $r$，移项隔离一次项',
      why: '代入根 $r$ 化简得 $r^2 + 8r + 1 = 0$。观察目标 $r^4 - 2r^2 + 1 = 60r^2$ 全是偶次幂，所以必须把奇次项 $8r$ 移到等号右侧！',
      theorem: '一元二次方程根的定义 + 移项消奇次项策略',
      keyConclusion: '$r^2 + 1 = -8r$',
      proofLine: '(2) 证明：$\\because r$ 是抛物线与 $x$ 轴交点的横坐标，$\\therefore -2r^2 - 16r - 2 = 0$，即 $r^2 + 8r + 1 = 0$，移项得 $r^2 + 1 = -8r$。',
      formula: 'r^2 + 8r + 1 = 0 \\Rightarrow r^2 + 1 = -8r'
    },
    {
      subQ: '第(2)问 · 步②',
      title: '两边平方并同减 $4r^2$，证出定制钥匙恒等式',
      why: '对 $r^2 + 1 = -8r$ 两边平方彻底消灭一次项，再微调系数 $+2r^2 \\to -2r^2$！',
      theorem: '完全平方公式 $(a+b)^2 = a^2 + 2ab + b^2$',
      keyConclusion: '$r^4 - 2r^2 + 1 = 60r^2$（正是第 3 问的专属替换模块！）',
      proofLine: '两边平方得 $(r^2 + 1)^2 = (-8r)^2$，即 $r^4 + 2r^2 + 1 = 64r^2$。两边同时减去 $4r^2$，得 $r^4 - 2r^2 + 1 = 60r^2$。',
      formula: 'r^4 + 2r^2 + 1 = 64r^2 \\xrightarrow{-4r^2} r^4 - 2r^2 + 1 = 60r^2'
    },
    {
      subQ: '第(3)问 · 步①',
      title: '整体代换 $60r^5$，将 9 次分式压扁分离出 $1$',
      why: '盯住分母里的 $60r^5$！把第(2)问结论两边同乘 $r^3$ 得到 $r^7 - 2r^5 + r^3 = 60r^5$，直接代入分子！',
      theorem: '整体代换思想 + 分式分离常数法',
      keyConclusion: '$m = 1 + \\frac{r}{r^9 + 60r^5 - 1}$（只需判断分数项的正负号！）',
      proofLine: '(3) 解：结论 $m > 1$ 正确。证明如下：由 (2) 两边同乘 $r^3$ 得 $r^7 - 2r^5 + r^3 = 60r^5$。代入分子得 $m = \\frac{r^9 + 60r^5 + r - 1}{r^9 + 60r^5 - 1} = 1 + \\frac{r}{r^9 + 60r^5 - 1}$。',
      formula: 'm = 1 + \\frac{r}{r^9 + 60r^5 - 1}'
    },
    {
      subQ: '第(3)问 · 步②',
      title: '锁定两根全负，$r<0$ 且分母 $<0$，负负得正证 $m > 1$！',
      why: '看坐标轴上两个交点 $r_1 \\approx -7.87$ 和 $r_2 \\approx -0.13$ 全在负半轴！负数奇次幂仍为负，分母三个负数相加必小于 0，分子也小于 0，**负负得正**！',
      theorem: '根的符号判定 + 负数奇次幂为负 + 有理数除法符号法则（负负得正）',
      keyConclusion: '$r < 0$ 且 $r^9 + 60r^5 - 1 < 0 \\implies \\frac{r}{\\text{分母}} > 0 \\implies$ **$m > 1$**',
      proofLine: '解 $r^2 + 8r + 1 = 0$ 得 $r = -4 \\pm \\sqrt{15}$。$\\because 4 = \\sqrt{16} > \\sqrt{15}$，$\\therefore$ 无论取哪个根均有 $r < 0$。$\\therefore r^9 < 0, 60r^5 < 0$，从而分母 $r^9 + 60r^5 - 1 < 0$。$\\therefore \\frac{r}{r^9 + 60r^5 - 1} > 0$，$\\therefore m > 1$。',
      formula: 'r < 0,\\ r^9 + 60r^5 - 1 < 0 \\Rightarrow \\frac{r}{r^9+60r^5-1} > 0 \\Rightarrow m > 1'
    },
    {
      subQ: '完整规范解答',
      title: '串联全部步骤，形成中考标准答题过程',
      why: '可点击下方预设在两负根 $r_1, r_2$ 间切换，亲眼揭露 $r_1$ 处 $m \\approx 1.000000067$ 的计算器陷阱！',
      theorem: '全题核心链：单调性定对称轴 → 移项平方证恒等 → 整体代换分离1 → 负负得正定大小',
      keyConclusion: '(1) $b=-16, c=-2$；(2) $r^4-2r^2+1=60r^2$；(3) $m > 1$',
      proofLine: '【全题推理闭环完成】',
      formula: '(1)\\ b=-16,c=-2 \\quad (2)\\ r^4-2r^2+1=60r^2 \\quad (3)\\ m > 1',
      isFinal: true
    }
  ]
};
