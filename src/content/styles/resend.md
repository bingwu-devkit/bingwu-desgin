---
title: Resend
tagline: 纯黑画布配半透明白细边与大气微光，兼具克制编辑感与极客密度的开发者控制台
tags:
  - Dashboard
referenceNotes:
  - 重点参考 Resend 内部 Dashboard（Emails、Logs、API Keys、Domains、Webhooks 等开发者控制台）的界面布局、日志表格层级与状态反馈体验。
  - 同时兼顾深色模式与浅色模式的色彩层级与对比度适配。
visualTone: 深邃纯黑画布（#000000）承托极克制的深炭灰表面（#0A0A0C / #101012），完全以半透明白 1px 细边（rgba(255,255,255,0.06–0.14)）替代传统阴影构建层次；主 CTA 采用高对比柔白按钮（#FCFDFF 配纯黑文字），辅以克制的电光蓝（#3B9EFF）微光与投递绿（#11FF99）状态点，克制且富有质感。
interactionStyle: 面向 API 与基础设施产品的精炼开发者 Dashboard 范式：左侧极窄导航栏 + 顶部过滤与操作条 + 高可读状态日志列表与代码窗；强调清晰的状态徽标（200 OK / Delivered）、一键复制密钥与负载、无冗余动效的即时反馈。
typography:
  heading: Domaine Display（品牌展示）/ Inter（控制台 500 中字重）
  body: Inter / ABC Favorit（14px 清晰紧凑工作台正文）
  mono: Geist Mono / ui-monospace
  note: 控制台正文与按钮统一使用 Inter，API Key、Webhook 负载、状态码、耗时与投递日志统一采用 Geist Mono 增强工程扫描效率。
radius: 8px 按钮与输入框 · 12px 面板与代码窗 · 9999px 状态胶囊
tokens:
  bg: "#000000"
  surface: "#0a0a0c"
  border: "#232329"
  text: "#fcfdff"
  muted: "#a1a4a5"
  accent: "#3b9eff"
  accentText: "#ffffff"
  radiusPx: 8
  styleVariant: resend
swatches:
  - name: Primary White
    hex: "#FCFDFF"
    role: 反色主按钮 / 主标题文字
  - name: Pure Black
    hex: "#000000"
    role: 深色纯黑主画布
  - name: Surface Card
    hex: "#0A0A0C"
    role: 控制台卡片与列表容器
  - name: Elevated Surface
    hex: "#101012"
    role: 次级按钮与浮层容器表面
  - name: Signal Blue
    hex: "#3B9EFF"
    role: 语义链接与冷调氛围微光
  - name: Delivered Green
    hex: "#11FF99"
    role: 投递成功 / 服务在线状态点
links:
  - label: Resend
    url: https://resend.com
    type: website
  - label: React Email
    url: https://react.email
    type: components
  - label: awesome-design-md
    url: https://getdesign.md/resend/design-md
    type: design-md
order: 7
---

非常适合 API 开发者平台、消息/邮件投递控制台、Webhook 与日志审计后台、AI 接口网关管理台等偏重状态追踪、密钥配置与代码体验的现代暗黑 Dashboard。
