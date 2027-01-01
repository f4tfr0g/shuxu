// 云岭数研 · 云南中考数学压轴题思维可视化系统 主应用控制器
// 1. 数学公式渲染：优先使用 KaTeX，离线自动无感降级为内置原生 LaTeX HTML 排版引擎
// 2. 六大页面 SPA 路由 + 完整交叉索引（点击真题 / 方法 / 辅助线 / 模型双向直达）

(function () {
  // =========================================================================
  // 数学公式渲染器（KaTeX 优先 + 零依赖离线 LaTeX 引擎兜底）
  // =========================================================================
  function parseBalanced(str, idx) {
    if (str[idx] !== '{') return [str[idx] || '', idx + 1];
    let depth = 0, out = '', i = idx;
    for (; i < str.length; i++) {
      if (str[i] === '{') {
        if (depth > 0) out += '{';
        depth++;
      } else if (str[i] === '}') {
        depth--;
        if (depth === 0) return [out, i + 1];
        out += '}';
      } else {
        out += str[i];
      }
    }
    return [out, i];
  }

  function texToHtmlFallback(tex) {
    let s = tex.trim();
    // 递归替换 \frac{a}{b}、\sqrt{a}、\text{a}、\overset{\frown}{AB}
    function transform(input) {
      let res = '';
      let i = 0;
      while (i < input.length) {
        if (input[i] === '\\') {
          let j = i + 1;
          while (j < input.length && /[a-zA-Z]/.test(input[j])) j++;
          const cmd = input.slice(i + 1, j);
          if (cmd === 'frac') {
            const [num, n1] = parseBalanced(input, j);
            const [den, n2] = parseBalanced(input, n1);
            res += `<span class="m-frac"><span class="m-num">${transform(num)}</span><span class="m-den">${transform(den)}</span></span>`;
            i = n2; continue;
          }
          if (cmd === 'sqrt') {
            const [arg, n1] = parseBalanced(input, j);
            res += `<span class="m-sqrt">√<span class="m-sqrt-rad">${transform(arg)}</span></span>`;
            i = n1; continue;
          }
          if (cmd === 'text' || cmd === 'mathrm') {
            const [arg, n1] = parseBalanced(input, j);
            res += `<span style="font-style:normal;">${arg}</span>`;
            i = n1; continue;
          }
          if (cmd === 'overset') {
            const [top, n1] = parseBalanced(input, j);
            const [base, n2] = parseBalanced(input, n1);
            res += `<span class="m-arc">${transform(base)}</span>`;
            i = n2; continue;
          }
          if (cmd === 'mathbb') {
            const [arg, n1] = parseBalanced(input, j);
            const mapB = { R: 'ℝ', Z: 'ℤ', N: 'ℕ' };
            res += mapB[arg] || arg;
            i = n1; continue;
          }
          if (cmd === 'left' || cmd === 'right') {
            i = j; continue;
          }
          const symMap = {
            odot: '⊙', angle: '∠', triangle: '△', perp: '⊥', parallel: '∥',
            cong: '≅', sim: '∽', cdot: '·', times: '×', pm: '±', mp: '∓',
            le: '≤', ge: '≥', neq: '≠', approx: '≈', in: '∈',
            because: '∵', therefore: '∴', Rightarrow: '⇒', implies: '⇒', iff: '⇔',
            to: '→', leftrightarrow: '↔', land: '∧', circ: '°',
            alpha: 'α', beta: 'β', gamma: 'γ', theta: 'θ', Delta: 'Δ', pi: 'π',
            quad: ' ', qquad: '  ', dots: '…', ldots: '…',
            max: 'max', min: 'min', sin: 'sin', cos: 'cos', tan: 'tan', cot: 'cot'
          };
          if (cmd && symMap[cmd] !== undefined) {
            res += symMap[cmd];
            i = j; continue;
          }
          if (cmd === '' && j < input.length) {
            const ch = input[j];
            if (ch === '{' || ch === '}') res += ch;
            else if (ch === ' ' || ch === ',' || ch === ';') res += ' ';
            else res += ch;
            i = j + 1; continue;
          }
          i = j; continue;
        }
        if (input[i] === '^') {
          const [arg, n1] = input[i + 1] === '{' ? parseBalanced(input, i + 1) : [input[i + 1] || '', i + 2];
          res += (arg === '\\circ') ? '°' : `<sup>${transform(arg)}</sup>`;
          i = n1; continue;
        }
        if (input[i] === '_') {
          const [arg, n1] = input[i + 1] === '{' ? parseBalanced(input, i + 1) : [input[i + 1] || '', i + 2];
          res += `<sub>${transform(arg)}</sub>`;
          i = n1; continue;
        }
        res += input[i];
        i++;
      }
      return res;
    }
    return transform(s);
  }

  function renderTex(tex, displayMode) {
    if (window.katex && typeof window.katex.renderToString === 'function') {
      try {
        return window.katex.renderToString(tex, { displayMode, throwOnError: false, strict: false });
      } catch (e) {}
    }
    return `<span class="${displayMode ? 'math-display' : 'math-inline'}">${texToHtmlFallback(tex)}</span>`;
  }

  window.renderDisplayMath = function (tex) {
    return renderTex(tex, true);
  };

  window.renderMathInText = function (text) {
    if (!text) return '';
    // 先处理加粗 **...**
    let html = String(text).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    // 处理块级 $$...$$
    html = html.replace(/\$\$([\s\S]+?)\$\$/g, (_, m) => renderTex(m, true));
    // 处理行内 $...$
    html = html.replace(/\$([^\$]+?)\$/g, (_, m) => renderTex(m, false));
    return html;
  };

  // 安全截断含 $...$ 公式的文本，绝不从公式中间切断
  function safeExcerpt(text, maxLen = 86) {
    if (!text || text.length <= maxLen) return text || '';
    let inMath = false;
    let lastSafe = 0;
    for (let i = 0; i < text.length; i++) {
      if (text[i] === '$') inMath = !inMath;
      if (!inMath && i >= maxLen) {
        return text.slice(0, i + 1) + '…';
      }
      if (!inMath) lastSafe = i + 1;
    }
    return text.slice(0, lastSafe) + (lastSafe < text.length ? '…' : '');
  }

  // =========================================================================
  // 应用状态与路由
  // =========================================================================
  const appState = {
    page: 'home', // home | problems | detail | methods | aux | models | lab
    problemId: 'q1',
    filterCat: '全部',
    filterYear: '全部年份',
    filterSearch: '',
    methodCat: '全部',
    methodSearch: '',
    auxSelectedId: 'aux1',
    labProblemId: 'q1',
    activeBoard: null
  };

  function cleanupBoard() {
    if (appState.activeBoard && typeof appState.activeBoard.destroy === 'function') {
      appState.activeBoard.destroy();
    }
    appState.activeBoard = null;
  }

  function getProblem(id) { return window.YN_PROBLEMS.find(p => p.id === id); }
  function getMethod(id) { return window.YN_METHODS.find(m => m.id === id); }
  function getAux(id) { return window.YN_AUX_LINES.find(a => a.id === id); }
  function getModel(id) { return window.YN_MODELS.find(m => m.id === id); }

  window.navTo = function (page, param) {
    cleanupBoard();
    appState.page = page;
    if (page === 'detail' && param) appState.problemId = param;
    if (page === 'lab' && param) appState.labProblemId = param;
    if (page === 'aux' && param) appState.auxSelectedId = param;
    if (page === 'methods' && param) { appState.methodSearch = param; appState.methodCat = '全部'; }
    renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // =========================================================================
  // 页面一：首页（解题方法总览仪表盘）
  // =========================================================================
  function renderHome() {
    const P = window.YN_PROBLEMS, M = window.YN_METHODS, A = window.YN_AUX_LINES, MD = window.YN_MODELS;
    const catCount = {};
    P.forEach(p => { catCount[p.category] = (catCount[p.category] || 0) + 1; });

    // 方法使用频次统计
    const topMethods = [...M].sort((a, b) => b.problems.length - a.problems.length).slice(0, 7);
    const maxFreq = Math.max(...topMethods.map(m => m.problems.length), 1);

    return `
      <div class="hero">
        <h2>云岭数研 · 云南中考数学压轴题思维可视化系统</h2>
        <p>
          基于上传的全部 <strong>${P.length} 道云南省中考数学压轴真题</strong>（已自动去重并严格通过数值与符号验算），深度拆解每道题的“七步解题思考链”、提炼 <strong>${M.length} 种核心解题方法</strong>、构建 <strong>${A.length} 大辅助线思维链条</strong> 与 <strong>${MD.length} 大高频数学模型</strong>，并为每一道题打造真正可拖拽、保约束的原生 SVG 动态几何实验室。
        </p>
        <div class="hero-actions">
          <button class="btn-hero btn-hero-white" onclick="navTo('lab','q1')">🚀 进入动态解题实验室</button>
          <button class="btn-hero btn-hero-glass" onclick="navTo('problems')">📚 浏览 ${P.length} 道压轴真题深度解析</button>
          <button class="btn-hero btn-hero-glass" onclick="navTo('aux')">📐 辅助线专题思维链</button>
        </div>
      </div>

      <div class="stats-grid">
        <div class="stat-card" onclick="navTo('problems')">
          <div class="stat-num">${P.length} 道</div>
          <div class="stat-label">收录云南压轴真题</div>
          <div class="stat-sub">圆综合 ${catCount['圆综合']||0} · 二次函数 ${catCount['二次函数']||0} · 四边形 ${catCount['四边形与几何']||0}</div>
        </div>
        <div class="stat-card" onclick="navTo('methods')">
          <div class="stat-num">${M.length} 种</div>
          <div class="stat-label">结构化解题方法卡片</div>
          <div class="stat-sub">几何法 10 种 · 代数与函数法 7 种</div>
        </div>
        <div class="stat-card" onclick="navTo('aux')">
          <div class="stat-num">${A.length} 类</div>
          <div class="stat-label">核心辅助线思维链条</div>
          <div class="stat-sub">条件 → 联想 → 构造 → 关系 → 突破口</div>
        </div>
        <div class="stat-card" onclick="navTo('models')">
          <div class="stat-num">${MD.length} 大</div>
          <div class="stat-label">高频解题模型专题</div>
          <div class="stat-sub">切线五路径 · 鸡爪旋转 · 铅垂转化…</div>
        </div>
        <div class="stat-card" onclick="navTo('lab','q1')">
          <div class="stat-num">${P.length} 套</div>
          <div class="stat-label">原生动态 SVG 交互画板</div>
          <div class="stat-sub">100% 真题保约束拖拽 + 逐步动画</div>
        </div>
      </div>

      <div class="grid-2">
        <div class="section-card">
          <h3 class="section-title">
            <span>📊 高频解题方法使用频次统计</span>
            <button class="btn" onclick="navTo('methods')">查看全部 ${M.length} 种 →</button>
          </h3>
          <div>
            ${topMethods.map(m => `
              <div class="bar-row" style="cursor:pointer;" onclick="navTo('methods','${m.name.slice(0,4)}')">
                <div class="bar-label" title="${m.name}">${m.name.split('（')[0]}</div>
                <div class="bar-track">
                  <div class="bar-fill" style="width:${(m.problems.length / maxFreq) * 100}%"></div>
                </div>
                <div class="bar-val">${m.problems.length} / ${P.length} 题</div>
              </div>
            `).join('')}
          </div>
          <div style="margin-top:14px; font-size:13px; color:var(--text-muted); background:#F8FAFC; padding:10px 12px; border-radius:9px;">
            ${window.renderMathInText(`💡 **核心命题发现：**2021–2026 连续 6 年的 **${catCount['圆综合']||6} 道圆综合压轴题**中，**100% 考查切线判定**（融合等积式 SAS 相似、等角代换或弦切角逆定理），且第 (3) 问高频出现反直觉几何/代数大小比较探究（如 2021 年 $m>1$、2024 年共线、2026 年 $S_1>S_2$）。`)}
          </div>
        </div>

        <div class="section-card">
          <h3 class="section-title">
            <span>🔥 高频数学模型速览（点击直达）</span>
            <button class="btn" onclick="navTo('models')">横向对比矩阵 →</button>
          </h3>
          <div style="display:flex; flex-direction:column; gap:10px;">
            ${MD.slice(0, 5).map(md => `
              <div style="padding:10px 12px; border:1px solid var(--border); border-radius:10px; background:#FAFCFF;">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                  <strong style="color:var(--primary); font-size:14px;">${md.name}</strong>
                  <span class="badge badge-blue">${md.frequency}</span>
                </div>
                <div style="margin-top:6px;">
                  ${md.problems.map(pid => {
                    const pr = getProblem(pid);
                    return `<button class="xref-btn" onclick="navTo('detail','${pid}')">${pr.code}·${pr.number}</button>`;
                  }).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="section-card">
        <h3 class="section-title">
          <span>🗂️ 全部 ${P.length} 道云南中考压轴真题清单（覆盖 2020–2026 连续 7 年）</span>
          <button class="btn btn-primary" onclick="navTo('problems')">进入真题库筛选</button>
        </h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>编号</th><th>年份/出处</th><th>题号</th><th>题型分类</th><th>核心命题亮点</th><th>直达入口</th>
              </tr>
            </thead>
            <tbody>
              ${P.map(p => `
                <tr>
                  <td><strong>${p.code}</strong></td>
                  <td><span class="badge badge-green">${p.year}</span></td>
                  <td>${p.number}（${p.score}）</td>
                  <td><span class="badge badge-blue">${p.category}</span></td>
                  <td>${p.title}</td>
                  <td style="white-space:nowrap;">
                    <button class="xref-btn" onclick="navTo('detail','${p.id}')">深度解析</button>
                    <button class="xref-btn" onclick="navTo('lab','${p.id}')">动态SVG</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // 页面二：历年真题库（列表与筛选）
  // =========================================================================
  function renderProblemsList() {
    const cats = ['全部', '圆综合', '二次函数', '四边形与几何'];
    const years = ['全部年份', '2026 云南', '2025 云南', '2024 云南', '2023 云南', '2022 云南', '2021 云南', '2020 云南'];
    const kw = appState.filterSearch.trim().toLowerCase();
    const list = window.YN_PROBLEMS.filter(p => {
      if (appState.filterCat !== '全部' && p.category !== appState.filterCat) return false;
      if (appState.filterYear !== '全部年份' && p.year !== appState.filterYear) return false;
      if (kw) {
        const hay = `${p.title} ${p.year} ${p.number} ${p.tags.join(' ')} ${p.originalText}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });

    return `
      <div class="section-card" style="margin-bottom:16px;">
        <h2 style="margin:0 0 6px; color:var(--primary); font-size:20px;">📚 云南中考数学压轴真题库（2020–2026 共 ${window.YN_PROBLEMS.length} 道）</h2>
        <p style="margin:0; font-size:13.5px; color:var(--text-muted);">支持按年份、题型与知识点组合筛选；每道真题均含原题完整还原、动态可拖拽 SVG 演示、七步思维链与多解法对比。</p>
      </div>

      <div class="filter-bar">
        <input class="search-input" id="probSearchInput" placeholder="搜索题号、年份、知识点（如：2025、2024、切线、鸡爪、整点、将军饮马）…" value="${appState.filterSearch.replace(/"/g, '&quot;')}">
        ${cats.map(c => `<button class="filter-pill ${appState.filterCat === c ? 'active' : ''}" data-pcat="${c}">${c}</button>`).join('')}
      </div>
      <div class="filter-bar" style="margin-top:-10px; padding:10px 16px;">
        <span style="font-size:12.5px; font-weight:700; color:var(--text-muted);">按年份筛选：</span>
        ${years.map(y => `<button class="filter-pill ${appState.filterYear === y ? 'active' : ''}" data-pyear="${y}">${y.replace(' 云南', '年')}</button>`).join('')}
      </div>

      <div class="grid-3">
        ${list.map(p => `
          <div class="problem-card">
            <div>
              <div class="p-meta">
                <span class="badge badge-blue">${p.code}</span>
                <span class="badge badge-green">${p.year}</span>
                <span class="badge badge-amber">${p.number} · ${p.score}</span>
              </div>
              <h3 class="p-title">${p.title}</h3>
              <div class="p-excerpt">${window.renderMathInText(safeExcerpt(p.originalText, 82))}</div>
              <div class="tag-list">
                ${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}
              </div>
            </div>
            <div class="card-footer">
              <button class="btn btn-primary" style="flex:1;" onclick="navTo('detail','${p.id}')">📖 深度研学与演示</button>
              <button class="btn" onclick="navTo('lab','${p.id}')">🧪 实验室</button>
            </div>
          </div>
        `).join('')}
      </div>
      ${list.length === 0 ? '<div class="section-card" style="text-align:center;color:var(--text-muted);">未找到匹配的真题，请尝试更换筛选关键词。</div>' : ''}
    `;
  }

  // =========================================================================
  // 逐题深度研学页面（内置动态SVG + 题目解析 + 七步思维 + 多解法 + 交叉索引）
  // =========================================================================
  function renderProblemDetail() {
    const p = getProblem(appState.problemId) || window.YN_PROBLEMS[0];
    const idx = window.YN_PROBLEMS.findIndex(x => x.id === p.id);
    const prevP = window.YN_PROBLEMS[idx - 1];
    const nextP = window.YN_PROBLEMS[idx + 1];

    return `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:16px;">
        <button class="btn" onclick="navTo('problems')">← 返回真题库</button>
        <div style="display:flex; gap:8px;">
          ${prevP ? `<button class="btn" onclick="navTo('detail','${prevP.id}')">上一题：${prevP.code}</button>` : ''}
          ${nextP ? `<button class="btn" onclick="navTo('detail','${nextP.id}')">下一题：${nextP.code}</button>` : ''}
        </div>
      </div>

      <div class="section-card">
        <div class="p-meta">
          <span class="badge badge-blue">${p.code}</span>
          <span class="badge badge-green">${p.yearNote}</span>
          <span class="badge badge-amber">${p.number} · ${p.score}</span>
          <span class="badge badge-red">${p.category}</span>
          <span class="badge badge-slate">难度 ${'★'.repeat(p.difficulty)}</span>
        </div>
        <h2 style="margin:6px 0 12px; font-size:22px; color:var(--primary);">${p.title}</h2>
        <div style="background:#F8FAFC; border:1px solid var(--border); border-radius:12px; padding:16px 18px; font-size:15px;">
          <div style="font-weight:800; color:var(--primary); margin-bottom:6px;">📝 原题完整展示</div>
          <p style="margin:0 0 10px;">${window.renderMathInText(p.originalText)}</p>
          ${p.subQuestions.map(sq => `<div style="margin:4px 0;">${window.renderMathInText(sq)}</div>`).join('')}
        </div>
      </div>

      <div class="section-card">
        <h3 class="section-title">
          <span>🎛️ 动态 SVG 交互式几何画板与辅助线逐步构造动画</span>
          <button class="btn btn-primary" onclick="navTo('lab','${p.id}')">全屏实验室打开 →</button>
        </h3>
        <div id="detailGeoMount"></div>
      </div>

      <div class="section-card">
        <h3 class="section-title">🔍 一、题目深度解析（已知 · 目标 · 隐含条件 · 能力定位）</h3>
        <div class="kv-grid">
          <div class="kv-box">
            <strong>已知条件提取</strong>
            <ul style="margin:4px 0 0; padding-left:18px;">${p.analysis.givens.map(g => `<li>${window.renderMathInText(g)}</li>`).join('')}</ul>
          </div>
          <div class="kv-box">
            <strong>求解目标与核验答案</strong>
            <ul style="margin:4px 0 0; padding-left:18px;">${p.analysis.targets.map(t => `<li>${window.renderMathInText(t)}</li>`).join('')}</ul>
          </div>
          <div class="kv-box">
            <strong>关键条件与隐含条件（破题眼）</strong>
            <ul style="margin:4px 0 0; padding-left:18px;">${p.analysis.keyConditions.map(k => `<li>${window.renderMathInText(k)}</li>`).join('')}</ul>
          </div>
          <div class="kv-box">
            <strong>题型、核心能力与知识点图谱</strong>
            <div><b>题型：</b>${p.analysis.problemType}</div>
            <div style="margin-top:4px;"><b>核心能力：</b>${p.analysis.coreAbilities.join('；')}</div>
            <div style="margin-top:6px;">${p.analysis.knowledgePoints.map(kp => `<span class="tag" style="margin:2px;">${kp}</span>`).join('')}</div>
          </div>
        </div>
      </div>

      <div class="section-card">
        <h3 class="section-title">🧠 二、七步真实解题思考链（为什么这样做？）</h3>
        <div class="think-list">
          ${p.thinkingSteps.map(st => `
            <div class="think-item">
              <h4>${window.renderMathInText(st.title)}</h4>
              <p>${window.renderMathInText(st.content)}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="section-card">
        <h3 class="section-title">✍️ 三、严谨多解法对比（默认收起防剧透，建议先在上方逐步推演）</h3>
        <details class="spoiler-box">
          <summary>🔒 展开查看本题全部规范解法与优缺点对比（含备选拓展证法）</summary>
          ${p.solutions.map((sol, sIdx) => `
            <div style="border:1px solid var(--border); border-radius:12px; padding:16px 18px; margin-bottom:14px; background:${sIdx===0 ? '#FAFCFF' : '#FFFFFF'};">
              <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
                <strong style="font-size:15.5px; color:var(--primary);">${window.renderMathInText(sol.name)}</strong>
                <span class="badge ${sIdx===0 ? 'badge-green' : 'badge-slate'}">${sIdx===0 ? '推荐主解法' : '拓展对比解法'}</span>
              </div>
              <div style="font-size:13px; color:var(--text-sub); margin-bottom:10px; display:flex; gap:14px; flex-wrap:wrap;">
                <span><b style="color:#065F46;">优点：</b>${window.renderMathInText(sol.pros)}</span>
                <span><b style="color:#B45309;">注意：</b>${window.renderMathInText(sol.cons)}</span>
              </div>
              <div style="display:flex; flex-direction:column; gap:8px; font-size:14.2px;">
                ${sol.steps.map(line => `<div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:10px 12px;">${window.renderMathInText(line)}</div>`).join('')}
              </div>
            </div>
          `).join('')}
        </details>
      </div>

      <div class="section-card">
        <h3 class="section-title">🔗 四、本题交叉索引（关联方法 · 辅助线 · 经典模型）</h3>
        <div class="kv-grid">
          <div class="kv-box">
            <strong>本题使用的核心解题方法（点击查独立知识卡片）</strong>
            <div style="margin-top:6px;">
              ${p.methods.map(mid => {
                const m = getMethod(mid);
                return m ? `<button class="xref-btn" onclick="navTo('methods','${m.name.slice(0,4)}')">📘 ${m.name}</button>` : '';
              }).join('')}
            </div>
          </div>
          <div class="kv-box">
            <strong>本题核心辅助线与所属数学模型</strong>
            <div style="margin-top:6px;">
              ${p.auxIds.map(aid => {
                const a = getAux(aid);
                return a ? `<button class="xref-btn" onclick="navTo('aux','${aid}')">📐 ${window.renderMathInText(a.type)}</button>` : '';
              }).join('')}
              ${p.modelIds.map(mdid => {
                const md = getModel(mdid);
                return md ? `<button class="xref-btn" onclick="navTo('models')">🏛️ ${md.name.split('（')[0]}</button>` : '';
              }).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // 页面三：解题方法库（独立知识卡片 + 搜索筛选 + 交叉索引）
  // =========================================================================
  function renderMethodsPage() {
    const cats = ['全部', '几何解题方法', '代数与函数解题方法'];
    const kw = appState.methodSearch.trim().toLowerCase();
    const list = window.YN_METHODS.filter(m => {
      if (appState.methodCat !== '全部' && m.category !== appState.methodCat) return false;
      if (kw) {
        const hay = `${m.name} ${m.subCategory} ${m.trigger} ${m.definition} ${m.application}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });

    return `
      <div class="section-card" style="margin-bottom:16px;">
        <h2 style="margin:0 0 6px; color:var(--primary); font-size:20px;">📘 解题方法独立知识库（共 ${window.YN_METHODS.length} 种实战方法）</h2>
        <p style="margin:0; font-size:13.5px; color:var(--text-muted);">每张卡片直击核心问题：<strong>“看到什么条件，就应该想到什么方法？为什么？”</strong> 点击关联真题即可立刻进入对应动态演示。</p>
      </div>

      <div class="filter-bar">
        <input class="search-input" id="methodSearchInput" placeholder="搜索方法名或触发特征（如：切线、旋转、铅垂、倒数、分离常数）…" value="${appState.methodSearch.replace(/"/g, '&quot;')}">
        ${cats.map(c => `<button class="filter-pill ${appState.methodCat === c ? 'active' : ''}" data-mcat="${c}">${c}</button>`).join('')}
      </div>

      ${list.map(m => `
        <div class="method-card">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <h3 style="margin:0; font-size:18px; color:var(--primary);">${window.renderMathInText(m.name)}</h3>
            <div>
              <span class="badge badge-blue">${m.category}</span>
              <span class="badge badge-slate">${m.subCategory}</span>
              <span class="badge badge-green">命中 ${m.problems.length} 道真题</span>
            </div>
          </div>

          <div class="method-trigger">⚡ 识别特征（看到什么就想到它）：${window.renderMathInText(m.trigger)}</div>

          <div class="kv-grid">
            <div class="kv-box"><strong>方法定义</strong>${window.renderMathInText(m.definition)}</div>
            <div class="kv-box"><strong>适用条件</strong>${window.renderMathInText(m.conditions)}</div>
            <div class="kv-box"><strong>具体构造方式</strong>${window.renderMathInText(m.construction)}</div>
            <div class="kv-box"><strong>数学原理</strong>${window.renderMathInText(m.principle)}</div>
            <div class="kv-box">
              <strong>标准使用步骤</strong>
              <ol style="margin:4px 0 0; padding-left:18px;">${m.steps.map(s => `<li>${window.renderMathInText(s)}</li>`).join('')}</ol>
            </div>
            <div class="kv-box">
              <strong>真题应用 · 易错点 · 同类迁移</strong>
              <div><b>真题应用：</b>${window.renderMathInText(m.application)}</div>
              <div style="margin-top:5px; color:#B91C1C;"><b>易错警示：</b>${window.renderMathInText(m.pitfalls)}</div>
              <div style="margin-top:5px; color:#065F46;"><b>迁移训练：</b>${window.renderMathInText(m.transfer)}</div>
            </div>
          </div>

          <div style="margin-top:12px; padding-top:10px; border-top:1px dashed var(--border); display:flex; align-items:center; flex-wrap:wrap; gap:6px;">
            <strong style="font-size:13px; color:var(--primary);">🔗 交叉索引真题：</strong>
            ${m.problems.map(pid => {
              const pr = getProblem(pid);
              return `<button class="xref-btn" onclick="navTo('detail','${pid}')">${pr.code}（${pr.year} ${pr.number}）· ${pr.title.slice(0,14)}…</button>`;
            }).join('')}
          </div>
        </div>
      `).join('')}
    `;
  }

  // =========================================================================
  // 页面四：辅助线专题（数据库表格 + 五步思维链 + 交互动态对比画板）
  // =========================================================================
  function renderAuxPage() {
    const sel = getAux(appState.auxSelectedId) || window.YN_AUX_LINES[0];

    return `
      <div class="section-card" style="margin-bottom:16px;">
        <h2 style="margin:0 0 6px; color:var(--primary); font-size:20px;">📐 辅助线专题研究与五步思维链条</h2>
        <p style="margin:0; font-size:13.5px; color:var(--text-muted);">
          拒绝“天降神线”！系统整理 9 道压轴真题的 <strong>${window.YN_AUX_LINES.length} 大核心辅助线构造方法</strong>，建立完整思维链：
          <strong>题目条件 → 思维联想 → 辅助线构造 → 新图形关系 → 解题突破口</strong>。点击下方任意一条辅助线即可立即在右侧画板动态演示！
        </p>
      </div>

      <div class="section-card">
        <h3 class="section-title">🎯 选中辅助线深度剖析与实时交互演示</h3>
        <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:14px;">
          ${window.YN_AUX_LINES.map(a => `
            <button class="filter-pill ${a.id === sel.id ? 'active' : ''}" onclick="navTo('aux','${a.id}')">${window.renderMathInText(a.type)}</button>
          `).join('')}
        </div>

        <div style="background:#FAFCFF; border:1px solid #BFDBFE; border-radius:12px; padding:16px; margin-bottom:16px;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <strong style="font-size:16px; color:var(--primary);">${window.renderMathInText(sel.type)}</strong>
            <div>
              ${sel.problems.map(pid => {
                const pr = getProblem(pid);
                return `<button class="xref-btn" onclick="navTo('detail','${pid}')">查看 ${pr.code}（${pr.number}）</button>`;
              }).join('')}
            </div>
          </div>
          <div class="chain-flow">
            ${sel.chain.map((text, idx) => {
              const labels = ['① 题目条件', '② 思维联想', '③ 辅助线构造', '④ 新图形关系', '⑤ 解题突破口'];
              return `<div class="chain-node"><div class="c-step">${labels[idx]}</div><div>${window.renderMathInText(text.replace(/^.*?：/, ''))}</div></div>`;
            }).join('')}
          </div>
        </div>

        <div id="auxGeoMount"></div>
      </div>

      <div class="section-card">
        <h3 class="section-title">📋 云南中考压轴题辅助线方法总数据库（点击行可切换演示）</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>辅助线类型</th><th>触发条件</th><th>构造方式</th><th>解决的问题</th><th>相关定理</th><th>涉及真题</th>
              </tr>
            </thead>
            <tbody>
              ${window.YN_AUX_LINES.map(a => `
                <tr style="cursor:pointer; ${a.id === sel.id ? 'background:#EFF6FF;' : ''}" onclick="navTo('aux','${a.id}')">
                  <td><strong>${window.renderMathInText(a.type)}</strong></td>
                  <td>${window.renderMathInText(a.trigger)}</td>
                  <td>${window.renderMathInText(a.construction)}</td>
                  <td>${window.renderMathInText(a.solves)}</td>
                  <td>${window.renderMathInText(a.theorems)}</td>
                  <td>
                    ${a.problems.map(pid => {
                      const pr = getProblem(pid);
                      return `<span class="badge badge-blue" style="margin:2px;">${pr.code}</span>`;
                    }).join('')}
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // 页面五：经典模型库 & 历年真题横向对比
  // =========================================================================
  function renderModelsPage() {
    return `
      <div class="section-card" style="margin-bottom:16px;">
        <h2 style="margin:0 0 6px; color:var(--primary); font-size:20px;">🏛️ 经典数学模型库与历年真题横向对比</h2>
        <p style="margin:0; font-size:13.5px; color:var(--text-muted);">所有模型均严格以本次整理的 9 道真实压轴题为依据，提炼跨题型迁移规律，实现“做一题、通一类”。</p>
      </div>

      <div class="grid-2" style="margin-bottom:20px;">
        ${window.YN_MODELS.map(md => `
          <div class="section-card" style="margin-bottom:0; display:flex; flex-direction:column; justify-content:space-between;">
            <div>
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:8px;">
                <span class="badge badge-blue">${md.category}</span>
                <span class="badge badge-amber">${md.frequency}</span>
              </div>
              <h3 style="margin:0 0 8px; font-size:17px; color:var(--primary);">${md.name}</h3>
              <p style="margin:0 0 10px; font-size:13.8px; color:var(--text-sub);">${window.renderMathInText(md.summary)}</p>
              <div style="background:#F8FAFC; border-left:3px solid var(--emerald); padding:8px 12px; border-radius:0 8px 8px 0; font-size:13px; margin-bottom:10px;">
                <b>核心心法：</b>${window.renderMathInText(md.structure)}
              </div>
              <div class="step-formula-box">${window.renderDisplayMath(md.keyFormula)}</div>
            </div>
            <div style="margin-top:12px; padding-top:10px; border-top:1px dashed var(--border);">
              <strong style="font-size:12.5px; color:var(--primary);">真实真题依据：</strong>
              ${md.problems.map(pid => {
                const pr = getProblem(pid);
                return `<button class="xref-btn" onclick="navTo('detail','${pid}')">${pr.code}（${pr.year} ${pr.number}）</button>`;
              }).join('')}
            </div>
          </div>
        `).join('')}
      </div>

      <div class="section-card">
        <h3 class="section-title">⚔️ 横向对比专题一：六道云南圆压轴题“切线判定”全路径大对比（2021–2026）</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>真题来源</th><th>题设核心信号</th><th>关键辅助线</th><th>导角/证垂直桥梁</th><th>命题特点与区分度</th></tr>
            </thead>
            <tbody>
              ${window.YN_COMPARISONS.tangentMatrix.map(row => `
                <tr>
                  <td><button class="xref-btn" onclick="navTo('detail','${row.problemId}')">${row.label}</button></td>
                  <td>${window.renderMathInText(row.givenSignal)}</td>
                  <td>${window.renderMathInText(row.auxLine)}</td>
                  <td>${window.renderMathInText(row.coreBridge)}</td>
                  <td>${window.renderMathInText(row.feature)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="section-card">
        <h3 class="section-title">⚠️ 横向对比专题二：极易混淆的方法与审题陷阱辨析</h3>
        <div class="grid-2">
          ${window.YN_COMPARISONS.confusablePairs.map(cp => `
            <div class="kv-box">
              <strong style="font-size:14.5px; color:#B91C1C;">${cp.pair}</strong>
              <div style="margin-top:6px;"><b>本质区别：</b>${window.renderMathInText(cp.diff)}</div>
              <div style="margin-top:6px; color:#065F46;"><b>实战对策：</b>${window.renderMathInText(cp.advice)}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  // =========================================================================
  // 页面六：动态解题实验室（全9题沉浸式交互画板）
  // =========================================================================
  function renderLabPage() {
    const p = getProblem(appState.labProblemId) || window.YN_PROBLEMS[0];
    return `
      <div class="section-card" style="margin-bottom:16px; padding:16px 20px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <div>
            <h2 style="margin:0; font-size:19px; color:var(--primary);">🧪 动态 SVG 几何与函数解题实验室</h2>
            <div style="font-size:13px; color:var(--text-muted);">拖动蓝色/橙色/紫色动点手柄，所有圆、切线、垂足、中点、抛物线与对称关系实时严格保约束重算！</div>
          </div>
          <button class="btn btn-primary" onclick="navTo('detail','${p.id}')">📖 查看当前题目完整七步解析 →</button>
        </div>
      </div>

      <div class="lab-layout">
        <div class="lab-sidebar">
          <div style="font-size:12px; font-weight:800; color:var(--text-muted); padding:4px 8px;">选择真题实验模型（${window.YN_PROBLEMS.length}套）</div>
          ${window.YN_PROBLEMS.map(item => `
            <button class="lab-item ${item.id === p.id ? 'active' : ''}" onclick="navTo('lab','${item.id}')">
              <div class="li-code">${item.code} · ${item.year} ${item.number}</div>
              <div class="li-title">${item.title}</div>
            </button>
          `).join('')}
        </div>

        <div>
          <div class="section-card" style="margin-bottom:14px; padding:14px 18px;">
            <div style="font-size:13.5px; color:var(--text-sub);">
              <strong style="color:var(--primary);">${p.code}（${p.year} ${p.number}）：</strong>
              ${window.renderMathInText(p.originalText)}
            </div>
          </div>
          <div id="labGeoMount"></div>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // 总渲染入口
  // =========================================================================
  function renderApp() {
    const main = document.getElementById('appMain');
    document.querySelectorAll('.nav-tab').forEach(btn => {
      const target = btn.getAttribute('data-page');
      const isActive = (target === appState.page) || (target === 'problems' && appState.page === 'detail');
      btn.classList.toggle('active', isActive);
    });

    if (appState.page === 'home') {
      main.innerHTML = renderHome();
    } else if (appState.page === 'problems') {
      main.innerHTML = renderProblemsList();
      bindProblemFilters();
    } else if (appState.page === 'detail') {
      main.innerHTML = renderProblemDetail();
      appState.activeBoard = window.mountGeometryBoard(document.getElementById('detailGeoMount'), appState.problemId);
    } else if (appState.page === 'methods') {
      main.innerHTML = renderMethodsPage();
      bindMethodFilters();
    } else if (appState.page === 'aux') {
      main.innerHTML = renderAuxPage();
      const sel = getAux(appState.auxSelectedId) || window.YN_AUX_LINES[0];
      appState.activeBoard = window.mountGeometryBoard(document.getElementById('auxGeoMount'), sel.demoProblemId, { initialStep: sel.demoStep });
    } else if (appState.page === 'models') {
      main.innerHTML = renderModelsPage();
    } else if (appState.page === 'lab') {
      main.innerHTML = renderLabPage();
      appState.activeBoard = window.mountGeometryBoard(document.getElementById('labGeoMount'), appState.labProblemId);
    }
  }

  function bindProblemFilters() {
    const input = document.getElementById('probSearchInput');
    if (input) {
      input.addEventListener('input', e => {
        appState.filterSearch = e.target.value;
        renderApp();
        const el = document.getElementById('probSearchInput');
        if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
      });
    }
    document.querySelectorAll('[data-pcat]').forEach(btn => {
      btn.addEventListener('click', () => {
        appState.filterCat = btn.getAttribute('data-pcat');
        renderApp();
      });
    });
    document.querySelectorAll('[data-pyear]').forEach(btn => {
      btn.addEventListener('click', () => {
        appState.filterYear = btn.getAttribute('data-pyear');
        renderApp();
      });
    });
  }

  function bindMethodFilters() {
    const input = document.getElementById('methodSearchInput');
    if (input) {
      input.addEventListener('input', e => {
        appState.methodSearch = e.target.value;
        renderApp();
        const el = document.getElementById('methodSearchInput');
        if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
      });
    }
    document.querySelectorAll('[data-mcat]').forEach(btn => {
      btn.addEventListener('click', () => {
        appState.methodCat = btn.getAttribute('data-mcat');
        renderApp();
      });
    });
  }

  // KaTeX 加载完毕后仅在首次初始化时重渲染一次，绝不中断用户正在进行的交互或自动播放
  let katexReadyApplied = false;
  window.onKatexReady = function () {
    if (katexReadyApplied) return;
    katexReadyApplied = true;
    renderApp();
  };

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.nav-tab').forEach(btn => {
      btn.addEventListener('click', () => navTo(btn.getAttribute('data-page')));
    });
    renderApp();
  });
})();
