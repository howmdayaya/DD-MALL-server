import express from 'express';
import category from '../../../data/category.js';

// 分类路由
const categoryRouter = express.Router();
categoryRouter.get('/', (req, res) => {
  res.json(category);
});

export { categoryRouter };


