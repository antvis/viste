## 同一指南的两种语言

让翻译页面使用相同的文章 id，保留各自的路径。

## 配置片段

~~~ts
const translations = [
  { id: "setup", lang: "zh-CN", path: "documentation/setup/" },
  { id: "setup", lang: "en", path: "en/documentation/setup/" },
];
~~~

[查看模板配置 API](../../api/)
