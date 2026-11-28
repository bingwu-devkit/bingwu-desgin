---
title: PostHog
tagline: 暖纸感浅色与 Lemon UI 工程分析工作台，打破暗黑模板的轻快数据看板范式
tags:
  - Dashboard
referenceNotes:
  - 重点参考 PostHog 内部产品分析 Dashboard（Insights、Funnels、Session Replay、Feature Flags）与 Lemon UI 组件体系的界面结构、图表卡片层次及交互体验。
  - 保留 PostHog 标志性的暖纸感浅色基调与触感按钮语言，同时兼顾深色模式下的对比度与可读性适配。
visualTone: 反套路的暖纸感工程美学：浅色模式采用米白亚麻画布（#EEEFE9）承托纯白数据卡片（#FFFFFF）与橄榄灰 1px 细边框（#BFC1B7），以深橄榄炭黑（#23251D）排版并配高饱和琥珀黄（#F7A501）主操作按钮；图表序列使用清晰的蓝、绿、红语义色，兼具专业数据密度与亲和手工质感。
interactionStyle: 面向产品分析与自研工程团队的实用主义 Dashboard 交互：左侧紧凑分组导航 + 顶部查询条件构建器 + 模块化白底图表卡片；按钮常带微弱实体按压感与清晰描边反馈，强调高信息密度下的快速筛选、指标下钻与零冗余装饰。
typography:
  heading: IBM Plex Sans / 系统无衬线（粗字重略紧凑字距）
  body: IBM Plex Sans / 系统无衬线（13px–14px 紧凑行高）
  mono: JetBrains Mono / IBM Plex Mono / ui-monospace
  note: 指标数值、SQL / HogQL 查询语句、事件属性名与比例变化统一采用等宽或等宽数字排版，强化分析工具的清晰度。
radius: 4px–6px 控件与卡片（干练微圆角配 1px 实线描边）
tokens:
  bg: "#eeefe9"
  surface: "#ffffff"
  border: "#bfc1b7"
  text: "#23251d"
  muted: "#6c6e63"
  accent: "#f7a501"
  accentText: "#23251d"
  radiusPx: 6
  styleVariant: posthog
swatches:
  - name: PostHog Amber
    hex: "#F7A501"
    role: 主操作 CTA / 核心强调
  - name: Warm Cream
    hex: "#EEEFE9"
    role: 标志性暖纸感主画布
  - name: Card White
    hex: "#FFFFFF"
    role: 数据卡片与图表容器
  - name: Olive Hairline
    hex: "#BFC1B7"
    role: 1px 橄榄灰结构细边
  - name: Charcoal Ink
    hex: "#23251D"
    role: 主标题 / 深色基底参考
  - name: Telemetry Blue
    hex: "#2C84E0"
    role: 图表主序列 / 语义链接
links:
  - label: PostHog
    url: https://posthog.com
    type: website
  - label: PostHog Brand & Visual Identity
    url: https://posthog.com/handbook/brand/overview
    type: design-system
  - label: Lemon UI (PostHog Components)
    url: https://github.com/PostHog/posthog/tree/master/frontend/src/lib/lemon-ui
    type: components
  - label: awesome-design-md
    url: https://getdesign.md/posthog/design-md
    type: design-md
order: 5
---

非常适合产品数据分析平台、BI 报表看板、增长实验 / A/B 测试后台、用户行为追踪控制台等需要长时间阅读图表、且希望区别于千篇一律“暗黑科技风”的 Dashboard 类产品。
