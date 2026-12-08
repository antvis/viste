## 配置项目

复制模板目录。在 `content/index.ts` 中更换站点名称、简介、导航和示例，并将静态资源放到 `public/`。字段和可选值见 [模板配置 API](../../api/)。

## 构建站点

在模板目录中执行以下命令。构建输出位于 `dist/`。

~~~sh
npm install
npm run build
~~~

## 预览页面

从构建目录启动本地预览。打开首页后依次检查文档、API、示例和更新日志。

~~~sh
python3 -m http.server 4173 --bind 127.0.0.1 --directory dist
~~~

执行 `npm run check` 可检查 TypeScript、构建站点并查找缺失的站内链接。
