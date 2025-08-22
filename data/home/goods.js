// 商品数据列表
let goods = {
  "code": "1",
  "msg": "操作成功",
  "result": [
    {
      "id": "1005000",
      "name": "居家",
      "saleInfo": "3折起狂欢",
      "picture": "https://mate.tools/img/300x500?bgcolor=dddddd&textcolor=979797&text=left&fmt=png",
      "goods": [
        {
          "id": "1005000001",
          "name": "全自动扫地机器人",
          "desc": "智能规划路线，扫拖一体，APP 远程操控，解放双手",
          "price": "1999.00",
          "picture": "https://mate.tools/img/200x200?bgcolor=dddddd&textcolor=979797&text=right&fmt=png",
          "discount": "直降 300 元",
          "orderNum": 128
        },
        {
          "id": "1005000002",
          "name": "恒温电热毯",
          "desc": "分区控温，定时关闭，防水防漏电，适合双人床",
          "price": "159.00",
          "picture": "https://mate.tools/img/200x200?bgcolor=dddddd&textcolor=979797&text=right&fmt=png",
          "discount": null,
          "orderNum": 95
        },
        {
          "id": "1005000003",
          "name": "轻奢风窗帘套装",
          "desc": "高精密遮光布，隔热降噪，奶茶色 / 灰色可选",
          "price": "499.00",
          "picture": "https://mate.tools/img/200x200?bgcolor=dddddd&textcolor=979797&text=right&fmt=png",
          "discount": "8.5 折",
          "orderNum": 67
        },
        {
          "id": "1005000004",
          "name": "多功能料理锅",
          "desc": "煎烤蒸炒煮一体，不粘涂层，适合 2-4 人聚餐",
          "price": "399.00",
          "picture": "https://mate.tools/img/200x200?bgcolor=dddddd&textcolor=979797&text=right&fmt=png",
          "discount": null,
          "orderNum": 112
        },
        {
          "id": "1005000005",
          "name": "记忆棉枕头",
          "desc": "慢回弹材质，贴合颈椎，缓解睡眠压力",
          "price": "129.00",
          "picture": "https://mate.tools/img/200x200?bgcolor=dddddd&textcolor=979797&text=right&fmt=png",
          "discount": "第二件半价",
          "orderNum": 83
        },
        {
          "id": "1005000006",
          "name": "壁挂式收纳柜",
          "desc": "多层设计，节省地面空间，客厅 / 书房皆可装",
          "price": "599.00",
          "picture": "https://mate.tools/img/200x200?bgcolor=dddddd&textcolor=979797&text=right&fmt=png",
          "discount": null,
          "orderNum": 42
        },
        {
          "id": "1005000007",
          "name": "静音除湿机",
          "desc": "适合 20-30㎡空间，自动除霜，干衣模式",
          "price": "899.00",
          "picture": "https://mate.tools/img/200x200?bgcolor=dddddd&textcolor=979797&text=right&fmt=png",
          "discount": "满 800 减 100",
          "orderNum": 36
        },
        {
          "id": "1005000008",
          "name": "防滑浴室地垫",
          "desc": "吸水速干，底部防滑颗粒，多种图案可选",
          "price": "39.00",
          "picture": "https://mate.tools/img/200x200?bgcolor=dddddd&textcolor=979797&text=right&fmt=png",
          "discount": null,
          "orderNum": 156
        }
      ]
    },
    {
      "id": "1005002",
      "name": "美食",
      "saleInfo": "满 100 减 50",
      "picture": "https://mate.tools/img/300x500?bgcolor=dddddd&textcolor=979797&text=left&fmt=png",
      "goods": [
        {
          "id": "1005002001",
          "name": "云南野生菌汤包",
          "desc": "羊肚菌 + 牛肝菌等 6 种菌菇，煲汤鲜香，100g / 袋",
          "price": "69.00",
          "picture": "https://mate.tools/img/200x200?bgcolor=dddddd&textcolor=979797&text=right&fmt=png",
          "discount": null,
          "orderNum": 132
        },
        {
          "id": "1005002002",
          "name": "手工拉面礼盒",
          "desc": "非油炸，筋道弹牙，含豚骨 / 番茄 / 麻辣 3 种汤底",
          "price": "49.00",
          "picture": "https://mate.tools/img/200x200?bgcolor=dddddd&textcolor=979797&text=right&fmt=png",
          "discount": "买 2 送 1",
          "orderNum": 98
        },
        {
          "id": "1005002003",
          "name": "进口黑巧克力",
          "desc": "85% 可可含量，微苦醇厚，无添加蔗糖，100g / 盒",
          "price": "59.00",
          "picture": "https://mate.tools/img/200x200?bgcolor=dddddd&textcolor=979797&text=right&fmt=png",
          "discount": null,
          "orderNum": 76
        },
        {
          "id": "1005002004",
          "name": "农家自磨豆浆粉",
          "desc": "纯黄豆制作，无添加，即冲即饮，500g / 袋",
          "price": "25.00",
          "picture": "https://mate.tools/img/200x200?bgcolor=dddddd&textcolor=979797&text=right&fmt=png",
          "discount": "满 50 减 10",
          "orderNum": 189
        },
        {
          "id": "1005002005",
          "name": "网红芝士流心酥",
          "desc": "咸蛋黄 + 芝士双馅，外酥内软，6 枚 / 盒",
          "price": "39.00",
          "picture": "https://mate.tools/img/200x200?bgcolor=dddddd&textcolor=979797&text=right&fmt=png",
          "discount": null,
          "orderNum": 215
        },
        {
          "id": "1005002006",
          "name": "特级龙井茶叶",
          "desc": "2024 新茶，明前采摘，清香回甘，250g / 罐",
          "price": "299.00",
          "picture": "https://mate.tools/img/200x200?bgcolor=dddddd&textcolor=979797&text=right&fmt=png",
          "discount": "9 折",
          "orderNum": 45
        },
        {
          "id": "1005002007",
          "name": "即食鸡胸肉",
          "desc": "低脂高蛋白，黑胡椒 / 奥尔良味，100g / 袋 * 10",
          "price": "69.00",
          "picture": "https://mate.tools/img/200x200?bgcolor=dddddd&textcolor=979797&text=right&fmt=png",
          "discount": null,
          "orderNum": 167
        },
        {
          "id": "1005002008",
          "name": "手工牛肉酱",
          "desc": "鲜牛肉制作，微辣鲜香，拌饭拌面神器，200g / 瓶",
          "price": "28.00",
          "picture": "https://mate.tools/img/200x200?bgcolor=dddddd&textcolor=979797&text=right&fmt=png",
          "discount": "第二瓶半价",
          "orderNum": 123
        }
      ]

    },
    {
      "id": "1010000",
      "name": "服饰",
      "saleInfo": "限时特卖",
      "picture": "https://mate.tools/img/300x500?bgcolor=dddddd&textcolor=979797&text=left&fmt=png",
      "goods": [
        {
          "id": "1010000001",
          "name": "纯棉宽松 T 恤",
          "desc": "100% 新疆长绒棉，圆领短袖，多色可选，男女同款",
          "price": "79.00",
          "picture": "https://mate.tools/img/200x200?bgcolor=dddddd&textcolor=979797&text=right&fmt=png",
          "discount": "买 2 减 20",
          "orderNum": 320
        },
        {
          "id": "1010000002",
          "name": "高腰牛仔裤",
          "desc": "修身显瘦，弹力面料，九分裤长，适合小个子",
          "price": "159.00",
          "picture": "https://mate.tools/img/200x200?bgcolor=dddddd&textcolor=979797&text=right&fmt=png",
          "discount": null,
          "orderNum": 187
        },
        {
          "id": "1010000003",
          "name": "针织开衫外套",
          "desc": "薄款透气，春秋百搭，米色 / 灰色 / 黑色",
          "price": "129.00",
          "picture": "https://mate.tools/img/200x200?bgcolor=dddddd&textcolor=979797&text=right&fmt=png",
          "discount": "8 折",
          "orderNum": 115
        },
        {
          "id": "1010000004",
          "name": "运动瑜伽套装",
          "desc": "速干面料，防震文胸 + 紧身裤，跑步健身皆宜",
          "price": "199.00",
          "picture": "https://mate.tools/img/200x200?bgcolor=dddddd&textcolor=979797&text=right&fmt=png",
          "discount": null,
          "orderNum": 98
        },
        {
          "id": "1010000005",
          "name": "复古格纹衬衫",
          "desc": "纯棉材质，oversize 版型，可单穿可叠穿",
          "price": "109.00",
          "picture": "https://mate.tools/img/200x200?bgcolor=dddddd&textcolor=979797&text=right&fmt=png",
          "discount": "满 100 减 15",
          "orderNum": 156
        },
        {
          "id": "1010000006",
          "name": "加绒保暖卫衣",
          "desc": "内里羊羔绒，连帽设计，冬季保暖，男女同款",
          "price": "169.00",
          "picture": "https://mate.tools/img/200x200?bgcolor=dddddd&textcolor=979797&text=right&fmt=png",
          "discount": null,
          "orderNum": 87
        },
        {
          "id": "1010000007",
          "name": "真丝连衣裙",
          "desc": "桑蚕丝面料，收腰显瘦，适合通勤 / 约会",
          "price": "499.00",
          "picture": "https://mate.tools/img/200x200?bgcolor=dddddd&textcolor=979797&text=right&fmt=png",
          "discount": "9 折",
          "orderNum": 42
        },
        {
          "id": "1010000008",
          "name": "工装风休闲裤",
          "desc": "多口袋设计，宽松版型，棉质面料，耐磨舒适",
          "price": "139.00",
          "picture": "https://mate.tools/img/200x200?bgcolor=dddddd&textcolor=979797&text=right&fmt=png",
          "discount": null,
          "orderNum": 129
        }
      ]
    },
    {
      "id": "1010001",
      "name": "数码",
      "saleInfo": "开学季特惠",
      "picture": "https://mate.tools/img/300x500?bgcolor=dddddd&textcolor=979797&text=left&fmt=png",
      "goods": [
        {
          "id": "1010001001",
          "name": "无线蓝牙耳机",
          "desc": "主动降噪，续航 30 小时，高清通话，IP54 防水",
          "price": "399.00",
          "picture": "https://mate.tools/img/200x200?bgcolor=dddddd&textcolor=979797&text=right&fmt=png",
          "discount": "直降 50 元",
          "orderNum": 289
        },
        {
          "id": "1010001002",
          "name": "智能手表",
          "desc": "心率 / 血氧监测，运动模式，蓝牙通话，续航 7 天",
          "price": "599.00",
          "picture": "https://mate.tools/img/200x200?bgcolor=dddddd&textcolor=979797&text=right&fmt=png",
          "discount": null,
          "orderNum": 176
        },
        {
          "id": "1010001003",
          "name": "移动固态硬盘",
          "desc": "1TB 容量，传输速度 500MB/s，小巧便携，防震",
          "price": "699.00",
          "picture": "https://mate.tools/img/200x200?bgcolor=dddddd&textcolor=979797&text=right&fmt=png",
          "discount": "满 600 减 50",
          "orderNum": 68
        },
        {
          "id": "1010001004",
          "name": "迷你投影仪",
          "desc": "1080P 分辨率，支持 4K 解码，内置音箱，家用办公皆可",
          "price": "1299.00",
          "picture": "https://mate.tools/img/200x200?bgcolor=dddddd&textcolor=979797&text=right&fmt=png",
          "discount": null,
          "orderNum": 95
        },
        {
          "id": "1010001005",
          "name": "手机三脚架",
          "desc": "可折叠，高度可调，带蓝牙遥控，自拍 / 直播神器",
          "price": "89.00",
          "picture": "https://mate.tools/img/200x200?bgcolor=dddddd&textcolor=979797&text=right&fmt=png",
          "discount": "买就送手机夹",
          "orderNum": 210
        },
        {
          "id": "1010001006",
          "name": "便携式充电宝",
          "desc": "20000mAh 大容量，双向快充，兼容手机 / 平板",
          "price": "129.00",
          "picture": "https://mate.tools/img/200x200?bgcolor=dddddd&textcolor=979797&text=right&fmt=png",
          "discount": null,
          "orderNum": 342
        },
        {
          "id": "1010001007",
          "name": "机械键盘",
          "desc": "青轴 / 红轴可选，背光设计，全键无冲，游戏办公专用",
          "price": "299.00",
          "picture": "https://mate.tools/img/200x200?bgcolor=dddddd&textcolor=979797&text=right&fmt=png",
          "discount": "8.5 折",
          "orderNum": 103
        },
        {
          "id": "1010001008",
          "name": "高清摄像头",
          "desc": "1080P 画质，自动对焦，内置麦克风，网课 / 视频会议用",
          "price": "159.00",
          "picture": "https://mate.tools/img/200x200?bgcolor=dddddd&textcolor=979797&text=right&fmt=png",
          "discount": null,
          "orderNum": 87
        }
      ]
    }
  ]
}
export default goods;



