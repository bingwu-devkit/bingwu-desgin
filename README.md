# Bingwu Design

个人常用设计风格与 AI 提示词参考工作台，基于 **Astro 7 + Tailwind CSS v4** 构建，界面视觉与交互采用 **Supabase Studio / Dashboard** 风格（深色优先 + 浅色切换）。

## 主要特性

- **Supabase Studio 工作台体验**：固定左侧目录栏、紧凑 `48px` 面包屑顶栏、`1px` 分层细边框 Panel、翠绿焦点操作。
- **一键复制 AI 提示词**：每条设计风格自动拼装结构化中文提示词（含视觉调性、交互特点、全部参考资料链接及缺项追问指令），支持首页卡片与详情页一键复制。
- **全局命令面板与高效视图**：支持 `⌘K` / `Ctrl+K` 快捷搜索直达、`/` 键快速筛选、卡片网格 / 紧凑表格双视图切换、色板点击复制 Hex。
- **纯静态文件驱动**：使用 Astro Content Collections 管理数据，新增风格只需在仓库添加 Markdown 文件。

## 本地开发

```bash
pnpm install
pnpm dev
pnpm build
```

## 新增内容指南

- **新增设计风格**：在 `src/content/styles/` 下新增 `<slug>.md` 文件（参考现有 `supabase.md` / `linear.md` 的 frontmatter 结构），可选填 `cover` 覆盖微缩预览或 `customPrompt` 覆盖自动生成的提示词。
- **新增参考资源**：在 `src/content/resources/` 下新增 `<slug>.md` 文件（参考 `awesome-design-md.md`）。
