# d2d-context · 湖职一鹭同行 PC 首页 + AI学伴二级页 1:1 还原

- 设计链接：https://www.figma.com/design/9GK0LqfNdXvhDmXc64oWOk/湖州职业技术学院?node-id=13-6505
- fileKey：`9GK0LqfNdXvhDmXc64oWOk`；lastModified=2026-12-01T07:47:29Z（本轮树全部取自该版本缓存）
- 范围：首页 13:6505、学伴页 15:9893。**壳必须读页面内的 INSTANCE，不能读 COMPONENT 母版**：首页侧栏 19:2833 / 顶栏 19:2897，学伴侧栏 22:3705 / 顶栏 22:5074（母版 19:2832 / 19:2893 的顶栏图标是「线性/消息」，两页实例均已被覆盖为「线性/铃铛」——本轮据此修正）。**两页所有 icon/头像/插画一律切图，禁用旧原型素材与组件库 icon。**
- 过程证据目录 `_d2d/`（21MB）仅存本地预览源 `09-PC汇报优化版/`，不随发布仓库同步。详细树参数落盘于 `_d2d/*.txt`（sk-* 骨架 / tr-* 深挖 / sp-* spec / fills2-4 透明度 / text-full 全文案 / assets-table 处置表），本文件为汇总索引+装配规格。
- 字体：Alibaba PuHuiTi 3.0（400/500/700/900）+ Source Han Serif CN 900 + PingFang SC（系统）。子集 woff2 已在 assets/fonts（v8 轮已内嵌验证）。

## 0. 全局规律（fills3/fills4 实证）

- 页面根：`#0C1F1A` + IMAGE STRETCH 纹理 ref=`36e8d2be5ef28453db5007dfd0d391c77e90f839`（待下载 texture-page.png）。
- 侧栏：`#0C1F1A` + IMAGE **TILE** ref=`b629351631010898e3e3f437b658ecf978f38253`（texture-side.png，repeat）。
- 面板（大卡 r24）= #FFB300 底 + 白 .97 → 视觉 #FFFDF7；行卡/宫格/学情 = #DBD400 + 白 .99；胶囊/技能卡/舞台 = #FFB300 + 白 .99/.97（按各节点 fills 逐层写 DOM 正序）。
- chip 三层 = 主色 + 白 .92 + 黑 .02~.03。
- **文字双层合成色**（底渐变绿 1stop + 顶黑，over #FFFFFF 合成；近白面板差≤1/通道）：
  | 用途 | 层 | 合成色 |
  |---|---|---|
  | 标题/数字/课名/提醒题/feed题/节点名 | 绿.5+黑.8 | #1A2920 |
  | 描述/副标/时间/月份chip(绿)/忽略外 | 绿.2+黑.5 | #66756D |
  | 课程类型 | 绿.4+黑.4 | #5C816C |
  | 查看更多 | 绿.3+黑.4 | #5C8777 |
  | 忽略按钮文字 | 绿.2+黑.7 | #3D4641 |
  | 学情 label | 绿.3+黑.5 | #667063 |
  | 单位「分」 | 绿.1+黑.25 | #ACB8B1 |
  | 月份chip(金) | 金.2+黑.5 | #807866 |
  | feed产业tag | #0ABEFF.2+黑.5 | #677980 |
  | 学伴卡名 | 绿→#F57F18 渐变.5+黑.7 | 渐变 #263D30→#4B392A（background-clip:text） |
  - **合成方式（12-01 修正）**：Figma 多 fills 是同一字形覆盖掩膜内叠色，不是两份字形叠印。两份 antialias 字形叠置会把边缘覆盖率从 a 抬到 2a−a²，实测墨量 +13%（视觉重一档字重）。故统一按 A=a1+(1−a1)a0、c*=(a1·c1+(1−a1)a0·c0)/A 合成**单层** `<i>`（`d2d-pages.js` 的 `pc/mixc/mix2`），渐变逐 stop 同式合成。绿底首卡课名同此式。
  - 舞台「小鹭」：渐变(pos .289 绿→金, 斜向)+黑.2，逐 stop 合成后 background-clip:text 单层输出。
- 实心文字色：#93A198（提醒状态）、#5F6F66（首卡信息行/舞台副标）、#FAF5E7（进行中chip）、#494759（学伴chips/舞台底栏）、#7F7E8C（占位）、#1C1B26（白底按钮字）、#B9C6BC（hero摘要）、#E9E4D2/#A9B8AE（学期卡）、白.96/白.8（导航字）。

## 1. 壳（树值）

- 侧栏 232w：品牌区 232×69 pad18,18,20,16 gap11，wordmark 188×32@(18,20)（切图）；导航 pad12 gap2，Button 208×48 pad12,12,14,14 r10 gap12，icon20@x24、字16@x56（激活900白.96 / 非激活500白.8）；激活=金渐变#FFB300→透明 + 金条3×25@x12 r4；学期卡 200×63 r12 #FFFDF6.06（日历16切图、12px600 #E9E4D2、11px400 #A9B8AE）。导航 icon 用设计师切图 12 张（面性=no/yes）。
- 顶栏 44h：标题容器 1434×25@y9.5 pad16,16,4,4 gap20（学习首页 Serif900 20/24 #1A2920@(16,14.5)；学习工作台 14/16.8 #66756D@(116,13.5)）；消息钮 44×44 r12 白.96 icon18@(13,13) 红点5×5 #E53917@(28,-2)；用户钮 106×42@(1510,1) r12 pad8 gap8 白.96：头像26 r8@(1518,9)（切图）+ 林知远14 600 + chev12（切图）。
- 主区 scroll-content 1664×1787 pad24,24,16,16 gap15 r30 #F5F3EA；顶栏@(36,28)；内容 1616×1696@(36,87) gap16；左1180/右420/gap16。右栏卡 y：chat352、study513@368、nodes334@897、feed367@1247。
- 子标题组件：Title Container pad-r16 gap8（Section Icon 20 设计师切图 + Title Serif900 22 #1A2920）；分隔线1px #F5F3EA；查看更多 88×32 r40 #F5F3EA pad12,12,8,8 字13 #5C8777 + arrow12。

## 2. 首页模块（左列）

- hero 13:6633 109h pad30,30,24,24 r24 clips：线性#0C1F1A→#122B24(55%)→#1A3A30（handles(0,.211)-(1,.789)）+ 径向金.2（0→.62透明 cx.9157）；绿弧 22:6441 121.4×108.8@(-13.2,4.1)（切图）；早上好，知远 24 900 #F5F1E2@(30,24)；摘要14 #B9C6BC gap5 y67 + assistant icon18（切图）。
- 资源 13:7064 280h：宫格4×2@(24,76) 1132×180 gap12；瓦片274×84 r20 pad20 gap16（#DBD400+白.99），icon42（切图8张），文字列146 gap6（名16 700 #1A2920 / 副标13 #66756D 省略），arrow12。8瓦片文案按 tr-home-cols 原文（副标占位句照写不修正）。
- 方案 13:6698：3行123h r20 pad16 gap16；内936×89 gap16：题18 700、描述14 #66756D、chip行24h gap8（r7 pad6,6,4,4 icon14+字11：课程金/时长绿/平台金）；Actions146×34：忽略52×34白 r8 字14 #3D4641、去学习80×34（绿+白.9）字#009A44+arrow10。全文案见 text-full/sp-plan-all。
- 课程 13:6882：3卡366.7×182 r20 pad20 gap16；首卡#009A44+径向白.92→.95（handles(.0129,-.4624)），2/3卡#DBD400+白.99；名18 700；chip49×21 r5（绿+黑.2）字11 900 #FAF5E7「进行中」；信息行icon14+12px #5F6F66（首卡）/11px（2/3卡）；footer：井号12+类型12 #5C816C+按钮（首卡：课程资源83×28白r6 书架12+字12 #1C1B26 / 去学习67×28 绿+白.8+arrow8；2/3卡：课程资源83×28白 / 去学习69×28白+arrow10黑）。
- 待办 13:6994：4行78h r20 pad16；题16 500 #1A2920、状态14 #93A198；Actions30h（忽略52×30/去学习80×30+arrow10）。文案见 sp-tasks-all。

## 3. 首页模块（右栏）

- 学伴卡 13:7212 420×352 r24 pad24 gap20，fills5层：金+白.97+金径向.42(0→.32 cx.1055)+黄径向.22(0→.213 cx.5668)+绿径向.10(0→.213 cx.9456)；头像框100×54（crop节点22:3255 100×153.4@y-18，crop-wrap）；小鹭学伴20 700 渐变clip；副标13「AI智能体随时为你解答教学问题」；全屏钮30×30 r8（金+白.96）icon16@(374,31)；输入框372×136 r16白 占位16 #7F7E8C@(44,108)；底栏50h：emoji/图片/语音28×28 r6 @x230/268/306（切图）、发送32圆@x350 y184（绿+黑.12，icon15.1切图）；chips34h r8（金+白.92+黑.03）字14 #494759，宽125/111/97、194/139，y250/294。
- 学情 13:7264：汇总卡372×129 r16 pad20,20,18,18 gap24（#DBD400+白.99）；4列x21/110.3/209.7/299：label13 #667063、数字22 700 #1A2920、单位12 #ACB8B1（已修学分6/GPA3.42/本周学习4.5/资源使用2）；进度行y93 gap8：毕业进度13 #5C8777 + 轨道236×12 r26（绿+白.92+黑.02 pad-r67）+ 内条169×12 r6（绿+白渐变.03→(.934).40→.60）+ 74% 13。
- 薄弱 16:10541 372×264：标题行 warn18（切图）+18 700；2行70h r12 pad16,16,12,12：题16 500+副标14 #66756D，chip79×24 r7（clay#EB3C21/金+白.92+黑.02，mastery14+掌握51%/56% 11px）；金提示条62h r12 pad12 gap8 recommend16+字12（全文见 text-full 13:7346）。
- 节点 13:7370 334h：3行70h r12 pad16,16,12,12；题16 500+月份chip（34/28/39×18 r4 pad5,5,2,2 绿/金/金+白.92+黑.02 字11）+时间14 #66756D+arrow12@x343。
- feed 13:7419 367h：3行81h r12 pad20,20,16,16 gap12；题16 500+tag32×18 r4（产业#0ABEFF/竞赛绿+白.92+黑.02 字11）；元信息16h gap12（unit14/time14切图+13px）。文案见 tr-feed-full。

## 4. 学伴页舞台 15:10020（1616×865 r24 clips）

- fills：金+白.97；pad160,160,40,40 gap16。
- **背景仲裁（已决 12-01）**：设计师 stage-bg=纯环境装饰层（椭圆/星芒/输入发光/部分confetti，**不含角色组装饰圆点**），四角透明。对齐假设 A顶对齐裁底35 胜出（装饰四区 mean 0.6~0.9；发光带残差2.83=参照输入框投影落入采样区，归因闭环）。入槽：`(0,0) width1616 height900`，舞台 r24 clips 裁底。
- **角色层（已决）**：22:6514 树 opacity=0.4（导出已 bake，maxalpha102）；导出像素 1506×1276→显示 753×638（sips）；树 render-bounds 名义位 (389.47,48.49)，参照像素仲裁 dx=+3 → **采用 (392.47,48.49)**（导出边界与缓存 renderBounds 差4px 所致，跨源仲裁记录）。
- **实心 egret+书** = 19:2811 Hero Image（500×252.2@(558,255)，切图 hero-image.png），z 序在角色层之上。
- **组合配方全舞台验证**：base#FFFDF7 + bg + character + hero-image vs 参照（除UI/活字区）mean=1.75 / p95=6.04；分区：角色2.62 书3.56 左装饰0.83 右装饰0.95。证据 `_d2d/ref/stage-composite.png`。
- stage-illustration.png（22:6600 整组备用件）与 character.png（22:6514）配方验证后**均未使用，已删除**。
- 左列358×272@(160,157) gap36 四胶囊41h r24 pad20,20,12,12（金+白.99）shadow(0,6,36,#1F2A24.08)，msg16（切图）+14 500 #1A2920，右对齐（右缘518/458/458/518）；右列@(1098,157) 左对齐（2/3偏移60）。文案见 sp-stage。
- 中央Welcome 500×466@(558,60) gap25：Greeting42 Serif900 ls1「Hi，我是智能学伴 」#1A2920 + 小鹭（渐变clip+黑.2）；副标16 #5F6F66 ls2@(664.5,131)；hero图19:2811 500×252.2@(558,255)（切图，显式高）。
- 输入区976×160 r20（金+白.99）shadow(0,4,20,黑.04) 占位16 #7F7E8C@(340,580)；底栏56h pad20,20,4,20：深度思考(R1)130×32 r10 #F7F7F7（icon14+PingFang14 #494759）/技能74×32/选择知识库116×32/附件28+热区28 gap12/发送32圆#DDDCE5（icon16白）。
- 技能卡3张314.7×87 r16 pad16 gap14（金+白.99）shadow(0,4,24,黑.04)：icon36（切图28:2924/2930/2936）+名15 500+描述12两行+arrow12。全文案见 text-full。

## 5. 资产处置表（设计师切图，门禁1 已过）

见 `_d2d/assets-table.txt`：12导航icon 40×40→20、Section Icon 40×40→20、学伴背景 3232×1800→1616（显式高待仲裁）。全部 hasAlpha=True。

## 6. AI 补切映射（figma.py image scale=2，png 显示=像素÷2）

| 文件(assets/d2d/) | 节点 | 显示尺寸 |
|---|---|---|
| wordmark.png | 16:10249 | 188×32 |
| topbar-bell.png | I19:2897;19:2819 / I22:5074;19:2819 | 18×18（两页共用；母版「线性/消息」切图 topbar-msg.png 已删） |
| avatar-user.png | 19:2822 | 26×26 |
| chev-down.png | 19:2946 | 12×12 |
| calendar.png | 22:3441 | 16×16 |
| hero-assistant.png | 22:6291 | 18×18 |
| hero-arc.png | 22:6441 | 121.4×108.8 |
| chip-course.png | 22:4297 | 14×14 |
| chip-time.png | 22:3259 | 14×14 |
| chip-platform.png | 22:3276 | 14×14 |
| arrow10-green.png | I22:4284;548:882 | 10×10 |
| course-time.png | 22:4751 | 14×14 |
| course-loc.png | 22:4748 | 14×14 |
| course-teacher.png | 22:4753 | 14×14 |
| course-hash.png | 22:4858 | 12×12 |
| book12.png | I22:4828;170:515 | 12×12 |
| arrow8-green.png | I22:4829;548:737 | 8×8 |
| book12-dark.png | I22:4877;170:515 | 12×12 |
| arrow10-dark.png | 22:4921 | 10×10 |
| arrow12-more.png | I19:2764;19:2658 | 12×12 |
| arrow12-tile.png | 22:6375 | 12×12 |
| arrow12-feed.png | 22:6424 | 12×12 |
| arrow12-node.png | 22:6432 | 12×12 |
| arrow12-skill.png | 28:2962 | 12×12 |
| assistant-avatar.png | 22:3255 | 100×153.4（crop-wrap 100×54 @y-18） |
| fullscreen.png | 21:3237 | 16×16 |
| emoji-btn.png | 22:6328 | 28×28 |
| image-btn.png | 22:6330 | 28×28 |
| voice-btn.png | 22:6334 | 28×28 |
| send15.png | 22:6337 | 15.1×15.1 |
| warn18.png | 22:5906 | 18×18 |
| mastery14.png | 22:4621 | 14×14 |
| recommend16.png | 22:4660 | 16×16 |
| feed-unit.png | 16:10801 | 14×14 |
| feed-time.png | 16:10797 | 14×14 |
| hero-image.png | 19:2811 | 500×252.2（显式高） |
| stage-msg16.png | 22:6672 | 16×16 |
| deepthink14.png | 22:5601 | 14×14 |
| skills16.png | 22:5605 | 16×16 |
| knowledge16.png | 22:5608 | 16×16 |
| attach28.png | 22:5614 | 28×28 |
| hotzone28.png | 22:5616 | 28×28 |
| send16.png | I22:5620;425:255 | 16×16 |
| skill-icon-1/2/3.png | 28:2924/2930/2936 | 36×36 |
| res-1..8.png | 22:5669/5670/5672/5016/5668/5015/5671/5017 | 42×42 |
| ~~character.png~~ | 22:6514 | 组合配方改用 hero-image 后未使用，**已删除**（门禁2 孤儿资产=0） |
| texture-page.png / texture-side.png | fill ref 36e8d2be… / b6293516… | STRETCH全页 / TILE侧栏 |

## 7. 执行观测

- 12-01 读参轮次超预算（约18轮>10）：设计稿当日更新+模块20+，emit截断需 dump_text 补偿、fills 透明度需 inspect 批查；自报。
- 12-01 fills3/fills4 批查完成，全部多层背景与文字透明度定值；text-full 补齐全部截断文案。
- 舞台背景 35px 高差：待参照仲裁（步骤3 待定项，禁入盲拼）。
## 8. 三门实测结果（12-01 终测，截图 `?d2d=1[&page=chat]&capture=1&static=1`，scale=1）

| 门禁 | 判据 | 首页 | 学伴页 |
|---|---|---|---|
| 门禁1 尺寸对账 | sips 像素 == 树显示尺寸×2（±1） | 70/70 通过（`_d2d/gate1.py`） | 同一资产集 |
| 门禁2 ① DOM↔规格 | verify2 墨迹 bbox 对墨迹 bbox，左缘≤2 / 纵心≤2.5 | 155/155 OK，待查 0 | 32/32 OK，待查 0 |
| 门禁2 ② img 宽度 | 字面量 img() 31 处全显式数字宽；运行时 132 个 `<img>` 实测宽==规格宽 | 超差 0 | 超差 0 |
| 门禁2 ③ 引用↔资产夹 | 静态字面量+运行时 src ↔ assets/d2d | 孤儿 0 / 缺失 0（70↔70） | 同 |
| 门禁2 ④ 资产夹↔EXP | 双向 diff | 0 / 0 | 同 |
| 门禁3 容器四边 | edge2 剖面互相关位移 ≤2px（起伏<12 记 SKIP） | 648 边：OK 555 / SKIP 93 / 待查 0 | 140 边：OK 97 / SKIP 43 / 待查 0 |
| 验收预筛 diff | mean<4 = LOW | 整页 1.231；11 模块全 LOW | 整页 1.361；3 模块全 LOW |

逐模块 diff（mean，1x 等宽）：side .462 / top 1.526 / hero 2.117 / res 2.421 / plan 1.582 / courses 1.584 / tasks .720 / chat 1.120 / study 1.989 / nodes 1.871 / feed 1.507；cside .833 / ctop 1.417 / stage 1.628。
并排图 `_d2d/crop/sbs-*.png` 全部逐张人工查看，结构/文案/间距/尺寸一致。

**残差归因（穷举+证伪）**：hero/stage 的 nonzero 偏高（59.4% / 39.8%）但 mean 仅 2.117 / 1.628。逐点采样 4 行×5 列渐变场，Δ 全 ≤6；Δ≤6 像素占 95.0% / 94.4%，Δ>12 仅 3.8% / 3.5% 且集中在字形边缘（p99=171/115）。→ 残差来源=8bit 渐变插值舍入 + 字形抗锯齿光栅器差异，**非布局/配色缺陷**；布局侧由 verify2 全量墨迹对齐独立证伪。

**单文件一致性**：`湖职一鹭同行_PC汇报优化版_单文件.html` 与开发版逐像素比对——首页 mean 0.000（nonzero 0.003%）、学伴页 IDENTICAL；两页 `<img>` 全为 data URI（99 / 33），破图 0，控制台错误 0。

## 9. 降级 / 偏离 / 异常自报

1. **壳节点读错母版（已修）**：顶栏原读 COMPONENT 19:2893（图标「线性/消息」），页面实例 19:2897 实为「线性/铃铛」。并排 5× 放大发现后改切图，top diff 1.834→1.526。侧栏母版 19:2832 与实例 19:2833 已逐行 diff，仅高度/位置不同、内容一致。
2. **文字双层叠印（已修）**：见 §0 合成方式修正。修后 home 整页 1.598→1.231。
3. **字体渲染偏重（已修）**：macOS Chrome 默认 stem darkening 比 Figma 光栅器重约 13%（400/500 皆偏重，非字重映射问题）。`#d2dApp` 加 `-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale` 后墨量比 1.129→1.008。属**渲染器对齐**，非设计偏离。
4. **胶囊文案前导空格（已修）**：3 条胶囊 DOM 多出树中不存在的前导空格，`white-space:pre` 下左缘差 −3px；删除后 32/32 OK。
5. **crop.py 新增子命令**：`verify2`（紧裁 ±4x/±3y + 自适应墨迹阈值 + 墨迹对墨迹）替代 `verify` 的固定色容差 72 与 ±100/±80 搜索窗（密集排版会把邻行并入同一 band）；`edge2`（剖面互相关位移）替代 `edge` 的固定阈值（对 #F7F0DF 低对比描边无效）。按冻结协议「新教训只以代码/产物形式落地」执行。
6. **verify.py 大小写陷阱（已修）**：macOS 文件系统大小写不敏感，整页图 `R-chat.png` 会覆盖模块图 `r-chat.png`；整页前缀改 `full-r-/full-h-`。
7. **平铺贴图不按 ÷2**：texture-page / texture-side 源为 1x 导出（260×260），CSS 按树 tile 周期铺（page 260 / side 238），非铁律2 的 ÷2 显示宽；由 side 模块全高 1811px diff 0.462 佐证周期正确。
8. **舞台背景 top:-17**：见 §4 背景仲裁，参照像素裁定，非目测。
9. **截图 harness**：`capture=1` 固定 body 高度、`static=1` 冻结入场/动效，仅用于验收截图，不影响正常浏览。
10. **MCP 截图经 temp 中转**：playwright MCP 只允许写 `.playwright-mcp` 目录，产物 cp 回 `_d2d/shot`。
11. **轮次预算超支**：读参约 18 轮（>10）、验收对比与缺陷修复复测合计超出基准 ≈47 轮。原因：设计稿当日多次更新需重取树、模块 20+、fills 透明度需批查、三个渲染保真度缺陷需量化取证+全量复测。自报。
12. 其余条款无降级。

## 10. 成长档案 34:3602 + 壳贯穿全部二级页（12-01 第二轮）

设计链接 `node-id=34-3602`。诉求四条：侧栏固定不随滚轮滚动、壳参数贯穿全部二级页、通用 token 迁移、成长档案 1:1。

### 10.1 树参数来源与坐标口径（本轮最大教训）

- `_d2d/dump_arch.py` 的 bbox **一律以「查询节点」为原点归零，不是父相对**（`bb.x - bb0.x`）。
  故 `full-arch-col1.txt` 全部是 col1（34:3817）绝对坐标，与嵌套深度无关；
  放进子容器时必须减掉该容器在同一 dump 里的 y。雷达区容器 34:3828 的 y=50，
  首拼误当成容器相对坐标 → orbit / 双虚线椭圆 / 9 气泡整体下移 50px。
  修正后整页 `total>24` 由 71032 降到 20684（≈1.1%）。
- 页面坐标换算链：`.d2d-scroll`(left 244 / top 12) → `.d2d-body`(left 24 / top 75) → **页面原点 (268, 87)**；
  内卡 R(236,0)、C1(20,20) → 页面 (524,107)、C2(960,20) → 页面 (1464,107)。
- 左卡设置按钮 34:3812 真值 x=173（assist 右缘 161 + gap 12），首拼写 157，已修。

### 10.2 壳与视口自适应

- `buildShell(page)` 单一壳源：侧栏 232 满高固定、顶栏 64 固定，`.d2d-body` 是唯一滚动容器。
  学生端六页（today / path / career / res / archive / chat）全部走同一壳，`META` 只换标题与副标。
- `LH = H − 115`；档案左卡与内卡恒等于 LH → 菜单永不滚动；中列不足时才内滚，右列恒内滚 + 自制 `sbar`。
- 旧原型三页物理搬迁：`restorePage()` 先把 `#page` 抢回 `#app .mainwrap`，再 `mountLegacy()` 移入 `.d2d-legacy`；
  `left:-24 / top:-12 / width:1664` 抵消 `#page` 自身 padding，内容宽 1616 == body 宽，零布局损伤。
- **视口媒体查询必须与缩放画布解耦**：舞台是 1920 定宽等比缩放，`@media (max-width:1280/980/1500/1360)`
  按视口匹配会把搬进来的旧内容压成单列。已把 app.css 全部 media 块的选择器加 `#app ` 前缀
  （`#page` 搬出 #app 后即不再命中），旧壳（教师/教务）响应式不受影响。
- 旧原型按 `100vh` 算高的块改用舞台高：`--d2dH` 由 `setH()` 写到 `.d2d-legacy`，
  `.joblist` / `.xl-stage` 改 `calc(var(--d2dH) - 250/132px)`。
- 旧原型内滚区滚动条迁到舞台语言（6px / 轨 `rgba(12,31,26,.07)` / 拇指 `#B7C6B8` / hover `#8FA891`）。

### 10.3 缺态切图与合成色

- 左卡导航只有 `arch-nav1-on` 是白色切图，2–6 是暗绿切图；缺的那一态用同一张图做 `mask-image` + 目标色填充，
  几何与描边宽度零损伤。暗绿 = strokes 渐变 `#009A44→#004D22` / `#1D7A5B→#0F3D2E` 按 §0 合成式现算。
- AI 条填充角向与描边角向不同：`--fa` 177.8003 / 175.1745 / 175.8154deg，`--sa` 173.5812 / 166.1120 / 167.9052deg，分开写。

### 10.4 capture harness 本轮加固

- `cap` 类改为在 `render()` 装配前挂上（旧原型内滚区放开规则依赖它，否则舞台高按未放开的内容算）。
- 舞台高按旧内容自然高反推：`H = ceil(host.height) + 103`（legacy 顶补偿 −12）。
- `capFitLists()`：岗位列表按「与左列底对齐 + 整卡边界」收口，既不截半张卡也不留大片空白；运行时不动。
- `capRefit()`：图片/字体异步撑高（资源中心封面卡）在 rAF×2 / `fonts.ready` / `load` / `img.load` 各补量一次，
  补量后必须重跑 `fit()`（`.d2d-wrap` 高度由 fit 写，漏掉会让整页截图按旧高裁切）。

### 10.5 三门与验收

| 项 | 结果 |
|---|---|
| 门禁1 尺寸对账 | 档案 37/37 OK；左卡 61 行 / col1 177 行 / col2 240 行逐条人工对账 |
| 门禁2 视觉差 | `archdiff.py` `total>24` 71032 → 20684 → **13940**（1× 直采，见 §10.6） |
| 门禁3 并排 | `crop/az0..az7.png` 逐张目视：热点全为字形抗锯齿级差异，几何/颜色/字重/图标一致 |
| 六页 capture | today / path / career / res / archive / chat 整页截图无裁切、壳参数一致 |
| 运行时 | 1440×900 与 1280×800：六页 `docH == innerHeight`（无页面级滚动），侧栏/顶栏/学期卡 rect 滚动前后完全不变 |
| 交互 smoke | 六页互切、气泡/上一维/下一维/学年/页签/详情/设置/助手、首页 16 个 act、学伴 6 个 act、身份下拉近右缘对齐、抽屉 z215 盖舞台、教务↔学生↔教师往返、退出→登录→学生 全部通过，控制台 0 消息 |
| 单文件 | 重打包 18658KB，107 资产全 data URI，六页破图 0，8 档字体 loaded，控制台 0 消息 |

### 10.6 字体子集必须跟着文案走（本轮最后一个真实缺陷）

- **症状**：成长档案中列「特征标签：科研能力突出 / 受到师生欢迎」里的 **受 / 征 / 研** 三字不在 8 个 woff2 的 cmap 里，
  浏览器静默回退 PingFang SC，字形与 Figma 不一致；页面不报错、截图目视也难发现。
- **根因**：`_subset_fonts.py` 从源文件全量取字生成 `_tmp_fonts/chars.txt`，但该字表是**档案页文案写入之前**跑的（1380 字），
  之后新增文案没有重跑子集。子集脚本本身没问题，问题是**执行时机**。
- **检出手段（新增 `_d2d/fontcheck.py`，可复跑）**：剥掉 JS/CSS/HTML 注释后取 CJK 用字（899 字，是真实渲染文案的超集），
  与每个 woff2 的 `getBestCmap()` 求差，输出「八档共同缺字」并定位到文件。
  直接拿全量源码比会被注释用字淹没（首轮 49 个「缺字」里 46 个只存在于注释），**必须先剥注释再判**。
- **修法**：重跑 `_subset_fonts.py` + `_subset_serif.py`（1444 字），八档缺字归零；
  运行时用 `document.fonts.check('400 12px "Alibaba PuHuiTi 3.0"', '科研能力突出受到师生欢迎特征标签')` 复核为 `true`。
- **铁律补充**：任何新增/改动中文文案 → 重跑子集 → `fontcheck.py` 归零 → 重打包，三步缺一不可。
- **补字后复测**：`archdiff.py` `total>24` = **13940**（本轮改 1× 直采，去掉 2×→1× 重采样模糊，优于前值 20684，无回归）；
  单文件六页互切 `on` 正确、侧栏恒 232×968、顶栏恒 268/28/1616/44、`docH == innerHeight`、
  `.d2d-body` 滚 600px 后侧栏/顶栏/激活项/学期卡 rect 完全不变、破图 0、控制台 0 消息。

## 11. 下滑状态 40:8696（12-02 第三轮）

### 11.1 画板读参（`figma.py tree 40:8696` + `_d2d/dump_arch.py`）

| 节点 | 参数 | 落地 |
|---|---|---|
| `40:8699` Main Content:scroll-content | 1664×1056，r30，`clipsContent:true` | `.d2d-scroll` 不变；滚动容器改为铺满它 |
| `40:9531` 顶栏带 | 1664×77；fill `linear-gradient(180deg,#F5F3EA a1@0 → a1@0.5048 → a0.5@1)`；effect `BACKGROUND_BLUR r60`；stroke 仅 bottom 1px `#FFFFFF a0.5` INSIDE | `.d2d-topband`（`border-bottom` 复刻单边描边） |
| `40:8700` Page Header | 1616×44 @24/16，`BACKGROUND_BLUR r16` | `.d2d-top` 补 `backdrop-filter:blur(16px)` |
| `40:8701` 滚动容器 | y=77、pad 24；两列 y 为负（左 −281.5 / 右 −240.5） | 内容滚到带下方并被磨砂淡出；两列偏移差 41px 属画板摆法 |

### 11.2 结构改造（唯一壳源 `buildShell`）

```
.d2d-scroll (1664×H−24, r30, overflow:hidden)
├─ .d2d-body   ← 唯一滚动容器：left0/top0/1664/h=H−24，原生条隐藏
│  └─ .d2d-bodyin  ← position:relative; width:1616; margin:75px 24px 16px（承接旧内容原点）
│     └─ 各页内容（绝对坐标一行未改）
├─ .d2d-topband ← 77px 磨砂带，pointer-events:none，opacity 0→1
└─ .d2d-top     ← 顶栏 44px，恒在带之上
```

- `SH` 增 `scr`（滚动容器）与 `band`；`setH` 写 `SH.scr.style.height=(H−24)`（CAP 时留空由内容撑高）。
- 自制滚动条 `sbar(scr, scroll, 1646, 77, H−117)`。
- `scr` 的 `scroll` 监听：`scroll.classList.toggle('scrolled', scr.scrollTop>0)`。
- `buildArchive` 的 `nofx`（禁页面级滚动）改挂 `S.scr`；`render` 末尾重置 `S.scr.scrollTop=0` 并移除 `scrolled`。

### 11.3 关键取舍：为什么带做成「静止透明 / 滚动淡入」

画板是**下滑态**截图，带是不透明的。若静止态也铺这层带，首页 hero 顶部 2px 会被奶油纱罩住，
静止态门禁反而变差。故按状态分离：静止 `opacity:0`（与首页 13:6505 逐像素一致），
`scrollTop>0` 淡入到 1（复刻画板磨砂淡出）。实测首页静止整页 `mean` **1.195**（前值 1.231，无回归）。

### 11.4 坐标陷阱（已规避）

把 `.d2d-body` 直接改成铺满卡片 + `padding:75px 24px` 会让**绝对定位子元素以 padding box 为原点**，
全体上移 −24/−75。必须用内层 `.d2d-bodyin` 以 `margin` 承接原点，
这样六页（含 legacy 的 `left:-24/top:-12` 补偿）几何零变化。

### 11.5 验收

| 项 | 结果 |
|---|---|
| 对画板 | 参照 `_d2d/ref/ref-40-8696.png`；滚 356px 后 hero `y=−269`（画板 −269.5）；带区像素差 **1116/128128 ≈ 0.87%**；`crop/sbs-band.png` 目视一致 |
| 单文件对画板 | `_d2d/shot/single-scroll.png`（1920×1080 真视口，滚 356）：带区 **1134/128128 ≈ 0.89%**；侧栏区 0.91%、左列 3.52%（字形抗锯齿级）、右列 13.62%（画板两列偏移差 41px 所致，见 §11.1） |
| 静止态 | 首页整页 `mean` **1.195**；档案 `total>24` **13940**（1× 直采） |
| 三档 × 六页 | 1920×1080 / 1440×900 / 1280×800：`docH==innerHeight`、`docW==innerWidth`；滚动前后侧栏/顶栏 rect 完全不变 |
| 带状态 | today/path/career/res 滚后 `opacity=1`；archive/chat 无页面级滚动（恒 0），档案右列内滚 300px 正常 |
| 窄视口 | 1280：`.career-grid` 仍 `1260px 340px`、`.res-grid` 仍三列 |
| 交互 | 资源筛选（AI 工具→3 卡）、资源抽屉 z215/遮罩 210/舞台 150、铃铛弹窗 z220、学生↔教务往返回首页且滚动归零 |
| 单文件 | 18659KB，六页互切 + 滚动淡入 + 内滚 + 抽屉 + 身份往返全通过，破图 0，8 档字体 loaded，`fontcheck.py` 缺字 0，**控制台 0 消息** |

### 11.6 工具备忘（本轮踩到）

- chrome-devtools `take_screenshot.filePath` 与 playwright `browser_take_screenshot.filename` 都会做 workspace-root 校验并可能拒绝；
  可靠做法：playwright **不传 filename**（产物落 `.playwright-mcp/`）再 `cp` 回 `_d2d/shot/`。
- 并排图用**上下堆叠**（`out=(W, h*2+gap)`）比左右拼接更稳，左右拼接容易把参照图裁掉。
- 老壳身份菜单：触发器 `#avaBtn`，切换项 `#drop [data-switch="admin|mentor|student"]`（**不是** `data-role`）；
  d2d 壳导航是 `[data-nav]`（**不是** `[data-page]`）。

### 11.7 二级页品牌标记：手写 SVG 偏离与切图回收（12-02 答疑轮）

- **症状**：首页 `secHead` 用设计师切图 `assets/d2d/section-icon.png`（20×20），而 path/career/res 三页标题前是
  `app.css:1092` `.phead h3::before` 的**手写内联 SVG**（18×18）：三块三色 `#2E9E5B/#3DBE6E/#B9E6C9`、左上块 rx=0、
  L 形排布；切图实为两实块同色 `#29AA62` + 浅块 `#A3DBBC`、阶梯错位、三块全圆角。**六页标记不是同一枚图形**。
- **根因**：v9/v10 把旧原型三页搬进 d2d 壳时，旧 DOM 的 `.phead h3` 没有图片插槽，为不改旧构建函数用 `::before`
  手写 SVG「模仿」品牌标记——捷径违反「切图优先」纪律。首页因按树 19:2170 重建而拿到真切图。
- **修法（用户勾选 A）**：`d2d.css` 作用域覆盖（ specificity 高于 app.css，且 d2d.css 后加载）：
  `.d2d-legacy .phead h3{gap:8px}`；`.d2d-legacy .phead h3::before{align-self:flex-start;margin-top:8px;width:20px;height:20px;background:url("assets/d2d/section-icon.png") no-repeat center/contain}`。
  `margin-top:8 = round((35.2−20)/2)` 把标记钉整像素（flex 居中会落 y+7.6 的半像素，产生重采样边缘差）。
  作用域限 `.d2d-legacy` → 教师/教务旧壳不受影响；`_build_single.py:44` 已内联 d2d.css 的 `assets/d2d/*.png`，零打包改动。
- **验收**：首页标记 (292,242) 与 res 标记 (293,120) 的 20×20 区域差 **mean 0.067 / max 1 / >24 = 0**（开发版与单文件双跑）；
  对切图 alpha 合成底 `#FFFDF7` 后 mean 2.48 / max 21（浏览器 40→20 下采样抗锯齿，首页同值 2.50）；
  `crop/sbs-mark.png` 三联目视同形；六页 smoke / 滚动淡入 / 壳稳定 / 破图 0 / 控制台 0 消息；单文件 18660KB。
- **教训**：搬旧壳时「没有插槽」不是自绘的理由——要么补插槽插切图，要么用作用域 CSS 引切图；
  任何「模仿品牌图形」的手写 SVG/CSS 都算偏离，须在设计对账时按资产逐枚核（取色 + bbox + 圆角 + 尺寸 + gap）。

## 12. v12 三年路径图重设计（12-02 我方对照版，设计师并行出稿）

- **背景**：用户明确「你先出一版设计…把线上改一版新的效果出来，然后我们相互对照」——属 imperative 执行许可（862f6b2f），但**最终落地仍以设计师稿为准**；本轮产物是我方对照版，不是终稿。
- **旧图诊断（代码证据 app.js 旧 buildTrail）**：主脊线 `stroke-opacity:.4 + dash 7 7` 与图例「规定=实线」语义相反；自主发展仅 3/4/5 节点上方金 pill + 菱形、无线；节点仅 `n===1` 实心、其余同款空心（数据有 cur/fork 却不用）；STATIONS y 交替 + 课程 pill 竖排 `k*21` → 底边参差；SVG text 9.5/10/11px；buildTrail 返回纯静态字符串、地图零交互；pill 宽 `字数*10+14` 硬算。
- **新结构**：`app.js` `TR_*` 常量坐标空间 1576×620；`buildTrail()` 只画 SVG 底层（学年底纹/远景/脊线/已走段/节点尺/支线/节点/旗/太湖/西塞山），HTML 层 `trCards()`（六站牌卡 grid）+ `trClusters()`（金 pill 簇，left 用百分比）+ `.t2-job` 徽标 + `#t2Pop` 巡览浮层。SVG `preserveAspectRatio="none"`、容器 `width:100%;min-width:1400px` → 列心在任意宽下与 grid 对齐（实测误差 0）。
- **坑1**：旧规则 `.map-wrap svg{min-width:1080px}` 会命中卡内图标 SVG（fork/job/pop 的 icon）→ scrollHeight 1285 假溢出。收窄为 `.map-wrap>svg` 解决。**教训：容器级 svg 选择器必须限定直接子级，否则内联图标被放大。**
- **坑2**：毕业旗 x1558+30 超出 1576 坐标空间 → map-wrap 出现 10px 横溢（#page 竖滚占 10px 使容器实为 1566）。改 END/旗/水线 x1540 + 容器响应式后归零。**教训：固定坐标空间要把装饰笔画宽度算进边界。**
- **坑3**：太湖水线原曲线穿过站牌卡背后被遮 → 改走卡 5/6 间 17px 缝隙垂直下行（`L1318 500` 后再弯入湖），视觉连续。
- **12 节点语义**：NODES 是「当前学年」引擎（8 月报到前→6 月毕业季只覆盖一学年），故金点尺只落在学年一段，不跨三年铺——避免假装时间轴。
- **巡览**：`tour{on,i,t,cum,raf}`；3.2s/站自动推进，`trWalkD(i)` 重设 `#t2Walk/#t2Flow` 的 d；浮层 left 用百分比 + .45s 过渡；累计学分 rAF 450ms 计数；←/→/Esc 走全局 keydown（tour 优先于 Escape 关弹窗）；`go()`/`setJob()` 自动 `tourStop()` 还原。**教训：自动播放类状态必须在路由与数据重排入口统一停止，否则浮层挂到新页。**
- **验收**：三档视口六页 docH==innerH、地图零横溢、六卡零溢出、对齐 0；巡览/键盘/停止/换岗位 j1→j3→j1 全通过；节点/卡片下钻、n7 来信、hover 双向联动正确；破图 0、控制台 0；字体 1469 字八档缺字 0；单文件 18721KB 离线同跑全绿。截图 `_d2d/shot/v12-*.png`。

## 13. v12.1 还原三步首次引导弹窗（12-02，每次刷新必现）

- **诉求**：用户「首次进入的三步引导弹窗没了，还原它，做到每次刷新都出现」——imperative 执行许可。
- **根因（弹窗本体一直在，被启动门槛挡掉）**：`openWizard`/`renderWizard`（三步：认识小鹭/选个方向/看看路径）从未删除。两处门槛：① `init()` 的 d2d 分支 `S.wizard = true` 强制置真 → 线上学生壳永不弹；② `S.wizard` 持久化 localStorage，完成过就走 `if (!S.wizard)` 不再弹。
- **修复（只动 init()）**：删 d2d 分支的 `S.wizard = true`；学生启动改无条件 `setTimeout(openWizard, 400)`，不看历史标记。`openWizard` 自身重置 `wz={step:1,job:null}`。**关键结构事实**：`go()` 对 `S.role==='student'` 恒走 `D2D.render`（与 `?d2d=1` 无关），故 `init()` 是学生端唯一刷新入口，一处改即全覆盖；`?d2d=1` 仅负责免登录直进。
- **层级**：弹窗 mask 沿用 `body.d2d-on #modalRoot .mask{z-index:220}`（d2d.css 既有），盖舞台 150 之上；`#modalRoot` 在 body 级（index.html 46 行），不在 `.d2d-legacy` 内，故不受舞台 transform 缩放影响、fixed 相对视口。
- **不劫持导航**：完成 `data-wdone` 才 `go('path')`+toast；X/遮罩 `data-mclose` 只 `closeModal()`，深链 `?page=career` 关闭后仍停 career。`enterRole` 学生分支保留 `if(!S.wizard)`（登录/切角色口径，非刷新），侧栏「重走首次引导」照旧。
- **验收**：已完成态加载必现且重置 step1；三步全通（选 j2→step3 注入岗位名→完成落 path、S.job=j2、toast）；刷新再现；深链覆盖+关闭不劫持；清 storage 登录选学生必现；单文件刷新必现、egret data URI、破图 0；开发版+单文件控制台 0。无新增渲染文案（仅注释）→ 字体子集无需重跑。单文件 18721KB。截图 `_d2d/shot/v12.1-wizard-*.png`。
- **教训**：演示/汇报类「首次引导」若被持久化标记或壳启动默认值挡掉，会静默消失；要「每次刷新必现」应在唯一启动入口无条件触发，而非依赖可被历史状态污染的布尔标记。

## 14. v12.2 三步引导弹窗新稿 1:1（12-02，Figma 38:8546 / 44:3367 / 44:4837）

- **诉求**：设计师重画三步弹窗，逐稿 1:1 替换旧实现；新壳 880×660 @(520,210)（wz2 画板 1920×968、modal y154 → 对比整图 dy=56，内部相对几何与 wz1/wz3 一致）。
- **资产**：32 张 wz-* 切图 @2x（含第三步 8 张：wz-n3-on 44:5239、wz-s1-on 44:5650、wz-s2..s6-off 44:5657/5664/5671/5678/5685、wz-spark 44:5839；以及 on 条 wz-bar-on 44:3550）。六层卡底（金 + 白 .95 + 黑 .01 + 三径向）沿用 SVD 椭圆换算（`_d2d/wz_fit.py radial_css`），t-path 三层参数独立量取。
- **坑1（渐变 handle 归一化）**：`gradientHandlePositions` 的 x 乘节点宽、y 乘节点高；265×10 细条上「看似水平」的 handle 实为对角渐变（225.6deg），手写三层 CSS 拟合端点仍差 24–32。**终解：直接切图该矩形节点**（fills 含白 .2 已 baked），CSS 只留 `background-size:100% 100%`。教训：细长节点的多层渐变不要手拟合，切图成本远低于像素收敛成本。
- **坑2（INNER_SHADOW paint order）**：Figma 内阴影绘于**所有子层之上**；CSS 父级 `box-shadow:inset` 绘于子元素背景**之下** → on 条边缘/顶底增亮全丢（实测等于裸切图）。改 `.wz2-st.on::after{position:absolute;inset:0;box-shadow:inset 0 0 16px rgba(255,255,255,.5)}` 覆层后 21 点网格 worst d6。教训：Figma 效果层级与 CSS paint order 不一致时，用覆层伪元素对齐顺序。
- **坑3（tint 冲淡墨色）**：`.wz2-tint` 绝对定位光晕层 paint order 高于静态文字 → 900 标题实测 #2F432E/#3D4827（ref #19271A/#19281B），且深像素数偏少；hero 文字因 `.hb` 本身 absolute 幸免。修：`.wz2-intro .ir,.wz2-intro .pt,.wz2-intro p{position:relative}`。教训：卡底光晕覆层与文字同容器时，文字必须 positioned；墨色异常先查 paint order 再查字体。
- **坑4（截图时机假象）**：font-display:swap 下未等 `document.fonts.ready` 就截图，回退字形会让墨色/笔画统计假性偏细，一度误判为子集缺字（实际 fontcheck MISS 0、woff2 渲染比 700 更粗）。教训：字体相关像素取证前必须 await fonts.ready + 短 settle。
- **验收**：几何全中；墨色 d≤4；bar worst d6；整幅 mean 2.7–2.8、>16 占 3.7–4.2%（文字抗锯齿/emoji）；交互闭环全过（刷新必现/X/跳过/回退/j2 注入/完成 path+toast/探索 chat+toast/重走 handler）；1440/1280 居中无裁切；fontcheck 八档 0；单文件 17407KB 离线全绿、控制台 0。截图 `_d2d/shot/v12.2-*.png`、并排 `cmp-wz1/2/3.png`。
- **既有缺口（记录不修）**：学生端 D2D 壳隐藏旧壳 → 侧栏「重走首次引导」不可见（Figma 侧栏无此控件）；刷新必现口径已覆盖演示需求。

## 15. v12.3 弹窗四项修正 + 加载中间页（12-02，Figma 38:8546 / 44:3367 / 41:11203）

- **诉求**：step1 底栏去「上一步」；step2 岗位卡两态按新稿 + 默认选中最高分 + 降序 + 点选不重跑入场动效；三步完成后先跑加载中间页（奔跑 GIF + 进度条，≥2s）再落 path。
- **实现要点**：`wzJobs()` 降序；`wnext` 进 step2 空选置首项；`data-wjob` 只 `classList.toggle('on')`（不重渲染 → `.wz-swap` 同节点、动画 currentTime 延续）；`wdone` → `startPathLoad()` 挂 `#pload` 覆层，rAF `p=t/2000` 保底 2s，淡出 .24s 后 `go('path')`。GIF 源 = 工作区 `切图/跑步.gif`（Figma 节点 41:11203 内的 image 填充实为静态帧，动态源须另取），重编码 480×480 → `assets/d2d/wz-run.gif`（2.9MB，单文件 data URI 后仍可动，帧间截图差异验证）。
- **坑1（ref/impl 尺度不对称制造假字重差）**：ref 导出 @2x 而 impl 截 @1x 时，LANCZOS 缩 ref 到 1x 会系统压细笔画，墨量差被放大（一度误判 +49%）。CDP `Emulation.setDeviceMetricsOverride(deviceScaleFactor:2)` 会被 Playwright 截图管线重置（仍 1920×1080）；`Page.captureScreenshot` 在 `browser_run_code_unsafe` 的 VM 里无法落盘（无 require/fs、动态 import 报 ERR_VM_DYNAMIC_IMPORT_CALLBACK_MISSING）。**终解：`page.context().browser().newContext({viewport:1920×1080, deviceScaleFactor:2})` 新 context 跑全流程** → 真 3840×2160，与 ref 同尺度零重采样对稿（`_d2d/cmp3b.py`）。新 context localStorage 全新 → 弹窗必现，顺带覆盖启动口径。
- **坑2（scoop 勾被 stacking 盖住）**：`.jb{position:relative;z-index:1;不透明渐变底}` 会盖住无 z-index 的 `.ck`（scoop）与 `.jp`（裸 bust）→ 选中卡绿勾整块不渲染（区域全为卡底色）。`.ck` 加 `z-index:2` 解决。**但 `.jp` 不能提 z2**：见坑3。教训：不透明覆层 + 无 z-index 兄弟 = 静默消失；查「资产正确但不显示」先查 paint order。
- **坑3（bust 渐隐属覆层而非图片）**：把 `.jp` 提到 z2 后选中卡露出全身躯干压住标题/meta。实测 ref 列剖面 y90 diff294 → y95 185 → y100 57 → y105 0，且 Figma 节点渲染导出与旧切图 meandiff 0.00 → 稿里的渐隐是 `.jb` 覆层渐变在 y88–103 截断造成的，图片自带渐隐在更下方（y100–140）。正解：`.jp` 留在 `.jb` 之下，`.jb` 两态渐变 stop 校准 `0% / 11% 透明 → 20% 实色`。教训：切图「看起来带渐隐」不等于渐隐在资产里；先量 ref 剖面再决定改资产还是改覆层。
- **坑4（Figma PuHuiTi 字重映射偏移）**：同尺度墨量 AB（DOM 临时改 font-weight 后重截）：稿 spec 700 的标题渲染落在 CSS 500(4487) 与 600(4915) 之间、ref 4632；平移对齐残差 700→30.1 / 600→24.0 / 500→25.9 → 取 **600**。wz1 的 900 标题 impl 墨量 +19%（同向偏重），500 标签 +4%（正常）。结论：Figma 对 PuHuiTi 3.0 的 700/900 渲染比 CSS 标准映射轻约一档，400/500 正常。岗位卡标题按像素校准 600；900 族为全局历史问题本轮不扩散。
- **坑5（meta 两态色靠实测不靠推导）**：默认态 meta 文字+图标众数色 (101,115,103)=#657367 绿灰（此前推导 #7E7660 错），选中态 (127,117,92)=#7F755C。单 img 无法换色 → 每行双 img（`.md` 绿灰 `-g` 资产 / `.ms` 金灰基色）按态 display 切换（display:none 不占 flex gap）；图标 PNG 保 alpha 重着色生成两套。
- **坑6（默认卡对比对象）**：ref 44:3367 右模态的卡1 是**默认态 job1(107)**，不是 job2；拿 impl 选中态卡2(95) 去比会因文本不同产生 mean≈30 的假残差。默认卡须取 impl「sel2 截图里的卡1」。
- **验收**：同尺度 @2x 六组 mean：wz1 6.67 / wz2 整幅 13.38 / sel2 卡 20.43 / sel3 卡 16.72 / 默认卡 29.13（含 1px 亚像素偏移，平移对齐后 11.15）/ 加载页掩 GIF+百分比 0.09。色值全同（meta 两态、标题 #19281F、scoop 绿 41,170,98）；标题墨量 +7%。交互：step1 底栏仅下一步、默认 j1·107 降序、sameNode=true/animTime=300、ck disp=block、backKeep、step3 注入、gifAnim=true、loadMs 2419–2762、afterPage=path、errs=0。单文件 21373KB，file:// 离线复跑全绿（GIF data URI 动、破图 0）。截图 `_d2d/shot/v12.3b-*.png`、并排 `cmp3b-*.png`、`zoom-ck.png`。
- **残余（记录不修）**：三卡 flex 分数宽 → 每卡内容 0–1px 亚像素偏移（最佳对齐 dx/dy 逐卡 0–2@2x 不等）；对齐后残差为 AA/字重级。

## 16. v12.4 弹窗恒居视口中心 + 矮视口整壳缩放（12-02）

- **诉求**：弹窗居画面显示区域正中心，浏览器高度变化时自适应保持中心。
- **取证先于改**：mask 本就 `fixed inset:0 + flex center`，七档视口实测中心偏差 0 → 「不居中」观感的真因是 `.modal{max-height:calc(100vh - 56px)}` 在 vh<716 时裁掉 660 壳（640 高实测壳高 584、底栏被切、按钮不可达）。教训：用户报「位置不对」先量 rect 中心与裁切，别直接改定位。
- **修复**：`.modal.WZ{max-width:none;max-height:none;flex:none;transform:scale(var(--wzs,1));transform-origin:center center}`；`fitWizard()` = min(1,(vw−56)/880,(vh−56)/660)，openWizard 末尾 + resize 监听。**坑**：通用 `@keyframes pop` 的 `to{transform:scale(1) translateY(0)}` 带 `both` fill 会永久覆盖元素 transform → 缩放变量失效；为 WZ 单写 `wzpop`（from scale(calc(var(--wzs)*.96)) → to scale(var(--wzs))）。flex 居中下 item 大于容器时 center 对齐双向等量溢出 → 未缩放盒中心仍=视口中心，再绕中心缩放即恒居中。
- **验收**：八档视口 dxC/dyC 全 0、footIn 全 true；1280×640 全流程（s=.8848）+ 加载中 resize 覆层自适应；@2x 对稿四组数值与 v12.3 逐位相同（s=1 无像素回归）；单文件 21374KB 离线矮视口全流程 errs=0。截图 `v12.4-short-*.png`、`v12.4b-*.png`。

## 17. v12.5 弹窗缩放同口径 + 奔跑动画预载 + 渐变/外描边按 Figma 原参纠正（12-02）

- **诉求**：弹窗缩放与正文舞台同口径；奔跑 GIF 弹窗期后台预载、落加载页即播；选中卡躯干渐隐参数不对；默认卡描边应为外部。
- **缩放同口径**：`fitWizard()` = `min(1, (#d2dApp.on .d2d-wrap.clientWidth || innerWidth)/1920, (innerHeight-56)/660)`，与 `d2d-pages.js fit()` 同源；高度项仅极端矮窗兜底。六档实测 `--wzs` 与舞台 scale 逐位相等、中心偏差 0。**坑**：`#d2dApp` 未 `.on` 时 `display:none` → `clientWidth=0`，直接取会把弹窗缩到 0，必须回落 innerWidth。
- **坑1（裁切原点错位污染渐变校准）**：v12.3 用全页裁切剖面把 `.jb` 渐变定成 `0%/11%/20%`，但 cmp3b 的 impl 裁切原点比卡顶高 16px@1x（32@2x），读出的渐隐区间整体偏低一档。正解三重印证：① MCP `get_figma_data` 44:5481/44:5462 原参 `180deg, rgba(…,0) 0% → rgba(…,1) 10%`；② `locator('.wz2-job.on').screenshot()` 元素级截图（原点=卡顶）+ `getBoundingClientRect` 几何；③ ref 侧用卡相对坐标 `ref[962:962+468, 2560:2560+524]` 同坐标系逐行比。教训：**像素剖面必须先确认裁切原点与目标盒原点的关系**，否则 stop 校准系统性偏移；Figma 原参优先于像素推导。
- **坑2（GIF 重编码静默丢透明）**：早期压缩试验品把透明区烘成**黑底**（对比图右半整块黑），上线即黑方块。任何重编码先验 alpha 直方图（原稿 alpha0=153978/230400，硬边 1bit）。PIL 对 RGBA `quantize(method=MEDIANCUT)` 抛 ValueError，须 FASTOCTREE；保透明的正解是逐帧 RGB MEDIANCUT 到 N-1 色 + 末索引留透明 + `paste(ti, mask=alpha==0)`（C 层，别逐像素 Python 循环）。
- **坑3（Pillow GIF 帧间 delta 的触发条件）**：`disposal=2 + transparency` → 每帧只裁到鸟自身 bbox 但仍全量重绘（480×64×56=2.1MB）；`optimize=True + disposal=1` 才走 delta（未变像素填新透明索引），但**擦除像素必须写底色而非透明**否则拖影 → 烘底色（与 `.pload` 背景 #F5F3EA 同色，视觉等价）；delta 按**索引**比较 → 全片必须共用一张调色板（montage 三帧 quantize 后逐帧 `quantize(palette=…)`），否则同索引异色花屏。
- **坑4（动画 WebP 才是体积/画质最优解）**：480×480×56 帧 q72 method=6 = **884918B**（GIF 同档 2.1MB、保透明 GIF 最小档 0.53MB 但丢帧丢色）。**不要先 resize RGBA**：LANCZOS 造半透明晕边使熵增，400 档反而 1.07MB > 480 档 0.88MB。目视 q72/q60 与原稿在 240 显示尺度不可分辨（`_d2d/shot/webp-cmp.png`）。配套：`wzImg()` 正则与 `_build_single.py` glob/mime/assert 增 webp。
- **坑5（预载取证别摸顶层 let）**：`let wzRunPre` 不在 window 上，`window.wzRunPre` 取不到；用 `performance.getEntriesByType('resource')` 过滤 wz-run 看 responseEnd/duration。预载幂等（init + openWizard 各调一次），挂载时 `pre.complete && pre.naturalWidth` 才 `cloneNode()`，否则新建 img 走缓存。
- **验收**：正常网 responseEnd=71ms、挂载瞬间 complete=true/nw=480、帧间差异=true；弱网 1.5Mbps 弹窗期停留 6s → 资源 24.9s 完成、挂载 31.0s complete=true；单文件 **18571KB** file:// 1280×640 全流程 errs=0（data:image/webp 挂载即播）。@2x 六组：wz1 6.67 / wz2 12.77 / sel2 14.30 / sel3 12.80 / 默认卡 29.73（平移 (-2,-2)@2x 对齐后 10.22）/ load 掩码 0.09；外环剖面 ref/impl 均 2px@2x (245,234,210)；渐隐剖面 y140–180 逐行差 ≤2。脚本 `_d2d/gifopt.py`、`gifopt2.py`、`cmp5.py`；截图 `v12.5b-*`、`cmp5-*`、`v12.5-weak-load.png`、`v12.5-single-*`。

## 18. v13 动效层：入场编排 / 滚动揭示 / 按压反馈 / 弱动效兜底（12-02）

- **诉求与红线**：给已完成页面加合理动效。舞台是 Figma 1:1 汇报稿 → 只允许入场归位 / 瞬时交互 / 滚动揭示三类；不改 DOM、文案、交互逻辑，不引库，不新增无限循环；`render` 后 ≤1s 归位摘类；capture / static / prefers-reduced-motion 三档不启动。
- **结构**：`d2d-pages.js` 模块级 `MO`（开关）+ `rvIO` / `rvT[]`（IO 与计时器句柄）+ `moClean()`（disconnect + clearTimeout + 摘 document 内全部 `.d2d-in/.d2d-rv/.d2d-cas` 与 `--i/--d`）；`render()` 首行与 `hide()` 各调一次——旧原型 `#page` 是**物理搬迁复用节点**，残留类不摘会落到新页节点上。`enterMotion(S,page)` 在 `fit()` 之后量测：today 取 `body>div>*`、chat 取 `.d2d-stg>*`（排除 bg）、archive 取 `body.children`、legacy 取 `.panel/.career-grid>*/.res-grid>*/.grid>*/.trail2-card/.jobcard/.res-card`，`outermost()` 去嵌套后分首屏 / 屏外两路。
- **坑1（浏览器磁盘缓存让改动"看不见"）**：python http.server 走 304，`page.goto` 命中磁盘缓存 → `D2D.render.toString()` 里没有新方法、`resource.transferSize=0`，而 curl 服务端文件是新的。必须在**同一调用内** `newCDPSession` → `Network.enable` + `clearBrowserCache` + `setCacheDisabled(true)` 再 goto；只清缓存不 disable 仍会回填。
- **坑2（揭示态带 transform 会扰动 scrollHeight）**：隐藏态 `translateY(14px)` 使 today `scrollHeight` 1771→1785、改 −12px 又变 1759 → 「滚到底」落点漂移、整页截图错位 12px。**正解：`.d2d-rv` 只动 opacity、零 transform**，位移感交给块内叶卡级联 `.d2d-cas`。修正后六页 sh/st 与基线逐位相同。
- **坑3（首屏判定把部分可见的卡藏起来）**：`fold = sr.top + sr.height*0.94` 会把已露出 6% 的块判成屏外 → 首屏出现空洞。改 `fold = sr.top + sr.height - 1`（任一像素可见即走入场）。
- **坑4（fill-mode 用 backwards 不用 both）**：`both` 会把结束帧 transform 永久锁在元素上（v12.3 `pop` 的教训）→ hover 抬升失效且合成层污染像素。入场一律 `backwards`：延迟期占住起始帧、结束回基础样式；归位后再由 `moSettle` 摘类清变量，双保险。
- **坑5（diff 伪回归要先分离变量）**：chat mean 0.25 / career 0.39 看似回归，实为 ① 等待时长未对齐（基线 700+1400、新跑 700+1500，100ms 足以让 SMIL/dashmove 相位漂移）② 预存无限动画本身抖动。三路对比法定性：(a) base-vs-new、(b) new#1-vs-new#2（抖动基准）、(c) base-vs-static(new)；(a)≈(b) 即零回归。**更稳的做法是 A/B 双端口**：把改动前版本（git 工作副本）另起 8792 服务，同一操作脚本跑两遍逐像素比；路径页截图前统一 `svg.pauseAnimations()+setCurrentTime(0)` 并 `#t2Flow.style.animation='none'` 冻结相位 → mean 0.0001。
- **坑6（描线时长要随长度自适应）**：`#t2Walk` 已走段仅 107px，固定 880ms 观感发滞；`dur=max(380,min(900,len*1.1))`，`#t2Flow` 淡入时刻随 `delay+dur` 联动；`onfinish` + 兜底计时器双清内联 dasharray/dashoffset，恢复连续实线（语义与图例一致）。
- **坑7（reduced-motion 的 CSS 兜底管不到 SMIL）**：`@media (prefers-reduced-motion)` 只能压 CSS 动画/过渡；path/career 的脉冲是 SMIL `<animate>` → 需要在 `enterMotion` 里逐 `svg.pauseAnimations()`（实测 30/30 `animationsPaused()=true`），同时 `.d2d-rv` 强制可见、`MO` 直接不挂 `mo` 类。
- **hover 保像素**：已校准的岗位卡 `.wz2-job:hover` **只加 box-shadow 不动几何**（transform 留给 `:active`），否则 @2x 对稿数值会漂；登录/磁贴等未校准组件才允许 hover 位移。
- **验收**：A/B 六组 mean ≤0.0004、>16 像素 0%，load 掩码后 max=0，path 冻结后 0.0001；@2x 对稿 wz1 6.67 / wz2 12.71 / sel2 14.30 / sel3 12.80 / 默认卡 29.73 / load 0.09（与 v12.5 同档）；1440×900 / 1280×800 / 1280×640 三档 scale 与弹窗中心 old/new 逐位相等、滚到底落点相同、归位后残留类 0；18 次快速换页 errs=0；弱网 2.4Mbps 挂载即播；单文件 **18584KB** file:// 全流程（含回退换步）errs=0。脚本 `_d2d/m6ab.py`、`m6diff.py`；截图 `v13-old-*` / `v13-new-*` / `m6-*`。

## 19. v14 动效层：档案星环 / 学伴 IP / 漂浮胶囊（12-03）

- **诉求与受控例外**：用户点名要这三处「生动活泼」→ v13「不新增无限循环」的红线在此三处开例外，代价是必须建立**可冻结契约**：所有 idle 走 WAAPI 并登记 `moIdle[]`，一次性特效登记 `moFx[]`（`onfinish` 自摘），装饰叠层统一 `.d2d-mofx` + 基准 `opacity:0` + `pointer-events:none`；`moClean()` 换页 cancel 全部 + 移除叠层 + 摘入场类；`window.D2D.moFreeze()` 供验收定格；capture / static / reduced-motion 三档 `MO=false`，动画与叠层**根本不创建**。
- **结构**：`moStage(S,page)` 只加入场类（档案 `.d2d-ringin/.d2d-orbin/.d2d-abubin`，学伴 `.d2d-heroin/.d2d-capin` + `--sx` 方向），1000ms 后摘类再 `moStartIdle`；`enterMotion` 里档案 / 学伴的 `casSel` 要把 `.d2d-abub` / `.d2d-cap` 从通用级联选择器里剔掉，否则两套入场打架。`buildArchive` 的雷达容器加 `.d2d-arad`、三张图加 `.d2d-aorb/.d2d-ring-o/.d2d-ring-i` 供查询；`buildStage` 的 hero 加 `data-act="hero"`。
- **坑1（pause 归零 ≠ 静帧零回归，必须 cancel）**：`moFreeze` 最初用 `a.pause(); a.currentTime=-ph` 把相位归零，几何精测（`m7geo.py`）证明 rect 逐位相同，但 computed transform 留下 `matrix(1,0,0,1,0,0)` 而非 `none` → 元素仍被提升为合成层，文字/描边走另一条光栅化路径，archive mean 0.22 / max 663、chat mean 0.15 / max 139 全是边缘伪差异。**改成 `a.cancel()` 后四页 max=0**。结论：对稿定格要的是「效果彻底消失」，不是「停在第 0 帧」。
- **坑2（无限 idle 让 Playwright 永远点不下去）**：`page.click('.d2d-cap')` 报 `element is not stable` 重试 30s 超时——漂浮动画使 bbox 每帧变化。验收脚本对这三处元素一律 `force=True`（跳过 stability 检查）；真人点击不受影响。
- **坑3（paintBub 覆盖 className 会抹掉入场类）**：`paintBub` 里 `el.className='d2d-abub'+(gold?' on':'')` 是整体覆盖，入场未收口时点球会把 `.d2d-abubin` 抹掉 → 该球瞬间闪现。重绘前先 `classList.contains` 存一份再拼回去。同理涟漪 / 彗星必须挂父容器 `rad`，不能挂气泡内部（innerHTML 会被清空）。
- **坑4（`.mo` hover 特异性压过 `:active`）**：v13 的 `.d2d-abub:active`（0,2,0）压不过 v14 的 `#d2dApp.mo .d2d-abub:hover`（1,3,0）→ 按下无反馈。凡在 `.mo` 下加强了 hover，必须同层补 `.mo ... :active`。
- **坑5（胶囊飞入的位移要除舞台 scale）**：舞台整体 `scale(s)`，`getBoundingClientRect` 给的是屏幕像素，WAAPI 写的是舞台内坐标 → `dx=(inpCx-capCx)/s`，`s=min(1, SH.wrap.clientWidth/1920)`。1280 宽（s=0.667）实测飞行方向与落点仍正确指向输入框。
- **坑6（A/B 截图前指针要挪到中性角）**：`p.mouse.move(2,2)` 固定指针，避免上一轮点击留下的 hover 抬升 / `:has()` 聚焦降透明污染静帧。本轮实测主因是坑1，但这条应作为 A/B 脚本的固定动作。
- **坑7（career 页本身非确定性）**：岗位地图有既有雾带漂移与指针视差，**同一端口连截两张** mean 1.94 / max 678，远大于 A/B 的 0.31 / 7 → 该页残差属固有抖动，不能算回归；判定前先用「同端口自比」量出抖动底噪。
- **环境（本机跑 Playwright 的正确姿势）**：系统 `python3` 与 `~/.local/bin/python3.12` 都没有 playwright 模块，`~/Library/Caches/ms-playwright` 里也没有 chromium。可用命令：`uv run --quiet --with playwright --with pillow --with numpy python 脚本.py`，且必须 `pw.chromium.launch(channel='chrome')` 复用系统 Chrome（`/Applications/Google Chrome.app`）。PIL / numpy 系统 python 已有，纯图像处理可直接 `python3`。
- **验收**：A/B today / archive / chat / res **max=0**、path max=2、career 0.31（底噪 1.94）；档案入场 12 类 / idle 13 条、学伴入场 9 类 / idle 18 条，冻结后 0/0；点球与上一维 / 下一维均出涟漪+彗星且 gold 索引正确；胶囊飞入回弹归位、文本照常填入；8 次快速换页无残留 errs=0；三档视口 idle 数一致、横向溢出 0；reduced / static / capture 三档 mo=false、动画 0、叠层 0；单文件 **18600KB** file:// 全流程 errs=0。脚本 `_d2d/m7probe.py`（功能）、`m7ab.py`（A/B+活帧）、`m7geo.py`（几何精测）、`m7view.py`（视口+飞入落点+底噪）、`m7file.py`（离线）；截图 `v14-*`。

## 20. v14.1：删帽顶掠光 + 发送键两态（12-03）

- **诉求**：① 删掉「帽顶光锥内一道掠光上下扫」；② 选中快捷问题后输入框已联动，但右下角发送键仍是灰色禁用态 —— 有内容就应变主题色、可发送。
- **删掠光**：`moStartIdle` chat 分支移除 cone 叠层与其 `moReg` 循环（−8 行）。学伴 idle **18→17**（IP 1 + 光晕 1 + 光点 7 + 胶囊 8）、`.d2d-mofx` 叠层 **9→8**（光晕 1 + 光点 7）。`grep -c cone d2d-pages.js` = 0。
- **发送键两态**：`buildStage` 由 `box('', 924,108,32,32, inp, 'border-radius:42px;background:#DDDCE5;cursor:pointer')` 改为 `box('d2d-send', 924,108,32,32, inp, 'border-radius:42px')`，颜色/光标全部交给 CSS：`.d2d-send{background:#DDDCE5;cursor:not-allowed;transition:background-color .22s,box-shadow .22s,transform .18s 回弹}`、`.d2d-send.on{background-color:var(--d-green);background-image:linear-gradient(rgba(0,0,0,.12),…);cursor:pointer;box-shadow:0 6px 16px rgba(0,122,61,.3)}`、`.on:hover{scale 1.07}`、`.on:active{scale .94}`。点亮时机在 `fillInput` 末尾（`!on` 才 add + `if(MO) moOne` 弹一下 scale 1→1.14→1 / 340ms），所以点胶囊、点技能等所有走 `fillInput` 的路径都自动同步。空态点击在 `bind` 的 `send` 分支先判 `.on`，未点亮只 toast「先输入问题，或点一条快捷问题」并 `return`（不点头、不假装思考）。换页重建自然回灰空态。
- **切图核对**：`assets/d2d/send16.png`（注意不是 `assets/send16.png`，前缀 `var A='assets/d2d/'`）实测 meanRGB = (255,255,255) 纯白 → 灰底与绿底都成立，不需要为亮态另切一张图。
- **坑8（A/B 基线不能用「已同步的工作副本」）**：v14 推送后 `Huzhou VT College/` 已含 v14，若继续拿它当 8792 的 old 端口，而脚本只对 new 端口调 `moFreeze()`，则「基线」自己也在飘 → archive mean 1.51 / chat mean 4.04 的伪回归。正确做法：`git worktree add --detach "../_v13base" 6fe96a8` 取出真正的历史提交单独起服务（`grep -c moStage` = 0 确认无动效层），跑完 `git worktree remove`。重跑后六页 mean 0.0000 / max ≤4 / >16 = 0%。
- **坑9（读 toast 必须判 `.on`）**：`#d2dToast` 的文本节点常驻 DOM，显隐由 `.on` 类控制。探针若直接读 `textContent`，会把上一次早已隐藏的提示当成本次结果 → 误判「空态点击也触发了思考」。断言前先 `classList.contains('on')`。
- **验收**：`_d2d/m8send.py` —— 空态 bg `rgb(221,220,229)` / `not-allowed`；空点 toast = 引导语且 fx 仍 8（未点头）；点胶囊后 `on=true`、过渡中 `rgb(15,158,79)` → 终值 `rgb(0,154,68)` + 绿投影 / `pointer`；点亮后点发送 toast = 「小鹭正在思考…（演示）」且 fx 9；`moFreeze` 后 0/0；换页回来重置灰空态；errs=[]。A/B 六页 mean 0.0000 / max ≤4 / >16 = 0%；`m7probe` chat idle inf 17 / fx 8、frozen 0/0、churn 17/8、三档兜底 mo=false 0/0；单文件 **18601KB**，`m7file.py` 离线全流程（含发送键空态→点亮→冻结）errs=[]。截图 `v141-send-empty.png` / `v141-send-lit.png` / `v141-send-sbs.png`。

## 21. v15 首页新稿：今日学习运势黄历 + 卡片标题 20px（12-03，Figma 52:6988）

- **诉求**：用户重画了首页（node **52:6988**，整页 1920×1732），新增「今日学习运势」黄历组件，并把首页卡片标题字号改小。本轮只做这两处设计变更 + 全页逐块墨迹校准，其余五页零回归。
- **黄历规格（52:7997，440×278，左列首位）**：`buildAlmanac(L)` → `box('dm bg-g97 d2d-alm',0,0,440,278,L)`。左 **240×278** 名画（`assets/d2d/almanac-paint.png`，480×556@2x，`background-size:cover`），其上 `top:138 h:140` 的 `linear-gradient(180deg,rgba(0,0,0,0) 0%,rgba(0,0,0,.4) 100%)` 压白字：`12/03` (30,39.9) 26/31.2 w900 宋 ls1.04、`星期四` (30,80.1) 24/28.8 w900 宋 ls0.96，两者 `text-shadow:0 4px 12px rgba(0,0,0,.16)`。右 200 栏：`今日学习运势` (260,23.1) 19/22.8 w900 宋 `ghead`；宜牌 (260,65) 20×20 r30 `--d-gold`、忌牌 (260,125) 同尺寸 `--d-yellow`，牌内字 (4,2.8) 12/14.4 w900 宋 wd12 center；宜文 (260,94.2)、忌文 (260,154.4) 均 14/19.6 **w300** wd160 `gbody`（忌文两行 `k:'wrap'`）；分隔线 (260,223.2) 80×1.6 `rgba(105,74,0,.51)`；出处 (260,236) 12/18 w300 `gold`。
- **文字双层真值**：稿面文字是「金色底 + 黑色半透明」两层叠色，不是单色。`T()` 的 `C` 表新增 `ghead:['rgba(255,179,0,.7)','rgba(0,0,0,.7)']`、`gbody:['rgba(255,179,0,.2)','rgba(0,0,0,.7)']`（规格表 `_d2d/v15-almanac-spec.txt`）。
- **坑（描边被图片盖住）**：`.dm` 的 `box-shadow:inset 0 0 0 1px #E5D8B8` 画在自身背景层，名画是子元素会盖住它；Figma 的描边在图片之上 → 另挂 `.d2d-alm::after{inset:0;border-radius:24px;box-shadow:inset 0 0 0 1px #E5D8B8;pointer-events:none}` 补描边，并给 `.d2d-alm{overflow:hidden}` 裁圆角。
- **字重新增 300 档**：黄历正文/出处是普惠体 **300**，原自托管只有 400/500/600/700/900 → `app.css` 补 `@font-face font-weight:300 src:assets/fonts/puhuiti3-300.woff2`，`_subset_fonts.py` 增该档并重跑（源码剥注释用字 **909**）。字体总数 **8→9 个 woff2**；`_d2d/fontcheck.py` 九档 MISS 全 0、共同缺字 0（需 `uv run --with fonttools --with brotli`，否则 `ImportError: No module named brotli`）。
- **卡片标题 22→20px**：`secHead()` 标题 `s:20 lh:24 w900 f:'s'`（原 22/26.4），图标位 (24,29) 20×20、标题 x52 不变，`rl = 24+20+8+tw+16` 随 tw 传参（资源与工具 100 / 本周学习方案 120 / 今日课程 80 / 待办与提醒 100 / 我的学情 80 / 临近节点 80 / 产业与校园 100）；`.d2d-sh-title{top:26.5px}`、`.d2d-sh-more .dt{top:8.2px}` 同步。首页七处 secHead 一次生效，其它页无 secHead → 不受影响。
- **坑10（字形墨迹按 1 CSS px 量化 —— 推翻上一轮"绘制吸附"的判断）**：写受控实验 `_d2d/v15probe.py`，在同一会话内对同一文字块扫 `style.top` 的 0 / 0.25 / 0.5 / 0.75 / 1.0 并逐档与参照做 ±3 device 平移搜索。实测 **0.25/0.5/0.75 与整数完全同像素，只有跨整数边界墨迹才变**（例：`资源与工具` top 26 与 26.25 一致、26.5/26.75/27 一致；`课程资源` 0/0.25/0.5/0.75 一致、1.0 才变）。结论：`nx/ny` **只取整步长**；参照稿落在两档之间时 ±1 device（0.5 CSS）是**不可消除的量化地板**，只能按「零位移差值」在两档中择优。据此把 3 处改到更优档：secHead 标题 `y:26→26.5`、`buildPlan` 的 `acts(...,0.5→1)`、`buildCourses` 的 `课程资源`/`去学习` `ny:0.5→1`。校准后偏移块 36（`(0,-1)`×19 + `(0,1)`×17），抛物线亚像素插值输出 fy 精确 ±1.00，与量化结论互证。
- **坑11（capture 档侧栏必须视口锚定）**：新稿侧栏实例（52:6989）高 **1080**，底部学期牌在 984..1080，1080 以下是画板底色 `[12,31,26]`；而 capture 整页 `setH(1732)` 把侧栏拉满 → 学期牌跑到 1636..1732，`v15-heat-side.png` 底部整块高亮、side mean 5.598。修：`var sH = CAP ? Math.min(H,1080) : H;` 用于 `side.height / l2.top / term.top`（运行时 H 即视口高，行为不变）→ side **1.875**、FULL **2.079**（2x sum-abs）。侧栏波纹贴图用纵向相位互相关验证 dy=0（残差 0.02，幅度 .699 vs .727），剩余残差为 nav 文字 ±0.5 量化。
- **坑12（A/B 冻结必须双端口都调）**：`m7ab.py` 原先只对 new 端口 `D2D.moFreeze()`（历史基线是 v13 无 idle），现基线 28c6dc3 已是 v14.1 含 idle → archive mean 1.53 / chat 3.95 的伪回归。改成两端口都 `p.evaluate("window.D2D && D2D.moFreeze && D2D.moFreeze()")` → 五页 mean 0.0000。
- **坑13（单文件离线截图：引导每次加载都重放 + 后台 tab 节流）**：`m7file.py` 新增 p2 段跑 `file://…html?capture=1`，连续三次得到 mean **145.1809**（截图里引导遮罩仍在）。两个真因：① p2 是后台 tab，rAF/定时器被节流 → 必须 `p2.bring_to_front()`；② 原逻辑 `wait_for_selector('.role-card…',timeout=8000)` 在「localStorage 已有角色 → 直接从步骤1 开始」时必超时并 aborted 整段点击。正解：`wait_for_selector('.role-card[data-role="student"], [data-wnext]')` → 有可见 role-card 才点 → 循环点 `[data-wnext]:visible` ×2 → 点 `[data-wdone]`，并输出 `file-wz-left`（可见按钮残留数）自证。修后 `file-wz-left:0`、`.d2d-alm` 440×278 且背景为 `data:image/png;base64`、**单文件 vs 源服务整页 mean 0.0485 / max 6**。
- **坑14（gate2 只认 background-size 字面量）**：`.d2d-alm-pic` 原写简写 `background:url(...) center/cover no-repeat` → 门禁2 判「almanac-paint ★缺约束」。改长写 `background-image / background-position:center / background-size:cover / background-repeat:no-repeat`（视觉等价），并给 `gate1.py` 的 EXP 补 `"almanac-paint":(480,556)` → 门禁1 **71/71**、渲染数值未变。
- **验收（1x，`crop.py diff` 同口径 mean = 三通道绝对差均值）**：almanac **1.215** / res 0.769 / plan 0.542 / courses 1.404 / tasks 0.270 / chat 0.752 / study 0.747 / nodes 0.544 / feed 0.770 / side 0.557 / top 1.359 / **FULL 0.607**（v14 基线 FULL 1.195、courses 1.584、study 1.989、res 2.421、plan 1.582、nodes 1.871、feed 1.507、top 1.526、tasks .720、chat 1.120、side .462）→ 除 side 因量化地板 +0.095 外全部持平或更优。
  A/B 六页（8792 = `git worktree add --detach ../_v15base 28c6dc3`）：today mean 63.68（设计变更，预期），archive / chat / path / res **mean 0.0000 max ≤4**、career 0.0001 max 4。
  三档视口运行时（`v15view.py`）：1440×900 / 1280×800 / 1280×640 横向溢出 **0**、scale 0.75 / 0.666667、黄历 330×208.5 / 293.3×185.3（= 440×278 × scale）、sideH = 视口高、termGap 12 / 10.7（= 16×scale）、无限动画 running 0、errs=[]。
  四档兜底：static / capture / reduced / 运行时 moFreeze 均 `mo=false`（freeze 档 true）、inf 0、fx 0；**static ≡ reduced mean 0.0000**、static ≡ freeze mean 0.0471 max 5、static ≡ capture 去「右侧自绘滚动条 x≥1880 + 视口底奶油卡收口 y≥1056」后 mean **0.0622** / >16 占 0.0020%（全幅 6.8661 的差全在这两处运行时独有 chrome）。
  单文件 **20429KB**（143 png + 1 webp + 9 woff2 全内嵌），离线整页与源服务 mean 0.0485 / max 6、errs=[]。
- **脚本与截图**：`_d2d/v15cal.py`（逐块墨迹校准）、`v15probe.py`（量化受控实验）、`v15shot.py`（2x 逐区）、`v15view.py`（视口 + 四档兜底）、`m7ab.py`（A/B）、`m7file.py`（离线 + 单文件对源）；`_d2d/shot/v15-home.png`、`v15-sbs-*`、`v15-heat-*`、`v15-mode-{static,capture,reduced,freeze}.png`、`v15-view-{1440,1280}.png`、`v15-file-home.png`、`v15-sidebottom.png`；日志 `cal-a.txt`、`shot-{a,b,c}.txt`、`view-a.txt`、`file-{a..e}.txt`。

## 22. v16 下滑态顶栏色块 bug + 标题/查看更多弱化 + 下方模块整合重排（12-03，Figma 52:6988）

- **诉求**：① 下滑态顶栏「学习首页」父级像加了一块背景色（矩形横贯顶栏、下缘硬接缝）；② 卡片标题仍太大、「查看更多」干扰，新稿已弱化；③ 下方模块整合重排。画板 52:6988 = 1920×**1269**（v15 为 1732）。
- **bug 根因（双层磨砂）**：`.d2d-topband`（blur 60）之上，标题容器 `.d2d-top` 又带 `backdrop-filter:blur(16px)` → 对 band 输出二次采样，带内 css x268..1884 / y28..72 出现可见矩形 + y72 硬接缝。**修：磨砂只留在 band 一层**，`.d2d-top` 删除 backdrop-filter；band 77→76（52:6992）、`.d2d-bodyin` margin 75/16→76/24。控制变量自证 `_d2d/v16seam.py`：同帧加回 blur(16) → y72 垂直梯度 1.16→3.50；v15 真滚 480 y72=4.26（第三尖峰）vs v16 真滚 165 y72=1.16（跌出前四）。
- **secHead v16（19:2170 组件新实例）**：h24、**无分隔线**（`.d2d-sh-rule` 删除）；icon (24,24) 20×20；Title 20/24 宋900 (52,21.5)；查看更多 **80×24 r40 透明底** @(mw−104,22)，字 13/15.6 `more2`=['rgba(255,179,0,.2)','rgba(0,0,0,.3)'] @(8,5.2) wd52 center，arrow12-more @(60,6)。`more`（绿.3+黑.4）保留给学情「毕业进度/74%」。`secHead(par,mw,title,ty)` 第四参为标题 y 档：**学情卡传 21**（稿面 Title Container 比其余分区高 0.5，墨迹 ref y453.0；21.5 相位会落墨 457）。
- **模块新规格**：黄历 52:7997 440×**268**（pic 240×268、gd top128 h140、rule top213.2、出处 y226；切图 almanac-paint 480×536）；资源 52:7003 724×268、磁贴 y66+96i；课程 52:7132/7155/7180 **238.67×274**（pic 238.67×123 object-fit:cover、pn top103 h171 r20 #FFFFFC、gap −20 叠压；三卡统一 bg-y99；`.d2d-cc::after` 补 1px #F7F0DF 描边；切图 course-pic1/2/3 478×246）；资讯 52:7379 **320×82** tag 前置；sq 372×70 / chips h30 pad12 行距 40；学情 52:7290 420×487（sum top64 h123、wk top205 h260、tip h58）；meta h17；`acts(par,x,y,h,ignPreset,ignSk,ny,gap,ih,goTxt)`：方案 14/30、待办 8/30「去处理」，容器宽 52+gap+80、`align-items:center`。
- **描边令牌 `skc-cf`**：金#FFB300 a1 + 白.9 + 黑.1 三层 CENTER 合成 ≈ (230,223,207) → `#E5DFCF`，`box-shadow:inset 0 0 0 .5px + 0 0 0 .5px`；plan 忽略 / tasks 忽略 / courses 去学习 三处共用（替换误用的 skc-eb / skc-w）。
- **待办卡底描边（坑17）**：第三行 y246 h78 超出卡底 298 被 `overflow:hidden` 裁切，行卡白底盖住 `.dm` 的 inset 描边；Figma 描边绘于子元素之上（卡底仍见 1px 金线横穿被裁行）→ `tk.classList.add('d2d-clip')` + `.d2d-clip::after{inset:0;r24;inset 0 0 0 1px #E5D8B8;pointer-events:none}`（同黄历/课程卡办法）。补后 tasks 2.616→2.263、墨迹「待学院确认 dx+2.5 / 忽略 dx+3」两个伪影归零。
- **feed 省略号（坑18）**：稿面 TEXT 框 222.00 截在「县域覆盖…」；浏览器省略号比 Figma 宽 2px → `wd:224` 才同字截断（代码注释写明）。
- **侧栏**：52:6989 实例 232×1269 → `setH()` 取消 `min(H,1080)`，`sH=H`（capture 与运行时均铺满舞台高）。
- **资产治理**：删 7 个真死资产 arrow12-node / book12 / book12-dark / arrow8-green / hero-arc / hero-assistant / wz-arrow-l14 → 139 = 引用 139。gate2 修正：纳入 app.js/app-pages.js/data.js 字面量；`reachable()` 数字下标要求前缀真以 `'xxx' +` 拼接、2 段拼接要求前段以 `-` 结尾或后段以 `-` 开头；CSS 背景约束识别 `center/contain|cover|Npx` 简写；④ 只核对首页资产（arch-*/wz-* 由各自规格表核）。gate1 EXP：almanac-paint (480,536)、course-pic1/2/3 (478,246) → 68/68。
- **坑15（capture 量不到下滑态）**：`#d2dApp.cap .d2d-body{height:auto!important;overflow:visible}` → scrollTop 恒 0、`.d2d-scroll.scrolled` 不置位、band opacity 恒 0；且 `#d2dBody` 是内层 `.d2d-bodyin`，真滚动容器是 `.d2d-body`。v16reg ②④ 改走 `?static=1`，滚 `min(480, scrollHeight−clientHeight)`（v16=165 / v15=628），等 700ms 后回读 `scrolled/bandOpacity/topFilter` 自证再截图。
- **坑16（A/B 非零先归因再动手）**：b849061 与现目录仅 d2d.css / d2d-pages.js 不同（app.js/app-pages.js/app.css/data.js/index.html 逐字节相同）→ 五页 diff 必来自共享壳。`v16abdiag.py` 用「old 下移 1css（device 2px）补偿 + 8css 行带分布」证明：补偿后 mean 9.9→2.2 / 6.4→2.2 / 11.4→1.3 / 14.8→1.8 / 9.8→1.1，残差集中在页底收口带与自绘滚动条拇指；静止态顶栏带内逐像素相同。**结论：二级页自身零回归，不得据此改二级页。**
- **栅格相位复核（沿用 v15 坑10）**：舞台 scale(1) 下 Chrome 绘制吸附 1css 网格（半上取整），±0.5css 为不可修地板；`v16ink.py` 改为墨迹包围盒 Δx/Δy 模式（|Δ|≥1 才报真误差）。终态 **128 文本：96 精确 / 32 地板 / 0 真误差**。
- **验收（2x sum-abs）**：almanac 5.390 / res 2.556 / plan 1.902 / courses 6.939 / feed 3.322 / chat 3.160 / study 2.594 / tasks 2.263 / side 1.615 / top 3.312 / **FULL 2.793**。三档视口 1920/1440/1280 scale 1/0.75/0.666667 溢出 0；四档兜底 running 0；pageerrors 无。单文件 **21155KB**：file:// 零外部请求、fonts loaded 9、整页 ↔ 服务版 mean 0.0000、四档 0、y72=1.16。
- **脚本与证据**：`v16shot.py`（2x 逐区）、`v16ink.py`（墨迹 bbox）、`v16reg.py`（A/B+视口+四档+下滑态，ONLY 环境变量可选段）、`v16abdiag.py`（残差归因）、`v16seam.py`（blur 因果控制变量）、`v16single.py`（离线复测）；截图 `shot/v16-home.png`、`v16-seam-{off,on}.png` 与 `-amp` 放大、`v16-band-{v15,v16}.png`、`v16-zoom-{studyhead,tasks-ign,tasks-row3}.png`、`v16-vp-{1920,1440,1280}.png`、`v16-single-*.png`；日志 `v16-shot-final.txt / v16-gates-final.txt / v16-reg-final.txt / v16-abdiag-final.txt`。
