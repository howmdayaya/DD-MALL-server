import express from 'express';
const router = express.Router();

// 导入各功能路由
import bannerRouter from './banner.js';
import firstCategoryRouter from './firstCategory.js';
import hotRouter from './hot.js';
import newRouter from './new.js';
import brandRouter from './brand.js';
import goodsRouter from './goods.js';

// 挂载子路由
router.use('/banner', bannerRouter);
router.use('/category/head', firstCategoryRouter);
router.use('/hot', hotRouter);
router.use('/new', newRouter);
router.use('/brand', brandRouter);
router.use('/goods', goodsRouter);

export default router;