---
title: Supabase
tagline: 开发者优先的克制翠绿工作台，近单色层次配 1px 细边框
tags:
  - Dashboard
referenceNotes:
  - 重点参考 Supabase 内部 Dashboard（Studio）与开发者工具工作台的界面结构、信息层次及交互体验。
  - 同时兼顾深色模式与浅色模式的色彩层级与对比度适配。
visualTone: 开发者优先的克制近单色体系（深色 #121212/#1C1C1C、浅色 #FFFFFF/#FAFAFA），以 1px 分层细边框替代阴影，仅将翠绿（#3ECF8E / #24B47E）作为主操作与聚焦态的核心视觉焦点。
interactionStyle: 类似 Supabase Studio 内部工作台的交互范式：左侧固定导航栏 + 紧凑 48px 面包屑顶栏 + 分块 Panel；强调键盘效率（⌘K 命令面板、/ 快速搜索）、低噪音细边框悬停态与即时操作反馈。
typography:
  heading: Circular / Inter / 系统无衬线（紧凑负字距）
  body: Inter / 系统无衬线（14px–16px）
  mono: Source Code Pro / JetBrains Mono / ui-monospace
  note: 技术标签、色值、数量计数与代码区统一采用等宽字体增强工程感。
radius: 6px 控件 · 8px–12px 面板（克制直角倾向）
tokens:
  bg: "#121212"
  surface: "#1c1c1c"
  border: "#2e2e2e"
  text: "#fafafa"
  muted: "#898989"
  accent: "#3ecf8e"
  accentText: "#121212"
  radiusPx: 6
  styleVariant: supabase
swatches:
  - name: Brand Emerald
    hex: "#3ECF8E"
    role: 主操作 / 聚焦强调
  - name: Emerald Deep
    hex: "#24B47E"
    role: 主按钮悬停 / 浅色强调
  - name: Canvas Dark
    hex: "#121212"
    role: 深色主画布
  - name: Surface Night
    hex: "#1C1C1C"
    role: 面板与卡片表面
  - name: Border Hairline
    hex: "#2E2E2E"
    role: 1px 分层边框
  - name: Ink Primary
    hex: "#FAFAFA"
    role: 主标题与高对比文本
links:
  - label: Supabase
    url: https://supabase.com
    type: website
  - label: Supabase Design System
    url: https://supabase.design
    type: design-system
  - label: awesome-design-md
    url: https://getdesign.md/supabase/design-md
    type: design-md
order: 1
---

适合用于需要清晰信息层级、专业工程质感与克制配色的工具型产品、开发者控制台、数据工作台与 SaaS 管理后台。
