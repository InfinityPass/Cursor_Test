# 快速启动指南

## Phase 1 完成 ✅

项目基础结构已搭建完成，包括：
- ✅ 前后端项目目录结构
- ✅ TypeScript 配置
- ✅ 基础配置文件
- ✅ 环境变量模板
- ✅ Git 忽略文件

## 下一步：安装依赖并启动

### 1. 安装后端依赖

```bash
cd backend
npm install
```

### 2. 安装前端依赖

```bash
cd ../frontend
npm install
```

### 3. 配置环境变量

在项目根目录创建 `.env` 文件（复制自 `.env.example`）：

```bash
cp .env.example .env
```

然后编辑 `.env` 文件，填入你的 DeepSeek API 密钥。

### 4. 启动开发服务器

**终端 1 - 启动后端：**
```bash
cd backend
npm run dev
```

后端将在 `http://localhost:3001` 启动

**终端 2 - 启动前端：**
```bash
cd frontend
npm run dev
```

前端将在 `http://localhost:5173` 启动

### 5. 验证安装

- 访问 `http://localhost:3001/api/health` 应该返回 `{"status":"ok","message":"Server is running"}`
- 访问 `http://localhost:5173` 应该看到前端页面

## 项目结构

```
.
├── backend/              # 后端项目
│   ├── src/
│   │   ├── routes/      # API 路由
│   │   ├── services/    # 业务逻辑服务
│   │   ├── types/      # TypeScript 类型定义
│   │   ├── utils/      # 工具函数
│   │   ├── app.ts      # Express 应用配置
│   │   └── server.ts   # 服务器入口
│   ├── package.json
│   └── tsconfig.json
├── frontend/            # 前端项目
│   ├── src/
│   │   ├── components/ # React 组件
│   │   ├── hooks/     # React Hooks
│   │   ├── services/  # API 服务
│   │   ├── types/     # TypeScript 类型定义
│   │   ├── utils/     # 工具函数
│   │   ├── App.tsx    # 主应用组件
│   │   └── main.tsx   # 入口文件
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
├── .env.example         # 环境变量示例
├── .gitignore          # Git 忽略文件
└── README.md           # 项目文档
```

## 开发命令

### 后端
- `npm run dev` - 启动开发服务器（热重载）
- `npm run build` - 构建生产版本
- `npm run start` - 运行生产版本
- `npm run type-check` - 类型检查

### 前端
- `npm run dev` - 启动开发服务器
- `npm run build` - 构建生产版本
- `npm run preview` - 预览生产构建
- `npm run type-check` - 类型检查
