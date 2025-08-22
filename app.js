// 导入必要模块
import express from 'express';
const app = express();
const PORT = 9000;

// 启用JSON解析中间件，处理POST请求中的JSON数据
app.use(express.json());

// 设置跨域响应头，允许所有来源的请求
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

// 导入统一路由入口
import router from './routes/index.js';

// 挂载总路由（所有业务路由将自动注册到 / 路径下）
app.use('/', router);

// 服务器启动配置
app.listen(PORT, () => {
  console.log(`数据服务器: http://localhost:${PORT} 已启动`);
});
