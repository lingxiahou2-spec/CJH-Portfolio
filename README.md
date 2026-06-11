# AI视觉设计师作品集模板

这是一个中文优先的 React + Tailwind 单页作品集模板，适合 AI视觉设计师求职使用。内容目前全部为占位，可后续替换为真实项目、图片、简历和联系方式。

## 本地运行

```bash
pnpm install
pnpm dev
```

构建生产版本：

```bash
pnpm build
pnpm preview
```

## 替换内容

- 页面文案、导航、技能标签、作品分类、作品卡片：修改 `src/data/portfolioData.js`
- 页面结构与组件：修改 `src/App.jsx`
- 视觉样式与响应式：修改 `src/styles.css` 和 `tailwind.config.js`
- 图片占位资源：替换 `public/assets/hero-dreamcore.png` 与 `public/assets/work-01.png` 到 `work-06.png`

作品卡片数据示例：

```js
{
  id: 1,
  category: "品牌视觉",
  title: "品牌视觉占位项目 01",
  subtitle: "新中式茶饮品牌概念",
  year: "2026",
  image: "/assets/work-01.png",
  tags: ["Brand", "AI Moodboard", "Visual System"],
  summary: "这里放置项目背景、你的职责、视觉策略和最终交付物说明。"
}
```

## Vercel 部署

项目已包含 `vercel.json`，Vercel 会按以下配置自动安装、构建并输出：

- 安装命令：`pnpm install --frozen-lockfile`
- 构建命令：`pnpm build`
- 输出目录：`dist`
- SPA 路由回退：已配置到 `index.html`

把这个目录推到 GitHub 后，在 Vercel 导入仓库即可部署。
