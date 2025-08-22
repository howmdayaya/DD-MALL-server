import express from 'express';
const router = express.Router();

// 导入业务模块路由
import homeRouter from './modules/home/index.js';
import categoryRouter from './modules/category/category.js';


// 挂载业务模块路由（自动包含所有子路由）
router.use('/home', homeRouter);
router.use('/category', categoryRouter);


export default router;