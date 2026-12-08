## Site

| 字段 | 用途 |
| --- | --- |
| `name` | 项目名称 |
| `siteUrl` | 可选的正式发布地址 |
| `logo` | 可选的站内标志资源 |
| `locales` | 至少一组语言、路由和内容配置 |

## Locale

首页语言使用空 `prefix`，其他语言用独立前缀。两篇翻译使用相同的文章 `id`，就能生成语言入口。

~~~ts
const locale = { lang: "zh-CN", prefix: "", label: "简体中文" };
~~~

## Home

用 `headline`、`description` 和 `actions` 配置首屏。用 `facts`、`features`、`quickstart` 和 `ecosystem` 扩展内容。

## Article

文章通过 `id`、`path`、`title`、`description` 和 `source` 挂载 Markdown。示例可增加 `group` 分组和 `image` 缩略图。

查看 [快速开始](../documentation/quickstart/) 或 [示例图集](../examples/)。
