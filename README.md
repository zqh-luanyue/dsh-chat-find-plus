<p align="center">
  <img src="assets/screenshots/03-feature-card.png" alt="Chat Find Plus — 在长对话里，快速找到那句话。" width="100%">
</p>

# Chat Find Plus / 对话内查找 Plus

> **在长对话里，快速找到那句话。**  
> *Ctrl+F for your conversation.*

对话一长，想找一句之前确认过的结论、一个配置值或一段报错，就只能一直往上翻；侧栏会话搜索又只会打开会话，不能直接定位到正文里的那一段。

**Chat Find Plus** 把浏览器里的查找体验搬进当前对话：`Ctrl+F` 唤起悬浮查找条，输入即搜，匹配数、高亮、定位框一步到位，不用切换页面，也不丢上下文。

A browser-style **find-in-conversation** bar for DeepSeek Harness. Press `Ctrl+F` inside the current conversation to search rendered message text, see live match counts, jump with Enter / Shift+Enter, and highlight every hit — with an orange spotlight on the current match.

## Demo / 动态演示

![Chat Find Plus 动态演示：按 Ctrl+F，输入“周六”，跳到第 4/5 个匹配，再按 Esc 清除高亮](assets/demo/chat-find-plus-demo.gif)

16 秒循环演示（1200×810）：`Ctrl+F` 打开查找条 → 输入“周六”，实时匹配数 `1/5` → 按 `Enter` 依次跳到 `4/5`，橙色定位框跟随当前命中 → `Esc` 关闭并清除高亮。演示使用虚构的“周末徒步”对话和界面示意图，不是实际用户录屏。

已在 DeepSeek Harness 官方社区的 *Show Your Plugins!* 版块发布（非官方项目展示）：[Discussion #16519 — Ctrl+F for your conversation](https://github.com/deepseek-ai/deepseek-harness/discussions/16519)。

## Screenshots / 截图

> 以下均为**脱敏演示图**：使用虚构的“周末徒步行程规划”对话，不含任何真实聊天、项目、账号或密钥信息。

<p align="center">
  <img src="assets/screenshots/01-find-in-conversation.png" alt="浅色主题：查找“周六”，匹配 4/5，当前匹配带橙色定位框" width="49%">
  <img src="assets/screenshots/02-dark-theme.png" alt="深色主题下的对话内查找" width="49%">
</p>

左：浅色主题主界面。右：深色主题。匹配词 `周六` 共 5 处，当前第 4 处带橙色定位框与 `4/5` 标签。

## Why / 为什么值得装

- 不离开当前对话，也不用翻聊天记录：`Ctrl+F` 直接在对话区打开查找条。
- 不是“只打开会话”的搜索：匹配文本全部高亮，当前匹配带定位框和 `当前/总数` 标签。
- 搜得到排版的细节：跨粗体、斜体、链接、行内代码和代码高亮 token；查询中的空格可匹配换行或连续空白。
- 不联网、不上传：纯前端 DOM 查找，不调用模型、不发网络请求、不保存搜索词。

## Features / 功能

- **`Ctrl+F`（macOS 为 `⌘F`）** 在当前对话内打开查找条；也可以点击会话标题栏右侧新增的放大镜按钮。
- 输入时实时搜索**当前对话中已加载的消息正文**（包括用户消息、助手回复、工具结果、代码块等已渲染文本）。
- 支持**跨行内标记**匹配（粗体、斜体、链接、行内代码、代码高亮 token 等被分成多个文本节点的内容）；查询中的空白可匹配任意连续空白。
- 匹配文本全部高亮，当前匹配用更明显的颜色标出，并自动滚动到屏幕中间。
- **定位提示增强**：每次跳到匹配时，当前匹配外围会显示一圈橙色定位框和 `当前/总数` 小标签，约 2.2 秒后自动消失；文本高亮持续保留。
- 匹配计数 `当前/总数`；`Enter` = 下一个，`Shift+Enter` = 上一个，`Esc` = 关闭。
- **选中文字后按 `Ctrl+F`** 会自动把选中文本填入查找框（最多 200 字符）。
- `Aa` 可切换区分大小写（默认不区分）。
- 匹配在折叠的思考/工具过程里时，会尝试触发与浏览器查找相同的 `beforematch` 展开逻辑；在折叠的 `<details>` 里会自动展开。
- 查找条按当前对话滚动区域的实际位置锚定，避免盖住标题栏或右侧栏；关闭后把键盘焦点还给原位置。
- 单次最多收集 2000 个匹配（`2000+` 表示还有更多），避免在超大对话里拖慢界面。
- 在查找框内按 `Ctrl+F` 会全选当前关键词，方便重新输入。
- 只使用 DSH 主题 token 与原生元素，不依赖任何第三方 UI 包；语言随 DSH 中/英文切换。

## Usage / 使用

1. 打开任意一个有内容的对话。
2. 在会话标题栏右侧点击放大镜（`在对话中搜索`），或直接按 `Ctrl+F` / `⌘F`。
3. 输入关键词；使用 `Enter` / `Shift+Enter` 或查找条上的上下箭头跳转。
4. 按 `Esc` 或关闭按钮退出，高亮会立即清除。

搜索框固定显示在对话区右上方；窄屏自动变为全宽。

## Scope & limitations / 范围与限制

- 搜索的是**当前已渲染在页面里的消息**。DSH 的历史是分页加载的，尚未加载的更早消息不在这次查找范围内；先用会话跳转/滚动加载更早历史后重新搜索即可。它不会调用模型或联网。
- 不修改消息、不写入会话日志、不替用户发送任何内容。高亮使用 CSS Custom Highlight API（Electron/Chromium 原生支持；不支持该 API 的浏览器仍可计数和跳转，只是没有高亮）。
- 对于不是 `hidden="until-found"`、也不是 `<details>` 的其他自定义隐藏方式，无法保证自动展开；普通可见正文不受影响。
- 如果焦点在侧栏的文件编辑器（Monaco/CodeMirror）或外部输入框里，`Ctrl+F` 保留给该编辑器，不会抢占。
- 非对话页面（插件管理、设置等）没有查找条入口；侧栏搜索仍是跨会话搜索。

## Install / 安装

**npm**：`dsh plugin --profile <profile> add dsh-chat-find-plus`，或在 DSH 的 **设置 → 插件 → 添加插件** 中搜索 `dsh-chat-find-plus`。  
**GitHub**：使用 `github:zqh-luanyue/dsh-chat-find-plus` 或仓库 `https://github.com/zqh-luanyue/dsh-chat-find-plus`；也可以选择本目录做本地目录安装。

npm 包页：https://www.npmjs.com/package/dsh-chat-find-plus

要求：DSH `^0.3.0-rc.3`。

## Development / 开发

`client.js` 是无需构建的原生 ES 模块，使用 `window.__ModuleLoader__.load`；`index.js` 是 Host 占位入口。

```
dsh-chat-find-plus/
├── package.json        plugin metadata / dsh.client / dsh.bundle
├── cordis.patch.yml    inserts the host row
├── index.js            host half (empty)
├── client.js           UI, shortcut, search & highlight logic
├── locale/{zh,en}.json plugin manager title/description
├── icon.svg            original icon
└── README.md
```

## License

MIT
