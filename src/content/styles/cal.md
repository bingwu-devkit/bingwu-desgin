---
title: Cal.com
tagline: 极简中性黑白灰与 Cal Sans 几何排版，干净利落的开源日程与配置后台范式
tags:
  - Dashboard
referenceNotes:
  - 重点参考 Cal.com 内部 App / Dashboard（Event Types、Bookings、Availability、Settings 等表单与日程配置控制台）的界面结构、中性灰白层次及交互体验。
  - 保留 Cal.com 标志性的浅色极简黑白灰秩序与胶囊分段切换，同时兼顾深色模式下的色彩层级与对比度适配。
visualTone: 高度克制的现代中性极简体系：浅色模式以柔灰画布（#F8F9FA）与纯白容器（#FFFFFF）搭配 1px 细灰边框（#E5E7EB），主操作按钮与核心标题统一使用近纯黑（#111111），仅在可用性开关与状态徽标中克制引入翡翠绿（#10B981）等语义色，零多余视觉噪音。
interactionStyle: 面向高频配置与表单管理的实用型 SaaS Dashboard 范式：左侧极简文字导航栏 + 右侧列表/表单主工作区；强调胶囊分段切换器（nav-pill-group）、行内快速开关、清晰表单分组与低干扰微阴影反馈，操作路径直观零学习成本。
typography:
  heading: Cal Sans / Inter（600 中粗字重配轻微负字距）
  body: Inter / 系统无衬线（14px–16px 清晰可读正文）
  mono: JetBrains Mono / ui-monospace
  note: Cal Sans 负责标题层次与品牌辨识度，Inter 承载全部导航、按钮、表单与列表；预约链接、时间槽与接口字段统一使用等宽字体。
radius: 8px 按钮与输入框 · 12px 内容卡片 · 9999px 分段胶囊
tokens:
  bg: "#f8f9fa"
  surface: "#ffffff"
  border: "#e5e7eb"
  text: "#111111"
  muted: "#6b7280"
  accent: "#111111"
  accentText: "#ffffff"
  radiusPx: 8
  styleVariant: cal
swatches:
  - name: Primary Ink
    hex: "#111111"
    role: 主操作 CTA / 核心标题文字
  - name: Canvas White
    hex: "#FFFFFF"
    role: 卡片与表单主容器表面
  - name: Surface Soft
    hex: "#F8F9FA"
    role: 浅色工作台画布与分段底色
  - name: Hairline Gray
    hex: "#E5E7EB"
    role: 1px 结构分隔细边与描边
  - name: Muted Slate
    hex: "#6B7280"
    role: 次级说明、时间戳与未选态
  - name: Status Emerald
    hex: "#10B981"
    role: 启用开关 / 预约成功语义色
links:
  - label: Cal.com
    url: https://cal.com
    type: website
  - label: Cal.com Open Source
    url: https://github.com/calcom/cal.com
    type: components
  - label: awesome-design-md
    url: https://getdesign.md/cal/design-md
    type: design-md
order: 6
---

非常适合开源工具后台、配置与设置中心、日程预约系统、表单/权限管理类 SaaS Dashboard，以及希望以极简中性灰白基调实现高可读性与高扩展性的实用型后台产品。
