import pathlib

ROOT = pathlib.Path(r"C:\Users\2008l\.gemini\antigravity\scratch\yunnan-math-lab")
SRC = ROOT / "src"

css = (SRC / "styles.css").read_text(encoding="utf-8")
js_problems = (SRC / "data-problems.js").read_text(encoding="utf-8")
js_steps = (SRC / "data-steps.js").read_text(encoding="utf-8")
js_knowledge = (SRC / "data-knowledge.js").read_text(encoding="utf-8")
js_svg = (SRC / "svg-engine.js").read_text(encoding="utf-8")
js_app = (SRC / "app.js").read_text(encoding="utf-8")

html = f"""<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>云岭数研 · 云南中考数学压轴题思维可视化交互学习系统</title>
  <!-- 优先加载 KaTeX 公式渲染；若处于离线环境，内置零依赖原生数学引擎自动无缝接管 -->
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" crossorigin="anonymous" />
  <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js" crossorigin="anonymous" onload="window.onKatexReady && window.onKatexReady()"></script>
  <style>
{css}
  </style>
</head>
<body>
  <header class="top-nav">
    <div class="nav-inner">
      <div class="brand" onclick="navTo('home')">
        <div class="brand-logo">云</div>
        <div class="brand-text">
          <h1>云岭数研 · 云南中考压轴题</h1>
          <span>解题思维 · 辅助线链 · 原生动态SVG交互平台</span>
        </div>
      </div>
      <nav class="nav-tabs" aria-label="主导航">
        <button class="nav-tab active" data-page="home">总览首页</button>
        <button class="nav-tab" data-page="problems">历年真题库 (11)</button>
        <button class="nav-tab" data-page="methods">解题方法库 (17)</button>
        <button class="nav-tab" data-page="aux">辅助线专题 (11)</button>
        <button class="nav-tab" data-page="models">经典模型与对比</button>
        <button class="nav-tab" data-page="lab">动态解题实验室</button>
      </nav>
    </div>
  </header>

  <main class="main-wrap" id="appMain"></main>

  <script>
{js_problems}
  </script>
  <script>
{js_steps}
  </script>
  <script>
{js_knowledge}
  </script>
  <script>
{js_svg}
  </script>
  <script>
{js_app}
  </script>
</body>
</html>
"""

out_file = ROOT / "index.html"
out_file.write_text(html, encoding="utf-8")
print(f"成功生成独立单文件网站: {out_file} ({out_file.stat().st_size:,} 字节)")
