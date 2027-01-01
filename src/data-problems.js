// 9道云南省中考数学压轴真题完整结构化数据
// 注：严格遵循原题内容，未标注年份的试卷统一标注“年份待核实”，绝不编造
window.YN_PROBLEMS = [
  {
    id: 'q1',
    code: '真题 01',
    year: '2024 云南',
    yearNote: '2024年云南省中考数学第27题',
    number: '第27题',
    score: '12分（压轴大题）',
    title: '圆的切线证明与双切线中点共线探究',
    category: '圆综合',
    difficulty: 5,
    tags: ['2024云南', '圆的切线', '直径圆周角', 'SAS相似', '双切线模型', '三点共线', '平行线分线段成比例'],
    methods: ['m1', 'm2', 'm3'],
    auxIds: ['aux1', 'aux2', 'aux3'],
    modelIds: ['mod1', 'mod3'],
    originalText: `如图，$AB$ 是 $\\odot O$ 直径，点 $D$、$F$ 是 $\\odot O$ 上异于 $A$、$B$ 的点。点 $C$ 在 $\\odot O$ 外，$CA = CD$，延长 $BF$ 与 $CA$ 的延长线交于点 $M$，点 $N$ 在 $BA$ 的延长线上，$\\angle AMN = \\angle ABM$，$AM \\cdot BM = AB \\cdot MN$。点 $H$ 在直径 $AB$ 上，$\\angle AHD = 90^\\circ$，点 $E$ 是线段 $DH$ 的中点。`,
    subQuestions: [
      '(1) 求 $\\angle AFB$ 的度数；',
      '(2) 求证：直线 $CM$ 与 $\\odot O$ 相切；',
      '(3) 看一看，想一想，证一证：以下与线段 $CE$、线段 $EB$、线段 $CB$ 有关的三个结论：$CE + EB < CB$，$CE + EB = CB$，$CE + EB > CB$，你认为哪个正确？请说明理由。'
    ],
    analysis: {
      givens: [
        '$AB$ 是 $\\odot O$ 直径，点 $D$、$F$ 在 $\\odot O$ 上（异于 $A,B$）',
        '点 $C$ 在 $\\odot O$ 外且 $CA = CD$；$M$ 是 $BF$ 延长线与 $CA$ 延长线的交点',
        '点 $N$ 在 $BA$ 延长线上，$\\angle AMN = \\angle ABM$，$AM \\cdot BM = AB \\cdot MN$',
        '点 $H$ 在直径 $AB$ 上，$\\angle AHD = 90^\\circ$（即 $DH \\perp AB$），$E$ 是 $DH$ 中点'
      ],
      targets: [
        '(1) 求 $\\angle AFB$ 的度数（结论：$90^\\circ$）',
        '(2) 证直线 $CM$ 与 $\\odot O$ 相切（即证 $CM \\perp AB$）',
        '(3) 判断 $CE+EB$ 与 $CB$ 的大小关系并证明（结论：$CE + EB = CB$，即 $C, E, B$ 三点共线）'
      ],
      knowledgePoints: ['直径所对的圆周角是直角', '相似三角形判定（SAS）', '邻补角互补', '切线的判定定理', '全等三角形（SSS）', '等腰三角形与直角三角形斜边中线性质', '平行线分线段成比例定理'],
      problemType: '圆与几何综合探究压轴题（含反直觉共线证明）',
      coreAbilities: ['将乘积等式转化为相似比例的能力', '由切线与等线段联想到双切线对称结构的洞察力', '延长线段构造“直角三角形+中点+平行比例”辅助线的构造力'],
      keyConditions: [
        '$AM \\cdot BM = AB \\cdot MN$ 与 $\\angle AMN = \\angle ABM$：典型“两边成比例且夹角相等”的相似信号',
        '$CA = CD$ 结合 (2) 的切线结论：隐含 $CD$ 也是 $\\odot O$ 的切线',
        '$DH \\perp AB$ 与 $CM \\perp AB$：隐含 $DH \\parallel CA$，这是沟通点 $E$ 与直线 $CB$ 的核心桥梁'
      ]
    },
    thinkingSteps: [
      { title: '第一步：从题目条件中能够得到什么？', content: '看到“$AB$ 是 $\\odot O$ 的直径，点 $F$ 在 $\\odot O$ 上”，立即得出第 (1) 问 $\\angle AFB = 90^\\circ$；看到“$AM \\cdot BM = AB \\cdot MN$”，可以改写为比例式 $\\frac{MA}{BA} = \\frac{MN}{BM}$。' },
      { title: '第二步：哪些条件之间存在联系？', content: '比例式 $\\frac{MA}{BA} = \\frac{MN}{BM}$ 中，分子 $MA, MN$ 恰好夹着 $\\angle AMN$，分母 $BA, BM$ 恰好夹着 $\\angle ABM$，而题目正好给出 $\\angle AMN = \\angle ABM$！同时，点 $N$ 在 $BA$ 延长线上，说明 $\\angle MAN$ 与 $\\angle BAM$ 是一对邻补角。' },
      { title: '第三步：应该联想到哪些定理或性质？', content: '由“两边成比例且夹角相等”联想到 $\\triangle MAN \\sim \\triangle BMA$，进而得到对应角 $\\angle MAN = \\angle BAM$；结合邻补角之和为 $180^\\circ$，立得 $\\angle BAM = 90^\\circ$，从而由切线判定定理（过半径外端且垂直于半径）秒证第 (2) 问！' },
      { title: '第四步：第 (3) 问为什么需要添加辅助线？', content: '要判断 $CE + EB$ 与 $CB$ 的大小关系：若 $C,E,B$ 不共线则 $CE+EB>CB$，若 $C,E,B$ 共线（且 $E$ 在线段 $CB$ 上）则 $CE+EB=CB$。仅看原图，点 $C$ 与点 $D$ 通过 $CA=CD$ 关联，点 $E$ 是 $DH$ 中点，缺乏把“$CA=CD$”和“$DH$ 中点 $E$”直接放进同一个比例结构里的线条。' },
      { title: '第五步：辅助线应该如何构造？', content: '① 连接 $OD, OC$，利用 $OA=OD, CA=CD, OC=OC$ 证明 $CD$ 也是切线（$\\angle ODC = 90^\\circ$）；② **核心构造**：连接 $AD, BD$，并**延长 $BD$ 交 $AC$ 的延长线于点 $G$**！同时因为 $DH \\perp AB, AG \\perp AB$，自然得到 $DH \\parallel AG$。' },
      { title: '第六步：构造辅助线后能够得到什么新关系？', content: '由于 $AB$ 是直径，得 $\\angle ADB = 90^\\circ$，故 $\\angle ADG = 90^\\circ$。在 $\\text{Rt}\\triangle ADG$ 中，由 $CA = CD$ 得 $\\angle CAD = \\angle CDA$，利用互余关系推得 $\\angle CDG = \\angle G$，从而 $CD = CG$！因此 **$CA = CD = CG$，点 $C$ 竟然是线段 $AG$ 的中点！**' },
      { title: '第七步：如何完成推导并得到答案？', content: '设直线 $BC$ 与线段 $DH$ 交于点 $E\'$。因为 $DH \\parallel AG$，由平行线分线段成比例得 $\\frac{DE\'}{GC} = \\frac{BE\'}{BC} = \\frac{HE\'}{AC}$。既然 $GC = AC$，必有 $DE\' = HE\'$，即 $E\'$ 为 $DH$ 的中点！因中点唯一，点 $E\'$ 与已知中点 $E$ 重合，故点 $E$ 在线段 $CB$ 上，最终严格证得 **$CE + EB = CB$**。' }
    ],
    solutions: [
      {
        name: '解法一：延长构造中点 + 平行线分线段成比例（推荐标准法）',
        pros: '纯几何构思极巧，揭示了“圆的双切线与垂径中点共线”的深层结构，逻辑简练优雅。',
        cons: '想到延长 $BD$ 交 $AC$ 延长线于 $G$ 需要较强的模型迁移意识。',
        steps: [
          '(1) $\\because AB$ 是 $\\odot O$ 直径，点 $F$ 在 $\\odot O$ 上，$\\therefore \\angle AFB = 90^\\circ$。',
          '(2) $\\because AM \\cdot BM = AB \\cdot MN$，$\\therefore \\frac{MA}{BA} = \\frac{MN}{BM}$。又 $\\angle AMN = \\angle ABM$，$\\therefore \\triangle MAN \\sim \\triangle BMA$，$\\therefore \\angle MAN = \\angle BAM$。$\\because N$ 在 $BA$ 延长线上，$\\therefore \\angle MAN + \\angle BAM = 180^\\circ$，$\\therefore \\angle BAM = 90^\\circ$，即 $CM \\perp AB$。又 $AB$ 为直径，$A$ 在 $\\odot O$ 上，$\\therefore$ 直线 $CM$ 与 $\\odot O$ 相切。',
          '(3) 结论 **$CE + EB = CB$** 正确。证明：连接 $OD, OC, AD, BD$，延长 $BD$ 交 $AC$ 的延长线于点 $G$。在 $\\triangle OAC$ 和 $\\triangle ODC$ 中，$OA=OD, CA=CD, OC=OC$，$\\therefore \\triangle OAC \\cong \\triangle ODC\\ (\\text{SSS})$，$\\therefore \\angle ODC = \\angle OAC = 90^\\circ$。又 $AB$ 为直径，$\\therefore \\angle ADB = 90^\\circ$，故 $\\angle ADG = 90^\\circ$。$\\because CA = CD$，$\\therefore \\angle CAD = \\angle CDA$。又 $\\angle CAD + \\angle G = 90^\\circ$，$\\angle CDA + \\angle CDG = 90^\\circ$，$\\therefore \\angle CDG = \\angle G$，$\\therefore CD = CG$，从而 $CA = CG$（$C$ 为 $AG$ 中点）。设 $BC$ 交 $DH$ 于 $E\'$，$\\because DH \\perp AB, AG \\perp AB$，$\\therefore DH \\parallel AG$，$\\therefore \\frac{DE\'}{CG} = \\frac{BE\'}{BC} = \\frac{HE\'}{CA}$。$\\because CG = CA$，$\\therefore DE\' = HE\'$，即 $E\'$ 为 $DH$ 中点，故 $E\'$ 与 $E$ 重合，点 $E$ 在线段 $CB$ 上，$\\therefore CE + EB = CB$。'
        ]
      },
      {
        name: '解法二：建系解析验证法（辅助理解与考场快速定方向）',
        pros: '方向明确，只要算出斜率相等即可 100% 锁定 $CE+EB=CB$，防止凭感觉误选 $CE+EB>CB$。',
        cons: '纯代数计算书写量略大于纯几何法，适合用来确定结论或作为备选证法。',
        steps: [
          '以 $O$ 为原点，$AB$ 为 $x$ 轴建系，设 $A(-R,0), B(R,0), D(x_D, y_D)$（$x_D^2+y_D^2=R^2$），切线上点 $C(-R, -c)$。',
          '由 $CD^2 = CA^2$ 得 $(x_D+R)^2 + (y_D+c)^2 = c^2 \\implies 2R(R+x_D) + 2cy_D = 0 \\implies c = -\\frac{R(R+x_D)}{y_D}$。',
          '因 $DH \\perp AB$ 且 $E$ 为 $DH$ 中点，得 $E(x_D, \\frac{y_D}{2})$。',
          '计算斜率：$k_{BC} = \\frac{c}{2R} = -\\frac{R+x_D}{2y_D}$；$k_{BE} = \\frac{y_D/2}{x_D - R} = \\frac{y_D}{2(x_D-R)}$。利用 $y_D^2 = (R-x_D)(R+x_D)$ 得 $\\frac{y_D}{x_D-R} = -\\frac{R+x_D}{y_D}$，故 $k_{BE} = k_{BC}$，且 $x_D \\in (-R,R)$，所以 $E$ 必在线段 $CB$ 上，$CE+EB=CB$。'
        ]
      }
    ],
    animSteps: [
      { title: '原始图形', why: '明确已知条件：$AB$ 为直径，$CM$ 切圆于 $A$，$CA=CD$，$DH \\perp AB$，$E$ 为 $DH$ 中点。', relation: '由直径性质得 $\\angle AFB=90^\\circ$；由 $\\triangle MAN \\sim \\triangle BMA$ 得 $\\angle BAM=90^\\circ$，即 $CM \\perp AB$。', solves: '完成第 (1) 问与第 (2) 问，并揭示 $DH \\parallel CA$。', formula: '\\triangle MAN \\sim \\triangle BMA \\Rightarrow \\angle MAN = \\angle BAM = 90^\\circ' },
      { title: '辅助线①：连接 $OD, OC$', why: '已知 $CA=CD$ 且 $OA=OD$，连接 $OD, OC$ 可利用 SSS 证明 $CD$ 的位置关系。', relation: '$\\triangle OAC \\cong \\triangle ODC\\ (\\text{SSS}) \\implies \\angle ODC = 90^\\circ$，说明 $CD$ 也是 $\\odot O$ 的切线。', solves: '把孤立条件 $CA=CD$ 转化为完整的双切线对称模型。', formula: '\\triangle OAC \\cong \\triangle ODC \\Rightarrow \\angle ODC = 90^\\circ' },
      { title: '辅助线②：连 $AD, BD$ 并延长 $BD$ 交 $AC$ 延长线于 $G$', why: '要把 $C$ 放进一个与 $DH$ 平行的线段中，借直径所对直角 $\\angle ADB=90^\\circ$ 构造 $\\text{Rt}\\triangle ADG$。', relation: '在 $\\text{Rt}\\triangle ADG$ 中，由等角余角相等得 $\\angle CDG = \\angle G \\implies CD = CG$，故 $CA = CG$！', solves: '发现隐藏核心结论：**点 $C$ 是线段 $AG$ 的中点**。', formula: 'CA = CD = CG \\Rightarrow C \\text{ 为 } AG \\text{ 中点}' },
      { title: '辅助线③：连接 $CB$ 观察与 $DH$ 的交点', why: '已有平行线 $DH \\parallel AG$ 且 $C$ 是 $AG$ 中点，利用“A字形”平行相似把中点性质传递到 $DH$ 上。', relation: '$\\frac{DE\'}{CG} = \\frac{BE\'}{BC} = \\frac{HE\'}{CA}$，由 $CG=CA$ 立得 $DE\'=HE\'$，故 $CB$ 必过中点 $E$！', solves: '彻底证得 $C, E, B$ 三点共线且 $E$ 在线段 $CB$ 上，得出 **$CE + EB = CB$**。', formula: 'DH \\parallel AG,\\ CA=CG \\Rightarrow DE=HE \\Rightarrow CE + EB = CB' }
    ],
    invariants: {
      strict: ['$\\angle AFB = 90^\\circ$（直径所对圆周角恒为直角）', '$CA = CD = CG$（双切线+直角三角形斜边中点恒成立）', '$CE + EB = CB$（无论点 $D$ 在下半圆何处，$C,E,B$ 严格共线）'],
      visualCaution: ['当点 $D$ 接近 $B$ 或 $A$ 时，线段 $CE$ 与 $EB$ 的长度比会变化，$E$ 一般不是 $CB$ 的中点（仅当 $H$ 与 $O$ 重合即 $D$ 在正下方时 $E$ 恰为 $CB$ 中点）！']
    }
  },
  {
    id: 'q2',
    code: '真题 02',
    year: '2022 云南',
    yearNote: '2022年云南省中考数学第23题',
    number: '第23题',
    score: '8分',
    title: '圆的切线判定与正方形外接圆“鸡爪模型”定值证明',
    category: '圆综合',
    difficulty: 4,
    tags: ['2022云南', '圆的切线', 'SAS相似', '鸡爪模型', '截长补短', '旋转全等', '托勒密思想'],
    methods: ['m1', 'm2', 'm4'],
    auxIds: ['aux2', 'aux4'],
    modelIds: ['mod1', 'mod2'],
    originalText: `如图，四边形 $ABCD$ 的外接圆是以 $BD$ 为直径的 $\\odot O$，$P$ 是 $\\odot O$ 的劣弧 $BC$ 上的任意一点，连接 $PA$、$PC$、$PD$，延长 $BC$ 至 $E$，使 $BD^2 = BC \\cdot BE$。`,
    subQuestions: [
      '(1) 请判断直线 $DE$ 与 $\\odot O$ 的位置关系，并证明你的结论；',
      '(2) 若四边形 $ABCD$ 是正方形，连接 $AC$，当 $P$ 与 $C$ 重合时，或当 $P$ 与 $B$ 重合时，把 $\\frac{PA+PC}{PD}$ 转化为正方形 $ABCD$ 的有关线段长的比，可得 $\\frac{PA+PC}{PD} = \\sqrt{2}$。当 $P$ 既不与 $C$ 重合也不与 $B$ 重合时，$\\frac{PA+PC}{PD} = \\sqrt{2}$ 是否成立？请证明你的结论。'
    ],
    analysis: {
      givens: [
        '四边形 $ABCD$ 内接于以 $BD$ 为直径的 $\\odot O$',
        '$P$ 是劣弧 $BC$ 上任意一点，连接 $PA, PC, PD$',
        '延长 $BC$ 至 $E$，满足 $BD^2 = BC \\cdot BE$',
        '第 (2) 问补充条件：四边形 $ABCD$ 是正方形'
      ],
      targets: [
        '(1) 判断并证明直线 $DE$ 与 $\\odot O$ 的位置关系（结论：相切）',
        '(2) 证明当 $P$ 在劣弧 $BC$ 上运动时，$\\frac{PA+PC}{PD} = \\sqrt{2}$ 恒成立'
      ],
      knowledgePoints: ['直径所对圆周角是直角', '母子型相似三角形（SAS）', '切线判定定理', '圆内接四边形对角互补', '旋转全等与截长补短', '等腰直角三角形三边比 $1:1:\\sqrt{2}$'],
      problemType: '圆综合 + 动点线段和比定值证明（经典鸡爪模型）',
      coreAbilities: ['识别 $BD^2 = BC \\cdot BE$ 对应的公共角母子相似结构', '从 $PA + PC$ 与等邻边 $DA = DC$ 联想到截长补短/旋转全等', '把分散的两条线段 $PA, PC$ 拼合到同一直线上构成等腰直角三角形'],
      keyConditions: [
        '$BD^2 = BC \\cdot BE$：典型的共角母子相似信号（$\\triangle BCD \\sim \\triangle BDE$）',
        '正方形 $ABCD$：提供 $DA = DC$、$\\angle ADC = 90^\\circ$，构成完美“旋转三要素”（共顶点、等邻边、定夹角）',
        '目标式 $PA + PC = \\sqrt{2} PD$：系数 $\\sqrt{2}$ 直接提示要构造一个**等腰直角三角形**！'
      ]
    },
    thinkingSteps: [
      { title: '第一步：从题目条件中能够得到什么？', content: '$BD$ 是直径 $\\implies \\angle BCD = 90^\\circ$；$BD^2 = BC \\cdot BE \\implies \\frac{BD}{BC} = \\frac{BE}{BD}$。' },
      { title: '第二步：哪些条件之间存在联系？', content: '线段 $BC, BD, BE$ 所在的 $\\triangle BCD$ 与 $\\triangle BDE$ 共享公共角 $\\angle DBC = \\angle EBD$，比例两边恰好是这个公共角的夹边！' },
      { title: '第三步：应该联想到哪些定理或性质？', content: '联想到 SAS 相似：$\\triangle BCD \\sim \\triangle BDE \\implies \\angle BDE = \\angle BCD = 90^\\circ$。因为 $BD$ 是直径且 $D$ 在圆上，立即证得直线 $DE$ 与 $\\odot O$ 相切！' },
      { title: '第四步：第 (2) 问为什么需要添加辅助线？', content: '目标是要证 $PA + PC = \\sqrt{2} PD$，但 $PA$ 与 $PC$ 不在同一直线上，无法直接相加；而且系数 $\\sqrt{2}$ 是等腰直角三角形斜边与直角边之比，原图中没有斜边长为 $PA+PC$ 的等腰直角三角形。' },
      { title: '第五步：辅助线应该如何构造？', content: '采用**截长补短（本质是绕点 $D$ 顺时针旋转 $90^\\circ$）**：延长 $PA$ 至点 $Q$，使 $AQ = PC$，连接 $DQ$！这样 $PQ = PA + AQ = PA + PC$，把两条分散线段拼接成一条直线段 $PQ$！' },
      { title: '第六步：构造辅助线后能够得到什么新关系？', content: '因为 $A, P, C, D$ 四点共圆，圆内接四边形对角互补得 $\\angle PAD + \\angle PCD = 180^\\circ$；又邻补角 $\\angle PAD + \\angle QAD = 180^\\circ$，所以 $\\angle QAD = \\angle PCD$！结合 $DA = DC$、$AQ = CP$，立刻证得 $\\triangle QAD \\cong \\triangle PCD\\ (\\text{SAS})$！' },
      { title: '第七步：如何完成推导并得到答案？', content: '由全等得 $DQ = DP$ 且 $\\angle QDA = \\angle PDC$。因此 $\\angle QDP = \\angle QDA + \\angle ADP = \\angle PDC + \\angle ADP = \\angle ADC = 90^\\circ$！于是 $\\triangle QDP$ 是等腰直角三角形，必有 $PQ = \\sqrt{2} PD$，即 $PA + PC = \\sqrt{2} PD \\implies \\frac{PA+PC}{PD} = \\sqrt{2}$！' }
    ],
    solutions: [
      {
        name: '解法一：截长补短 / 旋转全等法（最经典、最推荐）',
        pros: '只需要 1 条辅助线，一步拼接 $PA+PC$ 并构造出等腰直角 $\\triangle QDP$，初中生最易迁移到各类正方形/等边三角形“鸡爪模型”。',
        cons: '需要熟练运用“圆内接四边形外角等于内对角”来找等角。',
        steps: [
          '(1) 直线 $DE$ 与 $\\odot O$ 相切。证明：$\\because BD$ 是 $\\odot O$ 直径，$\\therefore \\angle BCD = 90^\\circ$。$\\because BD^2 = BC \\cdot BE$，$\\therefore \\frac{BD}{BC} = \\frac{BE}{BD}$。又 $\\angle CBD = \\angle DBE$，$\\therefore \\triangle BCD \\sim \\triangle BDE$，$\\therefore \\angle BDE = \\angle BCD = 90^\\circ$，即 $BD \\perp DE$，故 $DE$ 与 $\\odot O$ 相切。',
          '(2) 成立。证明：延长 $PA$ 至点 $Q$，使 $AQ = PC$，连接 $DQ$。$\\because$ 四边形 $APCD$ 内接于 $\\odot O$，$\\therefore \\angle PAD + \\angle PCD = 180^\\circ$。又 $\\angle PAD + \\angle QAD = 180^\\circ$，$\\therefore \\angle QAD = \\angle PCD$。$\\because$ 四边形 $ABCD$ 是正方形，$\\therefore AD = CD, \\angle ADC = 90^\\circ$。在 $\\triangle QAD$ 与 $\\triangle PCD$ 中，$AQ = CP, \\angle QAD = \\angle PCD, AD = CD$，$\\therefore \\triangle QAD \\cong \\triangle PCD\\ (\\text{SAS})$。$\\therefore DQ = DP, \\angle QDA = \\angle PDC$。$\\therefore \\angle QDP = \\angle QDA + \\angle ADP = \\angle PDC + \\angle ADP = \\angle ADC = 90^\\circ$。$\\therefore \\triangle QDP$ 为等腰直角三角形，$\\therefore PQ = \\sqrt{2} PD$。又 $PQ = PA + AQ = PA + PC$，$\\therefore \\frac{PA+PC}{PD} = \\sqrt{2}$。'
        ]
      },
      {
        name: '解法二：构造相似（托勒密定理初中证法）',
        pros: '直接揭示了本题本质上是圆内接四边形 $APCD$ 托勒密定理 $PA\\cdot CD + PC\\cdot AD = PD\\cdot AC$ 的特例。',
        cons: '需要找点 $K$ 构造两组相似三角形，步骤比旋转全等略长。',
        steps: [
          '在 $PD$ 上取一点 $K$，使 $\\angle CDK = \\angle ADP$（或作 $\\angle PCK = \\angle ACD = 45^\\circ$，实际只需连接 $AC$ 交 $PD$ 于 $K$？注意：$AC$ 与 $PD$ 交点并不一定满足 $\\angle CDK = \\angle ADP$，应按托勒密标准构造：在 $PD$ 上取点 $K$ 使 $\\angle ACK = \\angle PCD$）。',
          '由 $\\angle ACK = \\angle PCD$ 及同弧圆周角 $\\angle CAK = \\angle CPD$，得 $\\triangle ACK \\sim \\triangle PCD \\implies \\frac{AK}{PD}$ 不直接，改用 $\\angle DCK = \\angle ACP$：$\\triangle DCK \\sim \\triangle ACP$ 与 $\\triangle ADK \\sim \\triangle BCP$，得 $PK \\cdot AC = PC \\cdot AD$，$DK \\cdot AC = PA \\cdot CD$。',
          '两式相加得 $(PK + DK) \\cdot AC = PA \\cdot CD + PC \\cdot AD$，即 $PD \\cdot \\sqrt{2} AD = (PA + PC) \\cdot AD$，两边同除以 $AD$ 即得 $\\frac{PA+PC}{PD} = \\sqrt{2}$。'
        ]
      }
    ],
    animSteps: [
      { title: '原始图形与切线证明', why: '先处理第 (1) 问：利用直径 $BD$ 得 $\\angle BCD = 90^\\circ$，再观察 $\\triangle BCD$ 与 $\\triangle BDE$。', relation: '$BD^2 = BC \\cdot BE$ 且 $\\angle B$ 公共 $\\implies \\triangle BCD \\sim \\triangle BDE \\implies \\angle BDE = 90^\\circ$。', solves: '证明直线 $DE$ 与 $\\odot O$ 相切。', formula: '\\triangle BCD \\sim \\triangle BDE \\Rightarrow \\angle BDE = \\angle BCD = 90^\\circ' },
      { title: '辅助线①：延长 $PA$ 至 $Q$ 使 $AQ = PC$', why: '第 (2) 问要求 $PA + PC$，把 $PC$ 补接到 $PA$ 的延长线上，使 $PQ = PA + PC$。', relation: '线段拼接完成：$PQ = PA + AQ = PA + PC$。', solves: '消除了两条线段分离的障碍。', formula: 'PQ = PA + AQ = PA + PC' },
      { title: '辅助线②：连接 $DQ$ 构造全等三角形', why: '把 $AQ$ 纳入以正方形顶点 $D$ 为公共顶点的三角形中，与 $\\triangle PCD$ 配对。', relation: '圆内接四边形外角等于内对角 $\\implies \\angle QAD = \\angle PCD$，结合 $AD=CD, AQ=PC$ 得 $\\triangle QAD \\cong \\triangle PCD$。', solves: '证明 $DQ = DP$ 且旋转角 $\\angle QDA = \\angle PDC$。', formula: '\\triangle QAD \\cong \\triangle PCD\\ (\\text{SAS}) \\Rightarrow DQ = DP' },
      { title: '锁定等腰直角 $\\triangle QDP$ 得出定值', why: '将角的关系进行等量代换：$\\angle QDP = \\angle QDA + \\angle ADP = \\angle PDC + \\angle ADP = \\angle ADC = 90^\\circ$。', relation: '$\\triangle QDP$ 是等腰直角三角形，斜边 $PQ = \\sqrt{2} PD$。', solves: '拖动动点 $P$ 观察，$\\frac{PA+PC}{PD} = \\sqrt{2}$ 恒不变！', formula: 'PQ = \\sqrt{2} PD \\Rightarrow \\frac{PA + PC}{PD} = \\sqrt{2}' }
    ],
    invariants: {
      strict: ['$\\angle BDE = 90^\\circ$（直线 $DE$ 恒与 $\\odot O$ 相切）', '$\\triangle QAD \\cong \\triangle PCD$ 且 $\\angle QDP = 90^\\circ$（拖动 $P$ 始终保持等腰直角）', '$\\frac{PA + PC}{PD} = \\sqrt{2} \\approx 1.4142$（严格不变量）'],
      visualCaution: ['线段 $PA$、$PC$、$PD$ 的各自长度都在动态变化，只有比值 $\\frac{PA+PC}{PD}$ 恒定为 $\\sqrt{2}$；且 $P$ 必须位于劣弧 $BC$ 上（若移到劣弧 $CD$ 上则关系变为 $\\frac{PA+PB}{PC}$ 或符号改变）。']
    }
  },
  {
    id: 'q3',
    code: '真题 03',
    year: '2022 云南',
    yearNote: '2022年云南省中考数学第24题',
    number: '第24题',
    score: '9分',
    title: '二次函数面积临界三点问题与高次对称分式降幂求值',
    category: '二次函数',
    difficulty: 5,
    tags: ['2022云南', '二次函数', '面积临界问题', '数形结合', '方程的根', '倒数配对降幂'],
    methods: ['m12', 'm13'],
    auxIds: ['aux9'],
    modelIds: ['mod4', 'mod5', 'mod7'],
    originalText: `已知抛物线 $y = -x^2 - \\sqrt{3}x + c$ 经过点 $(0,2)$，且与 $x$ 轴交于 $A$、$B$ 两点。设 $k$ 是抛物线 $y = -x^2 - \\sqrt{3}x + c$ 与 $x$ 轴交点的横坐标，$M$ 是抛物线 $y = -x^2 - \\sqrt{3}x + c$ 上的点，常数 $m > 0$，$S$ 为 $\\triangle ABM$ 的面积。已知使 $S = m$ 成立的点 $M$ 恰好有三个，设 $T$ 为这三个点的纵坐标的和。`,
    subQuestions: [
      '(1) 求 $c$ 的值；',
      '(2) 直接写出 $T$ 的值；',
      '(3) 求 $\\frac{k^4}{k^8 + k^6 + 2k^4 + 4k^2 + 16}$ 的值。'
    ],
    analysis: {
      givens: [
        '抛物线 $y = -x^2 - \\sqrt{3}x + c$ 过点 $(0,2)$，交 $x$ 轴于 $A,B$',
        '$k$ 是抛物线与 $x$ 轴交点的横坐标（即 $-k^2 - \\sqrt{3}k + c = 0$ 的根）',
        '$M$ 在抛物线上，$S = S_{\\triangle ABM} = m > 0$ 的点 $M$ 恰好有 3 个，$T$ 为这 3 点纵坐标之和'
      ],
      targets: [
        '(1) 求 $c$（答案：$c = 2$）',
        '(2) 求 $T$（答案：$T = -\\frac{11}{4}$）',
        '(3) 求 $\\frac{k^4}{k^8 + k^6 + 2k^4 + 4k^2 + 16}$ 的值（答案：$\\frac{1}{50}$）'
      ],
      knowledgePoints: ['待定系数法', '二次函数顶点公式与配方法', '三角形同底面积与高的几何关系', '数形结合（水平直线与抛物线交点个数）', '一元二次方程根的定义', '倒数型整体代换与完全平方公式'],
      problemType: '二次函数图像临界分析 + 高次代数式技巧求值压轴题',
      coreAbilities: ['将面积定值转化为两条对称水平线 $y = \\pm h$ 与抛物线交点个数问题', '敏锐识别高次分式分母的对称系数 $(1, 1, 2, 4, 16)$ 与 $2^n$ 幂次结构', '避免硬算无理根 $k$，采用整体降幂/倒数配对法化繁为简'],
      keyConditions: [
        '“恰好有三个点 $M$”：极度高频的数形结合临界条件——上方水平线必须与抛物线**相切于顶点**！',
        '分母 $k^8 + k^6 + 2k^4 + 4k^2 + 16$：首尾系数 $1$ 与 $16=2^4$，次首尾 $1$ 与 $4=2^2$，分子为 $k^4$，强烈暗示**分子分母同除以 $k^4$**！'
      ]
    },
    thinkingSteps: [
      { title: '第一步：从题目条件中能够得到什么？', content: '代入 $(0,2)$ 立得 $c = 2$，抛物线为 $y = -x^2 - \\sqrt{3}x + 2$。配方得 $y = -(x + \\frac{\\sqrt{3}}{2})^2 + \\frac{11}{4}$，开口向下，顶点纵坐标 $y_{\\max} = \\frac{11}{4}$。' },
      { title: '第二步：哪些条件之间存在联系？', content: '$\\triangle ABM$ 的底边 $AB$ 固定在 $x$ 轴上，面积 $S = \\frac{1}{2} AB \\cdot |y_M|$。因此 $S = m$ 等价于 $|y_M| = h$（$h = \\frac{2m}{AB} > 0$），即点 $M$ 落在两条水平直线 $y = h$ 和 $y = -h$ 上！' },
      { title: '第三步：应该联想到哪些定理或性质？', content: '数形结合看交点个数：开口向下的抛物线与 $x$ 轴下方的直线 $y = -h$ 恒有 **2 个**交点；要使总交点数恰好为 **3 个**，直线 $y = h$ 必须与抛物线恰有 **1 个**交点——即 $y = h$ 过顶点，$h = \\frac{11}{4}$！' },
      { title: '第四步：第 (2) 问直接得出结果，第 (3) 问为何不能硬代求根公式？', content: '三点纵坐标分别为 $\\frac{11}{4}, -\\frac{11}{4}, -\\frac{11}{4}$，求和立得 $T = -\\frac{11}{4}$。第 (3) 问若解出 $k = \\frac{-\\sqrt{3} \\pm \\sqrt{11}}{2}$ 直接算 $k^8$ 会极其恐怖且极易出错，必须用整体代换！' },
      { title: '第五步：代数构造（辅助变形）应该怎么做？', content: '因为 $k$ 是与 $x$ 轴交点横坐标，故 $k^2 + \\sqrt{3}k - 2 = 0$（显然 $k \\neq 0$）。看到分式分子是 $k^4$，**分子分母同除以 $k^4$**，并把方程两边同除以 $k$ 构造倒数对 $k - \\frac{2}{k} = -\\sqrt{3}$！' },
      { title: '第六步：构造倒数对后得到了什么新关系？', content: '分母变为 $\\left(k^4 + \\frac{16}{k^4}\\right) + \\left(k^2 + \\frac{4}{k^2}\\right) + 2$！恰好是 $k - \\frac{2}{k}$ 连续两次平方就能直接生成的完美对称结构！' },
      { title: '第七步：如何完成推导并得到答案？', content: '第一次平方：$\\left(k - \\frac{2}{k}\\right)^2 = 3 \\implies k^2 + \\frac{4}{k^2} = 3 + 4 = 7$；第二次平方：$\\left(k^2 + \\frac{4}{k^2}\\right)^2 = 49 \\implies k^4 + \\frac{16}{k^4} = 49 - 8 = 41$。代入分式得 $\\frac{1}{41 + 7 + 2} = \\frac{1}{50}$！' }
    ],
    solutions: [
      {
        name: '解法一：同除 $k^4$ + 倒数配对整体升幂法（最优秒杀法）',
        pros: '行云流水，计算量极小，完全规避无理根的高次展开，准确率 100%。',
        cons: '需要洞察到 $16 = 2^4$、$4 = 2^2$ 与常数项 $-2$ 的呼应关系。',
        steps: [
          '(1) 将 $(0,2)$ 代入 $y = -x^2 - \\sqrt{3}x + c$，得 $c = 2$。',
          '(2) $y = -x^2 - \\sqrt{3}x + 2 = -(x + \\frac{\\sqrt{3}}{2})^2 + \\frac{11}{4}$，顶点纵坐标为 $\\frac{11}{4}$。使 $S_{\\triangle ABM}=m$ 的点 $M$ 恰有 3 个，则 $|y_M| = \\frac{11}{4}$，三点纵坐标分别为 $\\frac{11}{4}, -\\frac{11}{4}, -\\frac{11}{4}$，故 $T = \\frac{11}{4} - \\frac{11}{4} - \\frac{11}{4} = -\\frac{11}{4}$。',
          '(3) 由题意 $-k^2 - \\sqrt{3}k + 2 = 0$，即 $k^2 + \\sqrt{3}k - 2 = 0$。显然 $k \\neq 0$，两边同除以 $k$ 得 $k - \\frac{2}{k} = -\\sqrt{3}$。两边平方得 $k^2 - 4 + \\frac{4}{k^2} = 3 \\implies k^2 + \\frac{4}{k^2} = 7$。再平方得 $k^4 + 8 + \\frac{16}{k^4} = 49 \\implies k^4 + \\frac{16}{k^4} = 41$。原式分子分母同除以 $k^4$：$\\frac{1}{(k^4 + \\frac{16}{k^4}) + (k^2 + \\frac{4}{k^2}) + 2} = \\frac{1}{41 + 7 + 2} = \\frac{1}{50}$。'
        ]
      },
      {
        name: '解法二：逐步降幂代换法（通法保底）',
        pros: '无需发现倒数配对技巧，直接反复代入 $k^2 = 2 - \\sqrt{3}k$（或 $k^2 - 2 = -\\sqrt{3}k$）也能化简。',
        cons: '需要算到 $k^4, k^6, k^8$，运算量较解法一大。',
        steps: [
          '由 $k^2 - 2 = -\\sqrt{3}k$ 两边平方得 $k^4 - 4k^2 + 4 = 3k^2 \\implies k^4 + 4 = 7k^2$！',
          '发现核心降幂桥：$k^4 + 4 = 7k^2$（全部变成偶次幂，无理数 $\\sqrt{3}$ 彻底消失！）。',
          '两边再平方得 $k^8 + 8k^4 + 16 = 49k^4 \\implies k^8 + 16 = 41k^4$；又 $k^6 + 4k^2 = k^2(k^4 + 4) = 7k^4$！',
          '代入分母：$k^8 + 16 + (k^6 + 4k^2) + 2k^4 = 41k^4 + 7k^4 + 2k^4 = 50k^4$，故原式 $= \\frac{k^4}{50k^4} = \\frac{1}{50}$！'
        ]
      }
    ],
    animSteps: [
      { title: '绘制抛物线与定位顶点', why: '由 $(0,2)$ 确定 $c=2$，配方得顶点 $(-\\frac{\\sqrt{3}}{2}, \\frac{11}{4})$。', relation: '抛物线开口向下，最大纵坐标 $y_{\\max} = 2.75$，与 $x$ 轴交于 $A,B$ 两点。', solves: '完成第 (1) 问并确定图形的最高临界边界。', formula: 'y = -\\left(x + \\frac{\\sqrt{3}}{2}\\right)^2 + \\frac{11}{4}' },
      { title: '辅助线：构造对称水平线 $y = \\pm h$', why: '$S_{\\triangle ABM} = \\frac{1}{2}AB \\cdot |y_M| = m$，故满足条件的点 $M$ 必落在 $y = h$ 与 $y = -h$ 两条水平线上。', relation: '拖动滑块改变 $h$：$0 < h < 2.75$ 时有 4 个交点；$h > 2.75$ 时仅有 2 个交点。', solves: '把面积问题直观转化为“水平线与抛物线交点个数”问题。', formula: 'S_{\\triangle ABM} = \\frac{1}{2} AB \\cdot |y_M| = m \\iff y_M = \\pm h' },
      { title: '锁定临界相切态（恰有 3 个交点）', why: '只有当上方水平线 $y = h$ 与抛物线相切于顶点时，交点个数才恰好为 $1 + 2 = 3$ 个！', relation: '三点纵坐标分别为 $+\\frac{11}{4}, -\\frac{11}{4}, -\\frac{11}{4}$，求和得 $T = -\\frac{11}{4}$。', solves: '一锤定音得出第 (2) 问答案 $T = -\\frac{11}{4}$。', formula: 'T = \\frac{11}{4} + \\left(-\\frac{11}{4}\\right) + \\left(-\\frac{11}{4}\\right) = -\\frac{11}{4}' },
      { title: '根的对称配对求高次分式', why: '$k$ 为与 $x$ 轴交点 $A$ 或 $B$ 的横坐标，满足 $k^2 + \\sqrt{3}k - 2 = 0$。', relation: '同除 $k$ 得 $k - \\frac{2}{k} = -\\sqrt{3}$，连续两次平方得 $k^2+\\frac{4}{k^2}=7$ 与 $k^4+\\frac{16}{k^4}=41$。', solves: '得出第 (3) 问精准结果 $\\frac{1}{50}$。', formula: '\\frac{1}{(k^4 + \\frac{16}{k^4}) + (k^2 + \\frac{4}{k^2}) + 2} = \\frac{1}{41 + 7 + 2} = \\frac{1}{50}' }
    ],
    invariants: {
      strict: ['对任意 $h > 0$，下方水平线 $y = -h$ 恒与抛物线有 2 个交点', '不论 $k$ 取左交点 $x_A$ 还是右交点 $x_B$，分式值恒为 $\\frac{1}{50} = 0.02$'],
      visualCaution: ['只有当 $h = y_{\\max} = 2.75$ 时交点个数才恰好为 3；切勿漏掉 $x$ 轴下方的 2 个交点而误认为 $T = \\frac{11}{4}$！']
    }
  },
  {
    id: 'q4',
    code: '真题 04',
    year: '2020 云南',
    yearNote: '2020年云南省中考数学第22题',
    number: '第22题',
    score: '9分',
    title: '菱形双垂线与斜边中线判定菱形及勾股方程求面积',
    category: '四边形与几何',
    difficulty: 3,
    tags: ['2020云南', '菱形判定', '斜边中线', '含30度直角三角形', '勾股方程', '等积转化'],
    methods: ['m7', 'm16'],
    auxIds: ['aux6'],
    modelIds: ['mod3', 'mod8'],
    originalText: `如图，四边形 $ABCD$ 是菱形，点 $H$ 为对角线 $AC$ 的中点，点 $E$ 在 $AB$ 的延长线上，$CE \\perp AB$，垂足为 $E$，点 $F$ 在 $AD$ 的延长线上，$CF \\perp AD$，垂足为 $F$。`,
    subQuestions: [
      '(1) 若 $\\angle BAD = 60^\\circ$，求证：四边形 $CEHF$ 是菱形；',
      '(2) 若 $CE = 4$，$\\triangle ACE$ 的面积为 $16$，求菱形 $ABCD$ 的面积。'
    ],
    analysis: {
      givens: [
        '四边形 $ABCD$ 是菱形，$H$ 是对角线 $AC$ 中点',
        '$E$ 在 $AB$ 延长线上且 $CE \\perp AB$；$F$ 在 $AD$ 延长线上且 $CF \\perp AD$',
        '第 (1) 问条件：$\\angle BAD = 60^\\circ$；第 (2) 问独立条件：$CE = 4, S_{\\triangle ACE} = 16$'
      ],
      targets: [
        '(1) 证明四边形 $CEHF$ 是菱形',
        '(2) 求菱形 $ABCD$ 的面积（答案：$20$）'
      ],
      knowledgePoints: ['菱形的性质（对角线平分内角、四边相等）', '直角三角形斜边上的中线等于斜边的一半', '含 $30^\\circ$ 角的直角三角形性质', '四边相等的四边形是菱形', '勾股定理建方程'],
      problemType: '特殊四边形综合（判定与计算）',
      coreAbilities: ['从“双直角 + 共斜边中点”条件反射联想到斜边中线模型', '严格区分第 (1) 问与第 (2) 问的条件边界（第 2 问不再有 $60^\\circ$！）', '通过设菱形边长为 $x$ 在 $\\text{Rt}\\triangle BCE$ 中列勾股方程'],
      keyConditions: [
        '$CE \\perp AB, CF \\perp AD$ 且 $H$ 为 $AC$ 中点：双直角三角形共斜边 $AC$，立得 $HE = HF = \\frac{1}{2}AC$',
        '第 (2) 问中 $CE$ 既是 $\\triangle ACE$ 的高，也是菱形 $ABCD$ 边 $AB$ 上的高！'
      ]
    },
    thinkingSteps: [
      { title: '第一步：从题目条件中能够得到什么？', content: '由 $CE \\perp AB$ 和 $CF \\perp AD$ 可知 $\\triangle AEC$ 和 $\\triangle AFC$ 都是直角三角形，且共享同一条斜边 $AC$；点 $H$ 是斜边 $AC$ 的中点。' },
      { title: '第二步：哪些条件之间存在联系？', content: '“直角三角形 + 斜边中点”直接联系到线段 $HE$、$HF$ 与 $AC$ 的数量关系；同时菱形 $ABCD$ 的对角线 $AC$ 平分 $\\angle BAD$，把 $\\angle BAD = 60^\\circ$ 一分为二，产生 $30^\\circ$ 角！' },
      { title: '第三步：应该联想到哪些定理或性质？', content: '联想两个核心定理：① 直角三角形斜边上的中线等于斜边的一半 $\\implies HE = HF = \\frac{1}{2}AC$；② 在直角三角形中，$30^\\circ$ 角所对直角边等于斜边的一半 $\\implies CE = CF = \\frac{1}{2}AC$！' },
      { title: '第四步：需要额外添加辅助线吗？', content: '原图已画出 $HE, HF, AC$，第 (1) 问直接用“四边相等的四边形是菱形”即可证明，无需再添额外线条；第 (2) 问重点是识别隐藏的直角三角形 $\\text{Rt}\\triangle BCE$（可高亮突出该直角三角形）。' },
      { title: '第五步：第 (2) 问如何构建数量关系？', content: '注意第 (2) 问**没有** $\\angle BAD = 60^\\circ$！先由 $S_{\\triangle ACE} = \\frac{1}{2} AE \\cdot CE = 16$ 且 $CE = 4$ 求出 $AE = 8$。' },
      { title: '第六步：如何把未知边长 $AB$ 放入直角三角形中？', content: '设菱形边长 $AB = BC = x$。因为点 $E$ 在 $AB$ 的延长线上，所以 $BE = AE - AB = 8 - x$。此时 $\\text{Rt}\\triangle BCE$ 的三边全部用 $x$ 与已知数表示出来了：$BE = 8 - x, CE = 4, BC = x$！' },
      { title: '第七步：如何完成推导并得到答案？', content: '在 $\\text{Rt}\\triangle BCE$ 中列勾股方程：$(8-x)^2 + 4^2 = x^2 \\implies 64 - 16x + x^2 + 16 = x^2 \\implies 16x = 80 \\implies x = 5$。因为 $CE \\perp AB$，所以 $CE$ 就是菱形 $ABCD$ 的高，故 $S_{\\text{菱形}ABCD} = AB \\cdot CE = 5 \\times 4 = 20$！' }
    ],
    solutions: [
      {
        name: '解法一：斜边中线四边相等法 + 设元勾股方程法（标准最优）',
        pros: '思路直接流畅，利用四边均等于 $\\frac{1}{2}AC$ 一步证菱形，设元列方程一气呵成。',
        cons: '第 (2) 问最易犯错是误把第 (1) 问的 $\\angle BAD=60^\\circ$ 带入使用。',
        steps: [
          '(1) $\\because CE \\perp AB, CF \\perp AD$，$\\therefore \\angle AEC = \\angle AFC = 90^\\circ$。$\\because H$ 是 $AC$ 中点，$\\therefore HE = \\frac{1}{2}AC, HF = \\frac{1}{2}AC$。$\\because$ 四边形 $ABCD$ 是菱形且 $\\angle BAD = 60^\\circ$，$\\therefore \\angle CAE = \\angle CAF = \\frac{1}{2}\\angle BAD = 30^\\circ$。在 $\\text{Rt}\\triangle AEC$ 和 $\\text{Rt}\\triangle AFC$ 中，$CE = \\frac{1}{2}AC, CF = \\frac{1}{2}AC$。$\\therefore CE = CF = HE = HF$，$\\therefore$ 四边形 $CEHF$ 是菱形。',
          '(2) $\\because S_{\\triangle ACE} = \\frac{1}{2} AE \\cdot CE = 16$ 且 $CE = 4$，$\\therefore AE = 8$。设菱形 $ABCD$ 的边长为 $x$，则 $AB = BC = x$，$BE = AE - AB = 8 - x$。在 $\\text{Rt}\\triangle BCE$ 中，由勾股定理得 $(8-x)^2 + 4^2 = x^2$，解得 $x = 5$。$\\therefore S_{\\text{菱形}ABCD} = AB \\cdot CE = 5 \\times 4 = 20$。'
        ]
      }
    ],
    animSteps: [
      { title: '原始图形与不变量观察', why: '观察双直角 $\\angle AEC = \\angle AFC = 90^\\circ$ 与斜边中点 $H$。', relation: '无论 $\\angle BAD$ 如何改变，恒有 $HE = HF = CH = AH = \\frac{1}{2}AC$。', solves: '锁定四边相等中的两条边 $HE = HF$。', formula: 'HE = HF = \\frac{1}{2}AC' },
      { title: '聚焦第 (1) 问：调至 $\\angle BAD = 60^\\circ$', why: '菱形对角线平分内角，得到 $\\angle CAE = \\angle CAF = 30^\\circ$。', relation: '$30^\\circ$ 所对直角边等于斜边一半：$CE = CF = \\frac{1}{2}AC$。', solves: '四边全部等于 $\\frac{1}{2}AC$，证明四边形 $CEHF$ 是菱形！', formula: 'CE = CF = HE = HF = \\frac{1}{2}AC' },
      { title: '聚焦第 (2) 问：高亮 $\\text{Rt}\\triangle BCE$ 列勾股方程', why: '脱离 $60^\\circ$ 条件！先由面积算 $AE = 8$，再在 $\\text{Rt}\\triangle BCE$ 中设 $BC = AB = x$。', relation: '直角边 $BE = 8 - x$，$CE = 4$，斜边 $BC = x$，解出经典 $3$-$4$-$5$ 勾股三角形！', solves: '求得边长 $x = 5$，菱形面积 $S = AB \\cdot CE = 20$。', formula: '(8-x)^2 + 4^2 = x^2 \\Rightarrow x = 5,\\ S_{ABCD} = 5 \\times 4 = 20' }
    ],
    invariants: {
      strict: ['$HE = HF = \\frac{1}{2}AC$（双直角共斜边中线性质，拖动角度始终严格成立）', '$CE = CF$（菱形对称性保证，无论 $\\angle BAD$ 为何值恒成立）'],
      visualCaution: ['$CE = HE$（即四边形 $CEHF$ 为菱形）**仅在 $\\angle BAD = 60^\\circ$ 时成立**！当角度改变时 $CEHF$ 只是筝形而非菱形！']
    }
  },
  {
    id: 'q5',
    code: '真题 05',
    year: '2020 云南',
    yearNote: '2020年云南省中考数学第23题',
    number: '第23题',
    score: '12分',
    title: '二次函数综合：将军饮马周长最小与铅垂线转化点距倍数',
    category: '二次函数',
    difficulty: 4,
    tags: ['2020云南', '二次函数', '将军饮马', '轴对称最短路径', '铅垂法', '点到直线距离转化', '动点存在性'],
    methods: ['m10', 'm11'],
    auxIds: ['aux7', 'aux8'],
    modelIds: ['mod4', 'mod5'],
    originalText: `抛物线 $y = x^2 + bx + c$ 与 $x$ 轴交于 $A$、$B$ 两点，与 $y$ 轴交于点 $C$，点 $A$ 的坐标为 $(-1,0)$，点 $C$ 的坐标为 $(0,-3)$。点 $P$ 为抛物线 $y = x^2 + bx + c$ 上的一个动点，过点 $P$ 作 $PD \\perp x$ 轴于点 $D$，交直线 $BC$ 于点 $E$。`,
    subQuestions: [
      '(1) 求 $b$、$c$ 的值；',
      '(2) 设点 $F$ 在抛物线 $y = x^2 + bx + c$ 的对称轴上，当 $\\triangle ACF$ 的周长最小时，直接写出点 $F$ 的坐标；',
      '(3) 在第一象限，是否存在点 $P$，使点 $P$ 到直线 $BC$ 的距离是点 $D$ 到直线 $BC$ 的距离的 $5$ 倍？若存在，求出点 $P$ 所有的坐标；若不存在，请说明理由。'
    ],
    analysis: {
      givens: [
        '抛物线 $y = x^2 + bx + c$ 过 $A(-1,0)$、$C(0,-3)$，交 $x$ 轴于另一点 $B$',
        '$P$ 为抛物线上动点，$PD \\perp x$ 轴于 $D$，交直线 $BC$ 于 $E$',
        '第 (2) 问：$F$ 在抛物线对称轴上；第 (3) 问：$P$ 在第一象限内'
      ],
      targets: [
        '(1) 求 $b, c$（答案：$b = -2, c = -3$）',
        '(2) 求 $\\triangle ACF$ 周长最小时的点 $F$ 坐标（答案：$F(1,-2)$）',
        '(3) 求第一象限内使 $d(P,BC) = 5 d(D,BC)$ 的所有点 $P$（答案：$P(5,12)$）'
      ],
      knowledgePoints: ['待定系数法求抛物线解析式', '抛物线对称性', '轴对称最短路径（将军饮马模型）', '一次函数解析式', '相似三角形转化斜距为铅垂距（铅垂法）'],
      problemType: '二次函数与几何动点综合压轴题',
      coreAbilities: ['利用抛物线天然对称点 $A$ 与 $B$ 秒解将军饮马问题', '把“点到斜直线的距离之比”转化为“同一直线上铅垂线段之比”的降维能力', '精准判断第一象限内 $P, E, D$ 纵坐标大小顺序，避免漏解或增根'],
      keyConditions: [
        '对称轴上的动点 $F$ 与 $x$ 轴两交点 $A, B$：天然满足 $FA = FB$！',
        '$P, D, E$ 同在铅垂线 $x = t$ 上且 $E$ 在直线 $BC$ 上：作垂线后构成 $\\triangle PME \\sim \\triangle DNE$，立得 $\\frac{PM}{DN} = \\frac{PE}{DE}$！',
        '第一象限限制：$x_P = t > 0$ 且 $y_P = t^2-2t-3 > 0 \\implies t > 3$，从而恒有 $y_P > y_E > 0$！'
      ]
    },
    thinkingSteps: [
      { title: '第一步：从题目条件中能够得到什么？', content: '代入 $A(-1,0), C(0,-3)$ 立得 $c=-3, b=-2$，抛物线为 $y = x^2 - 2x - 3 = (x-1)^2 - 4$。令 $y=0$ 得 $B(3,0)$，对称轴为直线 $x=1$，直线 $BC$ 为 $y = x - 3$。' },
      { title: '第二步：哪些条件之间存在联系？', content: '第 (2) 问中 $\\triangle ACF$ 周长 $= AC + FA + FC$，$AC$ 为定值，只需 $FA + FC$ 最小。由于 $A,B$ 是抛物线与 $x$ 轴交点，天然关于对称轴 $x=1$ 对称，故 $FA = FB$！' },
      { title: '第三步：应该联想到哪些定理或性质？', content: '由“两点之间线段最短”，$FA + FC = FB + FC \\ge BC$，当 $F$ 为直线 $BC$ 与对称轴 $x=1$ 的交点时取最小值，代入 $y = x - 3$ 得 $F(1, -2)$！' },
      { title: '第四步：第 (3) 问为什么需要添加辅助线？', content: '直接用勾股或三角函数去分别算点 $P$ 和点 $D$ 到斜直线 $BC$ 的距离非常麻烦；我们需要把“斜垂线段之比”转化为“竖直铅垂线段之比”！' },
      { title: '第五步：辅助线应该如何构造？', content: '过点 $P$ 作 $PM \\perp BC$ 于 $M$，过点 $D$ 作 $DN \\perp BC$ 于 $N$（把距离画出来，观察它们与已有铅垂线 $PDE$ 的关系）。' },
      { title: '第六步：构造辅助线后能够得到什么新关系？', content: '在 $\\triangle PME$ 和 $\\triangle DNE$ 中，$\\angle PME = \\angle DNE = 90^\\circ$，且 $\\angle PEM = \\angle DEN$（对顶角），所以 $\\triangle PME \\sim \\triangle DNE$！因此 $\\frac{PM}{DN} = \\frac{PE}{DE}$！距离比直接化简为铅垂线段长度比！' },
      { title: '第七步：如何完成推导并得到答案？', content: '设 $P(t, t^2-2t-3)$。因 $P$ 在第一象限，必有 $t > 0$ 且 $t^2-2t-3 = (t-3)(t+1) > 0 \\implies t > 3$。此时 $D(t,0), E(t, t-3)$，且 $y_P - y_E = t^2 - 3t = t(t-3) > 0$，$y_E - y_D = t - 3 > 0$。故 $PE = t(t-3), DE = t-3$。由 $PE = 5 DE$ 得 $t(t-3) = 5(t-3)$，因为 $t > 3$，约去 $t-3$ 得 $t = 5$，代入得 $y_P = 12$，故唯一存在点 **$P(5, 12)$**！' }
    ],
    solutions: [
      {
        name: '解法一：铅垂相似转化法（初中几何最简通法）',
        pros: '利用 $\\triangle PME \\sim \\triangle DNE$ 直接把斜距比转为铅垂距比 $\\frac{PE}{DE}=5$，无需任何超纲公式，计算两行出答案。',
        cons: '必须严谨讨论 $P, E, D$ 的上下位置关系，确认第一象限内 $t>3$ 恒有 $y_P > y_E > 0$。',
        steps: [
          '(1) 代入 $C(0,-3)$ 得 $c = -3$；代入 $A(-1,0)$ 得 $1 - b - 3 = 0 \\implies b = -2$。',
          '(2) $y = x^2 - 2x - 3$ 与 $x$ 轴交于 $B(3,0)$，对称轴为 $x=1$，直线 $BC: y = x - 3$。由对称性 $FA=FB$，$FA+FC = FB+FC \\ge BC$，当 $F$ 在 $BC$ 上时最小，故 $F(1,-2)$。',
          '(3) 存在，$P(5,12)$。证明：过 $P$ 作 $PM \\perp BC$ 于 $M$，过 $D$ 作 $DN \\perp BC$ 于 $N$，易证 $\\triangle PME \\sim \\triangle DNE$，$\\therefore \\frac{PM}{DN} = \\frac{PE}{DE}$。设 $P(t, t^2-2t-3)$，因 $P$ 在第一象限，$t > 3$，则 $E(t, t-3), D(t,0)$。$PE = (t^2-2t-3)-(t-3) = t(t-3)$，$DE = t-3$。由 $PE = 5 DE$ 得 $t(t-3) = 5(t-3)$，因 $t>3$ 解得 $t=5$，$y_P = 12$，故 $P(5,12)$。'
        ]
      },
      {
        name: '解法二：等腰直角三角形特殊角法（利用 $BC$ 倾角 $45^\\circ$）',
        pros: '因为 $OB = OC = 3$，直线 $BC$ 与坐标轴成 $45^\\circ$ 角，可直接算出 $PM = \\frac{\\sqrt{2}}{2}PE$、$DN = \\frac{\\sqrt{2}}{2}DE$。',
        cons: '依赖 $OB=OC$ 的特殊性，通用性不如解法一。',
        steps: [
          '因为 $B(3,0), C(0,-3)$，所以 $OB=OC=3$，$\\angle OBC = 45^\\circ$，从而 $\\angle PED = 45^\\circ$。',
          '在等腰直角 $\\triangle PME$ 和 $\\triangle DNE$ 中，$PM = \\frac{\\sqrt{2}}{2}PE$，$DN = \\frac{\\sqrt{2}}{2}DE$，立得 $PM = 5 DN \\iff PE = 5 DE$，以下同解法一解得 $P(5,12)$。'
        ]
      }
    ],
    animSteps: [
      { title: '确定抛物线与直线 $BC$', why: '先用待定系数法求解析式并标出关键点 $A(-1,0), B(3,0), C(0,-3)$ 与对称轴 $x=1$。', relation: '抛物线 $y=x^2-2x-3$，直线 $BC: y=x-3$。', solves: '完成第 (1) 问并搭建坐标系舞台。', formula: 'y = x^2 - 2x - 3,\\quad \\text{直线 } BC:\\ y = x - 3' },
      { title: '第 (2) 问：将军饮马连接 $BC$ 找对称点', why: '$A, B$ 关于对称轴 $x=1$ 对称，连接 $FB$ 等价替换 $FA$。', relation: '$FA + FC = FB + FC \\ge BC$，当 $F$ 为 $BC$ 与 $x=1$ 交点 $(1,-2)$ 时三点共线取最小！', solves: '直观验证第 (2) 问 $F(1,-2)$。', formula: 'FA + FC = FB + FC \\ge BC \\Rightarrow F(1, -2)' },
      { title: '第 (3) 问：作双垂线 $PM \\perp BC, DN \\perp BC$', why: '把动点 $P$ 与 $D$ 到斜直线 $BC$ 的距离可视化，寻找相似关系。', relation: '$\\triangle PME \\sim \\triangle DNE \\implies \\frac{PM}{DN} = \\frac{PE}{DE} = t$（在第一象限 $t>3$ 时）。', solves: '化斜为直！只需拖动 $P$ 观察比值恒等于横坐标 $t$！', formula: '\\frac{PM}{DN} = \\frac{PE}{DE} = \\frac{t(t-3)}{t-3} = t' },
      { title: '锁定 $t = 5$ 得到唯一解 $P(5, 12)$', why: '令比值 $t = 5$，检验 $t = 5 > 3$ 确在第一象限。', relation: '此时 $PM = 5\\sqrt{2}, DN = \\sqrt{2}$，严格满足 5 倍关系！', solves: '完成第 (3) 问，得出唯一坐标 $P(5,12)$。', formula: 't = 5 \\Rightarrow P(5, 12),\\quad PM = 5\\sqrt{2} = 5 \\cdot DN' }
    ],
    invariants: {
      strict: ['对称轴上任意点 $F$ 恒满足 $FA = FB$', '第一象限内任意点 $P(t, y_P)$ 恒满足 $\\frac{d(P,BC)}{d(D,BC)} = \\frac{PE}{DE} = t$'],
      visualCaution: ['第 (3) 问限定了“第一象限”，因此 $t > 3$；虽然在第二象限 $t = -5$ 处也满足 $d(P,BC) = 5 d(D,BC)$，但不在第一象限内，切勿错把 $(-5, 32)$ 写入答案！']
    }
  },
  {
    id: 'q6',
    code: '真题 06',
    year: '2023 云南',
    yearNote: '2023年云南省中考数学第24题',
    number: '第24题',
    score: '8分',
    title: '含参函数恒过定点与“整点”分离常数分类探究',
    category: '二次函数',
    difficulty: 4,
    tags: ['2023云南', '含参函数', '分类讨论', '判别式完全平方式', '恒过定点', '整点问题', '分离常数法'],
    methods: ['m14', 'm15'],
    auxIds: ['aux10'],
    modelIds: ['mod6'],
    originalText: `数和形是数学研究客观物体的两个方面，数（代数）侧重研究物体数量方面，具有精确性，形（几何）侧重研究物体形的方面，具有直观性……在平面直角坐标系中，若点的横坐标、纵坐标都为整数，则称这样的点为整点。设函数 $y = (4a+2)x^2 + (9-6a)x - 4a + 4$（实数 $a$ 为常数）的图象为图象 $T$。`,
    subQuestions: [
      '(1) 求证：无论 $a$ 取什么实数，图象 $T$ 与 $x$ 轴总有公共点；',
      '(2) 是否存在整数 $a$，使图象 $T$ 与 $x$ 轴的公共点中有整点？若存在，求所有整数 $a$ 的值；若不存在，请说明理由。'
    ],
    analysis: {
      givens: [
        '整点定义：横、纵坐标都为整数的点',
        '函数 $y = (4a+2)x^2 + (9-6a)x - 4a + 4$（$a$ 为实数，未声明是二次函数！）'
      ],
      targets: [
        '(1) 证明无论 $a \\in \\mathbb{R}$，图象 $T$ 与 $x$ 轴总有公共点',
        '(2) 求使与 $x$ 轴公共点中有整点的所有整数 $a$（答案：$a = -2, -1, 0, 1$）'
      ],
      knowledgePoints: ['一次函数与二次函数的分类讨论', '一元二次方程根的判别式 $\\Delta$', '十字相乘法 / 含参因式分解', '含参函数恒过定点思想', '分式分离常数法与整数整除（约数分析）'],
      problemType: '含参函数分类讨论 + 整数解（数论结合）压轴题',
      coreAbilities: ['警惕“函数”二字暗藏的二次项系数 $4a+2=0$ 陷阱', '用参数分离或判别式配方洞察隐含定点 $(-\\frac{1}{2},0)$', '利用分离常数法 $2 - \\frac{6}{2a+1}$ 及“$2a+1$ 必为奇数”精准筛出全部整数解'],
      keyConditions: [
        '“设函数 $y = (4a+2)x^2 + \\dots$”：没有“二次”二字，必须讨论 $4a+2 = 0$ 即 $a = -\\frac{1}{2}$！',
        '判别式 $\\Delta = 100a^2 - 140a + 49 = (10a-7)^2$：完全平方式意味着方程两根都是关于 $a$ 的**有理式**（可因式分解）！',
        '分母 $2a + 1$（$a \\in \\mathbb{Z}$）：只能取 $6$ 的**奇约数** $\\pm 1, \\pm 3$，绝不能把 $\\pm 2, \\pm 6$ 混进去！'
      ]
    },
    thinkingSteps: [
      { title: '第一步：从题目条件中能够得到什么？', content: '审题第一警报：题目说的是“函数 $y = (4a+2)x^2 + (9-6a)x - 4a + 4$”，而不是“二次函数”！因此 $a = -\\frac{1}{2}$ 时图象退化为一次函数直线，必须单独讨论！' },
      { title: '第二步：哪些条件之间存在联系？', content: '图象 $T$ 与 $x$ 轴有公共点 $\\iff$ 方程 $(4a+2)x^2 + (9-6a)x - 4a + 4 = 0$ 有实数解。观察各项含 $a$ 系数：$4x^2 - 6x - 4$，常数部分：$2x^2 + 9x + 4$，两者都能分解出同一个因式 $(2x+1)$！' },
      { title: '第三步：应该联想到哪些定理或性质？', content: '两条路都能通向罗马：① 传统路线：分 $a=-\\frac{1}{2}$ 和 $a\\neq -\\frac{1}{2}$ 讨论，后者算判别式 $\\Delta = (10a-7)^2 \\ge 0$；② 降维路线：按参数 $a$ 分离因式分解 $y = (2x+1)[(2a+1)x + (4-4a)]$，立见无论 $a$ 取何值，恒过定点 $(-\\frac{1}{2}, 0)$！' },
      { title: '第四步：第 (2) 问为何必须求出两根的显式表达式？', content: '要使与 $x$ 轴的交点 $(x, 0)$ 是整点，纵坐标 $0$ 已经是整数，只需横坐标 $x$ 是整数。必须把方程的根完整解出来逐一检验！' },
      { title: '第五步：代数构造（分离常数法）如何操作？', content: '因为 $a$ 是整数，所以 $4a+2 \\neq 0$。由因式分解（或求根公式）得两根 $x_1 = -\\frac{1}{2}$（非整数，舍去）和 $x_2 = \\frac{4a-4}{2a+1}$。分子分母都是一次式，必须做**分离常数**：$x_2 = \\frac{2(2a+1)-6}{2a+1} = 2 - \\frac{6}{2a+1}$！' },
      { title: '第六步：分离常数后得到了什么新关系？', content: '$x_2$ 为整数 $\\iff \\frac{6}{2a+1}$ 为整数 $\\iff 2a+1$ 是 $6$ 的约数！又因为 $a$ 为整数，$2a+1$ 只能是**奇数**，因此 $2a+1 \\in \\{-3, -1, 1, 3\\}$！' },
      { title: '第七步：如何完成推导并得到答案？', content: '分别解 $2a+1 = -3, -1, 1, 3$，得到 $a = -2, -1, 0, 1$（对应整点分别为 $(4,0), (8,0), (-4,0), (0,0)$）。共 4 个整数 $a$，全部精确无漏！' }
    ],
    solutions: [
      {
        name: '解法一：参数分离 + 因式分解恒过定点法（最强神技）',
        pros: '第 (1) 问完全避开繁琐展开，一步看出恒过定点 $(-\\frac{1}{2},0)$，同时直接为第 (2) 问准备好两个根！',
        cons: '考场书写第 (1) 问时，也可补上“当 $x=-\\frac{1}{2}$ 时，恒有 $y=0$”，简短又严密。',
        steps: [
          '(1) 整理得 $y = a(4x^2 - 6x - 4) + (2x^2 + 9x + 4) = 2a(2x+1)(x-2) + (2x+1)(x+4) = (2x+1)[(2a+1)x + 4 - 4a]$。当 $x = -\\frac{1}{2}$ 时，无论 $a$ 取何实数，恒有 $y = 0$。$\\therefore$ 图象 $T$ 恒过定点 $(-\\frac{1}{2}, 0)$，即无论 $a$ 取何实数，图象 $T$ 与 $x$ 轴总有公共点。',
          '(2) 存在。$\\because a$ 是整数，$\\therefore 2a+1 \\neq 0$。令 $y = 0$ 得 $x_1 = -\\frac{1}{2}$（非整数），$x_2 = \\frac{4a-4}{2a+1} = 2 - \\frac{6}{2a+1}$。要使 $x_2$ 为整数，则 $2a+1$ 必为 $6$ 的奇约数，即 $2a+1 \\in \\{\\pm 1, \\pm 3\\}$，解得 $a = -2, -1, 0, 1$。'
        ]
      },
      {
        name: '解法二：分类讨论 + 判别式完全平方式法（课标经典通法）',
        pros: '无需灵光一现做十字相乘，完全按部就班，符合阅卷标准给分点。',
        cons: '展开 $\\Delta$ 时计算容易出错，且千万不能忘记讨论 $4a+2=0$！',
        steps: [
          '(1) ① 当 $4a+2=0$ 即 $a=-\\frac{1}{2}$ 时，$y = 12x + 6$，与 $x$ 轴交于 $(-\\frac{1}{2}, 0)$；② 当 $4a+2 \\neq 0$ 时，函数为二次函数，$\\Delta = (9-6a)^2 - 4(4a+2)(-4a+4) = 100a^2 - 140a + 49 = (10a-7)^2 \\ge 0$，故与 $x$ 轴总有公共点。综上，无论 $a$ 取何实数，总有公共点。',
          '(2) 由求根公式 $x = \\frac{6a-9 \\pm (10a-7)}{2(4a+2)}$，解得 $x_1 = -\\frac{1}{2}$，$x_2 = \\frac{4a-4}{2a+1} = 2 - \\frac{6}{2a+1}$，后续同解法一得 $a \\in \\{-2,-1,0,1\\}$。'
        ]
      }
    ],
    animSteps: [
      { title: '观察含参函数族与恒定锚点', why: '拖动参数 $a$，观察图象 $T$ 在坐标系中的动态演变。', relation: '无论 $a$ 取正、负还是分数，曲线永远精准穿过红色定点 $(-0.5, 0)$！', solves: '从几何直观彻底理解第 (1) 问“恒过定点”。', formula: 'y = (2x+1)[(2a+1)x + 4 - 4a]' },
      { title: '特例警示：$a = -0.5$ 退化为直线', why: '点击定位到 $a = -0.5$，观察二次项系数 $4a+2 = 0$ 时的形态突变！', relation: '抛物线平滑拉直为一次函数直线 $y = 12x + 6$，依然过 $(-0.5, 0)$。', solves: '牢记分类讨论陷阱，绝不漏掉一次函数情形。', formula: 'a = -\\frac{1}{2} \\Rightarrow y = 12x + 6' },
      { title: '分离常数扫描全部整数 $a$ 的整点', why: '另一交点横坐标 $x_2 = 2 - \\frac{6}{2a+1}$，拖动或点击 $a = -2, -1, 0, 1$！', relation: '仅当 $2a+1 \\in \\{-3,-1,1,3\\}$ 时，$x_2$ 恰好落在整数刻度 $4, 8, -4, 0$ 上！', solves: '可视化验证全部 4 个整数解 $a \\in \\{-2, -1, 0, 1\\}$。', formula: 'x_2 = 2 - \\frac{6}{2a+1} \\in \\mathbb{Z} \\iff a \\in \\{-2, -1, 0, 1\\}' }
    ],
    invariants: {
      strict: ['无论 $a$ 取何实数，图象 $T$ 恒过定点 $(-\\frac{1}{2}, 0)$', '判别式 $\\Delta = (10a-7)^2 \\ge 0$ 恒非负（在 $a=0.7$ 时相切于 $(-0.5,0)$）'],
      visualCaution: ['当 $a > -0.5$ 时抛物线开口向上，$a < -0.5$ 时开口向下，$a = -0.5$ 时不是抛物线而是直线！']
    }
  },
  {
    id: 'q7',
    code: '真题 07',
    year: '2023 云南',
    yearNote: '2023年云南省中考数学第23题',
    number: '第23题',
    score: '8分',
    title: '圆的切线证明与平行线（A字相似）面积比转化',
    category: '圆综合',
    difficulty: 4,
    tags: ['2023云南', '圆的切线', '连半径证垂直', 'SAS相似', 'A字形平行相似', '面积比转化'],
    methods: ['m1', 'm2', 'm9'],
    auxIds: ['aux1', 'aux2', 'aux5'],
    modelIds: ['mod1', 'mod8'],
    originalText: `如图，$BC$ 是 $\\odot O$ 的直径，$A$ 是 $\\odot O$ 上异于 $B$、$C$ 的点。$\\odot O$ 外的点 $E$ 在射线 $CB$ 上，直线 $EA$ 与 $CD$ 垂直，垂足为 $D$，且 $DA \\cdot AC = DC \\cdot AB$。设 $\\triangle ABE$ 的面积为 $S_1$，$\\triangle ACD$ 的面积为 $S_2$。`,
    subQuestions: [
      '(1) 判断直线 $EA$ 与 $\\odot O$ 的位置关系，并证明你的结论；',
      '(2) 若 $BC = BE$，$S_2 = m S_1$，求常数 $m$ 的值。'
    ],
    analysis: {
      givens: [
        '$BC$ 是 $\\odot O$ 的直径，$A$ 在 $\\odot O$ 上（异于 $B,C$），$E$ 在射线 $CB$ 上（圆外）',
        '$EA \\perp CD$ 于 $D$，且 $DA \\cdot AC = DC \\cdot AB$',
        '$S_1 = S_{\\triangle ABE}$，$S_2 = S_{\\triangle ACD}$；第 (2) 问补充 $BC = BE$'
      ],
      targets: [
        '(1) 判断并证明直线 $EA$ 与 $\\odot O$ 的位置关系（结论：相切）',
        '(2) 求常数 $m = \\frac{S_2}{S_1}$ 的值（答案：$m = \\frac{2}{3}$）'
      ],
      knowledgePoints: ['直径所对圆周角是直角', '相似三角形判定（SAS）', '切线判定（连半径证垂直）', '双垂直得平行（$OA \\parallel CD$）', '平行线分线段成比例 / A字相似', '等高三角形面积比等于底之比'],
      problemType: '圆的切线综合与面积比例求值压轴题',
      coreAbilities: ['从 $DA \\cdot AC = DC \\cdot AB$ 和双直角识别 $\\triangle ADC \\sim \\triangle BAC$', '由“连半径证垂直”顺势发现 $OA \\parallel CD$ 的连锁反应', '利用桥梁三角形 $\\triangle OAE$ 把 $S_1$ 和 $S_2$ 都转化为 $S_{\\triangle OAE}$ 的几分之几（免算根号！）'],
      keyConditions: [
        '$DA \\cdot AC = DC \\cdot AB$ + $\\angle D = \\angle BAC = 90^\\circ$：立得 $\\triangle ADC \\sim \\triangle BAC$',
        '$OA \\perp ED$ 与 $CD \\perp ED$：立得 $OA \\parallel CD$，直接打通 $CD:OA = CE:OE = 4:3$ 和 $AD:AE = OC:OE = 1:3$！',
        '$BC = BE$（不是 $OB = BE$！）：半径为 $r$ 时，$OB=r, BC=BE=2r, OE=3r, CE=4r$！'
      ]
    },
    thinkingSteps: [
      { title: '第一步：从题目条件中能够得到什么？', content: '$BC$ 为直径 $\\implies \\angle BAC = 90^\\circ$；$EA \\perp CD \\implies \\angle D = 90^\\circ$；乘积式 $DA \\cdot AC = DC \\cdot AB$ 可化为比例 $\\frac{DA}{DC} = \\frac{AB}{AC}$。' },
      { title: '第二步：哪些条件之间存在联系？', content: '比例 $\\frac{DA}{DC} = \\frac{AB}{AC}$ 恰好是两个直角 $\\angle D$ 和 $\\angle BAC$ 的两条直角边之比！' },
      { title: '第三步：应该联想到哪些定理或性质？', content: '立即联想到 SAS 相似：$\\triangle ADC \\sim \\triangle BAC$，从而得对应角 $\\angle DAC = \\angle ABC$！' },
      { title: '第四步：为什么需要添加辅助线？', content: '要证直线 $EA$ 与 $\\odot O$ 相切，切点 $A$ 已知在圆上，标准动作就是**“连半径，证垂直”**！' },
      { title: '第五步：辅助线应该如何构造？', content: '连接半径 **$OA$**！只要证出 $\\angle OAD = 90^\\circ$ 即可。' },
      { title: '第六步：构造辅助线后能够得到什么新关系？', content: '① 由 $OA = OC$ 得 $\\angle OAC = \\angle ACB$，于是 $\\angle OAD = \\angle OAC + \\angle DAC = \\angle ACB + \\angle ABC = 90^\\circ$，秒证相切！② **巨大红利**：因为 $OA \\perp ED$ 且 $CD \\perp ED$，自动收获 **$OA \\parallel CD$**！' },
      { title: '第七步：如何完成第 (2) 问推导并得到答案？', content: '设半径为 $r$，由 $BC = BE = 2r$ 得 $OE = 3r, CE = 4r$。选 $\\triangle OAE$ 作为面积桥梁：① $\\triangle ABE$ 与 $\\triangle OAE$ 同高，故 $S_1 = \\frac{BE}{OE} S_{\\triangle OAE} = \\frac{2}{3} S_{\\triangle OAE}$；② 由 $OA \\parallel CD$ 得 $\\frac{CD}{OA} = \\frac{CE}{OE} = \\frac{4}{3}$ 且 $\\frac{AD}{AE} = \\frac{OC}{OE} = \\frac{1}{3}$，故 $S_2 = \\frac{1}{2} AD \\cdot CD = \\frac{1}{3} \\times \\frac{4}{3} \\cdot \\left(\\frac{1}{2} AE \\cdot OA\\right) = \\frac{4}{9} S_{\\triangle OAE}$！两式相除立得 **$m = \\frac{S_2}{S_1} = \\frac{4/9}{2/3} = \\frac{2}{3}$**！' }
    ],
    solutions: [
      {
        name: '解法一：桥梁面积比例法（无需勾股算根号，最快最优雅）',
        pros: '把 $S_1$ 和 $S_2$ 都表示成 $S_{\\triangle OAE}$ 的有理倍数，彻底绕开无理数 $2\\sqrt{2}r$，零计算失误！',
        cons: '需要把 $OA \\parallel CD$ 的两个比例 $\\frac{CD}{OA}=\\frac{4}{3}$ 和 $\\frac{AD}{AE}=\\frac{1}{3}$ 看清楚。',
        steps: [
          '(1) 直线 $EA$ 与 $\\odot O$ 相切。证明：连接 $OA$。$\\because BC$ 是直径，$\\therefore \\angle BAC = 90^\\circ = \\angle D$。又 $\\frac{DA}{DC} = \\frac{AB}{AC}$，$\\therefore \\triangle ADC \\sim \\triangle BAC$，$\\therefore \\angle DAC = \\angle ABC$。$\\because OA = OC$，$\\therefore \\angle OAC = \\angle ACB$。$\\therefore \\angle OAD = \\angle OAC + \\angle DAC = \\angle ACB + \\angle ABC = 90^\\circ$，即 $OA \\perp EA$，故 $EA$ 与 $\\odot O$ 相切。',
          '(2) 设 $\\odot O$ 半径为 $r$，则 $OA=OB=OC=r$，$BC=BE=2r$，$OE=3r$，$CE=4r$。$\\because \\triangle ABE$ 与 $\\triangle OAE$ 同高，$\\therefore S_1 = \\frac{BE}{OE} S_{\\triangle OAE} = \\frac{2}{3} S_{\\triangle OAE}$。$\\because OA \\perp ED, CD \\perp ED$，$\\therefore OA \\parallel CD$，$\\therefore \\frac{CD}{OA} = \\frac{CE}{OE} = \\frac{4}{3}$ 且 $\\frac{AD}{AE} = \\frac{OC}{OE} = \\frac{1}{3}$。$\\therefore S_2 = \\frac{1}{2} AD \\cdot CD = \\frac{1}{3} \\cdot \\frac{4}{3} \\cdot (\\frac{1}{2} AE \\cdot OA) = \\frac{4}{9} S_{\\triangle OAE}$。$\\therefore m = \\frac{S_2}{S_1} = \\frac{4/9}{2/3} = \\frac{2}{3}$。'
        ]
      },
      {
        name: '解法二：设半径 $r$ 勾股实算法（直观扎实）',
        pros: '每条线段长度明明白白算出来，心理踏实。',
        cons: '需要计算含 $\\sqrt{2}$ 的根式运算。',
        steps: [
          '在 $\\text{Rt}\\triangle OAE$ 中，$OA=r, OE=3r \\implies AE = \\sqrt{(3r)^2 - r^2} = 2\\sqrt{2}r$，故 $S_{\\triangle OAE} = \\sqrt{2}r^2$，$S_1 = \\frac{2}{3}\\sqrt{2}r^2$。',
          '由 $\\triangle OAE \\sim \\triangle CDE$ 得 $CD = \\frac{4}{3}r, ED = \\frac{8\\sqrt{2}}{3}r \\implies AD = \\frac{2\\sqrt{2}}{3}r$，故 $S_2 = \\frac{1}{2} \\cdot \\frac{2\\sqrt{2}}{3}r \\cdot \\frac{4}{3}r = \\frac{4\\sqrt{2}}{9}r^2$。',
          '因此 $m = \\frac{S_2}{S_1} = \\frac{4\\sqrt{2}/9}{2\\sqrt{2}/3} = \\frac{2}{3}$。'
        ]
      }
    ],
    animSteps: [
      { title: '原始图形与 SAS 相似识别', why: '先读出两个直角 $\\angle BAC = \\angle D = 90^\\circ$ 与比例 $\\frac{DA}{DC} = \\frac{AB}{AC}$。', relation: '$\\triangle ADC \\sim \\triangle BAC \\implies \\angle DAC = \\angle ABC$。', solves: '打通角度等量代换的关键一环。', formula: '\\triangle ADC \\sim \\triangle BAC \\Rightarrow \\angle DAC = \\angle ABC' },
      { title: '辅助线：连接半径 $OA$', why: '切点 $A$ 在圆上，遵循“连半径，证垂直”的铁律！', relation: '$\\angle OAD = \\angle OAC + \\angle DAC = \\angle ACB + \\angle ABC = 90^\\circ$，且立刻得到 **$OA \\parallel CD$**！', solves: '证得第 (1) 问相切，同时打开第 (2) 问的平行相似通道。', formula: '\\angle OAD = 90^\\circ \\Rightarrow EA \\text{ 切 } \\odot O,\\quad OA \\parallel CD' },
      { title: '第 (2) 问：锁定 $BE = BC$，启动桥梁面积比', why: '以 $\\triangle OAE$ 为公共桥梁，同时联系左侧 $S_1$ 和右侧 $S_2$。', relation: '$S_1 = \\frac{2}{3} S_{\\triangle OAE}$，且由 $OA \\parallel CD$ 得 $S_2 = \\frac{1}{3} \\times \\frac{4}{3} S_{\\triangle OAE} = \\frac{4}{9} S_{\\triangle OAE}$。', solves: '免算根号直接得出 $m = \\frac{2}{3}$！', formula: 'm = \\frac{S_2}{S_1} = \\frac{\\frac{4}{9} S_{\\triangle OAE}}{\\frac{2}{3} S_{\\triangle OAE}} = \\frac{2}{3}' }
    ],
    invariants: {
      strict: ['无论点 $E$ 在射线 $CB$ 上如何移动，$OA \\perp EA$ 与 $OA \\parallel CD$ 严格恒成立', '比值 $m = \\frac{S_2}{S_1}$ 满足一般公式 $m = \\frac{OC \\cdot CE}{BE \\cdot OE} = \\frac{r(BE+2r)}{BE(BE+r)}$'],
      visualCaution: ['只有当 $BE = BC = 2r$ 时，$m$ 才等于 $\\frac{2}{3}$！拖动点 $E$ 可见 $m$ 随 $BE/BC$ 变化，千万注意审题区分 $BE=BC$ 与 $BE=OB$！']
    }
  },
  {
    id: 'q8',
    code: '真题 08',
    year: '2025 云南',
    yearNote: '2025年云南省中考数学第27题',
    number: '第27题',
    score: '12分',
    title: '圆内接五边形：弦切角逆定理与角平分线双相似恒等式',
    category: '圆综合',
    difficulty: 5,
    tags: ['2025云南', '圆内接五边形', '弦切角逆定理', '构造直径', '角平分线模型', '双相似拆拼', '等弧对等弦'],
    methods: ['m1', 'm5', 'm6'],
    auxIds: ['aux1', 'aux11'],
    modelIds: ['mod1', 'mod2'],
    originalText: `如图，$\\odot O$ 是五边形 $ABCDE$ 的外接圆，$BD$ 是 $\\odot O$ 的直径。连接 $AC$，$BE$，$CE$，$\\angle AEC = \\angle ACF$。`,
    subQuestions: [
      '(1) 若 $CE = CB$，且 $\\angle CBE = 60^\\circ$，求 $\\angle BCE$ 的度数；',
      '(2) 求证：直线 $CF$ 是 $\\odot O$ 的切线；',
      '(3) 探究，发现与证明：已知 $AC$ 平分 $\\angle BAE$，是否存在常数 $a, b$，使等式 $AC^2 = a BC \\cdot CE + b AB \\cdot AE$ 成立？若存在，请直接写出一个 $a$ 的值和一个 $b$ 的值，并证明你写出的 $a$ 的值和 $b$ 的值，使等式 $AC^2 = a BC \\cdot CE + b AB \\cdot AE$ 成立；若不存在，请说明理由。'
    ],
    analysis: {
      givens: [
        '$\\odot O$ 是五边形 $ABCDE$ 的外接圆，$BD$ 是直径',
        '连接 $AC, BE, CE$，已知 $\\angle AEC = \\angle ACF$',
        '第 (3) 问补充：$AC$ 平分 $\\angle BAE$'
      ],
      targets: [
        '(1) 求 $\\angle BCE$（答案：$60^\\circ$）',
        '(2) 证明直线 $CF$ 是 $\\odot O$ 的切线',
        '(3) 探究并证明存在常数 $a=1, b=1$ 使 $AC^2 = BC \\cdot CE + AB \\cdot AE$'
      ],
      knowledgePoints: ['等边三角形判定', '弦切角逆定理（作直径证切线）', '圆周角定理（同弧所对圆周角相等）', '等圆周角对等弧对等弦', '两组相似三角形（A/反A与子母相似）', '线段拆拼恒等式 $AC = AK + KC$'],
      problemType: '圆内接多边形压轴探究题（经典欧拉角平分线圆幂恒等式）',
      coreAbilities: ['将“弦切角条件 $\\angle AEC = \\angle ACF$”通过作过切点的直径转化为直角', '将 $AC^2$ 拆解为 $AC \\cdot AK + AC \\cdot KC$ 的逆向构造思维', '在复杂圆内接多边形中精准提取 $\\triangle ABC \\sim \\triangle AKE$ 与 $\\triangle KBC \\sim \\triangle BAC$ 两对相似三角形'],
      keyConditions: [
        '$\\angle AEC = \\angle ACF$：标准弦切角逆定理结构，过切点 $C$ 作直径 $CG$ 连 $AG$ 即可无死角证切线！',
        '$AC$ 平分 $\\angle BAE$：在圆中立即推得 $\\overset{\\frown}{BC} = \\overset{\\frown}{EC} \\implies BC = CE$，于是 $BC \\cdot CE = BC^2$！',
        '等式目标 $AC^2 = BC^2 + AB \\cdot AE$：把左边的 $AC^2$ 按交点 $K$（$AC$ 与 $BE$ 交点）拆成 $AC \\cdot KC + AC \\cdot AK$，瞬间对接两组相似！'
      ]
    },
    thinkingSteps: [
      { title: '第一步：从题目条件中能够得到什么？', content: '第 (1) 问：$CE=CB$ 且 $\\angle CBE = 60^\\circ \\implies \\triangle BCE$ 是等边三角形 $\\implies \\angle BCE = 60^\\circ$。第 (3) 问：$AC$ 平分 $\\angle BAE \\implies \\angle BAC = \\angle EAC \\implies \\overset{\\frown}{BC} = \\overset{\\frown}{EC} \\implies BC = CE$！' },
      { title: '第二步：哪些条件之间存在联系？', content: '第 (2) 问已知 $\\angle AEC = \\angle ACF$，而 $\\angle AEC$ 是弧 $\\overset{\\frown}{ABC}$ 所对的圆周角；如果把 $\\angle AEC$ 转移到一个含直径的直角三角形中，就能凑出 $90^\\circ$！' },
      { title: '第三步：应该联想到哪些定理或性质？', content: '第 (2) 问联想“作过切点 $C$ 的直径 $CG$，连 $AG$”利用同弧圆周角转移角度；第 (3) 问看到 $AC^2 = a BC^2 + b AB \\cdot AE$，立刻联想到“利用交点 $K$ 把 $AC^2$ 拆成 $AC \\cdot AK + AC \\cdot KC$，分别用两组相似去配对”！' },
      { title: '第四步：为什么需要添加辅助线（或标注交点）？', content: '第 (2) 问原图没有过点 $C$ 的半径或直径，无法直接表示 $\\angle OCF$；第 (3) 问 $AC$ 与 $BE$ 本就相交，只需标出交点 $K$（无需新画线！）即可拆分线段 $AC = AK + KC$！' },
      { title: '第五步：辅助线应该如何构造？', content: '第 (2) 问：**连接 $CO$ 并延长交 $\\odot O$ 于点 $G$，连接 $AG$**（也可连 $OA, OC$ 用圆心角法）。第 (3) 问：设线段 $AC$ 与 $BE$ 相交于点 $K$。' },
      { title: '第六步：构造后能够得到什么新关系？', content: '① 第 (2) 问：$CG$ 是直径 $\\implies \\angle CAG = 90^\\circ \\implies \\angle ACG + \\angle AGC = 90^\\circ$；同弧圆周角 $\\angle AGC = \\angle AEC = \\angle ACF$，故 $\\angle ACG + \\angle ACF = 90^\\circ \\implies CG \\perp CF$！② 第 (3) 问：看 $\\triangle ABC$ 与 $\\triangle AKE$，有 $\\angle BAC = \\angle KAE$ 及同弧圆周角 $\\angle ACB = \\angle AEK \\implies \\triangle ABC \\sim \\triangle AKE \\implies AB \\cdot AE = AC \\cdot AK$！' },
      { title: '第七步：如何完成推导并得到答案？', content: '再看 $\\triangle KBC$ 与 $\\triangle BAC$：公共角 $\\angle BCK = \\angle ACB$，且 $\\angle KBC = \\angle EBC = \\angle EAC = \\angle BAC$，故 $\\triangle KBC \\sim \\triangle BAC \\implies BC^2 = AC \\cdot KC$！因为 $BC = CE$，所以 $BC \\cdot CE = BC^2 = AC \\cdot KC$。两式相加：$BC \\cdot CE + AB \\cdot AE = AC \\cdot KC + AC \\cdot AK = AC(KC + AK) = AC^2$！因此 **$a = 1, b = 1$**！' }
    ],
    solutions: [
      {
        name: '解法一：作直径 $CG$ 证切线 + 双相似拆拼 $AC = AK + KC$（教科书级完美证法）',
        pros: '第 (2) 问适用圆周任意位置无死角；第 (3) 问不需额外添线，仅标出交点 $K$，两次 AA 相似直接相加，堪称初中圆相似巅峰。',
        cons: '需要找准 $\\triangle ABC \\sim \\triangle AKE$ 的对应顶点顺序（$B \\leftrightarrow K, C \\leftrightarrow E$）。',
        steps: [
          '(1) $\\because CE = CB, \\angle CBE = 60^\\circ$，$\\therefore \\triangle BCE$ 是等边三角形，$\\therefore \\angle BCE = 60^\\circ$。',
          '(2) 作直径 $CG$，连接 $AG$。$\\because CG$ 是直径，$\\therefore \\angle CAG = 90^\\circ$，$\\therefore \\angle ACG + \\angle AGC = 90^\\circ$。$\\because \\angle AGC$ 与 $\\angle AEC$ 同对弧 $\\overset{\\frown}{ABC}$，$\\therefore \\angle AGC = \\angle AEC = \\angle ACF$。$\\therefore \\angle GCF = \\angle ACG + \\angle ACF = 90^\\circ$，即 $OC \\perp CF$，故直线 $CF$ 是 $\\odot O$ 的切线。',
          '(3) 存在，$a = 1, b = 1$。证明：设 $AC$ 与 $BE$ 交于点 $K$。$\\because AC$ 平分 $\\angle BAE$，$\\therefore \\angle BAC = \\angle EAC$，$\\therefore \\overset{\\frown}{BC} = \\overset{\\frown}{EC}$，$\\therefore BC = CE$。在 $\\triangle ABC$ 与 $\\triangle AKE$ 中，$\\angle BAC = \\angle KAE$，$\\angle ACB = \\angle AEK$（同弧 $\\overset{\\frown}{AB}$ 所对圆周角），$\\therefore \\triangle ABC \\sim \\triangle AKE$，$\\therefore \\frac{AB}{AK} = \\frac{AC}{AE} \\implies AB \\cdot AE = AC \\cdot AK$。在 $\\triangle KBC$ 与 $\\triangle BAC$ 中，$\\angle BCK = \\angle ACB$，$\\angle KBC = \\angle EBC = \\angle EAC = \\angle BAC$，$\\therefore \\triangle KBC \\sim \\triangle BAC$，$\\therefore \\frac{CK}{CB} = \\frac{CB}{CA} \\implies BC^2 = AC \\cdot CK$，即 $BC \\cdot CE = AC \\cdot CK$。两式相加得 $BC \\cdot CE + AB \\cdot AE = AC(CK + AK) = AC^2$，故 $a=1, b=1$。'
        ]
      },
      {
        name: '解法二：连 $OA, OC$ 圆心角法（第2问备选）',
        pros: '当点 $O$ 在弦 $AC$ 与点 $E$ 同侧（弧 $\\overset{\\frown}{ABC}$ 为劣弧）时非常简短。',
        cons: '若点 $A$ 位置使 $\\overset{\\frown}{ABC}$ 变为优弧或半圆，需要分类说明，不如作直径 $CG$ 通用。',
        steps: [
          '连接 $OA, OC$。当 $\\overset{\\frown}{ABC}$ 为劣弧时，圆周角 $\\angle AEC = \\frac{1}{2}\\angle AOC$。',
          '在等腰 $\\triangle OAC$ 中，$\\angle OCA = 90^\\circ - \\frac{1}{2}\\angle AOC = 90^\\circ - \\angle AEC$。',
          '故 $\\angle OCF = \\angle OCA + \\angle ACF = (90^\\circ - \\angle AEC) + \\angle AEC = 90^\\circ$，得证。'
        ]
      }
    ],
    animSteps: [
      { title: '原始图形（圆内接五边形 $ABCDE$）', why: '明确 $BD$ 为直径、$\\angle AEC = \\angle ACF$；拖动圆上点 $A$ 或 $E$（保持 $AC$ 平分 $\\angle BAE$）。', relation: '角平分线条件在圆中自动保证 $BC = CE$。', solves: '搭建动态探究环境。', formula: '\\angle BAC = \\angle EAC \\Rightarrow \\overset{\\frown}{BC} = \\overset{\\frown}{EC} \\Rightarrow BC = CE' },
      { title: '第 (2) 问辅助线：作直径 $CG$，连接 $AG$', why: '利用直径所对圆周角 $90^\\circ$，把弦切角条件 $\\angle ACF = \\angle AEC$ 转移到直角三角形 $\\triangle ACG$ 中。', relation: '$\\angle AGC = \\angle AEC = \\angle ACF$，与 $\\angle ACG$ 互余，直接得 $\\angle GCF = 90^\\circ$！', solves: '无死角证明直线 $CF$ 是 $\\odot O$ 的切线。', formula: '\\angle ACG + \\angle ACF = \\angle ACG + \\angle AGC = 90^\\circ' },
      { title: '第 (3) 问①：标出交点 $K$，亮显 $\\triangle ABC \\sim \\triangle AKE$', why: '把目标 $AC^2$ 拆为 $AC \\cdot AK + AC \\cdot KC$，先用第一组相似把 $AB \\cdot AE$ 换成 $AC \\cdot AK$。', relation: '$\\angle BAC = \\angle KAE,\\ \\angle ACB = \\angle AEK \\implies \\triangle ABC \\sim \\triangle AKE$。', solves: '获得核心等式①：$AB \\cdot AE = AC \\cdot AK$。', formula: '\\triangle ABC \\sim \\triangle AKE \\Rightarrow AB \\cdot AE = AC \\cdot AK' },
      { title: '第 (3) 问②：亮显子母相似 $\\triangle KBC \\sim \\triangle BAC$ 并相加', why: '再用第二组相似把 $BC \\cdot CE = BC^2$ 换成 $AC \\cdot CK$。', relation: '两式相加：$BC \\cdot CE + AB \\cdot AE = AC(CK + AK) = AC^2$！', solves: '严格证得 $a = 1, b = 1$，拖动点 $A, E$ 恒成立！', formula: 'BC \\cdot CE + AB \\cdot AE = AC(CK + AK) = AC^2' }
    ],
    invariants: {
      strict: ['$OC \\perp CF$（直线 $CF$ 恒为切线）', '当 $AC$ 平分 $\\angle BAE$ 时，恒有 $BC = CE$', '$AC^2 = BC \\cdot CE + AB \\cdot AE$（差值恒为 $0.000$，不随点 $A, E$ 位置改变）'],
      visualCaution: ['第 (3) 问恒等式严重依赖前提“$AC$ 平分 $\\angle BAE$”；若取消角平分线条件，$BC \\neq CE$，该恒等式不再成立。']
    }
  },
  {
    id: 'q9',
    code: '真题 09',
    year: '2026 云南',
    yearNote: '2026年云南省中考数学第27题',
    number: '第27题',
    score: '12分',
    title: '圆的切割线逆定理、中位线双切线与双全等面积大小比较',
    category: '圆综合',
    difficulty: 5,
    tags: ['2026云南', '圆的切线', '切割线逆定理', '斜边中线', '中位线', '双切线模型', 'AAS+HL双全等', '面积比较'],
    methods: ['m1', 'm2', 'm7', 'm8'],
    auxIds: ['aux1', 'aux2', 'aux6'],
    modelIds: ['mod1', 'mod3', 'mod8'],
    originalText: `如图，$\\odot O$ 是 $\\triangle ABC$ 的外接圆，$AB$ 是 $\\odot O$ 的直径，点 $P$ 在 $BA$ 的延长线上，且 $PC^2 = PA \\cdot PB$。点 $E$ 在 $AC$ 的延长线上，线段 $BE$ 的中点 $M$ 与点 $C$、点 $P$ 在同一条直线上。线段 $OM$ 与 $\\odot O$ 相交于点 $D$，与线段 $BC$ 相交于点 $N$。$DH \\perp AB$ 于点 $H$，线段 $DH$ 与线段 $BC$ 相交于点 $F$，连接 $OF$。记 $\\triangle OFD$ 的面积为 $S_1$，$\\triangle OFH$ 的面积为 $S_2$。`,
    subQuestions: [
      '(1) 求证：直线 $PC$ 是 $\\odot O$ 的切线；',
      '(2) 若 $AB = 2\\sqrt{21}$，$BE = 6\\sqrt{6}$，求线段 $PA$ 的长；',
      '(3) 观察，探究，发现与证明：以下三个结论：$S_1 < S_2$，$S_1 = S_2$，$S_1 > S_2$，你认为哪个正确？请证明你认为正确的那个结论。'
    ],
    analysis: {
      givens: [
        '$AB$ 是 $\\odot O$ 直径，$P$ 在 $BA$ 延长线上且 $PC^2 = PA \\cdot PB$',
        '$E$ 在 $AC$ 延长线上，$M$ 是 $BE$ 中点且 $P, C, M$ 共线',
        '$OM$ 交 $\\odot O$ 于 $D$，交 $BC$ 于 $N$；$DH \\perp AB$ 于 $H$，交 $BC$ 于 $F$，连接 $OF$',
        '$S_1 = S_{\\triangle OFD}$，$S_2 = S_{\\triangle OFH}$'
      ],
      targets: [
        '(1) 求证：直线 $PC$ 是 $\\odot O$ 的切线',
        '(2) 当 $AB = 2\\sqrt{21}, BE = 6\\sqrt{6}$ 时，求 $PA$（答案：$PA = \\frac{14\\sqrt{21}}{11}$）',
        '(3) 比较 $S_1$ 与 $S_2$ 的大小并证明（结论：$S_1 > S_2$）'
      ],
      knowledgePoints: ['母子相似（切割线逆定理）', '切线判定（连半径证垂直）', '直角三角形斜边中线性质', '三角形中位线定理', '全等三角形（SSS / AAS / HL）', '同高（或等高）三角形面积比较'],
      problemType: '圆与三角形综合压轴题（全等链式推理巅峰）',
      coreAbilities: ['从“$M$ 是 $\\text{Rt}\\triangle BCE$ 斜边中点”连锁推出 $BM=MC$、$OM \\perp BC$、$BM \\perp AB$ 三大黄金结论', '利用 $\\triangle PCO \\sim \\triangle PBM$ 与 $PC^2=PA\\cdot PB$ 巧妙消去 $PC$ 直接算 $PA:PB$', '在复杂图形中发现隐藏的双全等：$\\triangle ONB \\cong \\triangle OHD$ (AAS) 与 $\\text{Rt}\\triangle ONF \\cong \\text{Rt}\\triangle OHF$ (HL)！'],
      keyConditions: [
        '$PC^2 = PA \\cdot PB$：立得 $\\triangle PAC \\sim \\triangle PCB \\implies \\angle PCA = \\angle PBC$',
        '中点 $M$ 的三重身份：① $\\text{Rt}\\triangle BCE$ 斜边中点 $\\implies MB = MC$；② 与中点 $O$ 连成中位线 $OM \\parallel AE \\implies OM \\perp BC$；③ $\\triangle OBM \\cong \\triangle OCM \\implies BM \\perp AB$！',
        '$OM \\perp BC$ 于 $N$ 与 $DH \\perp AB$ 于 $H$：赋予点 $F$ 两条互相垂直的高 $FN \\perp OD$ 和 $FH \\perp OH$，双全等立得 $FN = FH$！'
      ]
    },
    thinkingSteps: [
      { title: '第一步：从题目条件中能够得到什么？', content: '① $AB$ 是直径 $\\implies \\angle ACB = 90^\\circ \\implies \\angle BCE = 90^\\circ$；② $PC^2 = PA \\cdot PB$ 与公共角 $\\angle P$ $\\implies \\triangle PAC \\sim \\triangle PCB \\implies \\angle PCA = \\angle PBC$。' },
      { title: '第二步：哪些条件之间存在联系？', content: '连接半径 $OC$ 后，$\\angle OCA = \\angle OAC = \\angle BAC$，与 $\\angle PCA = \\angle ABC$ 相加正好等于 $90^\\circ$，秒证第 (1) 问！接着看点 $M$：它是 $\\text{Rt}\\triangle BCE$ 斜边 $BE$ 的中点，而 $O$ 是 $AB$ 的中点！' },
      { title: '第三步：应该联想到哪些定理或性质？', content: '双中点立即触发两大定理：① **斜边中线定理**：$MC = MB = \\frac{1}{2} BE = 3\\sqrt{6}$；② **中位线定理**：$OM \\parallel AE$，因 $AE \\perp BC$，立刻推得 **$OM \\perp BC$（即 $\\angle ONB = 90^\\circ$）**！' },
      { title: '第四步：第 (2) 问如何利用已知线段求 $PA$？', content: '由 $OC=OB, MC=MB, OM=OM$ 得 $\\triangle OCM \\cong \\triangle OBM\\ (\\text{SSS}) \\implies \\angle OBM = \\angle OCM = 90^\\circ$！这就造出了超级好用的直角相似：$\\text{Rt}\\triangle PCO \\sim \\text{Rt}\\triangle PBM$！' },
      { title: '第五步：如何避开复杂方程秒算 $PA$？', content: '由 $\\triangle PCO \\sim \\triangle PBM$ 得 $\\frac{PC}{PB} = \\frac{OC}{BM} = \\frac{\\sqrt{21}}{3\\sqrt{6}}$，两边平方得 $\\frac{PC^2}{PB^2} = \\frac{21}{54} = \\frac{7}{18}$。把题设 $PC^2 = PA \\cdot PB$ 代入，瞬间消掉 $PC$：$\\frac{PA}{PB} = \\frac{7}{18}$！由 $AB = PB - PA$ 得 $PA = \\frac{7}{11} AB = \\frac{14\\sqrt{21}}{11}$！' },
      { title: '第六步：第 (3) 问比较 $S_1$ 与 $S_2$ 的神级突破口是什么？', content: '看 $\\triangle OFD$ 和 $\\triangle OFH$：刚才已经证出 $OM \\perp BC$ 于 $N$，即 **$FN \\perp OD$**，所以 $FN$ 就是 $\\triangle OFD$ 以 $OD$ 为底的高！而 $FH \\perp OH$，所以 $FH$ 就是 $\\triangle OFH$ 以 $OH$ 为底的高！于是只需比较 $FN$ 与 $FH$！' },
      { title: '第七步：双全等锁喉完成终极证明！', content: '① 在 $\\triangle ONB$ 和 $\\triangle OHD$ 中，$\\angle ONB = \\angle OHD = 90^\\circ$，公共角 $\\angle NOB = \\angle HOD$，半径 $OB = OD$，故 **$\\triangle ONB \\cong \\triangle OHD\\ (\\text{AAS}) \\implies ON = OH$**！② 在 $\\text{Rt}\\triangle ONF$ 和 $\\text{Rt}\\triangle OHF$ 中，$ON = OH, OF = OF$，故 **$\\text{Rt}\\triangle ONF \\cong \\text{Rt}\\triangle OHF\\ (\\text{HL}) \\implies FN = FH$**（顺带证出 $OF$ 是 $\\angle HOD$ 角平分线）！③ 因为 $S_1 = \\frac{1}{2} OD \\cdot FN$，$S_2 = \\frac{1}{2} OH \\cdot FH$，而在 $\\text{Rt}\\triangle OHD$ 中斜边 $OD >$ 直角边 $OH$，因此必有 **$S_1 > S_2$**！' }
    ],
    solutions: [
      {
        name: '解法一：AAS + HL 双全等面积公式比较法（教科书巅峰艺术品）',
        pros: '无需添加任何额外辅助线（除第1问连 $OC$），两步全等直接证明 $FN=FH$，再用“斜边大于直角边 $OD>OH$”一剑封喉！',
        cons: '需要敏锐注意到 $OM \\perp BC$ 蕴含着 $FN \\perp OD$，且 $FN$ 恰为 $\\triangle OFD$ 的高。',
        steps: [
          '(1) 连接 $OC$。$\\because PC^2 = PA \\cdot PB$ 且 $\\angle P = \\angle P$，$\\therefore \\triangle PAC \\sim \\triangle PCB$，$\\therefore \\angle PCA = \\angle ABC$。$\\because AB$ 为直径，$\\therefore \\angle ACB = 90^\\circ$，$\\therefore \\angle BAC + \\angle ABC = 90^\\circ$。$\\because OA = OC$，$\\therefore \\angle OCA = \\angle BAC$，$\\therefore \\angle OCP = \\angle OCA + \\angle PCA = 90^\\circ$，故 $PC$ 是 $\\odot O$ 的切线。',
          '(2) $\\because \\angle BCE = 90^\\circ$，$M$ 为 $BE$ 中点，$\\therefore MC = MB = \\frac{1}{2}BE = 3\\sqrt{6}$。又 $OC = OB = \\frac{1}{2}AB = \\sqrt{21}$，$OM = OM$，$\\therefore \\triangle OCM \\cong \\triangle OBM\\ (\\text{SSS})$，$\\therefore \\angle OBM = \\angle OCM = 90^\\circ$。$\\therefore \\triangle PCO \\sim \\triangle PBM$，$\\therefore \\frac{PC}{PB} = \\frac{OC}{BM} = \\frac{\\sqrt{21}}{3\\sqrt{6}}$。平方并代入 $PC^2 = PA \\cdot PB$ 得 $\\frac{PA}{PB} = \\frac{21}{54} = \\frac{7}{18}$。$\\because PB = PA + AB$，$\\therefore \\frac{PA}{AB} = \\frac{7}{11}$，$\\therefore PA = \\frac{7}{11} \\times 2\\sqrt{21} = \\frac{14\\sqrt{21}}{11}$。',
          '(3) **$S_1 > S_2$** 正确。证明：$\\because O, M$ 分别为 $AB, BE$ 中点，$\\therefore OM \\parallel AE$。$\\because \\angle ACB = 90^\\circ$，$\\therefore AE \\perp BC$，$\\therefore OM \\perp BC$，即 $\\angle ONB = 90^\\circ$。在 $\\triangle ONB$ 与 $\\triangle OHD$ 中，$\\angle ONB = \\angle OHD = 90^\\circ$，$\\angle BON = \\angle DOH$，$OB = OD$，$\\therefore \\triangle ONB \\cong \\triangle OHD\\ (\\text{AAS})$，$\\therefore ON = OH$。在 $\\text{Rt}\\triangle ONF$ 与 $\\text{Rt}\\triangle OHF$ 中，$ON = OH, OF = OF$，$\\therefore \\text{Rt}\\triangle ONF \\cong \\text{Rt}\\triangle OHF\\ (\\text{HL})$，$\\therefore FN = FH$。$\\because S_1 = \\frac{1}{2} OD \\cdot FN$，$S_2 = \\frac{1}{2} OH \\cdot FH$，而在 $\\text{Rt}\\triangle OHD$ 中斜边 $OD > OH$，$\\therefore S_1 > S_2$。（注：也可在 $\\text{Rt}\\triangle FND$ 中由斜边 $DF > FN = FH$，再结合 $\\triangle OFD$ 与 $\\triangle OFH$ 同高 $OH$ 得 $S_1 > S_2$！）'
        ]
      },
      {
        name: '解法二：三角函数定量解析法（考场验算利器）',
        pros: '定量算出精确比值 $\\frac{S_2}{S_1} = \\frac{FH}{DF} = \\cos\\theta < 1$，直观清晰。',
        cons: '需要引入锐角 $\\theta$ 及三角恒等变形，书写不如双全等纯几何精炼。',
        steps: [
          '设 $\\angle BOD = \\theta \\in (0^\\circ, 90^\\circ)$，半径为 $R$，则 $OH = R\\cos\\theta, DH = R\\sin\\theta$。',
          '因 $OM$ 垂直平分 $BC$，故 $\\angle HBF = 90^\\circ - \\theta$，在 $\\text{Rt}\\triangle BHF$ 中 $BH = R(1-\\cos\\theta)$，$FH = BH\\cdot\\cot\\theta = R(1-\\cos\\theta)\\frac{\\cos\\theta}{\\sin\\theta}$。',
          '计算 $\\frac{FH}{DH} = \\frac{(1-\\cos\\theta)\\cos\\theta}{\\sin^2\\theta} = \\frac{\\cos\\theta}{1+\\cos\\theta} < \\frac{1}{2}$（因为 $0 < \\cos\\theta < 1$），故 $FH < DF$，同高立得 $S_1 > S_2$。'
        ]
      }
    ],
    animSteps: [
      { title: '第 (1) 问辅助线：连接半径 $OC$', why: '切点 $C$ 在圆上，连半径 $OC$ 配合切割线逆定理 $\\triangle PAC \\sim \\triangle PCB$ 证垂直。', relation: '$\\angle OCP = \\angle OCA + \\angle PCA = \\angle BAC + \\angle ABC = 90^\\circ$。', solves: '证明直线 $PC$ 是 $\\odot O$ 的切线。', formula: '\\triangle PAC \\sim \\triangle PCB \\Rightarrow \\angle OCP = 90^\\circ' },
      { title: '挖掘中点 $M$ 隐藏结构：斜边中线 + 中位线', why: '$M$ 是 $\\text{Rt}\\triangle BCE$ 斜边中点，$O$ 是 $AB$ 中点，双中点同时触发两大性质！', relation: '$MC = MB$ 且 $\\triangle OCM \\cong \\triangle OBM \\implies BM \\perp AB$；同时 $OM \\parallel AE \\implies OM \\perp BC$！', solves: '通过 $\\triangle PCO \\sim \\triangle PBM$ 算出 $PA = \\frac{14\\sqrt{21}}{11}$，并为第 (3) 问铺平垂直道路！', formula: 'OM \\perp BC,\\quad \\frac{PA}{PB} = \\frac{OC^2}{BM^2} = \\frac{7}{18} \\Rightarrow PA = \\frac{14\\sqrt{21}}{11}' },
      { title: '第 (3) 问①：亮显第一组全等 $\\triangle ONB \\cong \\triangle OHD$', why: '寻找 $ON$ 与 $OH$ 的关系：两个直角三角形共角 $\\angle HOD$ 且斜边都是半径 $OB = OD$！', relation: '$\\triangle ONB \\cong \\triangle OHD\\ (\\text{AAS}) \\implies ON = OH$！', solves: '证明直角三角形两条对应直角边相等。', formula: '\\triangle ONB \\cong \\triangle OHD\\ (\\text{AAS}) \\Rightarrow ON = OH' },
      { title: '第 (3) 问②：亮显 $\\text{Rt}\\triangle ONF \\cong \\text{Rt}\\triangle OHF$ 锁定 $S_1 > S_2$', why: '公共斜边 $OF$ + 已证 $ON = OH$，直接 HL 全等！', relation: '$FN = FH$（即 $OF$ 平分 $\\angle HOD$），而 $S_1 = \\frac{1}{2}OD\\cdot FN > \\frac{1}{2}OH\\cdot FH = S_2$！', solves: '拖动点 $C$ 见证 $FN=FH$ 严格不变，且 $S_1 > S_2$ 恒成立！', formula: 'FN = FH,\\ OD > OH \\Rightarrow S_1 = \\frac{1}{2}OD\\cdot FN > \\frac{1}{2}OH\\cdot FH = S_2' }
    ],
    invariants: {
      strict: ['$OM \\perp BC$ 且 $BM \\perp AB$（切点 $C$ 沿圆周移动时恒成立）', '$ON = OH$ 且 $FN = FH$（双全等保证，$OF$ 始终平分 $\\angle HOD$）', '$S_1 > S_2$（因为半径 $OD >$ 垂足距 $OH$，恒成立）'],
      visualCaution: ['当点 $C$ 非常靠近 $A$ 时，$\\theta$ 很小，$\\cos\\theta \\to 1$，$S_1$ 与 $S_2$ 数值上会非常接近（$\\frac{S_2}{S_1} = \\cos\\theta \\to 1^-$），肉眼极易误以为 $S_1 = S_2$！绝不可凭肉眼猜结论，必须靠严谨几何证明！']
    }
  },
  {
    id: 'q10',
    code: '真题 10',
    year: '2021 云南',
    yearNote: '2021年云南省中考数学第22题',
    number: '第22题',
    score: '9分',
    title: '圆的切线证明（等角导角）与双垂直平行 A 字相似求线段',
    category: '圆综合',
    difficulty: 4,
    tags: ['2021云南', '圆的切线', '连半径证垂直', '直径圆周角', '双垂直平行', 'A字相似', '设参比例'],
    methods: ['m1', 'm9'],
    auxIds: ['aux1', 'aux2', 'aux5'],
    modelIds: ['mod1', 'mod8'],
    originalText: `如图，$AB$ 是 $\\odot O$ 的直径，点 $C$ 是 $\\odot O$ 上异于 $A$、$B$ 的点，连接 $AC, BC$，点 $D$ 在 $BA$ 的延长线上，且 $\\angle DCA = \\angle ABC$，点 $E$ 在 $DC$ 的延长线上，且 $BE \\perp DC$。`,
    subQuestions: [
      '(1) 求证：$DC$ 是 $\\odot O$ 的切线；',
      '(2) 若 $\\frac{OA}{OD} = \\frac{2}{3}$，$BE = 3$，求 $DA$ 的长。'
    ],
    analysis: {
      givens: [
        '$AB$ 是 $\\odot O$ 的直径，点 $C$ 在 $\\odot O$ 上（异于 $A, B$）',
        '点 $D$ 在 $BA$ 延长线上且 $\\angle DCA = \\angle ABC$',
        '点 $E$ 在 $DC$ 延长线上且 $BE \\perp DC$',
        '第 (2) 问补充条件：$\\frac{OA}{OD} = \\frac{2}{3}$，$BE = 3$'
      ],
      targets: [
        '(1) 求证：$DC$ 是 $\\odot O$ 的切线',
        '(2) 求线段 $DA$ 的长（答案：$DA = \\frac{9}{10}$）'
      ],
      knowledgePoints: ['直径所对的圆周角是直角', '同圆半径相等与等边对等角', '切线的判定定理（连半径证垂直）', '同垂直于一条直线的两直线平行', 'A字形相似三角形对应边成比例', '设参数 $k$ 解比例线段'],
      problemType: '圆的切线判定与平行相似计算综合题（与 2023 年第 23 题为经典姊妹结构）',
      coreAbilities: ['切点已知时条件反射“连半径 $OC$，借直径直角导角凑 $90^\\circ$”', '由 $OC \\perp DE$ 与 $BE \\perp DE$ 瞬间发现 $OC \\parallel BE$ 的连锁红利', '用“设份数 $OA=2k, OD=3k$”清晰表达 $DA=k, BD=5k$，避免分数混乱'],
      keyConditions: [
        '$\\angle DCA = \\angle ABC$ + $OB = OC$：等量代换得 $\\angle DCA = \\angle OCB$，与 $\\angle ACO$ 凑成 $\\angle ACB = 90^\\circ$！',
        '$OC \\perp DE$ 且 $BE \\perp DE$：立即触发 **$OC \\parallel BE$**，形成标准 A 字相似 $\\triangle DOC \\sim \\triangle DBE$！',
        '$\\frac{OA}{OD} = \\frac{2}{3}$：设 $OA = OB = OC = 2k, OD = 3k$，则 $DA = k, BD = 5k$，一眼看出相似比 $\\frac{OD}{BD} = \\frac{3}{5}$！'
      ]
    },
    thinkingSteps: [
      { title: '第一步：从题目条件中能够得到什么？', content: '$AB$ 是 $\\odot O$ 的直径，点 $C$ 在圆上 $\\implies \\angle ACB = 90^\\circ$（即 $\\angle ACO + \\angle OCB = 90^\\circ$）。' },
      { title: '第二步：哪些条件之间存在联系？', content: '已知 $\\angle DCA = \\angle ABC$，而 $\\angle ABC$ 所在的 $\\triangle OBC$ 中有 $OB = OC$（都是半径），说明 $\\angle ABC = \\angle OCB$！' },
      { title: '第三步：应该联想到哪些定理或性质？', content: '要证过圆上点 $C$ 的直线 $DC$ 是切线，第一时间联想“**连半径，证垂直**”，即连接 $OC$ 并证 $\\angle OCD = 90^\\circ$！' },
      { title: '第四步：为什么需要添加辅助线？', content: '原图没有连半径 $OC$，既无法直接写出 $\\angle OCD$，也看不到与已知垂线 $BE \\perp DC$ 平行的隐藏线段！' },
      { title: '第五步：辅助线应该如何构造？', content: '连接半径 **$OC$**（只需这一条黄金辅助线，同时打通第 1 问和第 2 问！）。' },
      { title: '第六步：构造辅助线后能够得到什么新关系？', content: '① $\\angle OCD = \\angle ACO + \\angle DCA = \\angle ACO + \\angle OCB = \\angle ACB = 90^\\circ$，秒证切线！② 因为 $OC \\perp DE$ 且已知 $BE \\perp DE$，双垂直立得 **$OC \\parallel BE$**，从而 $\\triangle DOC \\sim \\triangle DBE$！' },
      { title: '第七步：如何完成第 (2) 问推导并得到答案？', content: '由 $\\frac{OA}{OD} = \\frac{2}{3}$，设 $OA = OB = OC = 2k$，$OD = 3k$（$k > 0$），则 $DA = OD - OA = k$，$BD = OD + OB = 5k$。由 $\\triangle DOC \\sim \\triangle DBE$ 得 $\\frac{OC}{BE} = \\frac{OD}{BD}$，即 $\\frac{2k}{3} = \\frac{3k}{5k} = \\frac{3}{5}$，解得 $2k = \\frac{9}{5} \\implies k = \\frac{9}{10}$，故 **$DA = \\frac{9}{10}$**！' }
    ],
    solutions: [
      {
        name: '解法一：连半径 $OC$ + 设份数 $k$ + A字相似法（最简标准法）',
        pros: '一条辅助线贯通全题，设 $OA=2k, OD=3k$ 后彻底消灭繁琐分数运算，三行出答案。',
        cons: '注意 $BD = OD + OB = 5k$，切勿粗心写成 $OD + OA$ 或漏加半径。',
        steps: [
          '(1) 连接 $OC$。$\\because AB$ 是 $\\odot O$ 直径，$\\therefore \\angle ACB = 90^\\circ$，即 $\\angle ACO + \\angle OCB = 90^\\circ$。$\\because OB = OC$，$\\therefore \\angle OCB = \\angle ABC$。又 $\\angle DCA = \\angle ABC$，$\\therefore \\angle DCA = \\angle OCB$。$\\therefore \\angle OCD = \\angle ACO + \\angle DCA = \\angle ACO + \\angle OCB = 90^\\circ$，即 $OC \\perp DC$。又点 $C$ 在 $\\odot O$ 上，$\\therefore DC$ 是 $\\odot O$ 的切线。',
          '(2) 由 $\\frac{OA}{OD} = \\frac{2}{3}$，设 $OA = OB = OC = 2k$，$OD = 3k$（$k > 0$），则 $DA = OD - OA = k$，$BD = OD + OB = 5k$。$\\because OC \\perp DE, BE \\perp DE$，$\\therefore OC \\parallel BE$，$\\therefore \\triangle DOC \\sim \\triangle DBE$，$\\therefore \\frac{OC}{BE} = \\frac{OD}{BD}$，即 $\\frac{2k}{3} = \\frac{3}{5}$，解得 $k = \\frac{9}{10}$，故 $DA = \\frac{9}{10}$。'
        ]
      },
      {
        name: '解法二：三角函数 $\\sin\\angle D$ 过渡法（备选思路）',
        pros: '利用同角正弦 $\\sin\\angle D = \\frac{OC}{OD} = \\frac{BE}{BD}$ 直接建立方程。',
        cons: '本质仍是 A 字相似，写法略多一步。',
        steps: [
          '在 $\\text{Rt}\\triangle OCD$ 中，$\\sin\\angle D = \\frac{OC}{OD} = \\frac{OA}{OD} = \\frac{2}{3}$。',
          '在 $\\text{Rt}\\triangle BED$ 中，$\\sin\\angle D = \\frac{BE}{BD} = \\frac{3}{BD}$，故 $\\frac{3}{BD} = \\frac{2}{3} \\implies BD = \\frac{9}{2}$。',
          '又 $DA : BD = 1 : 5$，故 $DA = \\frac{1}{5} BD = \\frac{9}{10}$。'
        ]
      }
    ],
    animSteps: [
      { title: '原始图形：识别直径直角与等角信号', why: '先读出直径 $AB \\implies \\angle ACB = 90^\\circ$，以及外部等角 $\\angle DCA = \\angle ABC$。', relation: '点 $C$ 已在圆上，要证切线 $DC$ 必须找一条过 $C$ 的垂线。', solves: '锁定“连半径，证垂直”的切线判定方向。', formula: '\\angle ACB = 90^\\circ,\\quad \\angle DCA = \\angle ABC' },
      { title: '辅助线：连接半径 $OC$', why: '连半径 $OC$ 构造等腰 $\\triangle OBC$（$\\angle OCB = \\angle ABC$），把外部角 $\\angle DCA$ 换到圆内！', relation: '$\\angle OCD = \\angle ACO + \\angle DCA = \\angle ACO + \\angle OCB = 90^\\circ$，同时获得 **$OC \\parallel BE$**！', solves: '完成第 (1) 问切线证明，并打开第 (2) 问的平行通道。', formula: 'OC \\perp DE \\land BE \\perp DE \\Rightarrow OC \\parallel BE' },
      { title: '第 (2) 问：锁定 $\\frac{OA}{OD} = \\frac{2}{3}$ 启动 A 字相似', why: '设 $OA=OB=OC=2k, OD=3k$，则 $DA=k, BD=5k$，在 $\\triangle DOC \\sim \\triangle DBE$ 中列比例。', relation: '$\\frac{OC}{BE} = \\frac{OD}{BD} \\implies \\frac{2k}{3} = \\frac{3}{5} \\implies k = \\frac{9}{10}$！', solves: '精准求出线段长 $DA = \\frac{9}{10} = 0.9$！', formula: '\\frac{2k}{3} = \\frac{3}{5} \\Rightarrow DA = k = \\frac{9}{10}' }
    ],
    invariants: {
      strict: ['无论点 $D$ 在 $BA$ 延长线上如何移动，$\\angle OCD = 90^\\circ$ 与 $OC \\parallel BE$ 严格恒成立', '恒满足比例关系 $\\frac{OC}{BE} = \\frac{OD}{BD}$ 与 $\\angle DCA = \\angle ABC$'],
      visualCaution: ['$DA = \\frac{9}{10}$ 仅在 $\\frac{OA}{OD} = \\frac{2}{3}$ 且 $BE = 3$ 时成立；注意比例 $\\frac{OA}{OD}$ 是半径比 $OD$，不是 $DA$ 比 $OD$！']
    }
  },
  {
    id: 'q11',
    code: '真题 11',
    year: '2021 云南',
    yearNote: '2021年云南省中考数学第23题',
    number: '第23题',
    score: '12分',
    title: '二次函数单调性、高次降幂恒等式与分式比大小（负负得正）',
    category: '二次函数',
    difficulty: 5,
    tags: ['2021云南', '二次函数', '单调性与对称轴', '高次降幂', '整体代换', '作差与符号判定'],
    methods: ['m13', 'm17'],
    auxIds: ['aux10'],
    modelIds: ['mod7'],
    originalText: `已知抛物线 $y = -2x^2 + bx + c$ 经过点 $(0, -2)$，当 $x < -4$ 时，$y$ 随 $x$ 的增大而增大，当 $x > -4$ 时，$y$ 随 $x$ 的增大而减小。设 $r$ 是抛物线 $y = -2x^2 + bx + c$ 与 $x$ 轴的交点（交点也称公共点）的横坐标，$m = \\frac{r^9 + r^7 - 2r^5 + r^3 + r - 1}{r^9 + 60r^5 - 1}$。`,
    subQuestions: [
      '(1) 求 $b$、$c$ 的值；',
      '(2) 求证：$r^4 - 2r^2 + 1 = 60r^2$；',
      '(3) 以下结论：$m < 1, m = 1, m > 1$，你认为哪个正确？请证明你认为正确的那个结论。'
    ],
    analysis: {
      givens: [
        '抛物线 $y = -2x^2 + bx + c$ 过点 $(0, -2)$',
        '当 $x < -4$ 时 $y$ 随 $x$ 增大而增大，当 $x > -4$ 时 $y$ 随 $x$ 增大而减小',
        '$r$ 是抛物线与 $x$ 轴交点的横坐标（即 $-2r^2 + br + c = 0$ 的根）',
        '$m = \\frac{r^9 + r^7 - 2r^5 + r^3 + r - 1}{r^9 + 60r^5 - 1}$'
      ],
      targets: [
        '(1) 求 $b, c$（答案：$b = -16, c = -2$）',
        '(2) 证明 $r^4 - 2r^2 + 1 = 60r^2$',
        '(3) 判断并证明 $m$ 与 $1$ 的大小关系（结论：**$m > 1$**）'
      ],
      knowledgePoints: ['二次函数单调性与对称轴公式', '一元二次方程根的定义', '完全平方公式去奇次项（降幂/倒数变形）', '整体代换思想（利用第2问结论代换 $60r^5$）', '韦达定理/求根判负（判断 $r < 0$）', '分式分离常数 $1 + \\frac{r}{\\text{分母}}$ 与“负负得正”符号判定'],
      problemType: '二次函数 + 方程根高次恒等变形与反直觉大小比较压轴题（与 2022 第 24 题并称高次代数双璧）',
      coreAbilities: ['从单调性转折点 $x = -4$ 秒读对称轴并求解析式', '敏锐洞察第 (2) 问结论 $r^4 - 2r^2 + 1 = 60r^2$ 正是第 (3) 问的“定制钥匙”（同乘 $r^3$ 化简 $60r^5$！）', '破除盲猜陷阱：严格证明 $r < 0$ 且分母 $r^9 + 60r^5 - 1 < 0$，由负负得正得出 $m > 1$！'],
      keyConditions: [
        '“$x < -4$ 递增、$x > -4$ 递减”：直接给出对称轴直线 $x = -4$！',
        '第 (2) 问 $60r^2 = r^4 - 2r^2 + 1$：两边同乘 $r^3$ 立刻变成 **$60r^5 = r^7 - 2r^5 + r^3$**，刚好把分母变成与分子仅差一个 $+r$ 的惊人结构！',
        '根的符号 $r < 0$：方程 $r^2 + 8r + 1 = 0$ 两根之和 $-8 < 0$、两根之积 $1 > 0$，故两根全负！从而分子余项 $r < 0$、分母 $r^9 + 60r^5 - 1 < 0$，**负负得正**！'
      ]
    },
    thinkingSteps: [
      { title: '第一步：从题目条件中能够得到什么？', content: '过 $(0,-2)$ 立得 $c = -2$；单调性以 $x = -4$ 为分界，说明对称轴 $-\\frac{b}{2(-2)} = -4 \\implies b = -16$。故抛物线为 $y = -2x^2 - 16x - 2$。' },
      { title: '第二步：哪些条件之间存在联系？', content: '$r$ 是与 $x$ 轴交点横坐标 $\\implies -2r^2 - 16r - 2 = 0 \\implies r^2 + 8r + 1 = 0$。观察第 (2) 问目标 $r^4 - 2r^2 + 1 = 60r^2$：里面全是**偶次幂**，没有一次项 $r$！' },
      { title: '第三步：应该联想到哪些定理或性质？', content: '要消灭一次项 $8r$ 并产生 $r^4$，标准动作就是“**移项平方**”！把 $r^2 + 1 = -8r$ 两边平方得 $r^4 + 2r^2 + 1 = 64r^2$，两边再同减 $4r^2$ 瞬间得出 $r^4 - 2r^2 + 1 = 60r^2$！' },
      { title: '第四步：第 (3) 问面对 9 次分式为什么绝不能硬算？', content: '看 $m = \\frac{r^9 + r^7 - 2r^5 + r^3 + r - 1}{r^9 + 60r^5 - 1}$：分母里赫然出现了一个 **$60r^5$**，而第 (2) 问刚刚让我们证了 **$60r^2 = r^4 - 2r^2 + 1$**！命题人把钥匙直接递到我们手里了！' },
      { title: '第五步：代数构造（整体代换）应该如何操作？', content: '把第 (2) 问等式两边同乘 $r^3$，得 $60r^5 = r^7 - 2r^5 + r^3$！立即代入分母（或分子）做整体替换！' },
      { title: '第六步：整体代换后得到了什么惊人新关系？', content: '分子 $= r^9 + (r^7 - 2r^5 + r^3) + r - 1 = r^9 + 60r^5 - 1 + r$！于是分式直接分离出 $1$：$$m = \\frac{(r^9 + 60r^5 - 1) + r}{r^9 + 60r^5 - 1} = 1 + \\frac{r}{r^9 + 60r^5 - 1}$$' },
      { title: '第七步：最后一步“符号锁喉”得出答案！', content: '解方程 $r^2 + 8r + 1 = 0$ 得两根 $r_1 = -4 - \\sqrt{15} < 0$、$r_2 = -4 + \\sqrt{15} < 0$（或由 $r_1+r_2=-8<0, r_1r_2=1>0$ 知两根全负），故 **$r < 0$** 恒成立！因为负数的奇次幂仍是负数，所以 $r^9 < 0, 60r^5 < 0, -1 < 0$，分母 $r^9 + 60r^5 - 1 < 0$！于是 $\\frac{r}{r^9 + 60r^5 - 1} > 0$（负负得正！），最终严密证得 **$m > 1$**！' }
    ],
    solutions: [
      {
        name: '解法一：移项平方证恒等 + 整体代换分离 1 + 符号判定（教科书满分模板）',
        pros: '前后三问环环相扣，把 9 次分式两行化简成 $1 + \\frac{r}{\\text{分母}}$，逻辑滴水不漏。',
        cons: '核心防错点：一定要单独写清楚“$r < 0$”和“分母 $< 0$”两个负号，不能只看分子是 $+r$ 就误判成 $m < 1$！',
        steps: [
          '(1) 将 $(0, -2)$ 代入 $y = -2x^2 + bx + c$ 得 $c = -2$。由单调性知抛物线对称轴为直线 $x = -4$，即 $-\\frac{b}{2 \\times (-2)} = -4$，解得 $b = -16$。',
          '(2) 由题意 $-2r^2 - 16r - 2 = 0$，即 $r^2 + 8r + 1 = 0$，移项得 $r^2 + 1 = -8r$。两边平方得 $r^4 + 2r^2 + 1 = 64r^2$，两边同减 $4r^2$ 得 $r^4 - 2r^2 + 1 = 60r^2$。',
          '(3) 结论 **$m > 1$** 正确。证明：由 (2) 两边同乘 $r^3$ 得 $r^7 - 2r^5 + r^3 = 60r^5$。代入分子得 $m = \\frac{r^9 + 60r^5 + r - 1}{r^9 + 60r^5 - 1} = 1 + \\frac{r}{r^9 + 60r^5 - 1}$。解 $r^2 + 8r + 1 = 0$ 得 $r = -4 \\pm \\sqrt{15}$，由于 $4 = \\sqrt{16} > \\sqrt{15}$，故无论取哪个根均有 $r < 0$。从而 $r^9 < 0, 60r^5 < 0$，故分母 $r^9 + 60r^5 - 1 < 0$。$\\therefore \\frac{r}{r^9 + 60r^5 - 1} > 0$，$\\therefore m > 1$。'
        ]
      },
      {
        name: '解法二：倒数对称恒等式法（第 2 问与 2022 真题无缝衔接）',
        pros: '从 $r + \\frac{1}{r} = -8$ 出发直接得 $(r - \\frac{1}{r})^2 = 60$，一眼看穿 2021 与 2022 两年云南压轴题的同源基因！',
        cons: '需先说明 $r \\neq 0$。',
        steps: [
          '由 $r^2 + 8r + 1 = 0$ 知 $r \\neq 0$，两边同除以 $r$ 得 $r + \\frac{1}{r} = -8$。',
          '由完全平方公式变形：$\\left(r - \\frac{1}{r}\\right)^2 = \\left(r + \\frac{1}{r}\\right)^2 - 4 = (-8)^2 - 4 = 60$。',
          '展开得 $r^2 - 2 + \\frac{1}{r^2} = 60$，两边同乘 $r^2$ 立得 $r^4 - 2r^2 + 1 = 60r^2$！后续第 (3) 问同解法一。'
        ]
      }
    ],
    animSteps: [
      { title: '第 (1) 问：单调性锁定对称轴 $x = -4$', why: '拖动抛物线上动点观察：$x < -4$ 递增、$x > -4$ 递减，顶点必在 $x = -4$ 上！', relation: '由 $-\\frac{b}{-4} = -4$ 得 $b = -16$，结合过 $(0,-2)$ 确定 $y = -2x^2 - 16x - 2$。', solves: '求出完整抛物线解析式与两个交点根 $r_1, r_2$。', formula: 'y = -2x^2 - 16x - 2 = -2(x+4)^2 + 30' },
      { title: '第 (2) 问：移项平方消去一次项证明恒等式', why: '两根均满足 $r^2 + 8r + 1 = 0$，移项得 $r^2 + 1 = -8r$ 并两边平方。', relation: '整理得 $r^4 - 2r^2 + 1 = 60r^2$，为第 (3) 问准备“整体替换模块”！', solves: '证明第 (2) 问并发现两根 $r_1 \\approx -7.873 < 0, r_2 \\approx -0.127 < 0$ 全在负半轴！', formula: '(r^2 + 1)^2 = (-8r)^2 \\Rightarrow r^4 - 2r^2 + 1 = 60r^2' },
      { title: '第 (3) 问：整体代换分离 $1$ + 负负得正证 $m > 1$', why: '把 $60r^5 = r^7 - 2r^5 + r^3$ 代入分子，瞬间把 9 次分式压扁为 $1 + \\frac{r}{r^9+60r^5-1}$！', relation: '在 $r_1$ 处 $m \\approx 1.00000007$（极近 $1$ 易误猜！），在 $r_2$ 处 $m \\approx 1.1268$，但因 $r<0$ 且分母 $<0$，**负负得正恒有 $m > 1$**！', solves: '彻底击败计算器四舍五入陷阱，严格证得 $m > 1$！', formula: 'm = 1 + \\frac{r}{r^9 + 60r^5 - 1},\\quad r<0,\\ r^9+60r^5-1<0 \\Rightarrow m > 1' }
    ],
    invariants: {
      strict: ['抛物线两根 $r_1 = -4-\\sqrt{15}$ 与 $r_2 = -4+\\sqrt{15}$ 均严格小于 $0$（全在 $x$ 轴负半轴）', '不论 $r$ 取 $r_1$ 还是 $r_2$，恒有 $r^4 - 2r^2 + 1 = 60r^2$ 且严格满足 $m > 1$'],
      visualCaution: ['代入左根 $r_1 \\approx -7.873$ 时，$m \\approx 1.000000067$，普通计算器四舍五入会显示为 `1.000000`！千万不能靠数值估算误选 $m=1$，而切换右根 $r_2 \\approx -0.127$ 可直观看到 $m \\approx 1.1268 > 1$！']
    }
  }
];
