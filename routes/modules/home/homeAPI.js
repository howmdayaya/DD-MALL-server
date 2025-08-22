import express from 'express';
import bannerData from '../../../data/banner.js';
import firstCategory from '../../../data/firstCategory.js';
import hot from '../../../data/hot.js';
import news from '../../../data/news.js';
import brand from '../../../data/brand.js';
import goods from '../../../data/goods.js';

// 路由配置数组 - 集中管理所有路由信息
const routeConfigs = [
  { name: 'bannerRouter', data: bannerData },
  { name: 'firstCategoryRouter', data: firstCategory },
  { name: 'hotRouter', data: hot },
  { name: 'newRouter', data: news },
  { name: 'brandRouter', data: brand },
  { name: 'goodsRouter', data: goods }
];

// 批量创建路由并配置
const routers = routeConfigs.reduce((acc, config) => {
  const router = express.Router();
  // 统一配置GET '/'路由
  router.get('/', (req, res) => {
    res.json(config.data);
  });
  acc[config.name] = router;
  return acc;
}, {});

// 导出所有路由
export default routers;