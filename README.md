# Cell Architecture Studio

> DropFir 个人部署版 · 细胞结构 3D 交互实验室

![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react&logoColor=111)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=fff)
![Vite](https://img.shields.io/badge/Vite-7.2-646CFF?logo=vite&logoColor=fff)
![Three.js](https://img.shields.io/badge/Three.js-0.181-000000?logo=threedotjs&logoColor=fff)
![License](https://img.shields.io/badge/license-MIT-blue)

基于 [cclank/cell-architecture-studio](https://github.com/cclank/cell-architecture-studio) 的交互式细胞结构画廊。使用 React、Vite、Three.js 展示多种细胞类型的 3D 模型，支持细胞器详情、对比模式与响应式布局。

本项目作为 [DropFir](https://github.com/DropFir) 博客体系下的**独立作品**，通过 Vercel 单独部署，与主站 API 无耦合。

## 在线访问

部署完成后在此填写：

- **Live Demo**：`https://你的-vercel-域名.vercel.app`（或 `https://cell.你的域名.com`）
- **博客主站**：[你的博客地址]

## 功能概览

- **15 种细胞标本**（7 种已启用 + 8 种占位待补模型）
- **中英文切换**（右上角 中文 / EN，选择会保存在浏览器）
- **六大分类**：真核、植物、微生物、免疫与血液、神经与肌肉、组织与上皮
- 已启用：植物细胞、白细胞、神经元、上皮细胞、细菌、动物细胞、肌肉细胞
- 占位预留：红细胞、干细胞、肝细胞、胰岛 β 细胞、癌细胞、真菌细胞、藻类细胞、精子细胞
- 支持 GLB 高精度模型与程序化几何体回退
- Mesh / Focus 两种视图模式
- 细胞器详情面板、显微镜视图、细胞对比弹窗
- AI Tutor 学习提示面板（前端占位，未接后端）
- 桌面 / 紧凑 / 移动端响应式布局

## 技术栈

| 层级 | 技术 |
| --- | --- |
| 应用 | React 19、TypeScript、Vite |
| 3D | Three.js、React Three Fiber、Drei |
| UI | `src/styles.css`、Lucide 图标 |
| 资源 | GLB 模型、透明 PNG 缩略图 |
| 验证 | Playwright Core 截图校验（`npm run verify`） |

## 本地开发

```bash
npm install
npm run dev
```

浏览器打开：<http://127.0.0.1:5173/>

生产构建：

```bash
npm run build
npm run preview
```

视觉回归检查：

```bash
npm run verify
```

## 项目结构

```text
.
├── docs/ASSETS.md      # 3D 资源来源说明
├── public/             # 静态资源（GLB、缩略图，部署前需补全）
├── scripts/verify.mjs
└── src/
    ├── App.tsx
    ├── components/CellScene.tsx
    └── data/cells.ts
```

## 资源文件

高精度标本从 `public/models/` 加载，配置见 `src/data/cells.ts`。  
若 `public/` 为空，页面会使用程序化几何体，视觉效果会打折扣。

| 标本 | 资源路径 |
| --- | --- |
| 植物细胞 | `public/models/plant-cell-first001.glb` |
| 白细胞 | `public/models/white-blood-cell-user.glb` |
| 动物细胞 | `public/models/animal-cell-nih.glb` |
| 神经元 | `public/models/neuron-nih.glb` |
| 细菌细胞壁 | `public/models/bacteria-wall-nih.glb` |

详细来源见 [docs/ASSETS.md](./docs/ASSETS.md)。

## Vercel 部署

1. 将本仓库推送到 GitHub（例如 `DropFir/cell-architecture-studio`）
2. 在 [Vercel](https://vercel.com) 导入项目，Framework 选 **Vite**
3. Build Command：`npm run build`，Output Directory：`dist`
4. （可选）绑定子域名 `cell.你的域名.com`
5. 在博客导航 / 关于页添加项目链接

## 后续计划

- [ ] 补全 `public/models` 与缩略图资源
- [ ] 绑定自定义域名
- [ ] 截图导出、GLB 导出（源码中已有占位）
- [ ] 按需增加中文细胞器注释

## 许可与致谢

- 应用代码遵循 [MIT License](./LICENSE)
- 3D 模型与图片资源来源见 [docs/ASSETS.md](./docs/ASSETS.md)
- 视觉灵感与原始实现：[cclank/cell-architecture-studio](https://github.com/cclank/cell-architecture-studio)
- 设计参考：[@DilumSanjaya](https://x.com/DilumSanjaya)

**维护者：[DropFir](https://github.com/DropFir)**
