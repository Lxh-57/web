# 纯静态个人主页模板

> 用原生 HTML / CSS / JavaScript 编写的响应式个人主页。内容与呈现分离：改文案只动 `config.js`，改风格只动设计令牌。

[![License: GPL v3](https://img.shields.io/badge/License-GPL--3.0-blue?style=flat-square)](./LICENSE)
![Stack](https://img.shields.io/badge/Stack-HTML%20%2F%20CSS%20%2F%20JS-4a4a4a?style=flat-square)
![Dependencies](https://img.shields.io/badge/Dependencies-0-2ea44f?style=flat-square)
![Build](https://img.shields.io/badge/Build-none-2ea44f?style=flat-square)

<img src="images/readme1.png" alt="页面首屏（浅色主题）" width="100%">

## 项目简介

这是一个不依赖框架、构建工具与包管理器的静态站点。全部源码为三个文件（`index.html`、`style.css`、`app.js`）加一份内容配置（`config.js`），双击 `index.html` 即可运行。

项目把三件事拆开：

- **内容**：`config.js` 中的 `window.SITE_CONFIG`，包含共享资料与三语文案；
- **表现**：`style.css` 顶部的 CSS 自定义属性（设计令牌），深浅主题只是替换同一组变量；
- **行为**：`app.js` 在 `DOMContentLoaded` 后按当前语言渲染页面，并接管主题、语言、滚动与复制等交互。

适合作为个人主页、团队介绍页或静态落地页的起手模板。

## 界面预览

| 首屏（浅色） | 首屏（深色） |
| :---: | :---: |
| <img src="images/readme1.png" alt="首屏，浅色主题" width="100%"> | <img src="images/readme2.png" alt="首屏，深色主题" width="100%"> |

| 特色卡片区 | 时间轴 |
| :---: | :---: |
| <img src="images/readme4.png" alt="特色卡片区" width="100%"> | <img src="images/readme5.png" alt="时间轴区块" width="100%"> |

| 联系方式区 | 移动端 |
| :---: | :---: |
| <img src="images/readme6.png" alt="联系方式区块" width="100%"> | <img src="images/readme7.png" alt="移动端首屏" width="260"> |

## 功能特性

| 特性 | 说明 |
| --- | --- |
| 配置驱动 | 文案、头像、联系方式、卡片、时间轴全部来自 `config.js`，条目可增删 |
| 三语切换 | 简中 / 繁中 / English；首次访问按浏览器语言推断，之后记忆选择 |
| 深浅主题 | 手动切换并持久化，首次访问跟随系统 `prefers-color-scheme` |
| 视觉风格 | 背景图 + 渐变遮罩、毛玻璃卡片、浮动光斑、渐变主色 |
| 打字机首屏 | 逐字输入与删除循环，词条数组可配置 |
| 滚动渐入 | `IntersectionObserver` 触发，元素进入视口后淡入上移 |
| 缓动滚动 | 自有 `requestAnimationFrame` 三次缓动，补偿固定导航栏高度 |
| 一键复制 | 优先 Clipboard API，失败降级 `execCommand`，带 Toast 反馈 |
| 响应式 | 1200 / 900 / 768 / 600 四档断点，移动端汉堡菜单 |
| 无障碍 | 语义化标签、`aria-label`、键盘可达、尊重 `prefers-reduced-motion` |

## 工作原理

```text
config.js ──┐
            ├─► app.js: renderAll(cfg) ──► 写入 DOM
浏览器语言 / localStorage ──┘

style.css: :root 设计令牌 ──► [data-theme="dark"] 覆盖同名变量
```

- 页面骨架只保留带 `id` 的空容器，`renderAll()` 负责填充文本、卡片与时间轴；切换语言即重新执行一次。
- 未配置的可选板块会自动隐藏：`qq`、`qqMster`、`bilibili` 为空时对应联系卡加上 `hidden`，`timeline` 为空数组时整段时间轴隐藏。
- 主题切换只改 `document.documentElement.dataset.theme`，其余样式由 CSS 变量联动。
- 页内锚点由脚本接管，滚动结束后按导航栏实际高度多次校正落点，避免标题被遮挡。

## 目录结构

```text
.
├─ index.html      # 页面骨架、语义化区块与 aria 标注
├─ style.css       # 设计令牌、布局、玻璃拟态、主题与响应式
├─ config.js       # 内容配置：共享资料 + 简中 / 繁中 / 英文文案
├─ app.js          # 渲染与交互：语言、主题、滚动、复制
├─ images/         # 头像、背景图、装饰图与界面截图
└─ LICENSE         # GNU General Public License v3.0
```

## 快速开始

```bash
git clone <repository-url>
cd <project-folder>
```

直接双击 `index.html` 即可预览。若需要完整功能，建议启动本地静态服务器（剪贴板 API 需要安全上下文）：

```bash
python -m http.server 8080
# 访问 http://localhost:8080
```

## 内容配置

所有文案与资料都集中在 `config.js`：

```js
window.SITE_CONFIG = {
  avatar: "images/avatar.png",   // 头像
  email: "you@example.com",      // 留空则该区块无文案可复制
  qq: "",                        // 留空则隐藏该联系卡
  qqMster: "",                   // 同上
  bilibili: { uid: "", name: "", url: "" },
  github: "https://github.com/<user>/<repo>",

  text: {
    zh:     { /* 简体中文 */ },
    zhHant: { /* 繁體中文 */ },
    en:     { /* English */ }
  }
};
```

| 想修改的内容 | 配置位置 |
| --- | --- |
| 头像、邮箱、QQ、B 站、仓库地址 | `config.js` 顶部共享配置 |
| 站点标题、导航、页脚 | `text.<lang>.siteTitle` / `nav` / `footer` |
| 首屏问候、姓名、打字词条、签名、按钮 | `text.<lang>.hero` |
| 关于我、特色卡片、时间轴 | `text.<lang>.about` / `features` / `timeline` |
| 板块标题、联系卡标签、界面提示 | `text.<lang>.section` / `contact` / `ui` |
| 复制成功的 Toast 文案 | `text.<lang>.toast` |

- `features` 与 `timeline` 都是数组，增删条目即生效；卡片 `link` 留空则该卡片不可点击。
- 卡片 `icon` 支持纯文本或 HTML，可用 `<img>` 放置图片图标。
- 新增语言：在 `text` 下补一份配置，并在 `app.js` 的 `LANGUAGES`、`LANG_LABELS`、`LANG_ATTRS` 中登记。

## 样式定制

`style.css` 顶部集中定义设计令牌，主题切换只是覆盖同名变量。

| 变量 | 作用 |
| --- | --- |
| `--bg-image` | 全屏背景图 |
| `--bg-overlay` | 背景渐变遮罩，深色主题覆盖 |
| `--primary` / `--accent` / `--gradient` | 主色、强调色、渐变 |
| `--text` / `--text-soft` | 正文与次级文字 |
| `--glass` / `--glass-strong` / `--border` | 毛玻璃底色与描边 |
| `--shadow` / `--shadow-hover` | 卡片阴影与悬浮阴影 |
| `--radius` / `--radius-sm` | 圆角尺寸 |
| `--transition` | 统一过渡曲线 |

## 部署

纯静态站点，任意静态托管均可使用，例如 GitHub Pages、Vercel、Netlify 或对象存储。

GitHub Pages：推送仓库后进入 **Settings → Pages**，Source 选择 `Deploy from a branch`，分支选 `main`、目录选 `/ (root)`，保存后访问 `https://<user>.github.io/<repo>/`。

## 浏览器支持与无障碍

- 面向现代浏览器（Chrome、Edge、Firefox、Safari 近两年版本）。
- `IntersectionObserver` 不可用时元素照常可见，渐入仅是增强效果。
- Clipboard API 不可用（如 `file://` 或非安全上下文）时自动降级到 `execCommand`。
- 装饰性图片与光斑使用空 `alt` 或 `aria-hidden`，不进入朗读序列。
- 系统开启「减少动态效果」时，动画与过渡会被关闭。

## 贡献

欢迎提交 Issue 与 Pull Request。改动视觉或交互前，建议先确认在浅色 / 深色、桌面 / 移动端下的表现一致。

## License

本项目基于 [GNU General Public License v3.0](./LICENSE) 开源。你可以自由使用、修改与分发；衍生作品需以相同协议开源。