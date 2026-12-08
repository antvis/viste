---
name: viste
description: 为开源项目新建或改造信息密度高、对搜索引擎和 AI 友好的官网。提供源自 AntV L7 的静态首页、文档及示例模板，支持 SEO、GEO（生成式引擎优化）、可核实的项目事实和可直接读取的 Markdown。适用于库、框架、CLI 和开发工具。
---

# Viste

1. 从 README、包清单、文档和可运行示例核实项目做什么、适合谁、怎样安装，以及支持哪些输入和环境。先确认事实和对应来源，再写页面。 [内容与 GEO](references/content-and-geo.md)
2. 新建官网时复制完整的 [源码模板](template/)，用目标项目内容替换 `content/index.ts`、Markdown 和 `public/sample/` 下的 Viste 示范内容。用紧凑的全幅首屏展示定位和关键事实，紧接安装命令和最小用法。能力卡片、首屏和示例图集优先使用目标项目自己的截图或真实输出。已有官网可沿用其框架、品牌和路由。 [布局与内容槽位](references/layout-and-slots.md)
3. 构建时输出正文、代码和链接。通过同一路由清单生成 canonical、sitemap 和实际翻译页的互链，让 `llms.txt` 指向可单独读取的 Markdown。核对桌面、移动端、禁用 JavaScript 和实际部署路径。 [发布检查](references/publish.md)
