# Chat Find Plus · 宣传素材与上架文案

> 所有截图均为**脱敏演示图**：界面使用虚构的“周末徒步行程规划”对话，不含任何真实聊天、项目、路径、账号或密钥信息。

## 中文

### 主标题

**对话内查找 Plus**

### Slogan

**在长对话里，快速找到那句话。**

### 一句话介绍

给 DeepSeek Harness 加一条 `Ctrl+F` 查找条：直接在当前对话里搜索、跳转和高亮，不必翻聊天记录，也不用离开上下文。

### 详细介绍

对话一长，想找一句之前确认过的结论、一个配置值或一段报错，往往只能一直往上翻；侧栏会话搜索又只会打开会话，不能直接定位到正文里的那一段。

**对话内查找 Plus** 把浏览器里的查找体验搬进当前对话：

- 按 **`Ctrl+F`**（macOS 为 `⌘F`），或点击会话标题栏右侧的放大镜按钮，查找条就会浮在对话区右上方。
- 输入即搜，匹配数像浏览器一样显示为 `4/5`。所有命中文本高亮，当前匹配用更深的橙色标出。
- 每次跳转时，当前匹配外围会显示橙色定位框和 `当前/总数` 小标签，约 2.2 秒后淡出；同时用更明显的橙色标出当前词。
- 按 `Enter` / `Shift+Enter` 或点击上下箭头逐个跳转；`Esc` 随时关闭。
- 点击 `Aa` 切换大小写敏感；选中一段文字再按 `Ctrl+F`，会自动带入查找框。
- 匹配可以跨粗体、斜体、链接、行内代码与代码高亮 token；查询中的空格可以匹配正文中的换行或连续空白。
- 匹配位于折叠的思考/工具过程或 `<details>` 里时，会尝试触发与浏览器查找相同的展开逻辑，再定位到命中位置。
- 支持深色与浅色主题；中英文界面随 DSH 语言切换。
- 关闭查找后键盘焦点回到打开前的位置，不打断阅读。

**纯客户端、轻量、私密：** 查找只读取浏览器里已经渲染出来的消息 DOM，不发网络请求、不调用模型、不读取侧栏、不保存搜索词，也不向任何地方发送对话内容。

### 使用场景

- 在几十轮的调试对话里，找回之前确认过的配置值、信号地址或排查结论。
- 在一段很长的代码评审/方案讨论里，快速跳到某次修改意见或某段示例代码。
- 在会议纪要、研究笔记、旅行规划等长对话里，按关键词回看某一句具体说法。

### 适用边界

- 搜索范围是**当前已经加载到页面里的消息**；更早的历史需要先在对话里向上滚动或跳转加载，再重新搜索。
- 它是“当前对话内查找”，不是跨会话的全文检索；侧栏会话搜索仍然保留。
- 无法自动展开所有自定义隐藏/卸载的内容；能够展开的是使用浏览器查找机制（`hidden="until-found"`）或 `<details>` 的折叠内容。
- 单次最多收集 2000 个匹配；出现 `2000+` 时缩小关键词即可看到更多。

### 截图说明

| 素材 | 说明 |
|---|---|
| `assets/screenshots/01-find-in-conversation.png` | 浅色主题主界面：输入“周六”，当前为 `4/5`，所有命中高亮、当前项带橙色定位框与序号标签 |
| `assets/screenshots/02-dark-theme.png` | 深色主题下的同一查找体验 |
| `assets/screenshots/03-feature-card.png` | 功能总览卡片：卖点、查找条与定位高亮 |
| `assets/demo/chat-find-plus-demo.gif` | 16 秒动态演示（1200×810，5.04 MiB）：`Ctrl+F` → 输入“周六” → 实时匹配计数 → `Enter` 跳转 → `4/5` 橙色定位框 → `Esc` 清除高亮 |
| `assets/demo/chat-find-plus-demo-poster.png` | 动态演示 `4/5` 定格画面（1200×810，无损 PNG），可用作封面 |

动态演示同样使用虚构的“周末徒步行程规划”对话与脱敏界面示意图。可复现源位于工作区 `D:\GWM\dsh-plugins\promo\demo.html`（配 `demo.css`、`demo.js`、`render-demo.cjs`、`build-gif.py`）。

### 官方 Show Your Plugins 发帖稿

`docs/SHOW_YOUR_PLUGINS.md` 记录已发布的官方讨论区首发稿，含符合版规的标题（`DSH | Project Name | One-line description`）、非官方声明、项目链接、动态演示、与 DSH 的集成方式以及诚实的范围说明。

- **已发布（英文稿）：** https://github.com/deepseek-ai/deepseek-harness/discussions/16519 （2026-12-24 22:43:31 北京时间，作者 `zqh-luanyue`，分类 `Show Your Plugins!`）。
- 中文备选稿保留在文档中供参考，没有另外发布；不要重复发帖。版规原文见 https://github.com/deepseek-ai/deepseek-harness/discussions/2004 。

### 英文短版（可直接用于 README hero / social）

**Chat Find Plus** — Ctrl+F for your conversation.

A browser-style find bar inside the current DeepSeek Harness conversation. Open it with `Ctrl+F` (or the header magnifier), see live match counts, jump with Enter / Shift+Enter, and keep every hit highlighted — with an orange spotlight and `4/5` badge on the current match. Matches cross bold, links, inline code and syntax tokens; folded `until-found` / `<details>` content opens on jump. Runs entirely on the client: no network requests, no model calls, no conversation upload.

### English long copy

Long conversations make it hard to find the one decision, config value, or error message you need. Chat Find Plus adds a familiar browser-style find bar to the current conversation:

- Press **`Ctrl+F`** (or click the new magnifier in the session header) to open a floating find bar.
- Live match count (`4/5`), yellow highlights for every hit, and a stronger orange highlight for the current match.
- An orange spotlight frame with a `current/total` badge marks the match after every jump (fades after ~2.2 s).
- `Enter` / `Shift+Enter`, arrow buttons, `Esc` to close, `Aa` for case-sensitive matching, selected-text prefill.
- Cross-markup matching: bold, italic, links, inline code and syntax-highlight tokens are searched as one flow.
- Closed `<details>` and `hidden="until-found"` process content is revealed on jump using the same path as browser find.
- Light & dark friendly, bilingual UI, focus returns where you were after closing.

Privacy by design: search runs entirely in the browser over rendered message text. No requests, no model calls, no search history, and no conversation content leaves the page.

## 插件市场上架信息（awesome-dsh-plugin）

- 分类：`ui`
- 需要声明：`dsh.bundle`（已声明）
- `dsh-plugin` topic：创建 GitHub 仓库后添加
- 图标：上传 `assets/icon-180.png` 到仓库后，使用它的 GitHub raw 地址
- 截图：仓库里的 `screenshots.json` 已声明 3 张图片

提交到 awesome-dsh-plugin 的条目文件 `data/plugins/zqh-luanyue__dsh-chat-find-plus.yml`：

```yaml
url: https://github.com/zqh-luanyue/dsh-chat-find-plus
name: zqh-luanyue/dsh-chat-find-plus
category: ui
icon: https://raw.githubusercontent.com/zqh-luanyue/dsh-chat-find-plus/main/assets/icon-180.png
description:
  en: Adds a Ctrl+F find bar inside the current conversation with live match counts, highlights, and next/previous navigation.
  zh: 为当前对话添加 Ctrl+F 查找条，实时显示匹配数，高亮匹配并支持上下跳转。
```

> 市场要求 `description` 只描述功能、不带营销词；以上两条已按此撰写。README/详情页可使用前面的宣传文案。

建议 PR 标题：`Add dsh-chat-find-plus`  
建议 PR 正文：See the new `data/plugins/zqh-luanyue__dsh-chat-find-plus.yml`. The plugin source is at https://github.com/zqh-luanyue/dsh-chat-find-plus; it ships a `dsh.bundle` manifest, declares screenshots in `screenshots.json`, and has the `dsh-plugin` topic.
