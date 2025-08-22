import express from 'express';
const router = express.Router();

import {bannerRouter,firstCategoryRouter,hotRouter,newRouter,brandRouter,goodsRouter} from './modules/home/homeAPI.js';



router.use('/home/banner', bannerRouter);
router.use('/home/category/head', firstCategoryRouter);

router.use('/home/hot', hotRouter);
router.use('/home/new', newRouter);
router.use('/home/brand', brandRouter);
router.use('/home/goods', goodsRouter);


export default router;