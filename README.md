<div align="center">

# 🦊 镧系狐的空间

**一张会呼吸的个人名片 · A personal homepage that breathes.**

> 实事求是，坚持真理。一只住在元素周期表第 57 位的狐狸。

[![License: GPL v3](https://img.shields.io/badge/License-GPL--3.0-A86CF0?style=flat-square&logo=gnu&logoColor=white)](./LICENSE)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](#)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](#)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](#)
![Dependencies](https://img.shields.io/badge/Dependencies-0-2ea44f?style=flat-square)
![Languages](https://img.shields.io/badge/%E7%AE%80%E4%B8%AD%20%C2%B7%20%E7%B9%81%E4%B8%AD%20%C2%B7%20EN-FF7FC0?style=flat-square)

<img src="images/readme1.png" alt="镧系狐的个人主页 · 明亮模式首屏" width="100%">

</div>

---

## ✨ 这是一块什么样的空间？

不是千篇一律的「Hello World」，也不是简历生成器。

这是一只初三狐狸的**数字客厅**：粉紫色的玻璃卡片漂在会流动的光斑上，打字机在首屏反复念着「程序开发 / 理科猫 / MC / 蔚蓝档案」，点一下按钮还会炸出爱心。

整个站点只用 **HTML + CSS + JavaScript** 写成——没有框架、没有构建、没有依赖。下载、双击，它就活了。

```
  La  ← 57 号元素「镧」，所以我是「镧系狐」
  🦊  ← 以及一只狐狸
```

## 📸 一睹为快

| ☀️ 明亮首屏 | 🌙 深色模式 |
| :---: | :---: |
| <img src="images/readme3.png" alt="明亮模式首屏" width="100%"> | <img src="images/readme2.png" alt="深色模式首屏" width="100%"> |

| 🧩 我的爱好 | 🛤️ 我的奋斗 |
| :---: | :---: |
| <img src="images/readme4.png" alt="我的爱好卡片" width="100%"> | <img src="images/readme5.png" alt="成长时间轴" width="100%"> |

| 📮 联系我 | 📱 移动端 |
| :---: | :---: |
| <img src="images/readme6.png" alt="联系我区块" width="100%"> | <img src="images/readme7.png" alt="移动端首屏" width="280"> |

## 🎁 亮点

| | 亮点 | 说明 |
| :---: | :--- | :--- |
| 🪟 | **玻璃拟态** | 半透明毛玻璃卡片 + 流动光斑 + 背景大图，深浅两套配色都好看 |
| 🌗 | **主题随心** | 深 / 浅模式一键切换，首次访问自动跟随系统，选择会被记住 |
| 🌏 | **三语无缝** | 简中 / 繁中 / English，识别浏览器语言，右上角胶囊滑块即点即换 |
| ⌨️ | **打字机首屏** | 手写逐字动画，「程序开发 → 理科猫 → 三体 → MC……」循环播放 |
| 💗 | **会回应的小细节** | 滚动渐入、卡片悬浮、按钮爱心粒子、复制成功的 Toast 提示 |
| 📋 | **一键复制** | 邮箱 / QQ 复制优先用 Clipboard API，失败自动降级到 `execCommand` |
| ♿ | **无障碍不打折** | 语义化标签、`aria-label`、键盘可达、尊重 `prefers-reduced-motion` |
| 📦 | **零依赖零构建** | 四个静态文件 + 一个 `images/`，扔进任何静态服务器就能跑 |

## 🚀 快速开始

```bash
# 1. 把这份空间带到本地
git clone https://github.com/Lxh-57/web.git
cd web

# 2. 直接打开
#    双击 index.html 就能看

# 3. 或者起一个本地静态服务器（推荐）
python -m http.server 8080
# 打开 http://localhost:8080
```

> 💡 小提示：浏览器的剪贴板 API 需要「安全上下文」，用 `localhost` 打开体验最完整；直接双击 `file://` 也能用，只是会走降级方案。

## 🎨 把它变成「你的空间」

**所有内容都在 [`config.js`](./config.js) 里**，改文案不用碰 HTML 和 JS。

```js
window.SITE_CONFIG = {
  avatar: "images/头像.png",     // 头像
  email:  "you@example.com",     // 邮箱（留空则隐藏复制按钮）
  qq:     "123456789",           // QQ 群（留空则整张卡片隐藏）
  bilibili: { uid: "...", name: "...", url: "..." },
  github: "https://github.com/you/you", // 页脚仓库地址

  text: {
    zh:     { /* 简体中文文案 */ },
    zhHant: { /* 繁體中文文案 */ },
    en:     { /* English copy */ }
  }
};
```

| 想改什么 | 去哪里改 |
| :--- | :--- |
| 头像、邮箱、QQ、B 站、GitHub | `config.js` 顶部「共享配置」 |
| 首屏问候、打字机词条、签名 | `text.{lang}.hero` |
| 关于我、爱好卡片、成长时间轴 | `text.{lang}.about` / `features` / `timeline` |
| 导航与板块标题 | `text.{lang}.nav` / `section` |
| 配色、圆角、阴影、背景图 | `style.css` 顶部的设计变量（Design Tokens） |
| 首屏人物装饰 | `images/阿洛娜-deco.png`、`images/史蒂夫-deco.png` |

- 卡片、时间轴都是**数组**，想加几条加几条；留空数组，整个板块会自动隐藏。
- 图片图标直接写进 `icon` 字段（支持 HTML），想放什么放什么。

## 🌐 部署到 GitHub Pages

1. 把仓库推到 GitHub；
2. 打开 **Settings → Pages**；
3. Source 选择 `Deploy from a branch`，分支选 `main`，目录选 `/ (root)`；
4. 等一分钟，访问 `https://<你的用户名>.github.io/web/`。

纯静态、无需 Node、无需 Actions，推上去就是网站。

## 🧱 技术栈与结构

```
Web_project/
├─ index.html      # 语义化骨架 + aria 标注
├─ style.css       # 设计系统：玻璃拟态 / 深浅主题 / 响应式 / 动效
├─ config.js       # ✨ 内容中心：共享配置 + 三语文案
├─ app.js          # 交互逻辑：渲染 / 语言 / 主题 / 复制 / 缓动滚动
├─ images/         # 头像、背景、装饰人物、README 截图
└─ LICENSE         # GNU General Public License v3.0
```

**零依赖。** 没有 npm、没有打包器、没有 `node_modules`——只有原生三件套，和一颗想让页面好看一点的心。

<details>
<summary>🔍 一些实现上的小巧思（点开看看）</summary>

- **自定义缓动滚动**：没有直接用 `scroll-behavior: smooth`，而是手写 `requestAnimationFrame` 三次缓动，兼容性更稳，也方便在用户主动滚动时立刻让路。
- **导航栏高度补偿**：滚动定位会减去固定导航栏高度，并在过渡结束后多次微调，防止标题被挡。
- **语言状态持久化**：选择写入 `localStorage`，下次打开还是你喜欢的语言。
- **渲染即内容**：`renderAll()` 按当前语言重绘整个页面，加语言只需补一份 `text` 配置。
- **降级思维**：`file://` 环境下 `history.pushState` 会失败——那就安静地忽略它。

</details>

## 🤝 一起玩

- 发现 bug、想要新功能、或者只是想说声「好看」——都欢迎开 [Issue](https://github.com/Lxh-57/web/issues)。
- 想改成自己的主页？直接 Fork，把 `config.js` 换成你的故事就好。
- 如果这份粉色打动了你，**点个 ⭐ Star** 就是最直接的鼓励。

<div align="center">

[![Star History Chart](https://api.star-history.com/svg?repos=Lxh-57/web&type=Date)](https://star-history.com/#Lxh-57/web&Date)

**在元素周期表的第 57 格，有一只狐狸在等你的 Star。** 🦊💜

</div>

## 📄 License

本项目基于 [GNU General Public License v3.0](./LICENSE) 开源。

你可以自由地使用、修改、分发——但请保留同样的开源精神：**衍生作品同样以 GPL-3.0 开放**。

---

<div align="center">
<sub>Made with 💗 & a little bit of 镧 · © 2026 镧系狐</sub>
</div>