# ChatGPT-like 对话问答系统

一个基于 React + Node.js + DeepSeek API 的类 ChatGPT 对话问答系统。

## 技术栈

### 前端
- React 18+ with TypeScript
- Vite
- Tailwind CSS
- Axios
- React Markdown (Markdown 渲染)
- React Syntax Highlighter (代码高亮)

### 后端
- Node.js 18+
- Express.js
- TypeScript
- DeepSeek API

## 项目结构

```
project-root/
├── frontend/          # 前端项目
├── backend/           # 后端项目
├── .env.example       # 环境变量示例
└── README.md          # 项目文档
```

## 快速开始

### 1. 安装依赖

```bash
# 安装后端依赖
cd backend
npm install

# 安装前端依赖
cd ../frontend
npm install
```

### 2. 配置环境变量

复制 `.env.example` 为 `.env` 并填入你的 DeepSeek API 密钥：

```bash
cp .env.example .env
```

编辑 `.env` 文件，填入你的 `DEEPSEEK_API_KEY`。

### 3. 启动开发服务器

```bash
# 启动后端服务器（在 backend 目录）
cd backend
npm run dev

# 启动前端开发服务器（在 frontend 目录，新终端）
cd frontend
npm run dev
```

## 开发阶段

- [x] Phase 1: 项目基础搭建与环境配置 ✅
- [x] Phase 2: 前端核心UI开发 ✅
- [x] Phase 3: 后端核心功能开发 ✅
- [x] Phase 4: 流式响应实现 ✅
- [x] Phase 5: UI/UX增强与功能完善 ✅
- [x] Phase 6: 测试、优化与部署准备 ✅

## Phase 3 完成说明

Phase 3 已完成！后端 API 服务已集成 DeepSeek API，现在可以使用真实的 AI 对话功能。

### 快速测试步骤

1. **配置环境变量**：
   ```bash
   cp .env.example .env
   # 编辑 .env 文件，填入你的 DEEPSEEK_API_KEY
   ```

2. **安装并启动后端**：
   ```bash
   cd backend
   npm install
   npm run dev
   ```

3. **启动前端**（如果还没启动）：
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

4. **测试真实 API**：
   - 访问 `http://localhost:5173`
   - 登录后发送消息
   - 查看 DeepSeek API 返回的真实 AI 回复

### Phase 3 实现的功能

- ✅ DeepSeek API 集成
- ✅ 聊天 API 端点 (`POST /api/chat`)
- ✅ 完整的错误处理
- ✅ 请求验证和响应格式化
- ✅ 前后端 API 对接
- ✅ 健康检查端点增强

### API 端点

- `POST /api/chat` - 发送消息并获取 AI 回复
- `GET /api/health` - 健康检查

### Phase 4 & 5 完成说明

Phase 4 和 Phase 5 已完成！现在系统支持：

#### Phase 4: 流式响应 ✅
- ✅ 流式 API 端点 (`POST /api/chat/stream`)
- ✅ Server-Sent Events (SSE) 支持
- ✅ 实时显示 AI 回复生成过程
- ✅ 逐字显示效果

#### Phase 5: UI/UX 增强 ✅
- ✅ **Markdown 渲染**：完整的 GitHub Flavored Markdown 支持
- ✅ **代码高亮**：支持多种编程语言的语法高亮
- ✅ **复制功能**：一键复制 AI 回复
- ✅ **输入框优化**：自动调整高度，支持多行输入
- ✅ **加载动画**：优化的加载状态显示
- ✅ **响应式设计**：适配桌面和移动端
- ✅ **样式美化**：自定义滚动条、动画效果、暗色模式支持

### 注意事项

- 确保 DeepSeek API 密钥有效且有足够额度
- 默认使用真实 API，如需 Mock API 测试，设置 `VITE_USE_MOCK_API=true`
- API 调用会产生费用，请注意使用量
- 前端需要安装新依赖：`cd frontend && npm install`

## License

MIT
