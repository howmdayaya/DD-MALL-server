import express from 'express';
// 为每个路由创建独立的Router实例
const bannerRouter = express.Router();
const firstCategoryRouter = express.Router();

import bannerData from '../../../data/banner.js';
import firstCategory from '../../../data/firstCategory.js';
import hot from '../../../data/hot.js';
import news from '../../../data/news.js';
import brand from '../../../data/brand.js';
import goods from '../../../data/goods.js';


// 首页轮播图路由
bannerRouter.get('/', (req, res) => {
  res.json(bannerData);
});

// 首页分类路由
firstCategoryRouter.get('/', (req, res) => {
  res.json(firstCategory);
});

// 首页热门路由
const hotRouter = express.Router();
hotRouter.get('/', (req, res) => {
  res.json(hot);
});

// 首页新品路由
const newRouter = express.Router();
newRouter.get('/', (req, res) => {
  res.json(news);
});

// 首页品牌路由
const brandRouter = express.Router();
brandRouter.get('/', (req, res) => {
  res.json(brand);
});

// 首页商品路由
const goodsRouter = express.Router();
goodsRouter.get('/', (req, res) => {
  res.json(goods);
});



export { bannerRouter, firstCategoryRouter, hotRouter, newRouter, brandRouter, goodsRouter };

