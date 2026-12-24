# Official Show Your Plugins post

> **Status: PUBLISHED** on 2026-12-24 at 22:43:31 (Asia/Shanghai) by `zqh-luanyue` in [DeepSeek Harness → Show Your Plugins!](https://github.com/deepseek-ai/deepseek-harness/discussions/categories/show-your-plugins).
>
> **Live discussion:** https://github.com/deepseek-ai/deepseek-harness/discussions/16519
>
> The **English** version below is the one that was published. The Chinese alternative was not posted. The exact published title/body and immutable post metadata are recorded in `promo/show-your-plugins-post.json` in the workspace. Do not submit a duplicate.

## 1. English draft (recommended for the official category)

### Title

```text
DSH | Chat Find Plus | Ctrl+F for your conversation
```

### Body

> **Unofficial project — independently developed and maintained by community members. Not affiliated with or endorsed by DeepSeek.**

**Project URL:** https://github.com/zqh-luanyue/dsh-chat-find-plus  
**npm package:** https://www.npmjs.com/package/dsh-chat-find-plus (`dsh-chat-find-plus@0.1.0`)

**Introduction**

Long conversations are great for keeping context, but finding one earlier decision, config value, or error message can mean a lot of scrolling. Sidebar search reopens a session; it does not take you to the exact line inside the conversation you are reading.

Chat Find Plus adds a browser-style find bar to the current DeepSeek Harness conversation. Press `Ctrl+F` (or `⌘F` on macOS), type a keyword, and jump between hits without leaving the thread.

**What is in 0.1.0**

- A live `current/total` count, with a yellow highlight on every hit. The active hit is orange and gets an orange spotlight frame with a `current/total` badge.
- `Enter` / `Shift+Enter` or the arrow buttons move between matches. `Esc` closes the bar and clears the highlights. `Aa` toggles case-sensitive matching, and selecting text before opening the bar prefills it as the query.
- Matching works across bold, italic, links, inline code, and syntax-highlighted tokens. Whitespace in the query can match a line break or a run of whitespace.
- Jumping to a match inside a collapsed `<details>` block or a `hidden="until-found"` section reveals it through the browser's find/reveal path.
- The interface follows DSH's light/dark theme and English/Chinese language setting. After closing, focus returns to where it was before the find bar opened.

**Screenshots / demo**

![Chat Find Plus animated demo: press Ctrl+F, type the Chinese word for Saturday, step through the matches to 4/5, then press Esc to clear the highlights](https://raw.githubusercontent.com/zqh-luanyue/dsh-chat-find-plus/main/assets/demo/chat-find-plus-demo.gif)

*16-second feature walkthrough using the fictional, desensitized “界面示意图” demo conversation. It is an interface illustration, not a recording of a user's chat.*

**How it integrates with DSH**

Chat Find Plus is a DSH client plugin. It ships as a normal DSH bundle (`dsh.bundle` + `dsh.client`), registers its web UI through DSH's locale, UI-slot, and conversation extension points, adds a magnifier to the session header, and handles `Ctrl+F` only when the conversation is the active context. It does not patch or fork DSH.

Search runs entirely on the client over the rendered message DOM of the current conversation, using the browser's CSS Custom Highlight API for highlights. There are no network requests, model calls, API keys, search history, or message uploads. It does not modify messages, and sidebar cross-session search remains available as before.

**Install**

Requires DeepSeek Harness `^0.3.0-rc.3`.

```bash
dsh plugin --profile <profile> add dsh-chat-find-plus
```

Or open **Settings → Plugins → Add plugin** in DSH and search for `dsh-chat-find-plus`.

**Scope and limitations**

- It searches messages already loaded in the current conversation, not all history. Load earlier history first if the target is older; it is not a cross-session or sidebar search replacement.
- A single search collects at most 2000 matches (`2000+` in the count means there are more).
- Not every custom-hidden UI can be expanded automatically; the reveal path covers `<details>` and `hidden="until-found"` content.
- The CSS Custom Highlight API is used for visible highlights (supported by DSH's Chromium/Electron client); without it, counting and jumping still work but highlights do not.

MIT licensed. Source, issues, and suggestions: https://github.com/zqh-luanyue/dsh-chat-find-plus

## 2. 中文备选稿（只选这一版或英文版发布）

### 标题

```text
DSH｜Chat Find Plus｜给对话加个 Ctrl+F，快速定位那句话
```

### 正文

> **非官方项目，由社区成员独立开发和维护，与 DeepSeek 官方没有隶属或背书关系。**

**项目地址：** https://github.com/zqh-luanyue/dsh-chat-find-plus  
**npm：** https://www.npmjs.com/package/dsh-chat-find-plus （`dsh-chat-find-plus@0.1.0`）

**项目介绍**

长对话里想找回之前确认过的结论、一个配置值或一句报错，往往只能一直向上翻。侧栏搜索能重新打开会话，但不会直接定位到正文里的那一段。

Chat Find Plus 给当前 DeepSeek Harness 对话加了一个浏览器式查找条：按 `Ctrl+F`（macOS 为 `⌘F`），输入关键词，就能在当前对话里高亮、计数并逐个跳转，不必离开正在读的上下文。

**0.1.0 的功能**

- 输入即搜，实时显示 `当前/总数`。所有命中为黄色，当前命中为橙色，并带橙色定位框和 `current/total` 标签。
- `Enter` / `Shift+Enter` 或上下箭头逐个跳转；`Esc` 关闭查找条并清除高亮。`Aa` 切换大小写敏感；选中文字后打开查找会自动带入关键词。
- 命中可跨粗体、斜体、链接、行内代码和语法高亮 token；查询中的空白可匹配正文里的换行或连续空白。
- 命中位于折叠的 `<details>` 或 `hidden="until-found"` 内容里时，会走浏览器的查找/展开路径把内容展开并定位。
- 跟随 DSH 的浅色/深色主题与中/英文界面；关闭后焦点回到打开查找条之前的位置。

**截图 / 演示**

![Chat Find Plus 动态演示：按 Ctrl+F，输入“周六”，按 Enter 跳到 4/5，再按 Esc 清除高亮](https://raw.githubusercontent.com/zqh-luanyue/dsh-chat-find-plus/main/assets/demo/chat-find-plus-demo.gif)

*16 秒功能演示：使用虚构、脱敏的“界面示意图”演示对话，是界面动画示意，不是实际用户录屏。*

**与 DSH 的集成方式**

这是一个标准 DSH 客户端插件：通过 `dsh.bundle` 与 `dsh.client` 清单打包，注册到 DSH 的 locale、UI slot 和对话界面扩展点，在会话标题栏添加放大镜按钮，并且只在当前上下文是对话时接管 `Ctrl+F`。它不修改或分叉 DSH 本体。

查找完全在客户端对当前对话已渲染的消息 DOM 进行，通过浏览器 CSS Custom Highlight API 显示高亮。不发送网络请求、不调用模型、不需要 API key、不保存搜索词、不上传或修改消息；侧栏的跨会话搜索照常保留。

**安装**

要求 DeepSeek Harness `^0.3.0-rc.3`。

```bash
dsh plugin --profile <profile> add dsh-chat-find-plus
```

或在 DSH 中打开 **设置 → 插件 → 添加插件**，搜索 `dsh-chat-find-plus`。

**范围与限制**

- 只查找当前对话中**已经加载**的消息，不是全部历史，也不替代跨会话或侧栏搜索。更早的消息需要先加载再搜。
- 单次最多收集 2000 个匹配；计数显示 `2000+` 时表示还有更多。
- 不是所有自定义隐藏内容都能自动展开；当前覆盖 `<details>` 与 `hidden="until-found"`。
- 可见高亮依赖 CSS Custom Highlight API（DSH 的 Chromium/Electron 客户端支持）；不支持时仍可计数和跳转，但没有高亮。

MIT 许可。源码、问题反馈与建议：https://github.com/zqh-luanyue/dsh-chat-find-plus

## 3. 发帖前检查（不属于正文）

- **版规来源：** [Plugin Category Guidelines · #2004](https://github.com/deepseek-ai/deepseek-harness/discussions/2004)，2026-12-24 读取；同时核对过 [Welcome … Please Read Before Posting · #1797](https://github.com/deepseek-ai/deepseek-harness/discussions/1797)。
- **一个帖子一个项目；** 只发布 Chat Find Plus，不与中文社区打包合并。
- **标题格式**为 `DSH | Project Name | One-line description`；已按此填写，中文备选使用版规中的全角分隔符。
- **真实 DSH 集成已说明；** 项目 URL、简介、GIF/截图、安装方式和限制都在正文中。
- **非官方显著标注；** 正文第一行就是非官方声明，且不暗示 DeepSeek 审核或背书。
- **外部动作已完成：** 发布前（北京时间 2026-12-24 22:39:38 及发布脚本执行时）重新查询 PR #26181，仍为 open、未合并，唯一红的 Submission gate 仅因仓库未满 24h；用户回复“继续执行”后，由 `zqh-luanyue` 发布英文稿并回填真实 Discussion URL。公开页面 HTTP 200，正文与核准 payload 逐字一致，GIF 的 `data-animated-image` 标签已渲染；不要重复发帖。
- **凭据：** 发帖时由运行环境临时读取 GitHub 登录凭据，不写入仓库、文案、图片或日志。
