// 文生图 API 基础地址
const API = "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image";

function img(prompt: string, size: string): string {
  return `${API}?prompt=${encodeURIComponent(prompt)}&image_size=${size}`;
}

// 首页横幅大图 — 海南海岸线风光
export const heroImage = img(
  "Aerial view of Hainan tropical coastline turquoise ocean palm trees white sand beach sunny day professional travel photography",
  "landscape_16_9",
);

// 推荐服务卡片图片
export const serviceImages: string[] = [
  img("Sanya Phoenix International Airport modern terminal building exterior with car waiting, travel scene", "landscape_4_3"),
  img("Modern luxury apartment interior with panoramic ocean view balcony in tropical Hainan", "landscape_4_3"),
  img("Professional bilingual tour guide helping foreign tourists in Hainan China, friendly scene", "landscape_4_3"),
  img("Wuzhizhou Island Hainan tropical paradise aerial view crystal clear turquoise water boats", "landscape_4_3"),
  img("Sanya Bay beach with coconut palm trees and tourists relaxing on white sand sunny day", "landscape_4_3"),
  img("Luxury five star beachfront resort hotel swimming pool in Sanya Hainan at sunset", "landscape_4_3"),
  img("Hainan tropical seafood cuisine spread on restaurant table Wenchang chicken coconut crab", "landscape_4_3"),
  img("Scuba diver exploring colorful coral reef with tropical fish in Hainan clear blue water", "landscape_4_3"),
];

// 角色页配图
export const roleImages: string[] = [
  img("Hainan local market street life daily scene with friendly locals and tropical fruits", "landscape_4_3"),
  img("Hainan indigenous culture village traditional Li minority dance performance", "landscape_4_3"),
  img("Modern beachfront apartment complex in Hainan with tropical garden and pool", "landscape_4_3"),
  img("Comfortable tourist minivan on coastal road in Hainan with ocean view", "landscape_4_3"),
];

// 服务数据
export const services = [
  { id: 1, categoryKey: "transport", titleZh: "凤凰机场接送", titleRu: "Трансфер из аэропорта Феникс", price: "230", unitZh: "次", unitRu: "раз" },
  { id: 2, categoryKey: "stay", titleZh: "海景公寓", titleRu: "Апартаменты с видом на море", price: "380", unitZh: "晚", unitRu: "ночь" },
  { id: 3, categoryKey: "local", titleZh: "俄语陪同服务", titleRu: "Помощь на русском языке", price: "150", unitZh: "次", unitRu: "раз" },
  { id: 4, categoryKey: "leisure", titleZh: "蜈支洲岛出海", titleRu: "Морская прогулка на Учжичжоу", price: "280", unitZh: "人", unitRu: "чел." },
  { id: 5, categoryKey: "leisure", titleZh: "三亚湾沙滩休闲", titleRu: "Отдых на пляже Санья-Бэй", price: "188", unitZh: "次", unitRu: "раз" },
  { id: 6, categoryKey: "stay", titleZh: "五星海景酒店", titleRu: "Пятизвёздочный отель у бухты", price: "688", unitZh: "晚", unitRu: "ночь" },
  { id: 7, categoryKey: "local", titleZh: "海南热带美食", titleRu: "Тропическая кухня Хайнаня", price: "98", unitZh: "人", unitRu: "чел." },
  { id: 8, categoryKey: "leisure", titleZh: "潜水与浮潜", titleRu: "Дайвинг и снорклинг", price: "320", unitZh: "人", unitRu: "чел." },
];
