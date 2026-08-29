# 技术架构文档 — 遇见海南 · 轻松游

## 1. 架构设计

```mermaid
flowchart TD
    A["前端层 React + Vite + Tailwind"] --> B["路由层 React Router"]
    B --> C["页面层"]
    C --> D["首页"]
    C --> E["主要角色页"]
    C --> F["服务详情页"]
    D --> G["组件层"]
    G --> H["Navbar 导航栏"]
    G --> I["HeroBanner 横幅区"]
    G --> J["FeatureCards 功能卡片"]
    G --> K["ServiceList 推荐服务"]
    G --> L["Footer 底部信息"]
    G --> M["LanguageContext 语言上下文"]
```

纯前端架构，无后端服务，构建产物为静态文件，可直接部署至 GitHub Pages 与 Cloudflare Pages。

## 2. 技术栈说明

- **前端框架**：React@18 + TypeScript
- **构建工具**：Vite@5
- **样式方案**：Tailwind CSS@3
- **路由**：react-router-dom@6
- **状态管理**：React Context（语言切换）+ useState（本地状态）
- **图标库**：lucide-react
- **初始化工具**：vite-init（react-ts 模板）

## 3. 路由定义

| 路由路径 | 用途 |
|---------|---------|
| `/` | 首页（含横幅、功能卡片、推荐服务） |
| `/roles` | 主要角色介绍页 |
| `/service/:id` | 服务详情页 |
| `*` | 404 页面 |

语言切换通过 URL 参数 `?lang=zh|ru` 实现，默认中文。

## 4. 目录结构

```
Hai Nan Travel/
├── src/
│   ├── components/          # 通用组件
│   │   ├── Navbar.tsx       # 顶部导航栏
│   │   ├── HeroBanner.tsx   # 横幅大图区
│   │   ├── FeatureCards.tsx # 功能卡片
│   │   ├── ServiceList.tsx  # 推荐服务
│   │   ├── Footer.tsx       # 底部信息栏
│   │   └── LanguageSwitcher.tsx # 语言切换
│   ├── pages/               # 页面
│   │   ├── Home.tsx         # 首页
│   │   ├── Roles.tsx        # 主要角色页
│   │   └── ServiceDetail.tsx # 服务详情页
│   ├── contexts/            # 上下文
│   │   └── LanguageContext.tsx # 语言上下文
│   ├── i18n/                # 国际化文案
│   │   ├── zh.ts            # 中文文案
│   │   └── ru.ts            # 俄语文案
│   ├── App.tsx              # 根组件
│   ├── main.tsx             # 入口
│   └── index.css            # 全局样式
├── public/                  # 静态资源
├── .trae/documents/         # 文档
├── vite.config.ts           # Vite 配置
├── tailwind.config.js       # Tailwind 配置
├── package.json             # 依赖配置
└── README.md                # 项目说明
```

## 5. 部署配置

### 5.1 GitHub Pages 配置

`vite.config.ts` 中需配置 base 路径：
```typescript
export default defineConfig({
  base: '/<repo-name>/',  // GitHub 项目仓库名
  // ...
})
```

构建命令：`npm run build`
输出目录：`dist`

### 5.2 Cloudflare Pages 配置

- 构建命令：`npm run build`
- 输出目录：`dist`
- 无需 base 路径配置（使用根路径 `/`）

### 5.3 多环境适配

通过环境变量动态设置 base 路径，或构建时根据部署目标切换配置：
- GitHub Pages：`base = '/<repo-name>/'`
- Cloudflare Pages：`base = '/'`

## 6. 性能优化

- 图片懒加载：使用 `loading="lazy"` 属性
- 代码分割：路由级懒加载（按需）
- 静态资源压缩：Vite 构建自动压缩
- CDN 友好：静态资源哈希命名

## 7. 国际化方案

使用 React Context + 字典文件方案：
- `LanguageContext` 提供当前语言与切换方法
- `zh.ts` / `ru.ts` 存储所有界面文案
- 语言选择持久化至 localStorage
- URL 参数同步语言状态
