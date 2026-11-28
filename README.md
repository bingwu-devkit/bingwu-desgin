# Bingwu Design

个人常用设计风格与 AI 提示词参考目录站，基于 **Astro 7 + Tailwind CSS v4** 构建，整体界面视觉、品牌图标与交互体验参考 **Vercel / Geist Design System** 极简工具型官网范式。

## 主要特性

- **Vercel Geist 极简黑白美学与细线网格**：Sticky 顶部导航栏、居中建筑感 `1px` 细线框架与四角 `+` 十字刻度、3 列无缝细线卡片网格、黑白反色主 CTA 与极度克制的色彩层级。
- **深浅双模式与三态主题切换**：默认跟随系统（`System`），顶栏内置 `System / Light / Dark` 三态分段开关；站点图标（`favicon.svg`）支持浏览器标签页深浅色自动反色。
- **本地打包 Geist 字体**：集成 `@fontsource-variable/geist` 与 `@fontsource-variable/geist-mono`，零外部 CDN 依赖，精准还原紧凑负字距标题与等宽工程标签。
- **高效键盘流与一键复制**：支持 `⌘K` / `Ctrl+K` 全局命令面板（含风格检索、资源直达与主题切换）、`/` 快速聚焦筛选、卡片 / 表格双视图切换、CLI 风格提示词面板与色板点击复制 HEX。
- **纯静态文件驱动**：使用 Astro Content Collections 管理数据，新增风格只需在仓库添加 Markdown 文件。

## 本地开发

```bash
pnpm install
pnpm dev
pnpm build
```

## 新增内容指南

- **新增设计风格**：在 `src/content/styles/` 下新增 `<slug>.md` 文件（参考现有 `vercel.md` / `supabase.md` / `linear.md` 的 frontmatter 结构），可选填 `cover` 覆盖微缩预览或 `customPrompt` 覆盖自动生成的提示词。
- **新增参考资源**：在 `src/content/resources/` 下新增 `<slug>.md` 文件（参考 `awesome-design-md.md`）。
