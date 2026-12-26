# RMS 研究工作台（静态版）

路径：`rms/`，发布于 https://qikaiding.github.io/campus-desk/rms/ 。

由原 RMS OpenAI Sites 页面迁移。入口返回 `../`，不依赖任何后端、框架、数据库或本地存储；所有文件均由 GitHub Pages 直接提供。

## 更新约定
- `data.js`：唯一业务记录数据源。更新 `updated`、`context`、`topics`、`actions`、`logs`、`prep`、`learning`。完成学习项时将其 ID 加入 `learning.checked`，完成行动时将 `done` 改为 true；只记有依据的进度。
- `learning.js`：两阶段完整学习材料。其中 HTML 字符串可直接编辑或重新整理。
- `index.html`、`style.css`、`app.js`：界面结构、样式与只读交互。通常不必随内容更新而修改。
- 所有更改仅限本目录；不要改总工作台、其他模块、Pages 配置。不使用 OpenAI Sites 继续维护。
- 仓库公开：只放适合公开的研究计划和资料索引，不提交私人通信原文、凭据或其他敏感数据。

## 迁移基线
旧 RMS 网站登录核对显示为初始工作区：3 个探索候选、3 项未完成待办、无正式沟通记录、两阶段学习进度各 0/5。保留全部候选字段、旧行动项、面谈提纲与两阶段学习内容；追加已经讨论过但未立项的交通、低空经济等探索线索。历史里程碑的实际完成情况尚待核实。没有删除旧站。
