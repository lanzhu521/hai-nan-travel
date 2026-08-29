const zh = {
  nav: {
    brand: "遇见海南 · 轻松游",
    home: "首页",
    roles: "主要角色",
    services: "服务分类",
    about: "关于我们",
    consult: "在线咨询",
    menu: {
      life: "海南生活",
      local: "本地生活",
      stay: "住宿租房",
      transport: "交通出行",
      leisure: "旅游休闲",
    },
  },
  hero: {
    title: "遇见海南 · 轻松游",
    subtitle: "一站式海南旅游服务平台，让您的海南之旅更轻松",
    searchPlaceholder: "搜索旅游服务...",
    category: "服务分类",
    city: "所在城市",
    search: "搜索",
    allCategories: "全部分类",
    allCities: "全部城市",
    cities: ["海口", "三亚", "万宁", "陵水", "博鳌"],
    scrollHint: "向下滚动探索",
  },
  features: {
    title: "四大核心优势",
    subtitle: "为您的海南之旅保驾护航",
    items: [
      {
        title: "验证管控",
        desc: "严格审核所有服务提供商，确保资质合规、服务可靠",
        icon: "shield-check",
      },
      {
        title: "双语服务",
        desc: "中俄双语全程支持，无语言障碍，沟通零距离",
        icon: "languages",
      },
      {
        title: "价格透明",
        desc: "所有价格公开透明，预订前一目了然，无隐藏费用",
        icon: "tag",
      },
      {
        title: "离线预约",
        desc: "与服务商确认后预订，灵活便捷，行程更有保障",
        icon: "calendar-check",
      },
    ],
    learnMore: "了解详情",
  },
  services: {
    title: "推荐服务",
    subtitle: "精选海南优质旅游服务",
    verified: "平台验证",
    support: "客服支持",
    from: "¥",
    perUnit: "起",
    viewAll: "查看全部",
  },
  consult: {
    title: "有问题？我们帮您",
    subtitle: "每日 09:00–21:00 (GMT+8)，中俄双语支持",
    online: "客服在线",
    button: "立即咨询",
  },
  footer: {
    aboutTitle: "关于平台",
    aboutDesc:
      "遇见海南·轻松游是面向中俄用户的一站式海南旅游服务平台，致力于解决外国游客在海南旅行中的信息不对称与语言障碍问题。",
    contactTitle: "联系我们",
    phone: "客服热线",
    phoneValue: "+86 898 1234 5678",
    email: "电子邮箱",
    emailValue: "service@hainan-travel.cn",
    hours: "服务时间 09:00–21:00 (GMT+8)",
    linksTitle: "快速链接",
    complianceTitle: "合规声明",
    compliance: [
      "本平台仅提供中介信息服务，不直接提供旅游服务",
      "所有服务由具备资质的第三方公司提供",
      "健康服务仅用于休闲放松，不含医疗诊断与治疗",
    ],
    copyright: "© 2026 遇见海南·轻松游 保留所有权利",
  },
  roles: {
    title: "主要角色",
    subtitle: "平台四大核心服务角色",
    back: "返回首页",
    items: [
      {
        title: "生活管家",
        desc: "为您提供海南日常生活全方位指导，包括入境指南、城市概览、日常生活攻略等，让旅居生活无忧。",
        icon: "compass",
      },
      {
        title: "本地向导",
        desc: "深度沉浸本地文化，带您体验最地道的海南生活方式，从市集美食到民俗节庆一网打尽。",
        icon: "map-pin",
      },
      {
        title: "住宿顾问",
        desc: "精选各类住宿资源，从海景公寓到五星酒店，根据预算和偏好提供个性化推荐。",
        icon: "building-2",
      },
      {
        title: "出行专家",
        desc: "提供灵活多样的交通解决方案，机场接送、包车出游、自驾租赁一站搞定。",
        icon: "car",
      },
    ],
  },
  common: {
    loading: "加载中...",
    back: "返回",
  },
};

export type Translations = typeof zh;
export default zh;
