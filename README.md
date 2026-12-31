# 奶娃飞行队 · 飞越八校

[打开游戏厅](https://hhhbby.github.io/naiwa-campus/) · [创建房间](https://hhhbby.github.io/naiwa-campus/team/) · [输入房间号](https://hhhbby.github.io/naiwa-campus/team/#join) · [精细版单机](https://hhhbby.github.io/naiwa-campus/team/?solo=1) · [原版单机](https://hhhbby.github.io/naiwa-campus/play.html) · [地图依据和三校近景](campus-sources.md)

## 和朋友一起玩

1. 房主选学校、角色，点 **创建并进入**。从房间面板复制 10 位房间号或邀请链接。
2. 朋友点 **加入房间**，填房间号，选自己的角色。房间最多 6 人，含房主。也可打开邀请链接直接选角。
3. 进游戏按 **L** 或点在线人数查看房间。点队友就能传送到对方附近。按 **J** 换角色，允许重复。**C** 全员换校、**R** 全员修复由房主操作。打开菜单时其他玩家仍可继续玩。

同一房间共享位置、角色、武器、命中、楼体断裂、落地残骸、弹坑和修复状态。后来加入的人会自动接收已发生的破坏。弱网时可以看房间面板中的同步进度。行人、短暂烟尘、画质和音频由每台设备自行处理。联机使用内置角色，自选 GLB 留在本机单人模式。

房间是临时的。请房主保持游戏页在线，避免手机锁屏或切到后台。房主退出、刷新或长时间失联后需重新开房。只把号码或邀请链接分享给朋友，知道号码的人都能加入。建议使用昵称。联机时请用 HTTPS 或本机地址，推荐在 Chrome、Edge、Safari 等系统浏览器中横屏游玩。

配对采用 [EMQX](https://www.emqx.com/en/mqtt/public-mqtt5-broker) 和 [HiveMQ](https://www.hivemq.com/mqtt/public-mqtt-broker/) 的公共 WebSocket 服务，房间消息以房间号派生的密钥加密。直连使用 [WebRTC 数据通道](https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API/Using_data_channels) 与 [Cloudflare STUN](https://developers.cloudflare.com/realtime/turn/faq/)。直连受限时会尝试通过公共服务低频同步。公共服务和队友在建立连接时可能获知网络地址。网络屏蔽或服务停机可能影响开房和加入。遇到问题可换网络并让双方刷新到同一版本。单机不连接房间服务。

## 看看新场景

直接走进[安工程一食堂广场](https://hhhbby.github.io/naiwa-campus/team/?solo=1&school=AHPU&stop=17)、[河海逸夫图书馆](https://hhhbby.github.io/naiwa-campus/team/?solo=1&school=HHU&stop=2)或[内大主楼喷泉](https://hhhbby.github.io/naiwa-campus/team/?solo=1&school=IMU&stop=2)。[精细版离线文件](https://hhhbby.github.io/naiwa-campus/downloads/solo.html)可另存为 HTML。三个校区的照片依据、取景点和估算范围见[建模记录](campus-sources.md)。

## 原版单机与商铺

[八校实机对照](https://hhhbby.github.io/naiwa-campus/compare.html)

电脑、手机浏览器均可游玩，手机推荐横屏。粒子写实版和地图版共用 163 个地标，另有 61 个商铺区域、283 个可以直接到达的店面和档口，另外两款早期游戏保留四校内容。

| 校园 | 粒子写实版 | 地图版 | 实机对照 | 逛商铺 |
| --- | --- | --- | --- | --- |
| 洛阳师范学院 · 伊滨校区 | [进入](https://hhhbby.github.io/naiwa-campus/play.html?school=LYNU) | [进入](https://hhhbby.github.io/naiwa-campus/map.html?school=LYNU) | [查看](https://hhhbby.github.io/naiwa-campus/compare.html?school=LYNU) | [8 区 · 42 处](https://hhhbby.github.io/naiwa-campus/play.html?school=LYNU&market=1) |
| 烟台大学 · 北校区 | [进入](https://hhhbby.github.io/naiwa-campus/play.html?school=YTU) | [进入](https://hhhbby.github.io/naiwa-campus/map.html?school=YTU) | [查看](https://hhhbby.github.io/naiwa-campus/compare.html?school=YTU) | [11 区 · 49 处](https://hhhbby.github.io/naiwa-campus/play.html?school=YTU&market=1) |
| 河海大学 · 江宁校区 | [进入](https://hhhbby.github.io/naiwa-campus/play.html?school=HHU) | [进入](https://hhhbby.github.io/naiwa-campus/map.html?school=HHU) | [查看](https://hhhbby.github.io/naiwa-campus/compare.html?school=HHU) | [7 区 · 30 处](https://hhhbby.github.io/naiwa-campus/play.html?school=HHU&market=1) |
| 内蒙古大学 · 北校区 | [进入](https://hhhbby.github.io/naiwa-campus/play.html?school=IMU) | [进入](https://hhhbby.github.io/naiwa-campus/map.html?school=IMU) | [查看](https://hhhbby.github.io/naiwa-campus/compare.html?school=IMU) | [7 区 · 37 处](https://hhhbby.github.io/naiwa-campus/play.html?school=IMU&market=1) |
| 安徽工程大学 · 校本部 | [进入](https://hhhbby.github.io/naiwa-campus/play.html?school=AHPU) | [进入](https://hhhbby.github.io/naiwa-campus/map.html?school=AHPU) | [查看](https://hhhbby.github.io/naiwa-campus/compare.html?school=AHPU) | [5 区 · 25 处](https://hhhbby.github.io/naiwa-campus/play.html?school=AHPU&market=1) |
| 浙江财经大学 · 下沙校区 | [进入](https://hhhbby.github.io/naiwa-campus/play.html?school=ZUFE) | [进入](https://hhhbby.github.io/naiwa-campus/map.html?school=ZUFE) | [查看](https://hhhbby.github.io/naiwa-campus/compare.html?school=ZUFE) | [11 区 · 43 处](https://hhhbby.github.io/naiwa-campus/play.html?school=ZUFE&market=1) |
| 华东交通大学 · 双港北区 | [进入](https://hhhbby.github.io/naiwa-campus/play.html?school=ECJTU) | [进入](https://hhhbby.github.io/naiwa-campus/map.html?school=ECJTU) | [查看](https://hhhbby.github.io/naiwa-campus/compare.html?school=ECJTU) | [4 区 · 26 处](https://hhhbby.github.io/naiwa-campus/play.html?school=ECJTU&market=1) |
| 河北农业大学 · 东校区 | [进入](https://hhhbby.github.io/naiwa-campus/play.html?school=HEBAU) | [进入](https://hhhbby.github.io/naiwa-campus/map.html?school=HEBAU) | [查看](https://hhhbby.github.io/naiwa-campus/compare.html?school=HEBAU) | [8 区 · 31 处](https://hhhbby.github.io/naiwa-campus/play.html?school=HEBAU&market=1) |

安工程直达　[工程训练中心](https://hhhbby.github.io/naiwa-campus/play.html?school=AHPU&stop=9) · [第一食堂](https://hhhbby.github.io/naiwa-campus/play.html?school=AHPU&stop=17) · [田径场主席台](https://hhhbby.github.io/naiwa-campus/play.html?school=AHPU&stop=18) · [西区商铺](https://hhhbby.github.io/naiwa-campus/play.html?school=AHPU&stop=19)

对照页共 224 组实机图，每次只载入当前地点的两张，拖动分界线比较两个版本。地标与商铺有各自的地图和列表。在「逛商铺」中点店名可直接到门前。选择地图版会同步改变进入游戏的链接。把当前对照页的网址发给朋友，也会定位到这里。

| [安工程 · 西区师生服务中心](https://hhhbby.github.io/naiwa-campus/compare.html?school=AHPU&market=1) | [华东交大 · 列车咖啡广场](https://hhhbby.github.io/naiwa-campus/compare.html?school=ECJTU&market=3) |
| --- | --- |
| [![安工程西区](assets/stops/AHPU-m01-film.jpg)](https://hhhbby.github.io/naiwa-campus/play.html?school=AHPU&market=1) | [![列车咖啡屋](assets/stops/ECJTU-11-film.jpg)](https://hhhbby.github.io/naiwa-campus/play.html?school=ECJTU&stop=11) |

## 单机操作

- WASD 移动，Shift 加速，移动鼠标转向。按住 Alt 显示指针，松开恢复转向。普通电脑窗口下方还可用鼠标点选武器。
- 左键开炮，按一次 G 开红眼，再按一次关闭。双击空格进入或退出飞行，空格上升，X 下降。
- 1 脉冲炮、2 裂地炮、3 角色专属武器、4 空手。进游戏、切校园与换角色时自动装备 3。Q、滚轮或触屏武器栏依次切换。换武器会收起光束。
- 奶娃用奶泡炮，灭霸用能量手套从左拳释放冲击环，CS2 默认匪双枪交替发射，月薪喵的工资单每第三张触发奖金。空手不发射，仍可用 G。
- 按 K 或点校名下的“逛商铺”，可以直达生活区和店面。[安工程西区](https://hhhbby.github.io/naiwa-campus/play.html?school=AHPU&market=1)可直接试玩。校园行人会行走、慢跑、避让，在 H 设置中可关闭。店铺与餐饮档口的具体位置和陈设含示意。
- Tab 传送，C 换校，H 查看快捷键，J 切换奶娃、灭霸、CS2 默认匪和月薪喵，B 选配乐，R 修复场景。
- 地面可以破坏。开炮后准星下显示坑深。连续命中能挖深弹坑，坑壁可以步行爬出，按 R 同时复原地面、楼体和植被。水面保留。
- 一侧墙柱大面积受损时，楼体会向缺口倾斜、分段断裂。校门、桥等构件在最后一处支撑断开时坠落。残块可以继续打碎，按 R 复原。为控制移动设备负荷，最多保留 264 块建筑残骸，超额优先清理远处的小块。
- 手机用左侧摇杆、右侧滑动和屏幕按钮。点左上角的校名换学校，点小地图传送。点眼睛开关红眼，点武器栏切换武器。

![灭霸装备能量手套，按住 Alt 显示四个选项和换角色按钮](assets/controls.jpg)

灭霸、CS2 默认匪和月薪喵按玩家提供的参考图独立建模，图片没有显示的背部、下半身和动作是游戏化补全。自行导入的模型使用奶泡炮作为默认武器。切换内置角色不会清除已导入的本地 GLB。

电脑选校时，支持预取的浏览器会先缓存一个版本的游戏脚本。等待时按 Esc 或点取消可留在首页。纯触屏设备、浏览器报告省流量或网络为 2G、3G 时跳过预取。网页版按需加载音乐和图片。离线使用请下载完整的[写实版](downloads/play.html)或[地图版](downloads/map.html)，用浏览器打开。地标外观和路牌为游戏化还原，场景不能用于校内导航。偏好和自行导入的内容保存在浏览器本地。网页使用 Noto Sans SC 字体子集，许可见 [OFL](assets/OFL.txt)。各版游戏随页面附带所用库和字体的许可。
