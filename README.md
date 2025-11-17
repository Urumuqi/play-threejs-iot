# Vue3 + Element Plus + Three.js 实践项目

一个基于 Vue 3、Element Plus 和 Three.js 的现代化前端实践项目，展示了如何整合这些技术栈来构建交互式的 3D Web 应用。

## ✨ 特性

- 🎨 **Vue 3** - 使用 Composition API 和 TypeScript 构建
- 🎯 **Element Plus** - 丰富的 UI 组件库
- 🎪 **Three.js** - 强大的 3D 图形库
- 🎨 **主题系统** - 支持浅色、护眼、深色三种主题
- 🛣️ **Vue Router** - 单页面应用路由管理
- 📦 **Pinia** - 现代化状态管理
- ⚡ **Vite** - 快速的构建工具

## 📁 项目结构

```
play-threejs-iot/
├── public/                 # 静态资源
├── src/
│   ├── assets/            # 资源文件
│   │   └── models/        # Three.js 三维模型存储目录
│   ├── components/         # 通用组件
│   ├── router/            # 路由配置
│   │   └── index.ts
│   ├── stores/            # Pinia 状态管理
│   │   ├── index.ts
│   │   └── theme.ts       # 主题状态管理
│   ├── styles/            # 样式文件
│   │   └── themes/        # 主题样式
│   │       └── index.css
│   ├── types/             # TypeScript 类型定义
│   ├── utils/             # 工具函数
│   ├── views/             # 页面组件
│   │   ├── Index.vue      # 首页
│   │   └── ThreeDemo.vue  # Three.js 演示页面
│   ├── App.vue            # 根组件
│   └── main.ts            # 入口文件
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

项目将在 `http://localhost:3000` 启动

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 📖 功能说明

### 首页 (Index)

- 项目介绍和特性展示
- 主题切换功能（浅色/护眼/深色）
- 快速导航到 Three.js 演示页面

### Three.js 演示页面

- 3D 场景渲染（立方体示例）
- 交互式控制面板：
  - 旋转速度调节
  - 自动旋转开关
  - 网格显示/隐藏
  - 坐标轴显示/隐藏
- 轨道控制器（鼠标拖拽、缩放、旋转视角）
- 响应式布局，支持移动端

### 主题系统

项目支持三种主题风格：

1. **浅色主题** - 适合日间使用
2. **护眼主题** - 柔和的米黄色背景，减少视觉疲劳
3. **深色主题** - 适合夜间使用，默认主题

主题选择会自动保存到 localStorage，下次访问时会自动应用。

## 🛠️ 技术栈

- **Vue 3.5.24** - 渐进式 JavaScript 框架
- **TypeScript 5.9.3** - 类型安全的 JavaScript
- **Element Plus 2.11.8** - Vue 3 组件库
- **Three.js 0.181.1** - 3D 图形库
- **Vue Router 4** - 官方路由管理器
- **Pinia** - Vue 状态管理库
- **Vite 7.2.2** - 下一代前端构建工具

## 📝 开发规范

### 代码结构

- 使用 `<script setup>` 语法
- 组件采用单文件组件 (SFC) 格式
- TypeScript 类型定义放在 `src/types/` 目录
- 通用工具函数放在 `src/utils/` 目录

### 样式规范

- 使用 CSS 变量实现主题切换
- 组件样式使用 `scoped` 作用域
- 全局样式定义在 `src/styles/themes/index.css`

### 路由规范

- 路由配置在 `src/router/index.ts`
- 页面组件放在 `src/views/` 目录
- 路由元信息包含页面标题

## 🎯 后续计划

- [ ] 添加更多 Three.js 示例场景
- [ ] 实现 IoT 设备数据可视化
- [ ] 添加模型加载器（GLTF、FBX 等）
- [ ] 实现场景编辑器
- [ ] 添加动画系统
- [ ] 性能优化和代码分割

## 📄 许可证

MIT

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！
