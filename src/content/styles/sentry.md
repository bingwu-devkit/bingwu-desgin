---
title: Sentry
tagline: 深紫午夜底色与高密度可观测性工作台，S.C.R.A.P.S. 体系兼具专业克制与鲜明个性
tags:
  - Dashboard
referenceNotes:
  - 重点参考 Sentry 内部 App / Dashboard（Issues、Trace、Metrics 等高密度监控控制台）与 S.C.R.A.P.S. 设计体系的界面结构、信息层级及交互体验。
  - 同时兼顾深色模式与浅色模式的色彩层级与对比度适配。
visualTone: 深紫黑午夜画布（#150F23 / #1F1633）配暗紫 1px 结构细边框（#362D59），以 Sentry 紫（#6A5FC1）为主交互焦点，辅以电光青柠绿（#C2EF4E）与珊瑚粉（#FA7FAA）做关键状态与告警高亮，深浅模式均具有极强品牌辨识度。
interactionStyle: 面向可观测性与工程排查的高密度 Dashboard 范式：左侧可折叠导航栏 + 顶部环境/时间范围筛选条 + 趋势柱状图与可筛选 Issue 列表；强调查询语句自动补全、清晰的状态徽标与快速下钻（Stack Trace / 瀑布流详情）。
typography:
  heading: Rubik / 系统无衬线（展示标题可参考 Dammit Sans 的力量感）
  body: Rubik / 系统无衬线（13px–14px 高可读工作台正文）
  mono: Monaco / JetBrains Mono / ui-monospace
  note: 错误堆栈、筛选查询语法、事件计数与时间戳统一使用等宽字体，保证高密度排查场景下的扫读效率。
radius: 6px 控件 · 8px–10px 面板与卡片（现代微圆角）
tokens:
  bg: "#150f23"
  surface: "#1f1633"
  border: "#362d59"
  text: "#f5f3f7"
  muted: "#bdb8c0"
  accent: "#6a5fc1"
  accentText: "#ffffff"
  radiusPx: 6
  styleVariant: sentry
swatches:
  - name: Sentry Violet
    hex: "#6A5FC1"
    role: 主强调 / 交互按钮与焦点
  - name: Midnight Canvas
    hex: "#150F23"
    role: 深色紫黑主画布
  - name: Violet Surface
    hex: "#1F1633"
    role: 侧栏与面板表面
  - name: Hairline Violet
    hex: "#362D59"
    role: 1px 结构分隔细边
  - name: Electric Lime
    hex: "#C2EF4E"
    role: 亮点强调 / 实时状态标签
  - name: Coral Alert
    hex: "#FA7FAA"
    role: 报错告警 / 异常峰值高亮
links:
  - label: Sentry
    url: https://sentry.io
    type: website
  - label: Sentry Design
    url: https://sentry.design
    type: design-system
  - label: Scrapscn (S.C.R.A.P.S.)
    url: https://github.com/getsentry/scrapscn
    type: components
  - label: awesome-design-md
    url: https://getdesign.md/sentry/design-md
    type: design-md
order: 4
---

非常适合监控告警平台、日志与链路追踪控制台、AI Agent 可观测性看板、数据诊断后台等需要高信息密度、多维筛选与明确状态层级（正常 / 警告 / 报错）的 Dashboard 类产品。
