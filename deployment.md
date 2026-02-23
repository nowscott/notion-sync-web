# 部署指南

本指南将指导您如何将 Notion 聊天记录同步 Web 应用部署到生产环境。

## 1. 环境要求
- **Node.js**: v14 或更高版本。
- **npm**: v6 或更高版本。
- **服务器**: 任何支持 Node.js 的服务器（如 VPS, Heroku, Vercel, Railway 等）。

## 2. 构建前端
在部署之前，需要构建 React 前端应用以生成静态文件。

1. 进入客户端目录：
   ```bash
   cd client
   ```

2. 安装依赖（如果尚未安装）：
   ```bash
   npm install
   ```

3. 运行构建命令：
   ```bash
   npm run build
   ```
   构建完成后，静态文件将生成在 `client/dist` 目录中。

## 3. 准备后端
后端服务器不仅提供 API，还负责托管构建好的前端静态文件。

1. 进入服务端目录：
   ```bash
   cd server
   ```

2. 安装依赖（如果尚未安装）：
   ```bash
   npm install
   ```

3. 确保 `server/index.js` 中已配置静态文件服务（本项目已配置）：
   ```javascript
   const clientDistPath = path.join(__dirname, '../client/dist');
   app.use(express.static(clientDistPath));
   ```

## 4. 启动生产服务器

### 方式一：直接运行
在根目录下或 `server` 目录下：

```bash
# 设置端口（可选，默认 3001）
export PORT=8080

# 启动服务器
node server/index.js
```

访问 `http://localhost:8080` 即可看到应用。

### 方式二：使用 PM2 (推荐)
使用 PM2 进程管理器可以保持应用在后台运行并在崩溃后自动重启。

1. 安装 PM2：
   ```bash
   npm install -g pm2
   ```

2. 启动应用：
   ```bash
   pm2 start server/index.js --name "notion-sync-app"
   ```

3. 查看状态：
   ```bash
   pm2 status
   ```

## 5. Docker 部署 (可选)
您可以创建 `Dockerfile` 来容器化应用。

**Dockerfile 示例**:
```dockerfile
FROM node:18-alpine

WORKDIR /app

# 复制所有文件
COPY . .

# 安装依赖并构建前端
RUN cd client && npm install && npm run build
RUN cd server && npm install

# 暴露端口
EXPOSE 3001

# 启动命令
CMD ["node", "server/index.js"]
```

构建并运行 Docker 容器：
```bash
docker build -t notion-sync-app .
docker run -p 3001:3001 notion-sync-app
```

## 6. 常见问题
- **端口冲突**: 如果 3001 端口被占用，请设置 `PORT` 环境变量。
- **CORS 错误**: 生产环境中，前端和后端同源（由 Express 托管），通常不会出现 CORS 问题。如果前后端分离部署，请检查 CORS 配置。
