// ==========================================================
//  网站内容配置 —— 想改内容只改这个文件即可，无需动 HTML/JS
//  上方「共享配置」为语言无关数据；下方 text 为中/英/日三语文案
// ==========================================================
window.SITE_CONFIG = {
  // ==================== 语言无关的共享配置 ====================
  // 头像图片（「关于我」区块，圆形显示）
  avatar: "images/头像.png",

  // 联系邮箱（联系区「邮箱」板块）
  email: "lxh_57@163.com",

  // QQ 号（联系区「QQ」板块，留空则不显示该板块）
  qq: "1080666418",

  // 主人 QQ（联系区「主人 QQ」板块，留空则不显示该板块）
  qqMster: "3870685363",

  // B 站（联系区「B 站」板块，留空则不显示该板块）
  bilibili: {
    uid: "3546852225977313",
    name: "镧系狐",
    url: "https://space.bilibili.com/3546852225977313"
  },

  // GitHub 仓库地址（页脚显示，留空则不显示）
  github: "https://github.com/Lxh-57/web",

  // ==================== 三语文案（zh / en / ja） ====================
  text: {
    zh: {
      // 网站标题（浏览器标签页显示）
      siteTitle: "镧系狐的空间 | 个人主页",

      // 导航栏 Logo 文字
      siteName: "镧系狐的空间",

      // 作者 / 昵称
      author: "镧系狐",

      // 「主人 QQ」卡片标题下的说明小字（留空则不显示）
      qqMsterNote: "我主人QQ，联系不上我找他，谢谢喵~",

      // Hero 区
      hero: {
        greeting: "你好呀，我是",
        name: "镧系狐",
        // 打字机循环播放的文案
        typing: ["程序开发", "理科猫", "初中牲", "奶茶爱好者", "三体", "MC", "蔚蓝档案", "摄影"],
        // 一句自我介绍
        tagline: "实事求是，坚持真理。一只在周期表57位的狐狸~",
        // 主按钮文字
        ctaText: "认识我",
        // 次按钮文字
        ctaContact: "联系我",
        // 主按钮点击后滚动到的目标（页内锚点）
        ctaTarget: "#history"
      },

      // 关于我
      about: "一个热爱设计与BA的初三牲，也是furry控，希望为你创造新奇或是温暖的体验;欢迎技术交流，也可以与你闲聊",

      // 特色卡片（可增删；link 为卡片跳转链接，留空则卡片不可点击）
      features: [
        { icon: "☕", title: "设计开发", desc: "主攻前端开发，版开发~", link: "https://github.com/Lxh-57" },
        { icon: "🔬", title: "理科猫", desc: "物理化学第一的水平啦~", link: "https://www.science.org/" },
        { icon: '<img src="images/BA.png" alt="BA">', title: "BA", desc: "蔚蓝档案好玩喵~", link: "https://arona.icu/main" },
        { icon: '<img src="images/MC.png" alt="MC">', title: "MC", desc: "五年牢玩家，只玩生电喵~", link: "https://www.minecraft.net/" },
      ],

      // 我的过去（时间轴，可增删；留空数组则整个板块隐藏）
      timeline: [
        { date: "2012-**-**", place: "湖南长沙", title: "活了", text: "（我哪里记得有什么啊）" },
        { date: "2018-08-31", place: "福建龙岩", title: "小学", text: "注册入教育系统，也算是有学历了" },
        { date: "2024-08-26", place: "福建龙岩", title: "初中", text: "第一次知道英语的恐怖" },
        { date: "2025-03-24", place: "内蒙海拉尔", title: "编程", text: "原来电脑上有着比英语更难的语言" },
        { date: "2026-07-11", place: "未知属地", title: "蓝蛋", text: "本以为这只是一个普通的技术圈朋友。。。" },
        { date: "2***-**-**", place: "****", title: "****", text: "*********************[等待批准]" },
      ],

      // 页脚版权
      footer: "开源项目",

      // 导航栏
      nav: { about: "关于我", features: "我的技能", history: "我的过去", contact: "联系我" },

      // 板块标题
      section: { about: "关于我", features: "我的爱好", history: "我的奋斗", contact: "联系我" },

      // 联系卡标签
      contact: { email: "我的邮箱", qq: "我的 QQ 群", bili: "B 站", qqMster: "主人 QQ" },

      // 界面文字
      ui: {
        copyEmail: "复制邮箱",
        copyQQ: "复制 QQ",
        biliFallback: "我的 B 站主页",
        uidPrefix: "UID: ",
        githubText: "GitHub 仓库",
        themeToDark: "切换深色模式",
        themeToLight: "切换浅色模式",
        scrollHint: "向下滚动",
        openMenu: "打开菜单",
        langSwitch: "切换语言",
        avatarSuffix: "的头像"
      },

      // Toast 提示
      toast: {
        email: "✅ 邮箱已复制到剪贴板",
        qq: "✅ QQ 号已复制到剪贴板"
      }
    },

    en: {
      siteTitle: "Lanthanide Fox's Space | Personal Homepage",
      siteName: "Lanthanide Fox's Space",
      author: "Lanthanide Fox",
      qqMsterNote: "My owner's QQ — if you can't reach me, try him. Thanks~",

      hero: {
        greeting: "Hi there, I'm",
        name: "Lanthanide Fox",
        typing: ["Software Development", "Science Cat", "Junior High Student", "Milk Tea Lover", "The Three-Body Problem", "Minecraft", "Blue Archive", "Photography"],
        tagline: "Seek truth from facts and hold fast to the truth. A fox at No. 57 on the periodic table~",
        ctaText: "Get to Know Me",
        ctaContact: "Contact Me",
        ctaTarget: "#history"
      },

      about: "A junior high schooler who loves design and Blue Archive, and a furry fan at heart. I hope to bring you novel or heartwarming experiences; welcome for tech talk, or just to chat.",

      features: [
        { icon: "☕", title: "Design & Dev", desc: "Focusing on front-end development~", link: "https://github.com/Lxh-57" },
        { icon: "🔬", title: "Science Cat", desc: "Top of the class in physics and chemistry~", link: "https://www.science.org/" },
        { icon: '<img src="images/BA.png" alt="BA">', title: "Blue Archive", desc: "Blue Archive is so much fun~", link: "https://arona.icu/main" },
        { icon: '<img src="images/MC.png" alt="MC">', title: "Minecraft", desc: "Five-year veteran, redstone-only player~", link: "https://www.minecraft.net/" },
      ],

      timeline: [
        { date: "2012-**-**", place: "Changsha, Hunan", title: "Born", text: "(How would I remember anything from back then?)" },
        { date: "2018-08-31", place: "Longyan, Fujian", title: "Elementary School", text: "Officially registered into the education system — now I have an academic record." },
        { date: "2024-08-26", place: "Longyan, Fujian", title: "Junior High", text: "The first taste of the horror that is English." },
        { date: "2025-03-24", place: "Hailar, Inner Mongolia", title: "Programming", text: "Turns out computers speak a language even harder than English." },
        { date: "2026-07-11", place: "Unknown Location", title: "Blue Egg", text: "I thought he was just an ordinary friend from the tech circle..." },
        { date: "2***-**-**", place: "****", title: "****", text: "*********************[Pending Approval]" },
      ],

      footer: "Open Source Project",

      nav: { about: "About Me", features: "My Skills", history: "My Journey", contact: "Contact Me" },

      section: { about: "About Me", features: "My Hobbies", history: "My Journey", contact: "Contact Me" },

      contact: { email: "My Email", qq: "My QQ Group", bili: "Bilibili", qqMster: "Owner's QQ" },

      ui: {
        copyEmail: "Copy Email",
        copyQQ: "Copy QQ",
        biliFallback: "My Bilibili Homepage",
        uidPrefix: "UID: ",
        githubText: "GitHub Repository",
        themeToDark: "Switch to dark mode",
        themeToLight: "Switch to light mode",
        scrollHint: "Scroll down",
        openMenu: "Open menu",
        langSwitch: "Switch language",
        avatarSuffix: "'s Avatar"
      },

      toast: {
        email: "✅ Email copied to clipboard",
        qq: "✅ QQ number copied to clipboard"
      }
    },

    ja: {
      siteTitle: "ランタノイド狐の空間 | 個人ホームページ",
      siteName: "ランタノイド狐の空間",
      author: "ランタノイド狐",
      qqMsterNote: "主人のQQです。私に連絡が取れない時は彼にどうぞ、ありがとうにゃ~",

      hero: {
        greeting: "こんにちは、私は",
        name: "ランタノイド狐",
        typing: ["プログラム開発", "理系猫", "中学生", "ミルクティー好き", "三体", "マイクラ", "ブルーアーカイブ", "写真"],
        tagline: "実事求是、真理を貫く。周期表57番目のキツネです~",
        ctaText: "私を知る",
        ctaContact: "お問い合わせ",
        ctaTarget: "#history"
      },

      about: "デザインとブルーアーカイブが大好きな中学3年生、そしてケモナーです。あなたに新鮮で温かい体験をお届けしたいです。技術交流も雑談も大歓迎です。",

      features: [
        { icon: "☕", title: "デザイン開発", desc: "フロントエンド開発がメイン~", link: "https://github.com/Lxh-57" },
        { icon: "🔬", title: "理系猫", desc: "物理・化学はクラストップレベル~", link: "https://www.science.org/" },
        { icon: '<img src="images/BA.png" alt="BA">', title: "ブルーアーカイブ", desc: "ブルアカ楽しいにゃ~", link: "https://arona.icu/main" },
        { icon: '<img src="images/MC.png" alt="MC">', title: "マイクラ", desc: "5年プレイヤー、レッドストーン専門にゃ~", link: "https://www.minecraft.net/" },
      ],

      timeline: [
        { date: "2012-**-**", place: "湖南省長沙市", title: "誕生", text: "（そんな昔のこと覚えてるわけないでしょ）" },
        { date: "2018-08-31", place: "福建省龍岩市", title: "小学校", text: "教育システムに登録された。これで学歴もある" },
        { date: "2024-08-26", place: "福建省龍岩市", title: "中学校", text: "英語の恐ろしさを初めて知った" },
        { date: "2025-03-24", place: "内モンゴル・ハイラル区", title: "プログラミング", text: "パソコンには英語より難しい言語があるらしい" },
        { date: "2026-07-11", place: "不明の地", title: "青い卵", text: "ただの技術系の友達だと思ってたのに。。。" },
        { date: "2***-**-**", place: "****", title: "****", text: "*********************[承認待ち]" },
      ],

      footer: "オープンソースプロジェクト",

      nav: { about: "私について", features: "マイスキル", history: "私の歩み", contact: "お問い合わせ" },

      section: { about: "私について", features: "私の趣味", history: "私の歩み", contact: "お問い合わせ" },

      contact: { email: "私のメール", qq: "私のQQグループ", bili: "Bilibili", qqMster: "主人のQQ" },

      ui: {
        copyEmail: "メールをコピー",
        copyQQ: "QQをコピー",
        biliFallback: "私のBilibiliページ",
        uidPrefix: "UID: ",
        githubText: "GitHubリポジトリ",
        themeToDark: "ダークモードに切替",
        themeToLight: "ライトモードに切替",
        scrollHint: "下へスクロール",
        openMenu: "メニューを開く",
        langSwitch: "言語を切替",
        avatarSuffix: "のアバター"
      },

      toast: {
        email: "✅ メールをクリップボードにコピーしました",
        qq: "✅ QQ番号をクリップボードにコピーしました"
      }
    }
  }
};
