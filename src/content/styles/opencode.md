---
title: OpenCode AI
tagline: 全站等宽字体与 README 说明书美学，暖白画布配 TUI 暗盒的终端原生工具官网
tags:
  - 工具型官网
referenceNotes:
  - 重点参考 OpenCode AI 这类终端原生工具型官网的全等宽排版、ASCII 符号标记（[+]/[-]）、安装命令条与单块暗色 TUI 展示范式。
  - 保留暖白纸底配近纯黑墨色的极简张力，同时兼顾深色模式下的色彩层级与对比度适配。
visualTone: 极致克制的终端说明书（manpage / README）美学：浅色主画布采用微暖乳白（#FDFCFC）配近纯黑墨色（#201D1D）与 1px 暖灰细线（rgba(15,0,0,0.12)），零阴影、零渐变、零多余插画；整页仅保留一块深炭黑 TUI 演示盒（#201D1D / #302C2C）作为视觉锚点，其余元素全以排版与留白构建秩序。
interactionStyle: 面向 CLI 与开源开发工具的高效直达交互：顶栏像素风 ASCII 标识 + 下载 CTA、多包管理器切换 Tab（curl / npm / brew）与一键复制安装命令条、用 [+] / [-] 替代图标的功能清单与纯文本折叠 FAQ，零装饰、极速阅读。
typography:
  heading: Berkeley Mono / JetBrains Mono / IBM Plex Mono（700 粗体）
  body: Berkeley Mono / JetBrains Mono / Geist Mono（16px，1.5 行高）
  mono: Berkeley Mono / JetBrains Mono / ui-monospace
  note: 全站 100% 统一使用等宽字体（从主标题到页脚版权均不混排无衬线），靠字号与字重建立类似代码清单与技术文档的纯粹辨识度。
radius: 0px 区块容器 · 4px 按钮、输入框与命令条（锐利克制）
tokens:
  bg: "#fdfcfc"
  surface: "#f1eeee"
  border: "#dcd9d9"
  text: "#201d1d"
  muted: "#646262"
  accent: "#201d1d"
  accentText: "#fdfcfc"
  radiusPx: 4
  styleVariant: opencode
swatches:
  - name: Ink Primary
    hex: "#201D1D"
    role: 主 CTA 按钮 / TUI 深色卡片与主文字
  - name: Cream Canvas
    hex: "#FDFCFC"
    role: 标志性微暖纯白主画布
  - name: Snippet Card
    hex: "#F1EEEE"
    role: 安装命令条与轻量灰底表面
  - name: TUI Elevated
    hex: "#302C2C"
    role: 终端卡片内命令行高亮表面
  - name: Muted Mono
    hex: "#646262"
    role: 次级元信息与未选安装 Tab
  - name: TUI Signal Blue
    hex: "#007AFF"
    role: 终端内部命令与状态高亮色
links:
  - label: OpenCode AI
    url: https://opencode.ai
    type: website
  - label: OpenCode GitHub
    url: https://github.com/anomalyco/opencode
    type: components
  - label: awesome-design-md
    url: https://getdesign.md/opencode.ai/design-md
    type: design-md
order: 9
---

非常适合 CLI 工具官网、开源 AI Coding Agent 主页、开发者工具发布页、极客向工具目录站以及希望摆脱“常规 SaaS 落地页模板”的纯工程美学网站。
