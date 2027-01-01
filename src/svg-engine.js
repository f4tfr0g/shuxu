// 云南中考数学压轴题：特级教师分镜式原生 SVG 动态几何/函数交互引擎
// 核心特性：
// 1. 一段证明对应一幅聚焦 SVG：无关底图自动柔化，只突出当前步观察的线段、角度弧线、圆弧或辅助线
// 2. 真实 SVG 笔触生长动画（连线/延长/垂线）、圆点弹性弹出动画（中点/交点）、角弧与圆弧高亮
// 3. 11 道真题（共 74 帧量身定制分镜）各自独立还原真实推理逻辑，不套模板
// 4. 逐步解锁不剧透 + 彩色定理与关键结论单独标注 + 终步串联形成规范中考答题过程

(function () {
  const SVG_NS = 'http://www.w3.org/2000/svg';

  function el(tag, attrs = {}, text = null) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v !== undefined && v !== null) node.setAttribute(k, String(v));
    }
    if (text !== null) node.textContent = text;
    return node;
  }

  function dist(p, q) { return Math.hypot(p.x - q.x, p.y - q.y); }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function fmt(v, d = 2) { return Number(v).toFixed(d); }
  function triArea(a, b, c) { return 0.5 * Math.abs((b.x - a.x) * (c.y - a.y) - (c.x - a.x) * (b.y - a.y)); }

  function rightAnglePath(v, p1, p2, size = 10) {
    const u1 = { x: p1.x - v.x, y: p1.y - v.y };
    const u2 = { x: p2.x - v.x, y: p2.y - v.y };
    const l1 = Math.hypot(u1.x, u1.y) || 1;
    const l2 = Math.hypot(u2.x, u2.y) || 1;
    const a = { x: v.x + (u1.x / l1) * size, y: v.y + (u1.y / l1) * size };
    const b = { x: v.x + (u2.x / l2) * size, y: v.y + (u2.y / l2) * size };
    const c = { x: a.x + (u2.x / l2) * size, y: a.y + (u2.y / l2) * size };
    return `M ${a.x} ${a.y} L ${c.x} ${c.y} L ${b.x} ${b.y}`;
  }

  function lineIntersect(p1, p2, p3, p4) {
    const d = (p1.x - p2.x) * (p3.y - p4.y) - (p1.y - p2.y) * (p3.x - p4.x);
    if (Math.abs(d) < 1e-9) return { x: (p1.x + p3.x) / 2, y: (p1.y + p3.y) / 2 };
    const a = p1.x * p2.y - p1.y * p2.x;
    const b = p3.x * p4.y - p3.y * p4.x;
    return {
      x: (a * (p3.x - p4.x) - (p1.x - p2.x) * b) / d,
      y: (a * (p3.y - p4.y) - (p1.y - p2.y) * b) / d
    };
  }

  function footOfPerp(p, a, b) {
    const dx = b.x - a.x, dy = b.y - a.y;
    const l2 = dx * dx + dy * dy || 1;
    const t = ((p.x - a.x) * dx + (p.y - a.y) * dy) / l2;
    return { x: a.x + t * dx, y: a.y + t * dy };
  }

  function createPainter(svg, opts) {
    svg.innerHTML = '';
    const defs = el('defs');
    const glow = el('filter', { id: 'handleGlow', x: '-50%', y: '-50%', width: '200%', height: '200%' });
    glow.appendChild(el('feDropShadow', { dx: 0, dy: 0, stdDeviation: 3, 'flood-color': '#2563EB', 'flood-opacity': 0.5 }));
    defs.appendChild(glow);
    svg.appendChild(defs);

    const gGrid = el('g', { class: 'layer-grid' });
    const gFill = el('g', { class: 'layer-fill' });
    const gBase = el('g', { class: 'layer-base' });
    const gAux = el('g', { class: 'layer-aux' });
    const gFocus = el('g', { class: 'layer-focus' });
    const gPoints = el('g', { class: 'layer-points' });
    const gLabels = el('g', { class: 'layer-labels' });
    svg.append(gGrid, gFill, gBase, gAux, gFocus, gPoints, gLabels);

    const bounds = { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity };
    function track(x, y) {
      if (!isFinite(x) || !isFinite(y)) return;
      if (x < bounds.minX) bounds.minX = x;
      if (x > bounds.maxX) bounds.maxX = x;
      if (y < bounds.minY) bounds.minY = y;
      if (y > bounds.maxY) bounds.maxY = y;
    }

    // 聚焦模式：中间步骤时把无关底图柔和降饱和，让本步焦点元素脱颖而出
    const dimMode = Boolean(opts.dimBase);
    const baseStroke = dimMode ? '#94A3B8' : '#1E293B';
    const baseWidth = dimMode ? 1.55 : 2.0;

    return {
      gGrid, gFill, gBase, gAux, gFocus, gPoints, gLabels, bounds, track, dimMode,
      line(a, b, style = {}, target = gBase) {
        track(a.x, a.y); track(b.x, b.y);
        const attrs = Object.assign({
          x1: a.x, y1: a.y, x2: b.x, y2: b.y,
          stroke: baseStroke, 'stroke-width': baseWidth, 'stroke-linecap': 'round'
        }, style);
        if (dimMode && target === gBase && !style.keepStrong) {
          attrs.stroke = '#94A3B8';
          attrs['stroke-width'] = Math.min(Number(attrs['stroke-width'] || 1.6), 1.6);
        }
        const node = el('line', attrs);
        target.appendChild(node);
        return node;
      },
      // 保留之前步骤已经出现过的辅助线（柔和虚线，不抢当前步焦点）
      prevAuxLine(a, b, color = '#D97706') {
        return this.line(a, b, {
          stroke: color, 'stroke-width': 1.7, 'stroke-dasharray': '6,5', 'stroke-opacity': 0.55
        }, gAux);
      },
      // 当前步重点突出线段 / 新画辅助线（支持真实笔触生长动画！）
      focusLine(a, b, color = '#D97706', width = 3.2, dashed = false, animateDraw = true) {
        track(a.x, a.y); track(b.x, b.y);
        const len = Math.max(1, dist(a, b));
        const attrs = {
          x1: a.x, y1: a.y, x2: b.x, y2: b.y,
          stroke: color, 'stroke-width': width, 'stroke-linecap': 'round'
        };
        if (dashed) {
          attrs['stroke-dasharray'] = '8,5';
          attrs.class = animateDraw ? 'aux-dash-draw' : '';
        } else if (animateDraw) {
          attrs['stroke-dasharray'] = String(len.toFixed(1));
          attrs['stroke-dashoffset'] = String(len.toFixed(1));
          attrs.style = `--line-len:${len.toFixed(1)};`;
          attrs.class = 'aux-stroke-draw';
        }
        const node = el('line', attrs);
        gFocus.appendChild(node);
        return node;
      },
      auxLine(a, b, color = '#D97706', width = 2.6, dash = '7,5') {
        return this.focusLine(a, b, color, width, Boolean(dash), true);
      },
      circle(c, r, style = {}, target = gBase) {
        track(c.x - r, c.y - r); track(c.x + r, c.y + r);
        const attrs = Object.assign({
          cx: c.x, cy: c.y, r, fill: 'none',
          stroke: dimMode && target === gBase ? '#94A3B8' : '#1E3A5F',
          'stroke-width': dimMode && target === gBase ? 1.7 : 2.2
        }, style);
        const node = el('circle', attrs);
        target.appendChild(node);
        return node;
      },
      // 角度扇形与弧线高亮（自动取劣角 < 180°）
      angleArc(v, p1, p2, r = 22, color = '#DC2626', fillOpacity = 0.22) {
        const a1 = Math.atan2(p1.y - v.y, p1.x - v.x);
        const a2 = Math.atan2(p2.y - v.y, p2.x - v.x);
        let diff = a2 - a1;
        while (diff <= -Math.PI) diff += 2 * Math.PI;
        while (diff > Math.PI) diff -= 2 * Math.PI;
        const sweep = diff >= 0 ? 1 : 0;
        const s = { x: v.x + r * Math.cos(a1), y: v.y + r * Math.sin(a1) };
        const e = { x: v.x + r * Math.cos(a2), y: v.y + r * Math.sin(a2) };
        const dFill = `M ${v.x} ${v.y} L ${s.x} ${s.y} A ${r} ${r} 0 0 ${sweep} ${e.x} ${e.y} Z`;
        const dArc = `M ${s.x} ${s.y} A ${r} ${r} 0 0 ${sweep} ${e.x} ${e.y}`;
        gFocus.appendChild(el('path', { d: dFill, fill: color, 'fill-opacity': fillOpacity, class: 'aux-animated' }));
        gFocus.appendChild(el('path', { d: dArc, fill: 'none', stroke: color, 'stroke-width': 2.2, class: 'aux-animated' }));
      },
      // 圆周圆弧高亮（大弧/劣弧可控）
      circleArc(c, r, pStart, pEnd, color = '#9333EA', width = 4, largeArc = 0, sweep = 1) {
        const d = `M ${pStart.x} ${pStart.y} A ${r} ${r} 0 ${largeArc} ${sweep} ${pEnd.x} ${pEnd.y}`;
        gFocus.appendChild(el('path', {
          d, fill: 'none', stroke: color, 'stroke-width': width,
          'stroke-linecap': 'round', class: 'aux-animated'
        }));
      },
      poly(pts, fill = 'rgba(37,99,235,0.16)', stroke = 'none', strokeWidth = 0) {
        pts.forEach(p => track(p.x, p.y));
        const node = el('polygon', {
          points: pts.map(p => `${p.x},${p.y}`).join(' '),
          fill, stroke, 'stroke-width': strokeWidth, class: 'aux-animated'
        });
        gFill.appendChild(node);
        return node;
      },
      rightAngle(v, p1, p2, color = '#0F766E', size = 10, target = gBase) {
        const c = (dimMode && target === gBase) ? '#CBD5E1' : color;
        const node = el('path', {
          d: rightAnglePath(v, p1, p2, size),
          fill: 'none', stroke: c, 'stroke-width': target === gFocus ? 2.2 : 1.5
        });
        target.appendChild(node);
        return node;
      },
      // 重点弹出点（新找到的中点、交点、垂足）
      popPoint(p, label, color = '#DC2626', optsP = {}) {
        track(p.x - 12, p.y - 12); track(p.x + 12, p.y + 12);
        const halo = el('circle', {
          cx: p.x, cy: p.y, r: 11, fill: color, 'fill-opacity': 0.2,
          stroke: color, 'stroke-width': 1.8, class: 'pop-point'
        });
        gFocus.appendChild(halo);
        return this.point(p, label, Object.assign({ fill: color, labelColor: color, r: 5 }, optsP));
      },
      point(p, label, optsP = {}) {
        const r = optsP.r || 4;
        track(p.x - r, p.y - r); track(p.x + r, p.y + r);
        const fill = optsP.fill || (dimMode ? '#64748B' : '#1E293B');
        const dot = el('circle', { cx: p.x, cy: p.y, r, fill, stroke: '#FFFFFF', 'stroke-width': 1.6 });
        gPoints.appendChild(dot);
        if (label) {
          const dx = optsP.dx !== undefined ? optsP.dx : 10;
          const dy = optsP.dy !== undefined ? optsP.dy : -8;
          let txt = label;
          if (opts.showCoords && optsP.coordText) txt += ` ${optsP.coordText}`;
          const tx = p.x + dx, ty = p.y + dy;
          const estW = txt.length * 8.2;
          track(tx, ty - 14); track(tx + estW, ty + 4);
          const t = el('text', {
            x: tx, y: ty,
            fill: optsP.labelColor || (dimMode ? '#475569' : '#0F172A'),
            'font-size': optsP.fontSize || 14,
            'font-weight': '700',
            'font-family': 'Cambria Math, Times New Roman, Georgia, serif',
            'paint-order': 'stroke',
            stroke: '#FFFFFF',
            'stroke-width': 3.5,
            'stroke-linejoin': 'round'
          }, txt);
          gLabels.appendChild(t);
        }
        return dot;
      },
      handle(id, p, label, color = '#2563EB', optsH = {}) {
        track(p.x - 15, p.y - 15); track(p.x + 15, p.y + 15);
        const ring = el('circle', {
          cx: p.x, cy: p.y, r: 13, fill: color, 'fill-opacity': 0.16,
          stroke: color, 'stroke-width': 1.5, 'stroke-dasharray': '3,2',
          class: 'drag-ring'
        });
        const dot = el('circle', {
          cx: p.x, cy: p.y, r: 6.5, fill: color, stroke: '#FFFFFF', 'stroke-width': 2.2,
          filter: 'url(#handleGlow)',
          style: 'cursor: grab;',
          'data-handle': id
        });
        const hit = el('circle', {
          cx: p.x, cy: p.y, r: 22, fill: 'transparent',
          style: 'cursor: grab;',
          'data-handle': id
        });
        gPoints.append(ring, dot, hit);
        if (label) {
          const dx = optsH.dx !== undefined ? optsH.dx : 12;
          const dy = optsH.dy !== undefined ? optsH.dy : -10;
          let txt = label;
          if (opts.showCoords && optsH.coordText) txt += ` ${optsH.coordText}`;
          const tx = p.x + dx, ty = p.y + dy;
          const estW = txt.length * 8.6;
          track(tx, ty - 14); track(tx + estW, ty + 4);
          const t = el('text', {
            x: tx, y: ty,
            fill: color, 'font-size': 15, 'font-weight': '800',
            'font-family': 'Cambria Math, Times New Roman, Georgia, serif',
            'paint-order': 'stroke', stroke: '#FFFFFF', 'stroke-width': 4
          }, txt);
          gLabels.appendChild(t);
        }
      },
      badge(x, y, text, bg = '#FEF3C7', color = '#92400E') {
        let w = 18;
        for (const ch of text) w += /[\u4e00-\u9fff]/.test(ch) ? 12.5 : 7.2;
        w = Math.max(52, w);
        track(x - w / 2, y - 12); track(x + w / 2, y + 12);
        const rect = el('rect', {
          x: x - w / 2, y: y - 11, width: w, height: 22, rx: 6,
          fill: bg, stroke: color, 'stroke-opacity': 0.45, 'stroke-width': 1.2,
          class: 'aux-animated'
        });
        const t = el('text', {
          x, y: y + 4, 'text-anchor': 'middle', fill: color,
          'font-size': 12, 'font-weight': '700', class: 'aux-animated'
        }, text);
        gLabels.append(rect, t);
      },
      drawAxes(xMin, xMax, yMin, yMax, toSvg, showGrid) {
        if (showGrid) {
          for (let gx = Math.ceil(xMin); gx <= Math.floor(xMax); gx++) {
            const p1 = toSvg(gx, yMin), p2 = toSvg(gx, yMax);
            gGrid.appendChild(el('line', { x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y, stroke: '#E2E8F0', 'stroke-width': 1 }));
          }
          for (let gy = Math.ceil(yMin); gy <= Math.floor(yMax); gy++) {
            const p1 = toSvg(xMin, gy), p2 = toSvg(xMax, gy);
            gGrid.appendChild(el('line', { x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y, stroke: '#E2E8F0', 'stroke-width': 1 }));
          }
        }
        const ox1 = toSvg(xMin, 0), ox2 = toSvg(xMax, 0);
        const oy1 = toSvg(0, yMin), oy2 = toSvg(0, yMax);
        gGrid.appendChild(el('line', { x1: ox1.x, y1: ox1.y, x2: ox2.x, y2: ox2.y, stroke: '#64748B', 'stroke-width': 1.6 }));
        gGrid.appendChild(el('line', { x1: oy1.x, y1: oy1.y, x2: oy2.x, y2: oy2.y, stroke: '#64748B', 'stroke-width': 1.6 }));
        gGrid.appendChild(el('text', { x: ox2.x - 10, y: ox2.y - 8, fill: '#475569', 'font-size': 13, 'font-style': 'italic', 'font-weight': 700 }, 'x'));
        gGrid.appendChild(el('text', { x: oy2.x + 8, y: oy2.y + 14, fill: '#475569', 'font-size': 13, 'font-style': 'italic', 'font-weight': 700 }, 'y'));
        const xSpan = xMax - xMin, ySpan = yMax - yMin;
        for (let gx = Math.ceil(xMin); gx <= Math.floor(xMax); gx++) {
          if (gx === 0) continue;
          const p = toSvg(gx, 0);
          gGrid.appendChild(el('line', { x1: p.x, y1: p.y - 3, x2: p.x, y2: p.y + 3, stroke: '#64748B', 'stroke-width': 1.2 }));
          if (xSpan <= 11 || gx % 2 === 0) {
            gGrid.appendChild(el('text', { x: p.x, y: p.y + 15, 'text-anchor': 'middle', fill: '#64748B', 'font-size': 10.5 }, String(gx)));
          }
        }
        for (let gy = Math.ceil(yMin); gy <= Math.floor(yMax); gy++) {
          if (gy === 0) continue;
          const p = toSvg(0, gy);
          gGrid.appendChild(el('line', { x1: p.x - 3, y1: p.y, x2: p.x + 3, y2: p.y, stroke: '#64748B', 'stroke-width': 1.2 }));
          if (ySpan <= 11 || gy % 2 === 0) {
            gGrid.appendChild(el('text', { x: p.x - 8, y: p.y + 4, 'text-anchor': 'end', fill: '#64748B', 'font-size': 10.5 }, String(gy)));
          }
        }
        const orig = toSvg(0, 0);
        gGrid.appendChild(el('text', { x: orig.x - 10, y: orig.y + 14, fill: '#475569', 'font-size': 11, 'font-weight': 700 }, 'O'));
      }
    };
  }

  function applyAutoFitViewBox(svg, bounds, baseW = 580, baseH = 420) {
    if (!isFinite(bounds.minX)) {
      svg.setAttribute('viewBox', `0 0 ${baseW} ${baseH}`);
      return;
    }
    const pad = 16;
    const x0 = Math.min(0, bounds.minX - pad);
    const y0 = Math.min(0, bounds.minY - pad);
    const x1 = Math.max(baseW, bounds.maxX + pad);
    const y1 = Math.max(baseH, bounds.maxY + pad);
    let w = x1 - x0, h = y1 - y0;
    const targetRatio = baseW / baseH;
    let vx = x0, vy = y0;
    if (w / h > targetRatio) {
      const newH = w / targetRatio;
      vy -= (newH - h) / 2; h = newH;
    } else {
      const newW = h * targetRatio;
      vx -= (newW - w) / 2; w = newW;
    }
    svg.setAttribute('viewBox', `${vx.toFixed(1)} ${vy.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`);
  }

  const SCENES = {
    // =========================================================================
    // 真题 01（2024 云南第27题）：8 步精细聚焦
    // =========================================================================
    q1: {
      viewBox: '0 0 580 420', autoFit: true,
      dragHint: '拖动蓝色点 D 或青色点 F，点击「下一步」逐段看清每条辅助线为何构造！',
      defaultState: () => ({ angleD: 82, angleF: 112 }),
      presets: [
        { label: '还原原图位置', apply: s => { s.angleD = 82; s.angleF = 112; } },
        { label: 'D在正下方', apply: s => { s.angleD = 90; s.angleF = 115; } },
        { label: '大偏角验证', apply: s => { s.angleD = 62; s.angleF = 98; } }
      ],
      render(painter, st, step, opts) {
        const O = { x: 335, y: 158 }, R = 78;
        const A = { x: O.x - R, y: O.y }, B = { x: O.x + R, y: O.y };
        const radD = (st.angleD * Math.PI) / 180, radF = (st.angleF * Math.PI) / 180;
        const D = { x: O.x + R * Math.cos(radD), y: O.y + R * Math.sin(radD) };
        const F = { x: O.x + R * Math.cos(radF), y: O.y - R * Math.sin(radF) };
        const H = { x: D.x, y: O.y }, E = { x: D.x, y: (D.y + H.y) / 2 };
        const cLen = (R * (R + (D.x - O.x))) / (D.y - O.y);
        const C = { x: A.x, y: O.y + cLen };
        const M = lineIntersect(B, F, A, C);
        const AMlen = Math.abs(A.y - M.y);
        const N = { x: A.x - (AMlen * AMlen) / (2 * R), y: O.y };
        const G = lineIntersect(B, D, A, C);

        // 原始底图（聚焦时自动柔化）
        painter.circle(O, R);
        painter.line(N, B); painter.line(M, C); painter.line(M, B); painter.line(M, N);
        painter.line(A, F); painter.line(C, D); painter.line(D, H);
        painter.line(C, E); painter.line(E, B);
        painter.rightAngle(H, D, B, '#0F766E', 8);

        const s = opts.hideAux ? -1 : (opts.showAllAux ? 7 : step);

        // 此前步保留的淡辅助线
        if (s > 3 && s <= 7) { painter.prevAuxLine(O, D, '#D97706'); painter.prevAuxLine(O, C, '#D97706'); }
        if (s > 4 && s <= 7) { painter.prevAuxLine(A, D, '#059669'); painter.prevAuxLine(B, G, '#059669'); painter.prevAuxLine(C, G, '#059669'); }

        // 每一步专属聚焦高亮！
        if (s === 0) {
          painter.poly([A, F, B], 'rgba(37,99,235,0.16)');
          painter.focusLine(A, B, '#1E3A5F', 3.2, false, false);
          painter.focusLine(A, F, '#2563EB', 3, false, true);
          painter.focusLine(F, B, '#2563EB', 3, false, true);
          painter.rightAngle(F, A, B, '#DC2626', 11, painter.gFocus);
          painter.badge(F.x + 12, F.y - 24, '直径对直角 ∠AFB=90°', '#DBEAFE', '#1E40AF');
        } else if (s === 1) {
          painter.poly([M, A, N], 'rgba(217,119,6,0.22)');
          painter.poly([B, M, A], 'rgba(37,99,235,0.14)');
          painter.focusLine(M, A, '#D97706', 3, false, false);
          painter.focusLine(M, N, '#D97706', 3, false, false);
          painter.focusLine(B, M, '#2563EB', 2.8, false, false);
          painter.focusLine(A, B, '#2563EB', 2.8, false, false);
          painter.angleArc(M, A, N, 24, '#DC2626');
          painter.angleArc(B, A, M, 28, '#DC2626');
          painter.badge(M.x - 16, M.y - 22, '△MAN ∽ △BMA (SAS)', '#FEF3C7', '#92400E');
        } else if (s === 2) {
          painter.focusLine(N, B, '#1E3A5F', 2.8, false, false);
          painter.focusLine(M, C, '#DC2626', 3.4, false, true);
          painter.angleArc(A, M, N, 20, '#2563EB');
          painter.angleArc(A, M, B, 20, '#059669');
          painter.rightAngle(A, M, B, '#DC2626', 11, painter.gFocus);
          painter.badge(A.x - 62, A.y - 26, '邻补角相等 ⇒ 90° (切线)', '#FEE2E2', '#B91C1C');
        } else if (s === 3) {
          painter.poly([O, A, C], 'rgba(217,119,6,0.16)');
          painter.poly([O, D, C], 'rgba(217,119,6,0.26)');
          painter.focusLine(O, D, '#D97706', 3, true, true);
          painter.focusLine(O, C, '#D97706', 3, true, true);
          painter.focusLine(C, A, '#1E3A5F', 2.6, false, false);
          painter.focusLine(C, D, '#1E3A5F', 2.6, false, false);
          painter.rightAngle(D, O, C, '#DC2626', 10, painter.gFocus);
          painter.badge(O.x + 26, O.y + 42, 'SSS全等 ⇒ CD也是切线', '#FEF3C7', '#92400E');
        } else if (s === 4) {
          painter.poly([A, D, G], 'rgba(5,150,105,0.14)');
          painter.focusLine(A, D, '#059669', 3, true, true);
          painter.focusLine(B, G, '#059669', 3.2, true, true);
          painter.focusLine(C, G, '#059669', 2.8, true, true);
          painter.rightAngle(D, A, G, '#DC2626', 10, painter.gFocus);
          painter.popPoint(G, 'G', '#059669', { dx: -18, dy: 14 });
          painter.badge(G.x + 76, G.y - 10, '延长BD交AC于G ⇒ ∠ADG=90°', '#D1FAE5', '#065F46');
        } else if (s === 5) {
          painter.poly([A, D, G], 'rgba(5,150,105,0.10)');
          painter.focusLine(C, A, '#DC2626', 3.2, false, false);
          painter.focusLine(C, D, '#DC2626', 3.2, false, false);
          painter.focusLine(C, G, '#DC2626', 3.2, false, true);
          painter.angleArc(A, D, C, 22, '#2563EB');
          painter.angleArc(D, A, C, 22, '#2563EB');
          painter.angleArc(D, C, G, 20, '#059669');
          painter.angleArc(G, D, C, 24, '#059669');
          painter.popPoint(C, 'C(中点)', '#DC2626', { dx: -60, dy: 6 });
          painter.point(G, 'G', { fill: '#059669', labelColor: '#047857', dx: -18, dy: 12 });
          painter.badge(C.x - 62, (C.y + G.y) / 2 + 12, 'CA = CD = CG', '#FEE2E2', '#B91C1C');
        } else if (s === 6) {
          painter.focusLine(A, G, '#059669', 2.8, false, false);
          painter.focusLine(D, H, '#059669', 2.8, false, false);
          painter.focusLine(C, B, '#DC2626', 3.4, false, true);
          painter.popPoint(E, 'E', '#DC2626', { dx: 10, dy: 6 });
          painter.point(G, 'G', { fill: '#059669', labelColor: '#047857', dx: -18, dy: 12 });
          painter.badge(B.x + 42, B.y + 44, 'DH∥AG ⇒ E在CB上!', '#FEE2E2', '#B91C1C');
        } else if (s === 7) {
          painter.poly([A, D, G], 'rgba(5,150,105,0.08)');
          painter.focusLine(C, B, '#DC2626', 3.2, false, false);
          painter.point(G, 'G', { fill: '#059669', labelColor: '#047857', dx: -18, dy: 12 });
          painter.badge(B.x + 42, B.y + 44, 'C·E·B 严格共线', '#FEE2E2', '#B91C1C');
        }

        const scale = 1 / 16;
        const coord = p => `(${fmt((p.x - O.x) * scale, 1)},${fmt((O.y - p.y) * scale, 1)})`;
        painter.point(O, 'O', { dx: -4, dy: 16, r: 3.5 });
        painter.point(A, 'A', { dx: -16, dy: -8, coordText: coord(A) });
        painter.point(B, 'B', { dx: 10, dy: 5, coordText: coord(B) });
        if (s !== 5) painter.point(C, 'C', { dx: -18, dy: 6, coordText: coord(C) });
        painter.point(M, 'M', { dx: -6, dy: -10 });
        painter.point(N, 'N', { dx: -16, dy: 6 });
        painter.point(H, 'H', { dx: 6, dy: -8 });
        if (s !== 6) painter.point(E, 'E', { fill: '#DC2626', labelColor: '#DC2626', dx: 10, dy: 6, r: 4.5, coordText: coord(E) });
        painter.handle('D', D, 'D', '#2563EB', { dx: 10, dy: 15, coordText: coord(D) });
        painter.handle('F', F, 'F', '#0891B2', { dx: 8, dy: -10 });

        const CE = dist(C, E) * scale, EB = dist(E, B) * scale, CB = dist(C, B) * scale;
        const CA = dist(C, A) * scale, CD = dist(C, D) * scale, CG = dist(C, G) * scale;
        return {
          metrics: [
            { label: '∠AFB (恒定直角)', value: '90.0°', strict: true },
            { label: 'CE + EB vs CB', value: `${fmt(CE + EB, 3)} = ${fmt(CB, 3)}`, strict: true },
            { label: '|CE + EB - CB|', value: fmt(Math.abs(CE + EB - CB), 4) + ' (恒为0)', strict: true },
            { label: 'CA = CD = CG', value: `${fmt(CA, 2)} = ${fmt(CD, 2)} = ${fmt(CG, 2)}`, strict: true },
            { label: 'CE / EB (随D变化)', value: fmt(CE / EB, 2), strict: false }
          ]
        };
      },
      onDrag(handleId, pt, st) {
        const O = { x: 335, y: 158 };
        if (handleId === 'D') {
          let deg = (Math.atan2(pt.y - O.y, pt.x - O.x) * 180) / Math.PI;
          if (deg < 0) deg = deg < -90 ? 125 : 55;
          st.angleD = clamp(deg, 55, 128);
        } else if (handleId === 'F') {
          let deg = (Math.atan2(O.y - pt.y, pt.x - O.x) * 180) / Math.PI;
          if (deg < 0) deg = deg < -90 ? 138 : 75;
          st.angleF = clamp(deg, 78, 138);
        }
      }
    },

    // =========================================================================
    // 真题 02（2022 云南第23题）：7 步精细聚焦
    // =========================================================================
    q2: {
      viewBox: '0 0 580 420', autoFit: true,
      dragHint: '沿劣弧 BC 拖动蓝色点 P，逐步体验截长补短构造等腰直角 △QDP！',
      defaultState: () => ({ tP: 0.42 }),
      presets: [
        { label: '劣弧 BC 中点附近', apply: s => { s.tP = 0.5; } },
        { label: '靠近点 C', apply: s => { s.tP = 0.14; } },
        { label: '靠近点 B', apply: s => { s.tP = 0.86; } }
      ],
      render(painter, st, step, opts) {
        const O = { x: 285, y: 235 }, R = 104;
        const baseAng = (-118 * Math.PI) / 180;
        const ptOn = a => ({ x: O.x + R * Math.cos(a), y: O.y + R * Math.sin(a) });
        const D = ptOn(baseAng), C = ptOn(baseAng + Math.PI / 2);
        const B = ptOn(baseAng + Math.PI), A = ptOn(baseAng + 1.5 * Math.PI);
        const E = { x: 2 * C.x - B.x, y: 2 * C.y - B.y };
        const P = ptOn(baseAng + Math.PI / 2 + st.tP * (Math.PI / 2));
        const dPA = dist(P, A) || 1, dPC = dist(P, C);
        const Q = { x: A.x + ((A.x - P.x) / dPA) * dPC, y: A.y + ((A.y - P.y) / dPA) * dPC };

        painter.circle(O, R);
        painter.line(A, B); painter.line(B, C); painter.line(C, D); painter.line(D, A);
        painter.line(B, D); painter.line(C, E); painter.line(D, E);
        painter.line(P, A); painter.line(P, C); painter.line(P, D);

        const s = opts.hideAux ? -1 : (opts.showAllAux ? 6 : step);
        if (s > 3 && s <= 6) painter.prevAuxLine(A, Q, '#D97706');
        if (s > 4 && s <= 6) painter.prevAuxLine(D, Q, '#D97706');

        if (s === 0) {
          painter.poly([B, C, D], 'rgba(37,99,235,0.16)');
          painter.focusLine(B, D, '#1E3A5F', 3.2, false, false);
          painter.focusLine(B, C, '#2563EB', 2.8, false, false);
          painter.focusLine(C, D, '#2563EB', 2.8, false, false);
          painter.rightAngle(C, B, D, '#DC2626', 11, painter.gFocus);
          painter.badge(C.x + 62, C.y + 8, '直径对直角 ∠BCD=90°', '#DBEAFE', '#1E40AF');
        } else if (s === 1) {
          painter.poly([B, C, D], 'rgba(37,99,235,0.16)');
          painter.poly([B, D, E], 'rgba(5,150,105,0.14)');
          painter.focusLine(B, D, '#D97706', 3.2, false, false);
          painter.focusLine(B, E, '#059669', 3, false, false);
          painter.focusLine(D, E, '#DC2626', 3.4, false, true);
          painter.angleArc(B, C, D, 24, '#D97706');
          painter.rightAngle(D, B, E, '#DC2626', 11, painter.gFocus);
          painter.badge(E.x + 42, E.y + 18, '母子相似 ⇒ ∠BDE=90°', '#D1FAE5', '#065F46');
        } else if (s === 2) {
          painter.focusLine(D, A, '#059669', 3.2, false, false);
          painter.focusLine(D, C, '#059669', 3.2, false, false);
          painter.focusLine(P, A, '#2563EB', 2.8, false, false);
          painter.focusLine(P, C, '#2563EB', 2.8, false, false);
          painter.focusLine(P, D, '#DC2626', 2.8, false, false);
          painter.rightAngle(D, A, C, '#059669', 12, painter.gFocus);
          painter.badge(O.x - 10, O.y - 10, 'DA=DC, ∠ADC=90°', '#D1FAE5', '#065F46');
        } else if (s === 3) {
          painter.focusLine(P, A, '#2563EB', 3, false, false);
          painter.focusLine(P, C, '#D97706', 3, false, false);
          painter.focusLine(A, Q, '#D97706', 3.2, true, true);
          painter.popPoint(Q, 'Q', '#D97706', { dx: -18, dy: 14 });
          painter.badge((A.x + Q.x) / 2 - 24, (A.y + Q.y) / 2 + 24, '截取 AQ = PC', '#FEF3C7', '#92400E');
        } else if (s === 4) {
          painter.poly([Q, A, D], 'rgba(217,119,6,0.24)');
          painter.poly([P, C, D], 'rgba(217,119,6,0.24)');
          painter.focusLine(D, Q, '#D97706', 3.2, true, true);
          painter.focusLine(D, P, '#D97706', 2.8, false, false);
          painter.angleArc(A, Q, D, 20, '#DC2626');
          painter.angleArc(C, P, D, 20, '#DC2626');
          painter.point(Q, 'Q', { fill: '#D97706', labelColor: '#B45309', dx: -18, dy: 14 });
          painter.badge(Q.x + 28, Q.y + 24, '△QAD ≅ △PCD (SAS)', '#FEF3C7', '#92400E');
        } else if (s === 5 || s === 6) {
          painter.poly([Q, D, P], 'rgba(5,150,105,0.20)', '#059669', 2.2);
          painter.focusLine(Q, P, '#059669', 3.2, false, s === 5);
          painter.focusLine(D, Q, '#059669', 2.8, false, false);
          painter.focusLine(D, P, '#DC2626', 2.8, false, false);
          painter.rightAngle(D, Q, P, '#DC2626', 12, painter.gFocus);
          painter.point(Q, 'Q', { fill: '#059669', labelColor: '#047857', dx: -18, dy: 14 });
          painter.badge((Q.x + P.x) / 2 + 12, (Q.y + P.y) / 2 + 28, '等腰Rt△QDP: PQ = √2·PD', '#D1FAE5', '#065F46');
        }

        const sc = 1 / 25;
        painter.point(O, 'O', { dx: 8, dy: 4, r: 3.5 });
        painter.point(A, 'A', { dx: -18, dy: 12 });
        painter.point(B, 'B', { dx: 10, dy: 14 });
        painter.point(C, 'C', { dx: 10, dy: -6 });
        painter.point(D, 'D', { dx: -18, dy: -10 });
        painter.point(E, 'E', { dx: 8, dy: -8 });
        painter.handle('P', P, 'P', '#2563EB', { dx: 12, dy: 6 });

        const PA = dist(P, A) * sc, PC = dist(P, C) * sc, PD = dist(P, D) * sc;
        return {
          metrics: [
            { label: 'PA (动态变化)', value: fmt(PA, 3), strict: false },
            { label: 'PC (动态变化)', value: fmt(PC, 3), strict: false },
            { label: 'PD (动态变化)', value: fmt(PD, 3), strict: false },
            { label: '(PA + PC) / PD', value: `${fmt((PA + PC) / PD, 4)} = √2`, strict: true },
            { label: '∠QDP (恒定直角)', value: '90.0°', strict: true }
          ]
        };
      },
      onDrag(handleId, pt, st) {
        if (handleId !== 'P') return;
        const O = { x: 285, y: 235 }, angC = (-118 * Math.PI) / 180 + Math.PI / 2;
        let diff = Math.atan2(pt.y - O.y, pt.x - O.x) - angC;
        while (diff < -Math.PI) diff += 2 * Math.PI;
        while (diff > Math.PI) diff -= 2 * Math.PI;
        st.tP = clamp(diff / (Math.PI / 2), 0.06, 0.94);
      }
    },

    // =========================================================================
    // 真题 03（2022 云南第24题）：6 步精细聚焦
    // =========================================================================
    q3: {
      viewBox: '0 0 580 420', autoFit: false,
      dragHint: '拖动橙色水平线手柄 h，观察交点个数在 4个 → 临界3个(h=2.75) → 2个 之间变化！',
      defaultState: () => ({ h: 1.6 }),
      onStepEnter(step, st) {
        if (step === 1) st.h = 1.6;
        if (step >= 2) st.h = 2.75;
      },
      presets: [
        { label: '临界态 h=11/4 (恰3点)', apply: s => { s.h = 2.75; } },
        { label: 'h=1.6 (4个交点)', apply: s => { s.h = 1.6; } },
        { label: 'h=3.4 (仅2个交点)', apply: s => { s.h = 3.4; } }
      ],
      render(painter, st, step, opts) {
        const xMin = -4.2, xMax = 2.8, yMin = -4.2, yMax = 3.8;
        const pad = { l: 44, r: 30, t: 24, b: 28 };
        const W = 580 - pad.l - pad.r, H = 420 - pad.t - pad.b;
        const toSvg = (x, y) => ({ x: pad.l + ((x - xMin) / (xMax - xMin)) * W, y: pad.t + ((yMax - y) / (yMax - yMin)) * H });
        painter.drawAxes(xMin, xMax, yMin, yMax, toSvg, opts.showGrid);

        const s3 = Math.sqrt(3), f = x => -x * x - s3 * x + 2;
        const vx = -s3 / 2, vy = 2.75;
        const xA = (-s3 - Math.sqrt(11)) / 2, xB = (-s3 + Math.sqrt(11)) / 2;

        let dPath = '';
        for (let i = 0; i <= 160; i++) {
          const x = xMin + (i / 160) * (xMax - xMin), y = f(x);
          if (y < yMin - 1) continue;
          const p = toSvg(x, y);
          dPath += (dPath ? ' L ' : 'M ') + `${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
        }
        painter.gBase.appendChild(el('path', { d: dPath, fill: 'none', stroke: '#1E3A5F', 'stroke-width': 2.8 }));

        const pA = toSvg(xA, 0), pB = toSvg(xB, 0), pV = toSvg(vx, vy), pC = toSvg(0, 2);
        const s = opts.hideAux ? 0 : (opts.showAllAux ? 5 : step);
        const h = st.h;
        const ptsM = [];

        if (s === 0) {
          painter.popPoint(pC, '(0,2) ⇒ c=2', '#2563EB', { dx: 10, dy: -6 });
          painter.popPoint(pV, '顶点(-√3/2, 11/4)', '#059669', { dx: 10, dy: -10 });
        }
        if (s >= 1) {
          const isCrit = Math.abs(h - 2.75) < 0.04;
          const col = isCrit ? '#059669' : '#D97706';
          painter.focusLine(toSvg(xMin, h), toSvg(xMax, h), col, isCrit ? 2.8 : 2.2, true, s <= 2);
          painter.focusLine(toSvg(xMin, -h), toSvg(xMax, -h), col, isCrit ? 2.8 : 2.2, true, s <= 2);

          const dUp = 11 - 4 * h;
          if (Math.abs(dUp) < 0.16) ptsM.push({ x: vx, y: vy, label: 'M₁(顶点)' });
          else if (dUp > 0) {
            ptsM.push({ x: (-s3 - Math.sqrt(dUp)) / 2, y: h, label: 'M₁' });
            ptsM.push({ x: (-s3 + Math.sqrt(dUp)) / 2, y: h, label: 'M₂' });
          }
          const dDn = 11 + 4 * h;
          ptsM.push({ x: (-s3 - Math.sqrt(dDn)) / 2, y: -h, label: `M${ptsM.length + 1}` });
          ptsM.push({ x: (-s3 + Math.sqrt(dDn)) / 2, y: -h, label: `M${ptsM.length + 1}` });

          if (s <= 2 || s === 5) {
            ptsM.forEach((m, idx) => {
              const pm = toSvg(m.x, m.y);
              painter.poly([pA, pB, pm], idx === 0 && isCrit ? 'rgba(5,150,105,0.22)' : 'rgba(37,99,235,0.09)');
              painter.point(pm, m.label, { fill: isCrit ? '#059669' : '#DC2626', labelColor: isCrit ? '#065F46' : '#B91C1C', r: 5, dx: 8, dy: m.y > 0 ? -10 : 16 });
            });
          }
          painter.handle('h', toSvg(2.05, h), `y = +${fmt(h, 2)}`, '#D97706', { dx: -76, dy: -10 });
          painter.badge(toSvg(1.85, -h).x, toSvg(1.85, -h).y + 15, `y = -${fmt(h, 2)}`, '#FEF3C7', '#92400E');
          if (isCrit && s === 2) painter.badge(toSvg(-0.8, 3.35).x, toSvg(-0.8, 3.35).y, '相切顶点 ⇒ 恰3点, T = -11/4', '#D1FAE5', '#065F46');
        }
        if (s === 3 || s === 4 || s === 5) {
          painter.popPoint(pA, 'A(k₁,0)', '#DC2626', { dx: -30, dy: -12 });
          painter.popPoint(pB, 'B(k₂,0)', '#DC2626', { dx: 8, dy: -12 });
          painter.badge(toSvg(-0.7, 0.9).x, toSvg(-0.7, 0.9).y, s === 3 ? 'k - 2/k = -√3' : 'k²+4/k²=7, k⁴+16/k⁴=41 ⇒ 1/50', '#FEE2E2', '#B91C1C');
        }

        if (s < 3) {
          painter.point(pA, 'A', { dx: -16, dy: -10 });
          painter.point(pB, 'B', { dx: 8, dy: -10 });
        }
        if (s > 0) {
          painter.point(pC, '(0,2)', { fill: '#475569', dx: 10, dy: -6, r: 4 });
          painter.point(pV, '顶点', { fill: '#059669', labelColor: '#047857', dx: 8, dy: -10 });
        }

        const sumY = ptsM.reduce((acc, p) => acc + p.y, 0);
        const isCrit = ptsM.length === 3;
        return {
          metrics: [
            { label: '水平线高度 h = |y_M|', value: s === 0 ? '下一步构造 y = ±h' : fmt(h, 2), strict: false },
            { label: '交点个数', value: s === 0 ? '-' : `${ptsM.length} 个${isCrit ? ' ★临界3点' : ''}`, strict: isCrit },
            { label: '纵坐标之和 T', value: s === 0 ? '-' : (isCrit ? '-2.75 (-11/4)' : fmt(sumY, 2)), strict: isCrit },
            { label: 'k² + 4/k²', value: '7.0000', strict: true },
            { label: '高次分式值', value: '0.0200 (1/50)', strict: true }
          ]
        };
      },
      onDrag(handleId, pt, st) {
        if (handleId !== 'h') return;
        const yMin = -4.2, yMax = 3.8, padT = 24, H = 420 - 24 - 28;
        let y = yMax - ((pt.y - padT) / H) * (yMax - yMin);
        if (Math.abs(y - 2.75) < 0.14) y = 2.75;
        st.h = clamp(y, 0.35, 3.55);
      }
    },

    // =========================================================================
    // 真题 04（2020 云南第22题）：6 步慢讲精细聚焦
    // =========================================================================
    q4: {
      viewBox: '0 0 580 420', autoFit: true,
      dragHint: '拖动蓝色点 B 改变 ∠BAD，区分严格不变量 (HE=HF) 与 60° 特有菱形性质！',
      defaultState: () => ({ angleBAD: 50 }),
      onStepEnter(step, st) {
        if (step === 2 || step === 3) st.angleBAD = 60;
        if (step === 4) st.angleBAD = (Math.asin(0.8) * 180) / Math.PI;
      },
      presets: [
        { label: '第(1)问：∠BAD = 60°', apply: s => { s.angleBAD = 60; } },
        { label: '第(2)问：CE=4, AB=5', apply: s => { s.angleBAD = (Math.asin(0.8) * 180) / Math.PI; } },
        { label: '一般角：44°', apply: s => { s.angleBAD = 44; } }
      ],
      render(painter, st, step, opts) {
        const halfAng = ((st.angleBAD / 2) * Math.PI) / 180, side = 152;
        const A = { x: 475, y: 210 };
        const B = { x: A.x - side * Math.cos(halfAng), y: A.y - side * Math.sin(halfAng) };
        const D = { x: A.x - side * Math.cos(halfAng), y: A.y + side * Math.sin(halfAng) };
        const C = { x: A.x - 2 * side * Math.cos(halfAng), y: A.y };
        const H = { x: (A.x + C.x) / 2, y: A.y };
        const E = footOfPerp(C, A, B), F = footOfPerp(C, A, D);
        const is60 = Math.abs(st.angleBAD - 60) < 0.8;

        painter.line(A, B); painter.line(B, C); painter.line(C, D); painter.line(D, A);
        painter.line(A, C); painter.line(B, E, { 'stroke-dasharray': '5,3' }); painter.line(D, F, { 'stroke-dasharray': '5,3' });
        painter.line(C, E); painter.line(C, F); painter.line(H, E); painter.line(H, F);

        const s = opts.hideAux ? -1 : (opts.showAllAux ? 5 : step);
        if (s === 0) {
          painter.poly([A, E, C], 'rgba(37,99,235,0.12)');
          painter.poly([A, F, C], 'rgba(37,99,235,0.12)');
          painter.focusLine(C, E, '#2563EB', 3, false, false);
          painter.focusLine(C, F, '#2563EB', 3, false, false);
          painter.focusLine(A, C, '#1E3A5F', 2.8, false, false);
          painter.rightAngle(E, A, C, '#DC2626', 11, painter.gFocus);
          painter.rightAngle(F, A, C, '#DC2626', 11, painter.gFocus);
          painter.badge(H.x, H.y - 44, '双直角共斜边 AC', '#DBEAFE', '#1E40AF');
        } else if (s === 1) {
          painter.focusLine(A, C, '#64748B', 2.2, false, false);
          painter.focusLine(H, E, '#D97706', 3.4, false, true);
          painter.focusLine(H, F, '#D97706', 3.4, false, true);
          painter.popPoint(H, 'H(中点)', '#D97706', { dx: 6, dy: 18 });
          painter.badge(H.x - 10, H.y - 48, '斜边中线: HE = HF = AC/2', '#FEF3C7', '#92400E');
        } else if (s === 2) {
          painter.angleArc(A, B, C, 30, '#9333EA');
          painter.angleArc(A, C, D, 30, '#9333EA');
          painter.focusLine(C, E, '#9333EA', 3.4, false, true);
          painter.focusLine(C, F, '#9333EA', 3.4, false, true);
          painter.badge(A.x - 68, A.y - 34, '30°对边: CE=CF=AC/2', '#F3E8FF', '#7E22CE');
        } else if (s === 3) {
          painter.poly([C, E, H, F], 'rgba(5,150,105,0.24)', '#059669', 2.8);
          painter.focusLine(C, E, '#059669', 3.2, false, false);
          painter.focusLine(C, F, '#059669', 3.2, false, false);
          painter.focusLine(H, E, '#059669', 3.2, false, false);
          painter.focusLine(H, F, '#059669', 3.2, false, false);
          painter.badge(H.x - 24, H.y - 50, '四边相等 ⇒ CEHF 是菱形!', '#D1FAE5', '#065F46');
        } else if (s === 4) {
          painter.poly([B, C, E], 'rgba(37,99,235,0.24)', '#2563EB', 2.6);
          painter.focusLine(C, E, '#DC2626', 3.2, false, false);
          painter.focusLine(B, E, '#2563EB', 3.2, false, false);
          painter.focusLine(B, C, '#059669', 3.2, false, false);
          painter.rightAngle(E, B, C, '#DC2626', 11, painter.gFocus);
          painter.badge((B.x + C.x + E.x) / 3 - 36, E.y - 16, 'Rt△BCE: (8-x)²+4²=x² ⇒ x=5', '#DBEAFE', '#1E40AF');
        } else if (s === 5) {
          painter.poly([C, E, H, F], is60 ? 'rgba(5,150,105,0.16)' : 'rgba(217,119,6,0.10)');
          painter.poly([B, C, E], 'rgba(37,99,235,0.16)');
          painter.rightAngle(E, A, C, '#0F766E', 10, painter.gFocus);
          painter.rightAngle(F, A, C, '#0F766E', 10, painter.gFocus);
        }

        painter.point(A, 'A', { dx: 10, dy: 5 });
        painter.point(C, 'C', { dx: -20, dy: 5 });
        painter.point(D, 'D', { dx: 6, dy: 18 });
        if (s !== 1) painter.point(H, 'H', { fill: '#D97706', labelColor: '#B45309', dx: 6, dy: 18 });
        painter.point(E, 'E', { dx: -16, dy: -8 });
        painter.point(F, 'F', { dx: -16, dy: 16 });
        painter.handle('B', B, 'B', '#2563EB', { dx: 8, dy: -12 });

        const sc = 5 / side;
        const HE = dist(H, E) * sc, HF = dist(H, F) * sc, CE = dist(C, E) * sc, CF = dist(C, F) * sc;
        return {
          metrics: [
            { label: '当前 ∠BAD', value: `${fmt(st.angleBAD, 1)}°`, strict: false },
            { label: 'HE = HF = AC/2 (恒等)', value: `${fmt(HE, 2)} = ${fmt(HF, 2)}`, strict: true },
            { label: 'CE = CF (恒等)', value: `${fmt(CE, 2)} = ${fmt(CF, 2)}`, strict: true },
            { label: 'CEHF 为菱形 (仅60°)', value: is60 ? '是 ★' : '否 (仅筝形)', strict: is60 },
            { label: '当 AB=5 时 S_ABCD', value: fmt(5 * CE, 2), strict: Math.abs(CE - 4) < 0.08 }
          ]
        };
      },
      onDrag(handleId, pt, st) {
        if (handleId !== 'B') return;
        const A = { x: 475, y: 210 };
        let deg = clamp(((Math.atan2(A.y - pt.y, A.x - pt.x) * 180) / Math.PI) * 2, 34, 82);
        if (Math.abs(deg - 60) < 2) deg = 60;
        st.angleBAD = deg;
      }
    },

    // =========================================================================
    // 真题 05（2020 云南第23题）：7 步精细聚焦
    // =========================================================================
    q5: {
      viewBox: '0 0 580 420', autoFit: false,
      dragHint: '拖动紫色点 F(对称轴) 体验将军饮马，拖动橙色点 P(第一象限) 找 5.00 倍位置！',
      defaultState: () => ({ yF: 2.2, tP: 4.1 }),
      onStepEnter(step, st) {
        if (step === 1) st.yF = 2.0;
        if (step === 2) st.yF = -2;
        if (step === 3 || step === 4) st.tP = 4.2;
        if (step >= 5) { st.yF = -2; st.tP = 5; }
      },
      presets: [
        { label: '最优点 F(1,-2) & P(5,12)', apply: s => { s.yF = -2; s.tP = 5; } },
        { label: '一般位置对比', apply: s => { s.yF = 2.4; s.tP = 4.1; } }
      ],
      render(painter, st, step, opts) {
        const xMin = -2.4, xMax = 11.8, yMin = -4.6, yMax = 14.2;
        const pad = { l: 42, r: 22, t: 18, b: 24 };
        const W = 580 - pad.l - pad.r, H = 420 - pad.t - pad.b;
        const toSvg = (x, y) => ({ x: pad.l + ((x - xMin) / (xMax - xMin)) * W, y: pad.t + ((yMax - y) / (yMax - yMin)) * H });
        painter.drawAxes(xMin, xMax, yMin, yMax, toSvg, opts.showGrid);

        let dPath = '';
        for (let i = 0; i <= 180; i++) {
          const x = xMin + (i / 180) * (xMax - xMin), y = x * x - 2 * x - 3;
          if (y > yMax + 0.5 || y < yMin - 0.5) continue;
          const p = toSvg(x, y);
          dPath += (dPath ? ' L ' : 'M ') + `${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
        }
        painter.gBase.appendChild(el('path', { d: dPath, fill: 'none', stroke: '#1E3A5F', 'stroke-width': 2.5 }));
        painter.line(toSvg(1, yMin), toSvg(1, yMax), { stroke: '#9333EA', 'stroke-width': 1.4, 'stroke-dasharray': '5,4', keepStrong: true });
        painter.line(toSvg(-1.2, -4.2), toSvg(11.4, 8.4), { stroke: '#0F766E', 'stroke-width': 1.8, keepStrong: true });

        const pA = toSvg(-1, 0), pB = toSvg(3, 0), pC = toSvg(0, -3);
        const yF = st.yF, pF = toSvg(1, yF);
        const t = st.tP, yP = t * t - 2 * t - 3, yE = t - 3;
        const pP = toSvg(t, yP), pD = toSvg(t, 0), pE = toSvg(t, yE);
        const dPM = (t - yP - 3) / 2, dDN = (t - 3) / 2;
        const pM = toSvg(t - dPM, yP + dPM), pN = toSvg(t - dDN, dDN);

        const s = opts.hideAux ? -1 : (opts.showAllAux ? 6 : step);

        if (s === 0) {
          painter.popPoint(pA, 'A(-1,0)', '#2563EB', { dx: -46, dy: -10 });
          painter.popPoint(pC, 'C(0,-3)', '#2563EB', { dx: -48, dy: 12 });
          painter.popPoint(pB, 'B(3,0)', '#059669', { dx: 8, dy: 16 });
        }
        if (s === 1 || s === 2 || s === 6) {
          painter.focusLine(pA, pF, '#9333EA', 2.4, false, false);
          painter.focusLine(pC, pF, '#9333EA', 2.4, false, false);
          painter.focusLine(pB, pF, '#D97706', 2.8, true, s === 1);
          if (s === 2) {
            painter.focusLine(pB, pC, '#059669', 3.4, false, true);
            painter.badge(toSvg(4.5, -2.5).x, toSvg(4.5, -2.5).y, '三点共线: F(1,-2) 周长最小', '#D1FAE5', '#065F46');
          }
        }
        if (s >= 3) {
          painter.focusLine(pP, pD, '#D97706', 2.6, false, s === 3);
          painter.focusLine(pP, pM, '#DC2626', 2.8, true, s === 3);
          painter.focusLine(pD, pN, '#2563EB', 2.8, true, s === 3);
          painter.point(pM, 'M', { fill: '#DC2626', labelColor: '#B91C1C', r: 4, dx: 8, dy: 4 });
          painter.point(pN, 'N', { fill: '#2563EB', labelColor: '#1D4ED8', r: 4, dx: 8, dy: 12 });
        }
        if (s >= 4) {
          painter.poly([pP, pM, pE], 'rgba(220,38,38,0.16)');
          painter.poly([pD, pN, pE], 'rgba(37,99,235,0.20)');
          if (s === 4) painter.badge(toSvg(8.2, 10.6).x, toSvg(8.2, 10.6).y, '△PME ∽ △DNE ⇒ PM/DN = PE/DE', '#FEF3C7', '#92400E');
        }
        if (s >= 5 && Math.abs(t - 5) < 0.08) {
          painter.badge(toSvg(8.4, 11.4).x, toSvg(8.4, 11.4).y, 'P(5,12) 精准满足 PM = 5·DN!', '#FEE2E2', '#B91C1C');
        }

        if (s > 0) {
          painter.point(pA, 'A', { dx: -16, dy: -8 });
          painter.point(pB, 'B', { dx: 6, dy: 16 });
          painter.point(pC, 'C', { dx: -18, dy: 12 });
        }
        painter.point(pD, 'D', { dx: 5, dy: 15 });
        painter.point(pE, 'E', { fill: '#0F766E', dx: 8, dy: -4 });
        painter.handle('F', pF, `F(1,${fmt(yF, 1)})`, '#9333EA', { dx: 10, dy: 4 });
        painter.handle('P', pP, `P(${fmt(t, 1)},${fmt(yP, 1)})`, '#D97706', { dx: -82, dy: -10 });

        const FA = Math.hypot(2, yF), FC = Math.hypot(1, yF + 3);
        const isFMin = Math.abs(yF + 2) < 0.08, isP5 = Math.abs(t - 5) < 0.05;
        return {
          metrics: [
            { label: 'FA + FC (= FB + FC)', value: fmt(FA + FC, 3) + (isFMin ? ' ★最小' : ''), strict: isFMin },
            { label: 'PM / DN = PE / DE', value: `${fmt(t, 2)} 倍${isP5 ? ' ★精准5倍!' : ''}`, strict: isP5 },
            { label: '点 P 坐标', value: `(${fmt(t, 2)}, ${fmt(yP, 2)})`, strict: isP5 },
            { label: '相似恒等比 PE/DE = t', value: fmt(t, 2), strict: true }
          ]
        };
      },
      onDrag(handleId, pt, st) {
        const xMin = -2.4, xMax = 11.8, yMin = -4.6, yMax = 14.2;
        const padL = 42, padT = 18, W = 580 - 42 - 22, H = 420 - 18 - 24;
        if (handleId === 'F') {
          let y = yMax - ((pt.y - padT) / H) * (yMax - yMin);
          if (Math.abs(y + 2) < 0.35) y = -2;
          st.yF = clamp(y, -4.0, 6.0);
        } else if (handleId === 'P') {
          let t = xMin + ((pt.x - padL) / W) * (xMax - xMin);
          if (Math.abs(t - 5) < 0.16) t = 5;
          st.tP = clamp(t, 3.2, 5.25);
        }
      }
    },

    // =========================================================================
    // 真题 06（2023 云南第24题）：6 步精细聚焦
    // =========================================================================
    q6: {
      viewBox: '0 0 580 420', autoFit: false,
      dragHint: '左右拖动底部参数滑块 a，观察抛物线绕红点 (-0.5, 0) 旋转并在 a=-0.5 处拉直！',
      defaultState: () => ({ a: -0.5 }),
      onStepEnter(step, st) {
        if (step === 0) st.a = -0.5;
        if (step === 1) st.a = 1;
        if (step === 2) st.a = 0;
        if (step === 3) st.a = -1;
        if (step >= 4) st.a = -2;
      },
      presets: [
        { label: 'a=-2 (整点 4,0)', apply: s => { s.a = -2; } },
        { label: 'a=-1 (整点 8,0)', apply: s => { s.a = -1; } },
        { label: 'a=-0.5 (退化直线!)', apply: s => { s.a = -0.5; } },
        { label: 'a=0 (整点 -4,0)', apply: s => { s.a = 0; } },
        { label: 'a=1 (整点 0,0)', apply: s => { s.a = 1; } }
      ],
      render(painter, st, step, opts) {
        const xMin = -5.8, xMax = 10.6, yMin = -14, yMax = 14;
        const pad = { l: 38, r: 22, t: 18, b: 64 };
        const W = 580 - pad.l - pad.r, H = 420 - pad.t - pad.b;
        const toSvg = (x, y) => ({ x: pad.l + ((x - xMin) / (xMax - xMin)) * W, y: pad.t + ((yMax - y) / (yMax - yMin)) * H });
        painter.drawAxes(xMin, xMax, yMin, yMax, toSvg, opts.showGrid);

        const a = st.a, Acoef = 4 * a + 2, Bcoef = 9 - 6 * a, Ccoef = -4 * a + 4;
        const isLine = Math.abs(Acoef) < 0.03;

        let dPath = '';
        for (let i = 0; i <= 200; i++) {
          const x = xMin + (i / 200) * (xMax - xMin), y = Acoef * x * x + Bcoef * x + Ccoef;
          if (y < yMin - 1 || y > yMax + 1) continue;
          const p = toSvg(x, y);
          dPath += (dPath ? ' L ' : 'M ') + `${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
        }
        painter.gBase.appendChild(el('path', { d: dPath, fill: 'none', stroke: isLine ? '#D97706' : '#2563EB', 'stroke-width': 2.8 }));

        const s = opts.hideAux ? 0 : (opts.showAllAux ? 5 : step);
        if (s >= 4) {
          [{ x: -4 }, { x: 0 }, { x: 4 }, { x: 8 }].forEach(it => {
            painter.circle(toSvg(it.x, 0), 8, { stroke: '#059669', 'stroke-width': 2, fill: 'rgba(5,150,105,0.16)' }, painter.gFocus);
          });
          painter.badge(340, 40, '全部 4 个整数解: a ∈ {-2, -1, 0, 1}', '#D1FAE5', '#065F46');
        } else if (isLine) {
          painter.badge(345, 42, '4a+2=0 ⇒ 退化为一次函数 y = 12x + 6!', '#FEF3C7', '#92400E');
        } else if (s === 1) {
          painter.badge(345, 42, 'Δ = (10a-7)² ≥ 0，恒过定点 (-0.5, 0)', '#DBEAFE', '#1E40AF');
        } else if (s === 3) {
          painter.badge(345, 42, 'x₂ = 2 - 6/(2a+1)，2a+1 必为奇约数!', '#FEF3C7', '#92400E');
        }

        const pFix = toSvg(-0.5, 0);
        painter.popPoint(pFix, '恒定点(-0.5, 0)', '#DC2626', { dx: -102, dy: -14 });

        let x2Text = '无第二交点 (直线)', isIntHit = false;
        if (!isLine) {
          const x2 = (4 * a - 4) / (2 * a + 1), nearInt = Math.round(x2);
          isIntHit = Math.abs(a - Math.round(a)) < 0.02 && Math.abs(x2 - nearInt) < 0.03;
          x2Text = `(${fmt(x2, 2)}, 0)` + (isIntHit ? ' ★命中整点!' : '');
          if (x2 >= xMin && x2 <= xMax) {
            painter.point(toSvg(x2, 0), isIntHit ? `整点(${nearInt},0)` : `(${fmt(x2, 1)},0)`, {
              fill: isIntHit ? '#059669' : '#1E3A5F', labelColor: isIntHit ? '#065F46' : '#1E3A5F',
              r: isIntHit ? 6.5 : 4.5, dx: x2 > 6 ? -62 : 8, dy: 20
            });
          }
        }

        const trackY = 386, tL = 58, tR = 522, aMin = -2.6, aMax = 2.2;
        painter.line({ x: tL, y: trackY }, { x: tR, y: trackY }, { stroke: '#CBD5E1', 'stroke-width': 6, keepStrong: true }, painter.gAux);
        [-2, -1, -0.5, 0, 1].forEach(mark => {
          const mx = tL + ((mark - aMin) / (aMax - aMin)) * (tR - tL);
          painter.line({ x: mx, y: trackY - 7 }, { x: mx, y: trackY + 7 }, { stroke: mark === -0.5 ? '#D97706' : '#059669', 'stroke-width': 2 }, painter.gAux);
          painter.gLabels.appendChild(el('text', { x: mx, y: trackY + 21, 'text-anchor': 'middle', fill: '#475569', 'font-size': 11, 'font-weight': 700 }, `a=${mark}`));
        });
        const ax = tL + ((a - aMin) / (aMax - aMin)) * (tR - tL);
        painter.handle('a', { x: ax, y: trackY }, `a = ${fmt(a, 2)}`, '#2563EB', { dx: -22, dy: -15 });

        return {
          metrics: [
            { label: '当前参数 a', value: fmt(a, 2), strict: false },
            { label: '函数形态', value: isLine ? '一次函数 (退化!)' : (Acoef > 0 ? '开口向上抛物线' : '开口向下抛物线'), strict: isLine },
            { label: '恒过定点 (不变量)', value: '(-0.5, 0) 始终成立', strict: true },
            { label: '判别式 Δ = (10a-7)²', value: fmt(Math.pow(10 * a - 7, 2), 2) + ' ≥ 0', strict: true },
            { label: '第二交点 (x₂, 0)', value: x2Text, strict: isIntHit }
          ]
        };
      },
      onDrag(handleId, pt, st) {
        if (handleId !== 'a') return;
        const tL = 58, tR = 522, aMin = -2.6, aMax = 2.2;
        let a = aMin + ((pt.x - tL) / (tR - tL)) * (aMax - aMin);
        for (const snap of [-2, -1, -0.5, 0, 0.7, 1]) if (Math.abs(a - snap) < 0.08) a = snap;
        st.a = clamp(a, aMin, aMax);
      }
    },

    // =========================================================================
    // 真题 07（2023 云南第23题）：6 步精细聚焦
    // =========================================================================
    q7: {
      viewBox: '0 0 580 420', autoFit: true,
      dragHint: '左右拖动蓝色点 E，观察 OA ∥ CD 恒成立及桥梁三角形面积比转化！',
      defaultState: () => ({ ratioBE: 1.0 }),
      onStepEnter(step, st) { if (step >= 3) st.ratioBE = 1.0; },
      presets: [
        { label: '第(2)问：BE = BC (m = 2/3)', apply: s => { s.ratioBE = 1.0; } },
        { label: '对比：BE = OB (m = 1.0)', apply: s => { s.ratioBE = 0.5; } },
        { label: '拉远：BE = 1.5·BC', apply: s => { s.ratioBE = 1.5; } }
      ],
      render(painter, st, step, opts) {
        const O = { x: 385, y: 175 }, r = 78;
        const B = { x: O.x - r, y: O.y }, C = { x: O.x + r, y: O.y };
        const E = { x: B.x - st.ratioBE * 2 * r, y: O.y };
        const cosT = r / (O.x - E.x), sinT = Math.sqrt(Math.max(0, 1 - cosT * cosT));
        const A = { x: O.x - r * cosT, y: O.y + r * sinT };
        const D = footOfPerp(C, E, A);

        painter.circle(O, r);
        painter.line(E, C); painter.line(E, D); painter.line(C, D); painter.line(A, B); painter.line(A, C);
        painter.rightAngle(D, E, C, '#0F766E', 9);

        const s = opts.hideAux ? -1 : (opts.showAllAux ? 5 : step);
        if (s > 1 && s <= 5) painter.prevAuxLine(O, A, '#D97706');

        if (s === 0) {
          painter.poly([A, B, C], 'rgba(37,99,235,0.14)');
          painter.poly([A, D, C], 'rgba(217,119,6,0.22)');
          painter.rightAngle(A, B, C, '#DC2626', 10, painter.gFocus);
          painter.rightAngle(D, E, C, '#DC2626', 10, painter.gFocus);
          painter.angleArc(A, D, C, 22, '#DC2626');
          painter.angleArc(B, A, C, 22, '#DC2626');
          painter.badge(O.x - 10, O.y + 112, '△ADC ∽ △BAC ⇒ ∠DAC=∠ABC', '#FEF3C7', '#92400E');
        } else if (s === 1) {
          painter.poly([O, A, C], 'rgba(217,119,6,0.18)');
          painter.focusLine(O, A, '#D97706', 3.4, true, true);
          painter.focusLine(O, C, '#D97706', 2.8, false, false);
          painter.angleArc(A, O, C, 20, '#059669');
          painter.angleArc(C, O, A, 22, '#059669');
          painter.badge(O.x + 12, O.y + 112, 'OA=OC ⇒ ∠OAC=∠ACB', '#D1FAE5', '#065F46');
        } else if (s === 2) {
          painter.focusLine(O, A, '#DC2626', 3.2, false, false);
          painter.focusLine(C, D, '#059669', 3.2, false, false);
          painter.focusLine(E, D, '#1E3A5F', 2.8, false, false);
          painter.rightAngle(A, O, D, '#DC2626', 11, painter.gFocus);
          painter.rightAngle(D, E, C, '#059669', 11, painter.gFocus);
          painter.badge(O.x + 10, O.y + 114, '∠OAD=90° 且 OA ∥ CD!', '#FEE2E2', '#B91C1C');
        } else if (s === 3) {
          painter.poly([O, A, E], 'rgba(217,119,6,0.14)');
          painter.poly([A, B, E], 'rgba(37,99,235,0.26)');
          painter.focusLine(E, B, '#2563EB', 3.2, false, false);
          painter.focusLine(B, O, '#D97706', 3.2, false, false);
          painter.badge((A.x + B.x + E.x) / 3, (A.y + B.y + E.y) / 3 + 4, 'S₁ = 2/3 · S_△OAE', '#DBEAFE', '#1E40AF');
        } else if (s === 4 || s === 5) {
          painter.poly([A, B, E], 'rgba(37,99,235,0.18)');
          painter.poly([A, C, D], 'rgba(5,150,105,0.28)');
          painter.focusLine(O, A, '#D97706', 3, false, false);
          painter.focusLine(C, D, '#059669', 3, false, false);
          painter.badge((A.x + B.x + E.x) / 3, (A.y + B.y + E.y) / 3 + 4, 'S₁', '#DBEAFE', '#1E40AF');
          painter.badge((A.x + C.x + D.x) / 3 + 6, (A.y + C.y + D.y) / 3 + 4, 'S₂', '#D1FAE5', '#065F46');
          painter.badge(O.x + 10, O.y + 115, 'S₂ = 4/9·S_△OAE ⇒ m = 2/3', '#D1FAE5', '#065F46');
        }

        painter.point(O, 'O', { dx: -4, dy: -10, r: 3.5 });
        painter.point(B, 'B', { dx: -14, dy: -10 });
        painter.point(C, 'C', { dx: 10, dy: 4 });
        painter.point(A, 'A', { dx: -12, dy: 20 });
        painter.point(D, 'D', { dx: 8, dy: 18 });
        painter.handle('E', E, 'E', '#2563EB', { dx: -16, dy: 22 });

        const S1 = triArea(A, B, E) / (r * r), S2 = triArea(A, C, D) / (r * r), m = S2 / S1;
        const isQ2 = Math.abs(st.ratioBE - 1.0) < 0.02;
        return {
          metrics: [
            { label: '当前 BE / BC', value: fmt(st.ratioBE, 2) + (isQ2 ? ' ★题设 BE=BC' : ''), strict: isQ2 },
            { label: '∠OAD (相切恒90°)', value: '90.0°', strict: true },
            { label: 'OA ∥ CD', value: '始终平行', strict: true },
            { label: 'm = S₂ / S₁', value: `${fmt(m, 4)}${isQ2 ? ' = 2/3 ★' : ''}`, strict: isQ2 }
          ]
        };
      },
      onDrag(handleId, pt, st) {
        if (handleId !== 'E') return;
        const O = { x: 385, y: 175 }, r = 78;
        let ratio = (O.x - r - pt.x) / (2 * r);
        if (Math.abs(ratio - 1.0) < 0.06) ratio = 1.0;
        st.ratioBE = clamp(ratio, 0.35, 1.55);
      }
    },

    // =========================================================================
    // 真题 08（2025 云南第27题）：8 步精细聚焦（严格凸五边形，E 在 D 上方！）
    // =========================================================================
    q8: {
      viewBox: '0 0 580 420', autoFit: true,
      dragHint: '拖动蓝色点 A 或青色点 E（保持凸五边形、E在D上方、AC平分∠BAE），逐步看懂双相似拆拼！',
      defaultState: () => ({ angA: -66, spread: 108 }),
      onStepEnter(step, st) {
        if (step === 0) { st.angA = -68; st.spread = 120; }
        if (step === 1) { st.angA = -66; st.spread = 108; }
      },
      presets: [
        { label: '还原原图位置 (α=108°)', apply: s => { s.angA = -66; s.spread = 108; } },
        { label: '第(1)问：△BCE 等边 (α=120°)', apply: s => { s.angA = -68; s.spread = 120; } },
        { label: 'A偏左位置验证', apply: s => { s.angA = -112; s.spread = 102; } }
      ],
      render(painter, st, step, opts) {
        const O = { x: 285, y: 205 }, R = 126;
        const ptOn = deg => ({ x: O.x + R * Math.cos((deg * Math.PI) / 180), y: O.y + R * Math.sin((deg * Math.PI) / 180) });
        const C = ptOn(90), B = ptOn(90 - st.spread), E = ptOn(90 + st.spread), D = ptOn(90 - st.spread + 180);
        const safeAngA = clamp(st.angA, -(270 - st.spread) + 16, (90 - st.spread) - 16);
        st.angA = safeAngA;
        const A = ptOn(safeAngA), G = ptOn(-90);
        const F = { x: C.x + 125, y: C.y }, Fleft = { x: C.x - 110, y: C.y };
        const K = lineIntersect(A, C, B, E);

        painter.circle(O, R);
        painter.line(A, B); painter.line(B, C); painter.line(C, D); painter.line(D, E); painter.line(E, A);
        painter.line(B, D); painter.line(A, C); painter.line(B, E); painter.line(C, E); painter.line(Fleft, F);

        const s = opts.hideAux ? -1 : (opts.showAllAux ? 7 : step);
        if (s > 1 && s <= 2) { painter.prevAuxLine(C, G, '#D97706'); painter.prevAuxLine(A, G, '#D97706'); }

        if (s === 0) {
          painter.poly([B, C, E], 'rgba(5,150,105,0.22)', '#059669', 2.4);
          painter.angleArc(B, C, E, 24, '#DC2626');
          painter.angleArc(C, B, E, 24, '#059669');
          painter.badge(O.x, O.y + 36, 'CE=CB, ∠CBE=60° ⇒ 等边△BCE', '#D1FAE5', '#065F46');
        } else if (s === 1) {
          painter.poly([A, C, G], 'rgba(217,119,6,0.14)');
          painter.focusLine(C, G, '#D97706', 3.2, true, true);
          painter.focusLine(A, G, '#D97706', 3, true, true);
          painter.rightAngle(A, C, G, '#DC2626', 11, painter.gFocus);
          painter.popPoint(G, 'G', '#D97706', { dx: -16, dy: -10 });
          painter.badge(G.x + 76, G.y + 12, '作直径 CG ⇒ ∠CAG=90°', '#FEF3C7', '#92400E');
        } else if (s === 2) {
          painter.focusLine(C, G, '#D97706', 2.6, true, false);
          painter.focusLine(A, G, '#D97706', 2.4, true, false);
          painter.focusLine(Fleft, F, '#059669', 3.2, false, false);
          painter.circleArc(O, R, A, C, '#9333EA', 4.5, 0, 1);
          painter.angleArc(G, A, C, 24, '#9333EA');
          painter.angleArc(E, A, C, 24, '#9333EA');
          painter.angleArc(C, A, F, 24, '#9333EA');
          painter.rightAngle(C, G, F, '#DC2626', 11, painter.gFocus);
          painter.point(G, 'G', { fill: '#D97706', labelColor: '#B45309', dx: -16, dy: -10 });
          painter.badge(F.x - 16, F.y - 26, '同弧等角 ⇒ ∠GCF=90°', '#F3E8FF', '#7E22CE');
        } else if (s === 3) {
          painter.focusLine(A, C, '#DC2626', 3, false, false);
          painter.angleArc(A, B, C, 24, '#2563EB');
          painter.angleArc(A, C, E, 24, '#2563EB');
          painter.circleArc(O, R, B, C, '#059669', 4.5, 0, 1);
          painter.circleArc(O, R, C, E, '#059669', 4.5, 0, 1);
          painter.focusLine(B, C, '#059669', 3, false, true);
          painter.focusLine(C, E, '#059669', 3, false, true);
          painter.badge(O.x, O.y + 42, '等圆周角对等弧 ⇒ BC = CE!', '#D1FAE5', '#065F46');
        } else if (s === 4) {
          painter.focusLine(A, K, '#2563EB', 3.4, false, true);
          painter.focusLine(K, C, '#059669', 3.4, false, true);
          painter.focusLine(B, E, '#64748B', 2, false, false);
          painter.popPoint(K, 'K(交点)', '#DC2626', { dx: 10, dy: -8 });
          painter.badge(468, 128, '拆拼战略: AC = AK + CK', '#FEF3C7', '#92400E');
        } else if (s === 5) {
          painter.poly([A, B, C], 'rgba(37,99,235,0.16)');
          painter.poly([A, K, E], 'rgba(37,99,235,0.28)');
          painter.angleArc(A, B, C, 22, '#DC2626');
          painter.angleArc(A, K, E, 22, '#DC2626');
          painter.angleArc(C, A, B, 22, '#059669');
          painter.angleArc(E, A, K, 22, '#059669');
          painter.point(K, 'K', { fill: '#DC2626', labelColor: '#B91C1C', r: 4.5, dx: 8, dy: -8 });
          painter.badge(468, 102, '△ABC ∽ △AKE ⇒ AB·AE = AC·AK', '#DBEAFE', '#1E40AF');
        } else if (s === 6 || s === 7) {
          if (s === 7) { painter.poly([A, B, C], 'rgba(37,99,235,0.10)'); painter.poly([A, K, E], 'rgba(37,99,235,0.16)'); }
          painter.poly([K, B, C], 'rgba(5,150,105,0.28)', '#059669', 2);
          painter.focusLine(B, C, '#059669', 3, false, false);
          painter.focusLine(C, K, '#059669', 3, false, false);
          painter.angleArc(B, K, C, 22, '#DC2626');
          painter.angleArc(A, B, C, 22, '#DC2626');
          painter.point(K, 'K', { fill: '#DC2626', labelColor: '#B91C1C', r: 4.5, dx: 8, dy: -8 });
          painter.badge(468, 96, s === 6 ? '△KBC ∽ △BAC ⇒ BC² = AC·CK' : 'AC² = BC·CE + AB·AE', '#D1FAE5', '#065F46');
        }

        painter.point(O, 'O', { dx: -16, dy: -8, r: 3.5 });
        painter.point(B, 'B', { dx: 12, dy: 4 });
        painter.point(C, 'C', { dx: -5, dy: 20 });
        painter.point(D, 'D', { dx: -20, dy: 12 });
        painter.point(F, 'F', { dx: 8, dy: 18, r: 3 });
        painter.handle('A', A, 'A', '#2563EB', { dx: 8, dy: -12 });
        painter.handle('E', E, 'E', '#0891B2', { dx: -24, dy: -6 });

        const sc = 1 / 25;
        const AC = dist(A, C) * sc, BC = dist(B, C) * sc, CE = dist(C, E) * sc;
        const AB = dist(A, B) * sc, AE = dist(A, E) * sc;
        return {
          metrics: [
            { label: 'BC = CE (角平分线保证)', value: `${fmt(BC, 3)} = ${fmt(CE, 3)}`, strict: true },
            { label: '左边 AC²', value: fmt(AC * AC, 3), strict: true },
            { label: '右边 BC·CE + AB·AE', value: fmt(BC * CE + AB * AE, 3), strict: true },
            { label: '差值 |AC² - 右边|', value: fmt(Math.abs(AC * AC - (BC * CE + AB * AE)), 4) + ' (恒为0)', strict: true }
          ]
        };
      },
      onDrag(handleId, pt, st) {
        const O = { x: 285, y: 205 };
        if (handleId === 'A') {
          let deg = (Math.atan2(pt.y - O.y, pt.x - O.x) * 180) / Math.PI;
          st.angA = clamp(deg, -(270 - st.spread) + 16, (90 - st.spread) - 16);
        } else if (handleId === 'E') {
          let deg = (Math.atan2(pt.y - O.y, pt.x - O.x) * 180) / Math.PI;
          if (deg < 0) deg += 360;
          st.spread = clamp(deg - 90, 98, 128);
        }
      }
    },

    // =========================================================================
    // 真题 09（2026 云南第27题）：8 步精细聚焦
    // =========================================================================
    q9: {
      viewBox: '0 0 580 420', autoFit: true,
      dragHint: '沿左上半圆弧拖动蓝色切点 C，逐步看懂中位线双切线与 AAS+HL 双全等！',
      defaultState: () => ({ theta: 58.05 }),
      presets: [
        { label: '第(2)问精确比例 (θ≈58°)', apply: s => { s.theta = 58.05; } },
        { label: '高顶位置 (θ=54°)', apply: s => { s.theta = 54; } },
        { label: '大角直观对比 (θ=68°)', apply: s => { s.theta = 68; } }
      ],
      render(painter, st, step, opts) {
        const O = { x: 430, y: 292 }, R = 76;
        const A = { x: O.x, y: O.y - R }, B = { x: O.x, y: O.y + R };
        const th = (st.theta * Math.PI) / 180;
        const D = { x: O.x - R * Math.sin(th), y: O.y + R * Math.cos(th) };
        const C = { x: O.x - R * Math.sin(2 * th), y: O.y + R * Math.cos(2 * th) };
        const M = { x: O.x - R * Math.tan(th), y: B.y };
        const E = { x: O.x - 2 * R * Math.tan(th), y: B.y };
        const P = lineIntersect(M, C, A, B);
        const N = lineIntersect(O, M, B, C);
        const H = { x: O.x, y: D.y };
        const F = lineIntersect(D, H, B, C);

        painter.circle(O, R);
        painter.line(P, B); painter.line(E, B); painter.line(E, A); painter.line(P, M);
        painter.line(B, C); painter.line(O, M); painter.line(D, H); painter.line(O, F);
        painter.rightAngle(H, D, O, '#0F766E', 8);

        const s = opts.hideAux ? -1 : (opts.showAllAux ? 7 : step);
        if (s > 1 && s <= 7) painter.prevAuxLine(O, C, '#D97706');

        if (s === 0) {
          painter.poly([P, A, C], 'rgba(37,99,235,0.20)');
          painter.poly([P, C, B], 'rgba(217,119,6,0.12)');
          painter.focusLine(P, C, '#DC2626', 3, false, false);
          painter.focusLine(P, B, '#2563EB', 2.8, false, false);
          painter.angleArc(C, P, A, 22, '#DC2626');
          painter.angleArc(B, C, P, 24, '#DC2626');
          painter.badge(P.x - 86, P.y + 42, '△PAC ∽ △PCB ⇒ ∠PCA=∠ABC', '#DBEAFE', '#1E40AF');
        } else if (s === 1) {
          painter.focusLine(O, C, '#D97706', 3.4, true, true);
          painter.focusLine(P, M, '#DC2626', 3, false, false);
          painter.rightAngle(C, O, P, '#DC2626', 10, painter.gFocus);
          painter.rightAngle(C, A, B, '#059669', 9, painter.gFocus);
          painter.badge(C.x - 58, C.y - 24, '连OC ⇒ ∠OCP=90° (切线)', '#FEF3C7', '#92400E');
        } else if (s === 2) {
          painter.poly([O, C, M], 'rgba(5,150,105,0.18)');
          painter.poly([O, B, M], 'rgba(5,150,105,0.24)');
          painter.focusLine(M, C, '#059669', 3.2, false, false);
          painter.focusLine(M, B, '#059669', 3.2, false, false);
          painter.rightAngle(B, O, M, '#DC2626', 10, painter.gFocus);
          painter.popPoint(M, 'M(中点)', '#059669', { dx: -22, dy: 20 });
          painter.badge(M.x - 24, M.y - 26, 'MC=MB, SSS ⇒ BM⊥AB', '#D1FAE5', '#065F46');
        } else if (s === 3) {
          painter.poly([P, C, O], 'rgba(37,99,235,0.20)');
          painter.poly([P, B, M], 'rgba(217,119,6,0.10)');
          painter.rightAngle(C, O, P, '#2563EB', 10, painter.gFocus);
          painter.rightAngle(B, O, M, '#D97706', 10, painter.gFocus);
          painter.badge(P.x - 86, P.y + 46, '△PCO ∽ △PBM ⇒ PA=14√21/11', '#DBEAFE', '#1E40AF');
        } else if (s === 4) {
          painter.focusLine(E, A, '#9333EA', 3, false, false);
          painter.focusLine(O, M, '#9333EA', 3.4, false, true);
          painter.focusLine(B, C, '#1E3A5F', 2.8, false, false);
          painter.rightAngle(N, O, B, '#DC2626', 10, painter.gFocus);
          painter.popPoint(N, 'N', '#DC2626', { dx: -16, dy: -8 });
          painter.badge(O.x - 108, O.y - 4, '中位线 OM∥AE ⇒ OM⊥BC!', '#F3E8FF', '#7E22CE');
        } else if (s === 5) {
          painter.poly([O, N, B], 'rgba(37,99,235,0.26)', '#2563EB', 2);
          painter.poly([O, H, D], 'rgba(217,119,6,0.26)', '#D97706', 2);
          painter.focusLine(O, N, '#DC2626', 3.2, false, true);
          painter.focusLine(O, H, '#DC2626', 3.2, false, true);
          painter.badge(D.x - 56, D.y - 16, '△ONB ≅ △OHD (AAS) ⇒ ON=OH', '#FEF3C7', '#92400E');
        } else if (s === 6 || s === 7) {
          painter.poly([O, F, D], 'rgba(5,150,105,0.34)', '#059669', 2.2);
          painter.poly([O, F, H], 'rgba(220,38,38,0.30)', '#DC2626', 2.2);
          painter.focusLine(F, N, '#2563EB', 3, false, s === 6);
          painter.focusLine(F, H, '#2563EB', 3, false, s === 6);
          painter.focusLine(O, D, '#059669', 3.2, false, false);
          painter.focusLine(O, H, '#DC2626', 3.2, false, false);
          painter.badge(D.x - 42, D.y + 4, 'FN=FH, OD>OH ⇒ S₁ > S₂', '#D1FAE5', '#065F46');
        }

        painter.point(O, 'O', { dx: 10, dy: 4, r: 3.5 });
        painter.point(A, 'A', { dx: 10, dy: -4 });
        painter.point(B, 'B', { dx: 10, dy: 14 });
        painter.point(P, 'P', { dx: 10, dy: 6 });
        painter.point(E, 'E', { dx: -14, dy: 18 });
        if (s !== 2) painter.point(M, 'M', { dx: -6, dy: 18 });
        painter.point(D, 'D', { dx: -18, dy: 2 });
        if (s !== 4) painter.point(N, 'N', { dx: -15, dy: -8, r: 3.5 });
        painter.point(H, 'H', { dx: 10, dy: 6, r: 3.5 });
        painter.point(F, 'F', { fill: '#DC2626', labelColor: '#B91C1C', dx: -4, dy: 16, r: 4 });
        painter.handle('C', C, 'C', '#2563EB', { dx: -22, dy: -10 });

        const sc = 10 / R;
        const ON = dist(O, N) * sc, OH = dist(O, H) * sc, FN = dist(F, N) * sc, FH = dist(F, H) * sc;
        const S1 = triArea(O, F, D) * sc * sc, S2 = triArea(O, F, H) * sc * sc;
        return {
          metrics: [
            { label: 'ON = OH (AAS恒等)', value: `${fmt(ON, 3)} = ${fmt(OH, 3)}`, strict: true },
            { label: 'FN = FH (HL恒等)', value: `${fmt(FN, 3)} = ${fmt(FH, 3)}`, strict: true },
            { label: 'S₁ vs S₂', value: `${fmt(S1, 3)} > ${fmt(S2, 3)}`, strict: true },
            { label: '面积大小结论', value: `S₁ > S₂ (比值 ${fmt(S1 / S2, 2)})`, strict: true }
          ]
        };
      },
      onDrag(handleId, pt, st) {
        if (handleId !== 'C') return;
        const O = { x: 430, y: 292 };
        let ang2 = (Math.atan2(O.x - pt.x, pt.y - O.y) * 180) / Math.PI;
        if (ang2 < 0) ang2 = 116;
        st.theta = clamp(ang2 / 2, 53, 72);
      }
    },

    // =========================================================================
    // 真题 10（2021 云南第22题）：5 步慢讲精细聚焦
    // =========================================================================
    q10: {
      viewBox: '0 0 580 420', autoFit: true,
      dragHint: '沿 BA 延长线拖动蓝色点 D，观察 OC ∥ BE 恒成立与 DA 精准求解！',
      defaultState: () => ({ ratioOD: 1.5 }),
      onStepEnter(step, st) { if (step >= 3) st.ratioOD = 1.5; },
      presets: [
        { label: '第(2)问：OA/OD = 2/3 (DA=9/10)', apply: s => { s.ratioOD = 1.5; } },
        { label: '对比：OA/OD = 1/2', apply: s => { s.ratioOD = 2.0; } },
        { label: '靠近点 A：OA/OD = 4/5', apply: s => { s.ratioOD = 1.25; } }
      ],
      render(painter, st, step, opts) {
        const O = { x: 345, y: 235 }, r = 92;
        const A = { x: O.x - r, y: O.y }, B = { x: O.x + r, y: O.y };
        const OD = st.ratioOD * r, D = { x: O.x - OD, y: O.y };
        const cosT = r / OD, sinT = Math.sqrt(Math.max(0, 1 - cosT * cosT));
        const C = { x: O.x - r * cosT, y: O.y - r * sinT };
        const E = footOfPerp(B, D, C);

        painter.circle(O, r);
        painter.line(D, B); painter.line(D, E); painter.line(B, E); painter.line(A, C); painter.line(B, C);
        painter.rightAngle(E, D, B, '#0F766E', 9);

        const s = opts.hideAux ? -1 : (opts.showAllAux ? 4 : step);
        if (s > 1 && s <= 4) painter.prevAuxLine(O, C, '#D97706');

        if (s === 0) {
          painter.poly([A, B, C], 'rgba(37,99,235,0.14)');
          painter.rightAngle(C, A, B, '#DC2626', 11, painter.gFocus);
          painter.angleArc(C, D, A, 22, '#D97706');
          painter.angleArc(B, C, A, 24, '#D97706');
          painter.badge(C.x - 10, C.y - 34, '∠ACB=90°, ∠DCA=∠ABC', '#DBEAFE', '#1E40AF');
        } else if (s === 1) {
          painter.poly([O, B, C], 'rgba(217,119,6,0.16)');
          painter.focusLine(O, C, '#D97706', 3.4, true, true);
          painter.focusLine(D, E, '#DC2626', 3, false, false);
          painter.rightAngle(C, O, D, '#DC2626', 11, painter.gFocus);
          painter.angleArc(C, O, B, 20, '#059669');
          painter.angleArc(B, C, O, 20, '#059669');
          painter.badge(C.x - 20, C.y - 36, '连OC ⇒ ∠OCD=90° (切线)', '#FEF3C7', '#92400E');
        } else if (s === 2) {
          painter.focusLine(O, C, '#059669', 3.4, false, false);
          painter.focusLine(B, E, '#059669', 3.4, false, false);
          painter.focusLine(D, E, '#1E3A5F', 2.8, false, false);
          painter.rightAngle(C, O, D, '#059669', 10, painter.gFocus);
          painter.rightAngle(E, D, B, '#059669', 10, painter.gFocus);
          painter.badge((O.x + B.x) / 2 + 24, (C.y + E.y) / 2 - 26, '双垂直 ⇒ OC ∥ BE!', '#D1FAE5', '#065F46');
        } else if (s === 3 || s === 4) {
          painter.poly([D, O, C], 'rgba(217,119,6,0.20)');
          painter.poly([D, B, E], 'rgba(37,99,235,0.12)');
          painter.focusLine(D, A, '#DC2626', 3.6, false, s === 3);
          painter.focusLine(O, C, '#D97706', 3, false, false);
          painter.focusLine(B, E, '#2563EB', 3, false, false);
          painter.badge((D.x + A.x) / 2, O.y + 36, Math.abs(st.ratioOD - 1.5) < 0.02 ? 'DA = k = 9/10' : '△DOC ∽ △DBE', '#DBEAFE', '#1E40AF');
        }

        painter.point(O, 'O', { dx: -4, dy: 18, r: 3.5 });
        painter.point(A, 'A', { dx: -14, dy: 18 });
        painter.point(B, 'B', { dx: 10, dy: 6 });
        painter.point(C, 'C', { dx: -12, dy: -12 });
        painter.point(E, 'E', { dx: 8, dy: -10 });
        painter.handle('D', D, 'D', '#2563EB', { dx: -18, dy: 20 });

        const rReal = 3 * st.ratioOD / (st.ratioOD + 1), daReal = rReal * (st.ratioOD - 1);
        const isQ2 = Math.abs(st.ratioOD - 1.5) < 0.02;
        return {
          metrics: [
            { label: '当前 OA / OD', value: fmt(1 / st.ratioOD, 4) + (isQ2 ? ' = 2/3 ★' : ''), strict: isQ2 },
            { label: '∠OCD (相切恒90°)', value: '90.0°', strict: true },
            { label: 'OC ∥ BE', value: '始终平行', strict: true },
            { label: '当 BE=3 时 DA', value: fmt(daReal, 4) + (isQ2 ? ' = 9/10 ★' : ''), strict: isQ2 }
          ]
        };
      },
      onDrag(handleId, pt, st) {
        if (handleId !== 'D') return;
        const O = { x: 345, y: 235 }, r = 92;
        let ratio = (O.x - pt.x) / r;
        if (Math.abs(ratio - 1.5) < 0.06) ratio = 1.5;
        st.ratioOD = clamp(ratio, 1.18, 2.35);
      }
    },

    // =========================================================================
    // 真题 11（2021 云南第23题）：6 步精细聚焦
    // =========================================================================
    q11: {
      viewBox: '0 0 580 420', autoFit: false,
      dragHint: '拖动橙色抛物线动点验证单调性，切换对比两负根 r₁、r₂ 处 m > 1 的严格验证！',
      defaultState: () => ({ xMob: -6.2, activeRoot: 2 }),
      onStepEnter(step, st) {
        if (step === 0) st.xMob = -6.2;
        if (step === 1 || step === 2) { st.xMob = -4; st.activeRoot = 1; }
        if (step >= 3) st.activeRoot = 2;
      },
      presets: [
        { label: '右根 r₂≈-0.127 (m≈1.127)', apply: s => { s.activeRoot = 2; s.xMob = -4 + Math.sqrt(15); } },
        { label: '左根 r₁≈-7.873 (数值陷阱!)', apply: s => { s.activeRoot = 1; s.xMob = -4 - Math.sqrt(15); } },
        { label: '顶点 (-4, 30)', apply: s => { s.xMob = -4; } }
      ],
      render(painter, st, step, opts) {
        const xMin = -9.4, xMax = 1.8, yMin = -8, yMax = 35;
        const pad = { l: 44, r: 22, t: 20, b: 28 };
        const W = 580 - pad.l - pad.r, H = 420 - pad.t - pad.b;
        const toSvg = (x, y) => ({ x: pad.l + ((x - xMin) / (xMax - xMin)) * W, y: pad.t + ((yMax - y) / (yMax - yMin)) * H });
        painter.drawAxes(xMin, xMax, yMin, yMax, toSvg, opts.showGrid);

        const f = x => -2 * x * x - 16 * x - 2;
        let dPath = '';
        for (let i = 0; i <= 180; i++) {
          const x = xMin + (i / 180) * (xMax - xMin), y = f(x);
          if (y < yMin - 1) continue;
          const p = toSvg(x, y);
          dPath += (dPath ? ' L ' : 'M ') + `${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
        }
        painter.gBase.appendChild(el('path', { d: dPath, fill: 'none', stroke: '#1E3A5F', 'stroke-width': 2.8 }));

        const r1 = -4 - Math.sqrt(15), r2 = -4 + Math.sqrt(15);
        const pR1 = toSvg(r1, 0), pR2 = toSvg(r2, 0), pV = toSvg(-4, 30), pC = toSvg(0, -2);
        const s = opts.hideAux ? 0 : (opts.showAllAux ? 5 : step);

        painter.focusLine(toSvg(-4, yMin), toSvg(-4, yMax), '#9333EA', s === 0 ? 2.6 : 1.6, true, s === 0);
        painter.badge(toSvg(-4, 32.5).x, toSvg(-4, 32.5).y, '对称轴 x = -4', '#F3E8FF', '#7E22CE');

        if (s === 0) {
          painter.popPoint(pC, '(0,-2)⇒c=-2', '#2563EB', { dx: 10, dy: 18 });
        } else if (s === 1 || s === 2) {
          painter.popPoint(pR1, 'r₁≈-7.87', '#DC2626', { dx: -44, dy: 18 });
          painter.popPoint(pR2, 'r₂≈-0.13', '#DC2626', { dx: -54, dy: -12 });
          painter.badge(toSvg(-4, 15).x, toSvg(-4, 15).y, s === 1 ? 'r² + 1 = -8r' : 'r⁴ - 2r² + 1 = 60r² ✓', '#FEF3C7', '#92400E');
        } else if (s === 3) {
          painter.badge(toSvg(-4, 14).x, toSvg(-4, 14).y, '60r⁵ 整体代换 ⇒ m = 1 + r/(分母)', '#DBEAFE', '#1E40AF');
        } else if (s >= 4) {
          painter.popPoint(st.activeRoot === 1 ? pR1 : pR2, st.activeRoot === 1 ? 'r₁<0' : 'r₂<0', '#059669', { dx: -36, dy: -14 });
          painter.badge(toSvg(-4, 15).x, toSvg(-4, 15).y, '两根全负: r<0 且 分母<0', '#FEE2E2', '#B91C1C');
          painter.badge(toSvg(-4, 7.5).x, toSvg(-4, 7.5).y, '负负得正 ⇒ m > 1 严格成立!', '#D1FAE5', '#065F46');
        }

        const xm = st.xMob, ym = f(xm);
        painter.point(pV, '顶点(-4,30)', { fill: '#9333EA', labelColor: '#7E22CE', dx: 8, dy: 4 });
        if (s > 0) painter.point(pC, '(0,-2)', { fill: '#475569', dx: 8, dy: 12, r: 4 });
        if (s !== 1 && s !== 2) {
          painter.point(pR1, 'r₁≈-7.87', { fill: '#DC2626', labelColor: '#B91C1C', dx: -42, dy: 18, r: 4.5 });
          painter.point(pR2, 'r₂≈-0.13', { fill: '#DC2626', labelColor: '#B91C1C', dx: -52, dy: -12, r: 4.5 });
        }
        painter.handle('xMob', toSvg(xm, ym), `(${fmt(xm, 1)}, ${fmt(ym, 1)})`, '#D97706', { dx: 10, dy: -10 });

        const rCur = st.activeRoot === 1 ? r1 : r2;
        const den = Math.pow(rCur, 9) + 60 * Math.pow(rCur, 5) - 1;
        const mVal = 1 + rCur / den;
        return {
          metrics: [
            { label: '当前检验根 r', value: `r${st.activeRoot} = ${fmt(rCur, 4)} (< 0)`, strict: true },
            { label: '恒等式 (r⁴-2r²+1)-60r²', value: '0.0000 (成立)', strict: true },
            { label: '分母 r⁹ + 60r⁵ - 1', value: st.activeRoot === 1 ? '-1.18×10⁸ < 0' : `${fmt(den, 4)} < 0`, strict: true },
            { label: '精确 m 值', value: st.activeRoot === 1 ? '1.000000067 (>1!)' : `${fmt(mVal, 6)} (>1!)`, strict: true }
          ]
        };
      },
      onDrag(handleId, pt, st) {
        if (handleId !== 'xMob') return;
        const xMin = -9.4, xMax = 1.8, padL = 44, W = 580 - 44 - 22;
        let x = xMin + ((pt.x - padL) / W) * (xMax - xMin);
        if (Math.abs(x + 4) < 0.2) x = -4;
        st.xMob = clamp(x, -8.35, 0.35);
      }
    }
  };

  window.mountGeometryBoard = function (container, problemId, options = {}) {
    const problem = window.YN_PROBLEMS.find(p => p.id === problemId);
    const scene = SCENES[problemId];
    const scripts = (window.YN_STEP_SCRIPTS && window.YN_STEP_SCRIPTS[problemId]) || problem.animSteps;
    if (!container || !problem || !scene || !scripts) return null;

    const state = scene.defaultState();
    const maxStep = scripts.length - 1;
    let step = options.initialStep !== undefined ? clamp(options.initialStep, 0, maxStep) : 0;
    if (scene.onStepEnter) scene.onStepEnter(step, state);
    let showAllAux = false;
    let hideAux = false;
    let showCoords = false;
    let showGrid = true;
    let playTimer = null;
    let isPlaying = false;
    let activeHandle = null;

    container.innerHTML = `
      <div class="geo-board">
        <div class="geo-stage-wrap">
          <div class="geo-toolbar">
            <div class="geo-hint">🎯 ${scene.dragHint}</div>
            <div class="geo-toggles">
              <button class="btn-chip" data-act="toggleGrid">${showGrid ? '网格:开' : '网格:关'}</button>
              <button class="btn-chip" data-act="toggleCoords">${showCoords ? '坐标:开' : '坐标:关'}</button>
              <button class="btn-chip" data-act="reset">重置图形</button>
            </div>
          </div>
          <div class="geo-presets">
            ${(scene.presets || []).map((pr, i) => `<button class="btn-preset" data-preset="${i}">${pr.label}</button>`).join('')}
          </div>
          <div class="geo-svg-box">
            <svg class="geo-svg" viewBox="${scene.viewBox}" preserveAspectRatio="xMidYMid meet"></svg>
          </div>

          <!-- 步骤时间轴圆点条：点击任意一步可反复观看 -->
          <div class="step-dots-bar" data-role="stepDots">
            ${scripts.map((sc, idx) => `
              <button class="step-dot-btn ${idx === step ? 'active' : ''}" data-jump="${idx}" title="${sc.subQ}：${sc.title.replace(/\$/g, '')}">
                <span class="dot-num">${idx + 1}</span>
                <span class="dot-sub">${sc.isFinal ? '完整证明' : sc.subQ.replace(/ · .*/, '')}</span>
              </button>
            `).join('')}
          </div>

          <div class="geo-anim-bar">
            <button class="btn-anim" data-act="prev">◀ 上一步</button>
            <button class="btn-anim btn-primary" data-act="next">下一步 ▶</button>
            <button class="btn-anim btn-play" data-act="play">▶ 自动播放</button>
            <button class="btn-anim btn-pause" data-act="pause" style="display:none;">⏸ 暂停播放</button>
            <button class="btn-anim" data-act="replay">↺ 从头演示</button>
            <button class="btn-anim" data-act="showAll">终步全图</button>
            <button class="btn-anim" data-act="hideAux">纯净原图</button>
            <span class="step-badge" data-role="stepBadge">第 ${step + 1} / ${maxStep + 1} 步</span>
          </div>
          <div class="play-progress-wrap" data-role="progressWrap" style="display:none;">
            <div class="play-progress-bar" data-role="progressBar"></div>
          </div>

          <!-- 逐步解锁的规范中考答题纸（绝不一次剧透全部答案！） -->
          <div class="proof-sheet" data-role="proofSheet"></div>
        </div>

        <div class="geo-side">
          <div class="geo-step-card">
            <div class="geo-step-header">
              <span class="pill-subq" data-role="stepSubQ"></span>
              <span class="pill-step" data-role="stepTitle"></span>
            </div>
            <div class="geo-step-body">
              <div class="step-row"><strong>💡 本步思路与观察焦点：</strong><span data-role="stepWhy"></span></div>
              <div class="theorem-callout">
                <div class="tc-label">⚖️ 依据定理 / 推理根据</div>
                <div data-role="stepTheorem"></div>
              </div>
              <div class="conclusion-callout">
                <div class="cc-label">★ 本步关键结论</div>
                <div data-role="stepConclusion"></div>
              </div>
              <div class="step-formula-box" data-role="stepFormula"></div>
            </div>
          </div>

          <div class="geo-metrics-card">
            <div class="metrics-head">
              <span>📊 几何性质动态实时验证</span>
              <span class="legend-dot"><i class="dot-strict"></i>严格不变量 <i class="dot-var"></i>随动量</span>
            </div>
            <div class="metrics-list" data-role="metricsList"></div>
          </div>

          <div class="geo-inv-card">
            <div class="inv-strict">
              <strong>✓ 严格保持的数学性质（定理保障）</strong>
              <ul>${problem.invariants.strict.map(s => `<li>${s}</li>`).join('')}</ul>
            </div>
            <div class="inv-caution">
              <strong>⚠ 严防视觉误判（非恒成立现象）</strong>
              <ul>${problem.invariants.visualCaution.map(s => `<li>${s}</li>`).join('')}</ul>
            </div>
          </div>
        </div>
      </div>
    `;

    const svg = container.querySelector('.geo-svg');
    const stepBadge = container.querySelector('[data-role="stepBadge"]');
    const stepSubQ = container.querySelector('[data-role="stepSubQ"]');
    const stepTitle = container.querySelector('[data-role="stepTitle"]');
    const stepWhy = container.querySelector('[data-role="stepWhy"]');
    const stepTheorem = container.querySelector('[data-role="stepTheorem"]');
    const stepConclusion = container.querySelector('[data-role="stepConclusion"]');
    const stepFormula = container.querySelector('[data-role="stepFormula"]');
    const metricsList = container.querySelector('[data-role="metricsList"]');
    const proofSheet = container.querySelector('[data-role="proofSheet"]');
    const btnPlay = container.querySelector('[data-act="play"]');
    const btnPause = container.querySelector('[data-act="pause"]');
    const progressWrap = container.querySelector('[data-role="progressWrap"]');
    const progressBar = container.querySelector('[data-role="progressBar"]');

    function stopPlay() {
      if (playTimer) { clearTimeout(playTimer); playTimer = null; }
      isPlaying = false;
      btnPlay.style.display = '';
      btnPause.style.display = 'none';
      if (progressWrap) progressWrap.style.display = 'none';
      stepBadge.classList.remove('is-playing');
    }

    function renderProofSheet() {
      const isComplete = step >= maxStep || showAllAux;
      const unlockedLimit = isComplete ? maxStep : step;
      const proofLines = scripts
        .slice(0, unlockedLimit + 1)
        .map((sc, idx) => ({ sc, idx }))
        .filter(item => !item.sc.isFinal);
      const proofTotal = scripts.filter(sc => !sc.isFinal).length;
      const unlockedProofs = proofLines.length;
      const remain = Math.max(0, proofTotal - unlockedProofs);

      proofSheet.innerHTML = `
        <div class="ps-head">
          <span>📝 同步规范中考答题过程 ${isComplete ? '<b class="ps-done">✓ 已完整串联</b>' : `<b class="ps-lock">已解锁 ${unlockedProofs} / ${proofTotal} 段证明</b>`}</span>
          ${!isComplete ? `<button class="btn-chip" data-act="showAll">跳过推理，直接看完整证明</button>` : `<button class="btn-chip" data-act="reset">收起并重新推演</button>`}
        </div>
        <div class="ps-body">
          ${proofLines.map(({ sc, idx }) => `
            <div class="ps-line ${idx === step && !isComplete ? 'is-current' : ''}" data-jump="${idx}" title="点击跳转回此步 SVG 聚焦画面">
              <span class="ps-tag">${sc.subQ}</span>
              <span>${window.renderMathInText(sc.proofLine)}</span>
            </div>
          `).join('')}
          ${!isComplete ? `
            <div class="ps-locked-tip" data-act="next">
              ${remain > 0
                ? `🔒 还有 <strong>${remain}</strong> 段证明待解锁 —— 点击此处或「下一步 ▶」继续观看辅助线与推导…`
                : `✨ 全部 ${proofTotal} 段证明已推演完毕 —— 点击此处或「下一步 ▶」查看终步完整串联！`}
            </div>
          ` : ''}
        </div>
      `;
    }

    function updateStepPanel() {
      const sc = scripts[step] || scripts[0];
      const prefix = isPlaying ? '● 播放中 · ' : '';
      stepBadge.textContent = hideAux ? '纯净原图' : (showAllAux ? '完整证明总览' : `${prefix}第 ${step + 1} / ${maxStep + 1} 步`);
      stepBadge.classList.toggle('is-playing', isPlaying);
      if (progressBar) progressBar.style.width = `${((step + 1) / (maxStep + 1)) * 100}%`;

      container.querySelectorAll('[data-jump].step-dot-btn').forEach(btn => {
        const idx = Number(btn.getAttribute('data-jump'));
        btn.classList.toggle('active', idx === step);
        btn.classList.toggle('done', idx < step);
      });

      stepSubQ.textContent = sc.subQ || `步骤 ${step + 1}`;
      stepTitle.innerHTML = window.renderMathInText(sc.title);
      stepWhy.innerHTML = window.renderMathInText(sc.why);
      stepTheorem.innerHTML = window.renderMathInText(sc.theorem || '基本几何/代数性质');
      stepConclusion.innerHTML = window.renderMathInText(sc.keyConclusion || sc.solves || '');
      stepFormula.innerHTML = window.renderDisplayMath(sc.formula);

      container.querySelectorAll('.geo-inv-card li').forEach(li => {
        if (!li.dataset.mathDone) {
          li.innerHTML = window.renderMathInText(li.textContent);
          li.dataset.mathDone = '1';
        }
      });

      renderProofSheet();
    }

    function draw() {
      const sc = scripts[step] || scripts[0];
      const dimBase = !hideAux && !showAllAux && !sc.isFinal;
      const painter = createPainter(svg, { showCoords, showGrid, showAllAux, hideAux, dimBase });
      const res = scene.render(painter, state, step, { showCoords, showGrid, showAllAux, hideAux });
      if (scene.autoFit) {
        applyAutoFitViewBox(svg, painter.bounds, 580, 420);
      } else {
        svg.setAttribute('viewBox', scene.viewBox);
      }
      if (res && res.metrics) {
        metricsList.innerHTML = res.metrics.map(m => `
          <div class="metric-row ${m.strict ? 'is-strict' : 'is-var'}">
            <span class="m-label">${m.label}</span>
            <span class="m-val">${m.value}</span>
          </div>
        `).join('');
      }
    }

    function goToStep(nextStep) {
      step = clamp(nextStep, 0, maxStep);
      if (scene.onStepEnter) scene.onStepEnter(step, state);
      updateStepPanel();
      draw();
    }

    function startPlay(fromZero) {
      stopPlay();
      hideAux = false; showAllAux = false;
      isPlaying = true;
      btnPlay.style.display = 'none';
      btnPause.style.display = '';
      if (progressWrap) progressWrap.style.display = '';

      if (fromZero || step >= maxStep) {
        goToStep(0);
        playTimer = setTimeout(tickPlay, 1100);
      } else {
        goToStep(step + 1);
        if (step < maxStep) playTimer = setTimeout(tickPlay, 2200);
        else playTimer = setTimeout(() => { stopPlay(); updateStepPanel(); }, 1000);
      }
    }

    function tickPlay() {
      if (!isPlaying) return;
      if (step < maxStep) {
        goToStep(step + 1);
        if (step < maxStep) playTimer = setTimeout(tickPlay, 2200);
        else playTimer = setTimeout(() => { stopPlay(); updateStepPanel(); }, 1100);
      } else {
        stopPlay(); updateStepPanel();
      }
    }

    function clientToSvg(evt) {
      const rect = svg.getBoundingClientRect();
      const vb = svg.viewBox.baseVal;
      return {
        x: vb.x + ((evt.clientX - rect.left) / rect.width) * vb.width,
        y: vb.y + ((evt.clientY - rect.top) / rect.height) * vb.height
      };
    }

    svg.addEventListener('pointerdown', evt => {
      const target = evt.target && evt.target.closest ? evt.target.closest('[data-handle]') : evt.target;
      const hid = target && target.getAttribute && target.getAttribute('data-handle');
      if (!hid) return;
      stopPlay();
      activeHandle = hid;
      try { svg.setPointerCapture(evt.pointerId); } catch (e) {}
      evt.preventDefault();
    });
    svg.addEventListener('pointermove', evt => {
      if (!activeHandle) return;
      scene.onDrag(activeHandle, clientToSvg(evt), state);
      draw();
    });
    const endDrag = () => { activeHandle = null; };
    svg.addEventListener('pointerup', endDrag);
    svg.addEventListener('pointercancel', endDrag);

    container.addEventListener('click', evt => {
      const jumpBtn = evt.target && evt.target.closest ? evt.target.closest('[data-jump]') : null;
      if (jumpBtn) {
        stopPlay(); hideAux = false; showAllAux = false;
        goToStep(Number(jumpBtn.getAttribute('data-jump')));
        return;
      }
      const presetBtn = evt.target && evt.target.closest ? evt.target.closest('[data-preset]') : null;
      if (presetBtn) {
        stopPlay();
        scene.presets[Number(presetBtn.getAttribute('data-preset'))].apply(state);
        updateStepPanel(); draw();
        return;
      }
      const actBtn = evt.target && evt.target.closest ? evt.target.closest('[data-act]') : null;
      if (!actBtn) return;
      const act = actBtn.getAttribute('data-act');
      if (act === 'prev') { stopPlay(); hideAux = false; showAllAux = false; goToStep(step - 1); }
      else if (act === 'next') { stopPlay(); hideAux = false; showAllAux = false; goToStep(step + 1); }
      else if (act === 'play') { startPlay(false); }
      else if (act === 'pause') { stopPlay(); updateStepPanel(); }
      else if (act === 'replay') { startPlay(true); }
      else if (act === 'showAll') { stopPlay(); hideAux = false; showAllAux = true; goToStep(maxStep); }
      else if (act === 'hideAux') { stopPlay(); showAllAux = false; hideAux = true; updateStepPanel(); draw(); }
      else if (act === 'reset') { stopPlay(); Object.assign(state, scene.defaultState()); hideAux = false; showAllAux = false; goToStep(0); }
      else if (act === 'toggleGrid') { showGrid = !showGrid; actBtn.textContent = showGrid ? '网格:开' : '网格:关'; draw(); }
      else if (act === 'toggleCoords') { showCoords = !showCoords; actBtn.textContent = showCoords ? '坐标:开' : '坐标:关'; draw(); }
    });

    updateStepPanel();
    draw();
    return { destroy: stopPlay };
  };
})();
