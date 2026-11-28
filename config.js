// ==========================================================
//  网站内容配置 —— 想改内容只改这个文件即可，无需动 HTML/JS
// ==========================================================
window.SITE_CONFIG = {
  // 网站标题（浏览器标签页显示）
  siteTitle: "镧系狐的空间 | 个人主页",

  // 导航栏 Logo 文字
  siteName: "镧系狐的空间",

  // 作者 / 昵称
  author: "镧系狐",

  // 头像图片（「关于我」区块，圆形显示）
  avatar: "images/头像.png",

  // 联系邮箱（联系区「邮箱」板块）
  email: "lxh_57@163.com",

  // QQ 号（联系区「QQ」板块，留空则不显示该板块）
  qq: "1080666418",

  // 主人 QQ（联系区「主人 QQ」板块，留空则不显示该板块）
  qqMster: "3870685363",

  // 「主人 QQ」卡片标题下的说明小字（留空则不显示）
  qqMsterNote: "我主人QQ，联系不上我找他，谢谢喵~",

  // B 站（联系区「B 站」板块，留空则不显示该板块）
  bilibili: {
    uid: "3546852225977313",
    name: "镧系狐",
    url: "https://space.bilibili.com/3546852225977313"
  },

  // GitHub 仓库地址（页脚显示，留空则不显示）
  github: "https://github.com/Lxh-57/web",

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
  about: '一个热爱设计与BA的初三牲，也是furry控，希望为你创造新奇或是温暖的体验;欢迎技术交流，也可以与你闲聊',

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
  footer: "开源项目"
};
