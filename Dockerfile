# 第一阶段：构建前端
FROM node:18-alpine AS frontend-builder

WORKDIR /app/client

# 只复制 package.json
COPY client/package*.json ./

# 安装前端依赖
RUN npm install

# 复制前端源码
COPY client/ ./

# 构建前端（创建一个空的 .env 文件，避免构建错误）
RUN touch .env && npm run build

# 第二阶段：构建后端
FROM node:18-alpine AS backend-builder

WORKDIR /app

# 复制后端 package.json
COPY package*.json ./

# 安装后端依赖
RUN npm install

# 第三阶段：生产镜像
FROM node:18-alpine AS production

# 安装 dumb-init 用于正确的信号处理
RUN apk add --no-cache dumb-init

WORKDIR /app

# 复制后端依赖和源码
COPY --from=backend-builder /app/node_modules ./node_modules
COPY --from=backend-builder /app/package*.json ./
COPY server/ ./server/

# 复制构建好的前端文件
COPY --from=frontend-builder /app/client/build ./client/build

# 创建非 root 用户
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodeuser -u 1001

# 更改所有权
RUN chown -R nodeuser:nodejs /app
USER nodeuser

EXPOSE 5000

# 使用 dumb-init 处理信号
ENTRYPOINT ["dumb-init", "--"]
CMD ["node", "server/server.js"]

