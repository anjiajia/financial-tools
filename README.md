# 金融计算器 Web 应用

一个基于 MERN 栈（MongoDB, Express.js, React.js, Node.js）开发的金融计算器 Web 应用，支持房贷计算、复利计算和退休储蓄规划。通过 Google AdSense 实现广告变现。

![MERN Stack](https://img.shields.io/badge/tech--stack-MERN-green)
[![License](https://img.shields.io/badge/license-ISC-blue.svg)](https://opensource.org/licenses/ISC)

## ✨ 功能特性

### 核心计算器
- **🏠 房贷计算器** - 计算月供、总利息、总还款金额
- **💰 复利计算器** - 计算投资未来价值，支持不同复利频率
- **🌅 退休储蓄计算器** - 规划退休金储蓄目标

### 用户系统
- **用户认证** - JWT 令牌验证，安全注册登录
- **计算历史** - 保存和查看个人计算记录
- **响应式设计** - 完美适配桌面端和移动端

### 技术亮点
- 前后端分离架构
- RESTful API 设计
- Docker 一键部署
- 输入验证和错误处理
- 性能优化

## 🛠 技术栈

### 后端
- **Node.js** - JavaScript 运行时
- **Express.js** - Web 应用框架
- **MongoDB** - NoSQL 数据库
- **Mongoose** - MongoDB 对象模型工具
- **JWT** - JSON Web Token 认证
- **bcryptjs** - 密码哈希加密

### 前端
- **React 18** - UI 库
- **React Router** - 路由管理
- **Axios** - HTTP 客户端
- **CSS3** - 响应式样式

### 部署
- **Docker** - 容器化部署
- **Docker Compose** - 多容器编排

## 🚀 快速开始

### 前置条件
- Node.js 16+ 已安装
- npm 或 yarn
- Docker （可选，用于部署）

### 本地开发部署

1. **克隆项目**
```bash
git clone <repository-url>
cd financial-tools
```

2. **安装后端依赖**
```bash
npm install
```

3. **安装前端依赖**
```bash
cd client
npm install
cd ..
```

4. **配置环境变量**
```bash
cp .env.example .env
```

编辑 `.env` 文件：
```env
MONGODB_URI=mongodb://localhost:27017/financial_calculator
JWT_SECRET=your_very_strong_secret_key_here_change_this
PORT=5000
NODE_ENV=development
```

5. **启动数据库**
```bash
# 使用 MongoDB 本地服务
mongod

# 或使用 Docker 启动 MongoDB
docker run -d -p 27017:27017 --name mongo mongo:7
```

6. **启动应用**
```bash
# 同时启动前后端（开发模式）
npm run dev

# 或分别启动
npm run server  # 后端（端口 5000）
npm run client  # 前端（端口 3000）
```

### Docker 一键部署

1. **配置环境变量**
```bash
cp .env.example .env
```

编辑 `.env` 文件，更新 JWT_SECRET（重要！）：
```env
JWT_SECRET=your_very_strong_secret_key_change_in_production
```

2. **启动所有服务**
```bash
docker-compose up -d
```

3. **查看日志**
```bash
docker-compose logs -f app
docker-compose logs -f mongo
```

4. **停止服务**
```bash
docker-compose down
```

### 云服务器部署

1. **准备服务器**
```bash
# 安装 Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# 安装 Docker Compose
sudo apt install docker-compose
```

2. **上传项目**
```bash
# 使用 scp 或 git
git clone <repository-url>
cd financial-tools
```

3. **配置环境变量**
```bash
cp .env.example .env
```

生成强密钥：
```bash
openssl rand -base64 32  # 用于 JWT_SECRET
```

4. **启动应用**
```bash
docker-compose up -d
```

5. **配置域名和SSL**（推荐）
```bash
# 使用 Nginx 反向代理
sudo apt install nginx

# 配置 Nginx 站点
sudo nano /etc/nginx/sites-available/financial-tools
```

示例 Nginx 配置：
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

重启 Nginx：
```bash
sudo nginx -t
sudo systemctl restart nginx
```

## 📖 API 接口文档

### 认证接口

#### 注册
```http
POST /api/auth/register
Content-Type: application/json

{
  "username": "testuser",
  "email": "test@example.com",
  "password": "password123"
}
```

#### 登录
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "password123"
}
```

### 计算器接口（需要 JWT 认证）

#### 房贷计算器
```http
POST /api/calculator/mortgage
Authorization: Bearer <token>
Content-Type: application/json

{
  "principal": 500000,
  "annualRate": 4.5,
  "years": 30
}
```

#### 复利计算器
```http
POST /api/calculator/compound
Authorization: Bearer <token>
Content-Type: application/json

{
  "principal": 10000,
  "annualRate": 7,
  "years": 10,
  "compoundsPerYear": 4
}
```

#### 退休储蓄计算器
```http
POST /api/calculator/retirement
Authorization: Bearer <token>
Content-Type: application/json

{
  "currentSavings": 50000,
  "monthlyContribution": 1000,
  "annualRate": 8,
  "years": 25
}
```

### 历史记录接口

#### 获取历史记录
```http
GET /api/history?page=1&limit=10
Authorization: Bearer <token>
```

#### 删除历史记录
```http
DELETE /api/history/:id
Authorization: Bearer <token>
```

## 💰 Google AdSense 集成

1. **注册 Google AdSense**：https://www.google.com/adsense

2. **获取广告代码**：在 AdSense 控制台创建广告单元

3. **嵌入广告代码**：编辑以下文件插入广告代码
   - `client/src/pages/Home.js` - 首页广告位
   - `client/src/components/CalculatorResult.js` - 计算器结果页

示例：
```javascript
// 在合适的位置添加
<div className="ad-container">
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"></script>
  <ins class="adsbygoogle"
       style="display:block"
       data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
       data-ad-slot="XXXXXXXXXX"
       data-ad-format="auto"
       data-full-width-responsive="true"></ins>
  <script>
       (adsbygoogle = window.adsbygoogle || []).push({});
  </script>
</div>
```

## 🔧 环境变量配置

| 变量 | 描述 | 默认值 |
|------|------|--------|
| `MONGODB_URI` | MongoDB 连接字符串 | mongodb://localhost:27017/financial_calculator |
| `JWT_SECRET` | JWT 密钥 | 必须设置 |
| `PORT` | 服务器端口 | 5000 |
| `NODE_ENV` | 运行环境 | development |

## 🧪 测试

### 后端测试
```bash
npm test
```

### 前端测试
```bash
cd client
npm test
```

## 📊 项目结构

```
financial-tools/
├── client/                  # React 前端
│   ├── public/
│   ├── src/
│   │   ├── components/     # React 组件
│   │   ├── pages/          # 页面组件
│   │   ├── services/       # API 服务
│   │   ├── context/        # React Context
│   │   ├── App.js          # 根组件
│   │   ├── index.js        # 入口文件
│   │   └── styles.css      # 样式文件
│   └── package.json
├── server/                  # Node.js 后端
│   ├── config/
│   ├── middleware/         # 中间件
│   ├── models/             # 数据库模型
│   ├── routes/             # API 路由
│   ├── utils/              # 工具函数
│   └── server.js           # 服务器入口
├── Dockerfile              # Docker 镜像配置
├── docker-compose.yml      # Docker Compose 配置
├── .env.example           # 环境变量示例
├── package.json           # 后端依赖
└── README.md              # 项目说明
```

## 🤝 贡献

欢迎贡献代码、报告问题或提出建议！

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📄 许可证

本项目采用 ISC 许可证。详见 [LICENSE](LICENSE) 文件。

## 📞 联系方式

如有问题或建议，请联系：
- 邮箱：your-email@example.com
- 项目地址：https://github.com/your-username/financial-tools

## 🙏 致谢

- [React](https://reactjs.org/) - 前端框架
- [Express](https://expressjs.com/) - Node.js 框架
- [MongoDB](https://www.mongodb.com/) - 数据库
- [Docker](https://www.docker.com/) - 容器化平台

## 📈 更新日志

### v1.0.0 (2025-11-15)
- ✨ 初始版本发布
- 🏠 房贷计算器
- 💰 复利计算器
- 🌅 退休储蓄计算器
- 👤 用户认证系统
- 📊 计算历史记录
- 📱 响应式设计
- 🐳 Docker 支持

---

⭐ 如果这个项目对您有帮助，请给个 Star！
