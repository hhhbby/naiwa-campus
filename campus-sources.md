# 奶娃飞行队 3D · 六校地图依据

主路、主要建筑组团、运动场和水体按公开图件与北向影像手工描绘。校名、道路和地标用校园图和学校资料核对。游戏中的场景、小地图、传送和碰撞共用同一组数据。

| 校区 | 建筑体块 | 线形路径 | 传送点 | 可在游戏里核对的地点 |
| --- | ---: | ---: | ---: | --- |
| 安徽工程大学 · 芜湖校本部 | 140 | 58 | 14 | 正门、图书馆、六艺广场、师生活动中心、两片田径场、东区天桥、一教、体育馆 |
| 浙江财经大学 · 下沙校区 | 45 | 40 | 10 | 南 1 门、风华广场、图书馆、学涯湖、9 号楼、东西体育场 |
| 华东交通大学 · 南昌本部双港北区 | 69 | 54 | 11 | 天佑门、北区图书馆、教 26、教 31、北区田径场、轨道交通基地 |
| 河北农业大学 · 保定东校区 | 62 | 34 | 11 | 三丰路南门、综合楼、图书馆、大礼堂、计算中心、西侧运动场、府河 |
| 河海大学 · 江宁校区 | 97 | 61 | 23 | 佛城西路南门、逸夫图书馆、小浪底、三峡广场、东湖、叠翠山、博学楼、西操场转轮 |
| 内蒙古大学 · 北校区 | 90 | 59 | 20 | 大学西街南门、主楼、综合楼、桃李湖、蒙古学学院、中心花园、经管院、校训石 |

**精度说明**　体块按楼翼拆分，一栋楼可能有多个体块。位置与方向取自图件，形状用矩形、多段线和圆弧简化。不同图件年份和透视有差别，规划图上未在影像中确认的规划项目没有照单全建。楼层、立面细部、颜色、绿化密度、门柱尺度、街景装饰和室内楼板为美术近似。校门和射击距离为游戏视角做了调整。没有室内实测、逐栋测绘和实时路况数据，不宜拿来导航或作工程依据。

## 河海大学 · 南京江宁校区

从佛城西路南门入校，沿三峡广场草坪到逸夫图书馆，绕过馆舍才会看到北面的圆窗、教学楼组团和小浪底。东湖拱桥、西操场旁的转轮、两片宿舍区都设有定位参照。范围以佛城西路 8 号连片校园为主。

- [学生工作处校园图](https://xsc.hhu.edu.cn/_t213/2023/0903/c4711a264692/page.htm)、[学院地图](https://mky.hhu.edu.cn/6499/list.htm)和[会议手册第 23 页](https://dxy.hhu.edu.cn/_upload/article/files/6c/6c/57ab87c444799e2f6fd5e01d34d9/7bf7f3dd-460d-4e6b-a59b-7060b29a0dc4.pdf#page=23)用于对应路名、楼群、教学区及生活区。按北向影像勾画道路折点、球场、楼翼和湖岸，再用门楼、场地边界和路口校对相对位置。
- [基建处照片](https://jjc.hhu.edu.cn/5602/list.htm)、[学校航拍](https://www.hhu.edu.cn/2024/0111/c291a272312/page.psp)、[图书馆扩建](https://www.hhu.edu.cn/2017/1030/c9801a157810/page.htm)和[南立面全景](https://www.kinlong.com/jiaoyujianzhu/99.html)用于校门弧形雨棚、图书馆两翼与南北入口、楼梯塔、游泳馆和拱桥造型。[商学院外墙](https://hhhbby.github.io/naiwa-campus/compare.html?school=HHU&stop=5)按照片补了中英文院名、玻璃转角和露台栏杆。[游泳馆](https://hhhbby.github.io/naiwa-campus/compare.html?school=HHU&stop=19)前按俯视图分成两组共四片球场，步道通向西侧入口。路灯和绿篱参照照片绘制，间距和数量为近似值。
- [小浪底广场](https://www.hhu.edu.cn/2012/0617/c322a1822/page.htm)、[新安江转轮](https://jsnews.jschina.com.cn/jsyw/202510/t20251013_s68ed0ba4e4b0505dc23dc60e.shtml)、[商学院资料](https://hhbs.hhu.edu.cn/2025/0623/c18172a304762/page.htm)和[将军山餐厅门头](https://jjy.hhu.edu.cn/23134/list.htm)用于核对地标。转轮放在西操场旁的三角地带，按照片和道路形状估计基座位置与朝向，铭牌小字无法辨读。
- 叠翠山参考 [Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) 的 [Terrarium 高程](https://s3.amazonaws.com/elevation-tiles-prod/terrarium/14/13597/6657.png)。以周围路面为相对零点，按约 20 米间距采样，网格插值后在道路附近逐渐过渡到平面。感谢 [Mapzen 与数据贡献者](https://www.mapzen.com/blog/terrain-tile-service/)，包括 SRTM。地形表达起伏趋势，不能用于测高。

## 内蒙古大学 · 呼和浩特北校区

从大学西街进入北校区，经过弧形校名墙、喷泉和红砖主楼。中心花园在主楼之后，三座穹顶的综合楼位于桃李湖南侧。隔湖是图书馆与计算机学院。地图还保留昭乌达路对面的东区。主楼、综合楼和图书馆各有独立入口与传送点。

- [校友会校园图](https://nmgdxxyh.imu.edu.cn/info/1028/1929.htm)、[旗帜网迎新图](https://flagnet.imu.edu.cn/Special/19fresh/)及[会议资料第 24 页](https://www.colips.org/conferences/clsw2025/web/wp-content/uploads/2025/07/2025CLSW%E4%BC%9A%E5%BA%8F%E5%86%8C7.11.pdf#page=24)用于核对楼群和东区。按主楼檐口整理局部网格，再旋转约 16.8° 对齐真北。没有找到可靠名称的内部道路只画路形，路牌使用可核实的目的地。
- [校门照片](https://gaokao.eol.cn/jiazhang/zhukao/202305/t20230530_2420637.shtml)、[学校招生网](https://zhaosheng.imu.edu.cn/info/1008/1108.htm)、[校庆影像](https://xiaoqing.imu.edu.cn/hdtg.htm)和[图说内大](https://news.imu.edu.cn/gynd/tsnd.htm)用于区分南门、红砖主楼、喷泉、湖岸和综合楼。可以从[广场正面](https://hhhbby.github.io/naiwa-campus/compare.html?school=IMU&stop=3)看穹顶和入口，再从[桃李湖北岸](https://hhhbby.github.io/naiwa-campus/compare.html?school=IMU&stop=4)看楼梯间、成对窄窗和转角水平线脚。西侧四柱廊架和岛上垂柳参考湖景照片，照片中无法量出的尺寸和间距做了简化。校名墙上方的传统蒙古文以连写字形排版，另有中文校名与英文校名，字体是游戏所用字库。
- [蒙古学学院](https://mgx.imu.edu.cn/xygk/xyjj.htm)及[逸夫楼入口照片](https://yz.kaoyan.com/imu/zixun/31/379582/index_16.html)用于转角门厅、台阶、侧坡和金色字样。[经管院资料](https://jjglzhsyzx.imu.edu.cn/)、[计算机学院照片](https://ccs.imu.edu.cn/info/1052/1265.htm)和[校园风光](https://news.imu.edu.cn/gynd/tsnd/xyfg.htm)用于门廊、窗格、校名和院名。
- [校园景观记述](https://news.imu.edu.cn/article/newsx/zh00250.htm)记录了校训石、桃李湖碑石等景物的大致位置，属历史资料。[学校宣传部文章](https://xcb.imu.edu.cn/info/1078/1244.htm)与[学校照片](https://news.imu.edu.cn/gynd/tsnd/15.htm)用于中心花园骑马像。小型景物的位置为游戏近似，石上细字及所有蒙文题刻尚未逐字核验。

## 两处新校区的取舍

新增的 29 处河海路牌和 21 处内大路牌是游戏导览。箭头按目标在地图中的方位计算，不表示实地交通管制或最短路线。两校能从照片读出的代表性文字按所在立面制作。只查到楼名时，用清晰的游戏门牌标识目的地。门牌位置、字体、标志、立面配色及道路标牌的样式和数量均有简化，未复原全部墙面小字、临时横幅和实时变化的店面。

道路辅助核对使用 © [OpenStreetMap 贡献者](https://www.openstreetmap.org/copyright) 的 ODbL 数据，通过 [OpenFreeMap](https://openfreemap.org/) 查阅。影像参照 [Esri World Imagery](https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer)。两版游戏共用手工描绘的几何和地点数据，浏览器不请求第三方底图。

## 原有四个校区

### 安徽工程大学

沿用北京中路老校区。以[校方总平面图](https://www.ahpu.edu.cn/11288/list.htm)确认校园分区，结合[迎新校园地图](https://yx.ahpu.edu.cn/2021/0803/c8337a158356/page.htm)、[校方景观命名资料](https://xcb.ahpu.edu.cn/_t572/2011/0308/c6834a279528/page.htm)与影像定位现状。正门、中央道路、西北水域和越过校区分隔道路的天桥共用同一坐标系。总平面图包含规划内容，发布时间不等于测图时间。老校区的中央林荫道按影像和照片中可见的建成道路描绘，东侧按天桥和已建建筑衔接。

- [校方校园导览](https://www.ahpu.edu.cn/2022/0902/c3a178599/page.htm)与[校园风光](https://www.ahpu.edu.cn/11275/list.htm)用来校对正门、图书馆东立面、一教黄墙与屋顶字、I ♥ AHPU、湖边宿舍、橙色圆厅和体育馆红檐。门内侧校训对照[学校资料](https://www.ahpu.edu.cn/11/list.htm)。
- [图书综合楼建设资料](https://www.ahpu.edu.cn/2014/0901/c3a22496/page.htm)用于区分 18 层塔楼与 6 层裙楼。[工程建设资料](https://www.ahpu.edu.cn/2022/1228/c3a186053/page.htm)用于核对工程训练中心及其周边楼组。
- [景观命名说明](https://xcb.ahpu.edu.cn/_t572/2011/0308/c6834a6262/page.psp)和[校园景观介绍](https://www.ahpu.edu.cn/tyxy/2025/0710/c3041a252099/page.htm)用于校对风行湖、六艺柱和源泉。广场花坛、三孔桥与铺地按图片的可见比例简化。四教的院落和占地按地图，窗格和门廊采用通用教学楼立面。

### 浙江财经大学

[2026 年招生章程](https://zs.zufe.edu.cn/info/1075/4746.htm)注明全日制本科新生在下沙校区就读，另见[计算机专业资料](https://info.zufe.edu.cn/info/1329/17106.htm)。以[学校信息公开网校园图](https://open.zufe.edu.cn/info/2005/1109.htm)对照路网、水体和教学楼编号。校门及广场参考[学校位置与入口照片](https://english.zufe.edu.cn/About_ZUFE1/Location.htm)和[风华校园雕塑资料](https://jsc.zufe.edu.cn/info/1003/1124.htm)。对照[南侧入口照片](https://english.zufe.edu.cn/images/xxfjt.jpg)修正校名石的缺角、金字、绿化岛及对景视线。按[下沙校区风貌](https://www.zufe.edu.cn/zufe2015/zcgk/xyfm1/xsxq.htm)和影像校对风华广场扇形水面、雕塑、图书馆幕墙与侧翼。

### 华东交通大学

选南昌双港校本部的北区。[学院简介](https://xgxy.ecjtu.edu.cn/xygk/xyjj.htm)列有计算机科学与技术系，[校方迎新报道](https://www.ecjtu.edu.cn/info/1053/45182.htm)记录北区信工学院迎新点，[本科生转专业公示](https://xgxy.ecjtu.edu.cn/info/1013/93307.htm)也指向北区教 26 栋。以上资料用于确认主要教学区域，各年级具体课程或宿舍可能有差异。

按[学校校园地图](https://www.ecjtu.edu.cn/gyjd/xydt.htm)北半部分描绘，参照[教 26 有关资料](https://hqbzc.ecjtu.edu.cn/info/1170/4480.htm)、[校园风采](https://jgxy.ecjtu.edu.cn/index/xyfc1.htm)和[校庆校园资料](https://www.ecjtu.edu.cn/xqw/info/1003/1051.htm)校对。天佑门的竖排校名立于通道旁。

[北区图书馆](https://jjc.ecjtu.edu.cn/info/1041/4951.htm)、[31 号教学楼](https://www.ecjtu.edu.cn/info/1007/26634.htm)、[26 号教学楼](https://jjc.ecjtu.edu.cn/info/1041/5031.htm)分别建模。26 号楼的层数参照[校方施工报道](https://jjc.ecjtu.edu.cn/info/1038/7892.htm)，取地上 10 层。轨道交通基地按地图描绘轨道走向。

### 河北农业大学

按[2025 年新生院系专业分布](https://www.sohu.com/a/926143633_121106842)中东校区信息科学与技术学院的普通本科计算机科学与技术专业选址，核对[学院位置](https://ditu.amap.com/place/B013801641)。此处指保定本部该专业，不包含其他校区、独立学院或合作培养项目。未见将该专业另行迁出的更新分布表。

对照[东校区导览图所在的入学指南](https://www.sohu.com/a/411639723_120067633)、[后续校园介绍](https://www.sohu.com/a/926521610_121106842)和[校门图像](https://m.baike.com/wikiid/7229204755909001231)。导览图较早，现状轮廓以能辨识的影像为准。[南门正面照片](https://img.hlsok.com/uploads/2023-02-16/1676517603_21896970.png)用于校对浅绿色校名墙、绿化带、综合楼两侧白色竖塔、成对方窗和横向深色窗带。红楼、图书馆、大礼堂等保留导览图的位置和大致朝向，窗格与屋面按简化形体表达。
