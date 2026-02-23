# Notion Sync Web

一个现代化的网页应用，用于将 Markdown 内容（包括代码块、数学公式等）一键同步到 Notion 页面。

## 功能特性

- **现代化 UI**: 基于 React + Tailwind CSS 构建，支持深色模式。
- **配置持久化**: 本地保存 Notion Token 和 Page ID，支持一键清除。
- **智能解析**: 
  - 自动提取第一行作为新页面标题。
  - 支持 **Markdown** 标准语法。
  - 支持 **代码块** 语法高亮。
  - 支持 **数学公式** (LaTeX)，包括行内公式 (`$E=mc^2$`) 和块级公式 (`$$...$$`)。
- **非破坏性同步**: 在目标父页面下创建**新的子页面**，保持原有内容整洁。

## 快速开始

### 1. 安装依赖

请在项目根目录下运行以下命令，它会自动安装所有依赖：

```bash
npm install             # 安装根目录和后端依赖
cd client && npm install # 安装前端依赖
```

### 2. 启动开发服务器

回到项目根目录，运行：

```bash
npm run dev
```

这将同时启动：
- **后端 API 服务器**: `http://localhost:3001` (支持热重载)
- **前端开发服务器**: `http://localhost:5173`

### 3. 使用方法

1.  打开浏览器访问 `http://localhost:5173`。
2.  在左侧配置面板输入您的 **Notion Integration Token** 和目标 **Page ID**，点击保存。
3.  在右侧文本框中粘贴您的 Markdown 内容（例如从 ChatGPT/Gemini 复制的内容）。
4.  点击“同步到 Notion”按钮。
5.  成功后，内容将作为一个新页面出现在您的 Notion 中。

## 项目结构

- `/server`: Express 后端应用，负责 Notion API 通信和 Markdown 解析。
- `/client`: React 前端应用，负责用户界面和交互。

## 部署

本项目支持一键部署到 Vercel。

1.  将代码推送到 GitHub。
2.  在 Vercel 中导入项目。
3.  Vercel 会自动检测配置并完成部署。
4.  无需手动配置环境变量（Notion Token 和 Page ID 由前端动态输入）。

## 许可证

本项目基于 [MIT 许可证](LICENSE) 开源。

## 致谢与灵感

本项目受到了 [TianCai19/m2n](https://github.com/TianCai19/m2n) 的启发，特别是在 Markdown 到 Notion 的转换逻辑方面。
