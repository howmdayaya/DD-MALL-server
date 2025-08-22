import express from 'express';

/**
 * 创建数据路由的工具函数
 * @param {Object} data - 要返回的数据对象
 * @returns {express.Router} - 配置好的路由实例
 */
export function createDataRouter(data) {
  const router = express.Router();
  router.get('/', (req, res) => res.json(data));
  return router;
}