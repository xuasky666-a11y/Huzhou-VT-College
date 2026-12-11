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
## 23. v33 岗位地图四项缺陷修复 + 几何对稿（12-04，Figma 58:9460 / 岗位卡实例 58:22414）

- **诉求**：用户红框指出岗位地图「字跑出卡外 / 徽章不居中 / 列表图标切图与颜色错 / 悬停投影被裁切」。先截图取证再修，修后逐像素对稿。
- **取证（`v33probe.py` / `v33ink.py`，Range 墨迹 bbox 非元素盒）**：
  - 通勤卡值列 `T(x113,wd47,al:right)`：最长值「约 1 小时 · 高铁」ink 宽 68.81 > 47。**nowrap 溢出时 Chrome 改左对齐**，ink r493.81 > 卡右 488 → 冲出卡外 5.8px（短值 ≤47 时右对齐正常，故仅第三行出错）。
  - 城市徽章：column 节点 badgeCx==nameInkCx==ringInkCx 全中（flex align-items:center 本就居中）；row 节点（无锡）徽章在左、地名居右属设计排布，非缺陷。用户截图为旧态。
  - 列表图标：`cm-ic-company/pin/people/heat` 误切自 16:10784 / 58:22783 / 3:98 / 60:4004（48×48 深色 #1C1B26 图标，96×96@2x）；稿面实为岗位卡实例内 14×14 线性绿灰图标。
  - 投影：`.cm-list{overflow-y:auto}` 且卡片 flush 列表四缘（jobLeft==listLeft / jobRight==listRight）→ hover `0 12px 28px -14px` 投影被裁。
- **修复**：
  1. 通勤值列改 `T(x60,wd100,al:right)`，右缘钉卡内容右缘 160（176−16），宽容纳最长值 → 三行 ink r 均 472，不溢出。
  2. 图标重切（`v33icons.py`）：从实例节点 `I58:22414;58:22399/22352/22355`、`I58:22414;60:3993`（线性/单位·定位·两人3·热度）scale=2 导出 28×28，绿灰双层 fills 已 bake；旧图备份 `_d2d/cm-ic-*.wrong.png`。
  3. 投影留白：`.cm-list{padding:0 16px 18px;margin:0 -16px -18px}`，JS 高度 +18 补偿（buildCareer 与 S.onH 两处），滚动视口仍 listH、卡片几何与列表外 footprint 不变 → 左右各 16 / 下 18 投影空间，裁切边界外扩。
  4. 几何对稿（连带修「地图没还原」）：`.cm-head` 24→20、`.cm-stat` 84→86、`.cm-map{margin-top:-4}`（stats-map gap 20→16）→ 地图高 652→**658**、原点 y258→**252** 与稿逐位一致，底图不再被纵向压扁；岗位卡 `.cm-jtop` 21.6→24 / `.cm-jbar` margin-top 5→6 / `.cm-jmeta` margin-top 2（题-meta gap 16）/ `.cm-jrow` 16.8→17 / `.cm-jfoot` 27→28 / `cm-set` 86×27→85×28 → 卡高 205.8→**212** 对稿。
- **坑（nowrap+text-align:right 溢出反向）**：块盒内 nowrap 文本宽于盒时，右对齐失效改左对齐、向右溢出；值列宽必须 ≥ 最长值墨迹宽，不能只按短值设 wd。墨迹取证用 `Range.selectNodeContents(i).getBoundingClientRect()`，元素盒（i display:block 宽=wd）量不出真实溢出。
- **验收（`v33verify.py` / `v28gate.py`，1x mean）**：map 19.445→**10.588**（余量为 career-map.webp 压缩底噪，sky 角 4.45）/ list 17.152→**8.098** / commute 6.714→**5.339** / FULL-align 20.669→**8.723**；岗位卡 job1 11.96→**8.35**。节点 badgeCx==nameCx 全中；图标 28×28 渲染 14；hover 左右留白 16；map rect [292,252,1192,658]、stats [292,150,1192,86]、list y150 逐位对稿。交互：拖拽/缩放/图层/重置/城市筛选(huzhou→4)/列表滚 全过；1280 横溢 0；pageerrors 无。
- **单文件**：重打包 **31109KB**，`v33file.py` file:// 离线（X 关引导后 go career）：图标全 data URI 28×28、通勤值 r472、徽章居中、mapH658、破图 0、外部请求 0、控制台 0；单文件↔参照 FULL **8.706** ≈ 开发版 8.723。
- **同步**：09 → `Huzhou VT College/` 工作副本 7 文件（4 图标 + d2d-pages.js + d2d.css + 单文件），**未 commit/push**（待用户确认）。脚本 `v33probe/ink/icons/verify/file.py`；截图 `shot/v33-*`、并排 `v33b-map-sbs / v33c-job-sbs / v33-layers-sbs`、热力 `v33b-map-heat`。
- **v33b 追加（徽章数字不居中，用户二次红框）**：真因不是徽章/地名轴（flex 本就居中），而是**徽章内数字**——`cm-badge` 有 sw=3 白描边，数字原 `T(x:0,y:…,wd:d,al:center)` 绝对定位相对**描边内缘 padding box** 放置，被描边推偏右/下 ≈3px（实测 numInk cx678.41 vs badge cx675.41）。修：`.cm-badge{display:flex;align-items:center;justify-content:center}` + 数字改 `flow:1`（去 x/y/wd），flex 居中作用于对称 padding box → 数字墨迹对准圆心。复测全 10 节点 dx≈0 / dy≤0.45（半像素量化地板），OFF>0.6=0；map 10.588→10.531、FULL 8.723→**8.685**，交互/1280/控制台无回归。单文件 31110KB 离线数字居中全过。脚本 `v33anji.py / v33num.py / v33bfile.py`；放大并排 `shot/v33b-anji-impl.png`（修后）vs `v33b-anji-ref.png`。**教训：带描边容器内的绝对定位居中子元素会相对 padding box 偏移一个 border-width；居中子元素改用 flex 作用于对称 padding box，或显式补偿 -sw。**
- **v34 追加（薪酬行对齐 + 信息密度，用户三问「是否 1:1」）**：逐元素对账 58:22414 树（`v34card.py` 量相对卡顶坐标）。偏差：薪酬行原绝对定位 `薪酬区间(x0,y3,lh14.4)`+`数值(x52,y0,lh21.6)` → 标签偏高 ~3px、间隙 4（稿 6）、数值左缘 68（稿 70）；meta 图标 y1（稿 1.5）、行高 16.8（稿 17）、标题 lh21.6/y0（稿 22/y1）。修：`.cm-jsal` 改 `flex;align-items:center;gap:6px;height:22px`，标签 `flow s12/lh14` + 数值 `flow s18/lh22` 同轴居中（标签宽48+gap6 → 数值左缘恒 70）；meta 图标 y1.5、行高 17；标题 y1/lh22。复测 salLabel/salVal 墨迹中心同轴 181.5、数值左缘 70；**岗位卡 mean 8.35→5.08、list 8.098→5.618、FULL 8.685→8.269**；卡高 212 / 行距 27 / footer y168 / 按钮(211,168,85,28) 逐位对稿。交互/1280/控制台无回归；单文件 31110KB 离线复测全过。**教训：水平「小标签+大数值」行照稿用 flex align-center + 固定 gap，别用绝对定位猜 y；信息密度对账要量行距/pitch/块 gap 而非目测。**
- **v35 追加（杭州白环残留 + 整页刷新，用户四问）**：① 残留：`.cm-halo` 静态白环为自造（设计 60:4499 仅尺寸 wrapper 无描边），且 left=(d-halo)/2 相对节点而非徽章致偏左；连同 careerMotion 的徽章 `cm-halo2/cm-sonar` 脉冲环（稿面不存在）一并删除，CSS 同清。② 整页刷新根因：act 里 `render(page)` 重建壳+body → 点任何按钮整页闪、地图视图/滚动丢失。改页内局部：career 新增 `cmSync(anim)`（节点 on 态 + 第4统计「当前范围」+ 仅重建 #cmList 卡片并 `.cm-enter` 错峰出现 + sbar.sync），cmcity/cmreset 走它；`setJob` career 分支改调 `D2D.cmSync`；path 新增 `ptSemSync`（只换 .tp-learn 三列）/`ptViewSync`（只换 .tp-wrap，保留 scr.scrollTop），ptsem/ptgate/ptback 走它们；`ptPruneIdle` 清理已脱离 DOM 的 idle 动画防泄漏。③ 验证（`v35verify.py`）：残留 0；点城市/重置/设目标/学期页签/视图切换 `stageSame/sideSame=true`、地图 transform 保留（拖拽+缩放后点城市 transform 逐位不变）、列表 29↔4 联动、统计同步；门禁 FULL 8.263 无回归、1280 溢出 0、控制台 0。单文件 31126KB。**已 push ff2f626**（本项目授权改完直接推）。**教训：页内状态切换严禁 render 整页；局部同步只动受影响子树并保留壳/视图/滚动；自造装饰环须对照设计树确认存在性，wrapper 节点≠可见描边。**
- **v35b**：旧层审计——资源中心 `renderResGrid`、首页 `rerenderToday` 本就局部；仅旧版岗位地图（教师/教务）`data-filter/data-city/data-cityclear` 仍 `go('career')` 整页重建 → 新增 `rerenderCareer()`（#page 原地重绘 + 保留 scrollTop + hydrateIcons）替换。push 4745f75。学生端 d2d 六页中 career/path 已局部、archive 维度球/导航本就局部、today/res 走旧层局部重绘，整页刷新仅保留给真正的跨页导航。
- **v36（切一级菜单整页刷新，用户五问）**：根因 `render()` 每次 `buildShell()` → `app.innerHTML=''` 连侧栏/顶栏一起重建。拆 `buildBody(page,S,ask)`（原内容 switch）+ `syncShell(page)`（原位更新 NAVS 激活态：class/icon src/字重/双层色/金条 + 顶栏标题/副标文本），render 增加壳复用分支：`!CAP && SH.stage.isConnected` 时复用 SH，仅 restorePage + 清 body + buildBody + 重置滚动，侧栏/顶栏 DOM 不动；CAP 仍整壳重建保对稿口径。验证（`v36verify.py`）：六页互切 sideSame/topSame/sideRectSame 全 true、激活 nav 与标题逐页正确、各页关键内容在、控制台 0；门禁 FULL 8.263 无回归。单文件 31135KB，push 7a54db5。**教训：共享壳的多页应用，跨页只换内容子树；壳（导航/顶栏）DOM 复用 + 原位状态同步，避免整页 innerHTML 清空造成的闪烁与状态丢失。**
- **v37（学期明细概览态空白，用户六问）**：根因 `buildPathD2D` 用 `if (view !== 'gate')` 包住学期明细卡 → 默认山脉概览下方空白。用户明确学期明细为**通用常驻模块**，三态均显示，选主线/支线只影响地图区。删除该 guard（明细卡无条件装配）、CAP `setH` 三态统一 1465。验证（`v37verify.py`）：gate/main/sem3/back-gate/side 五态 `.tp-card2`+6 行+表头全在、切换不丢表、控制台 0；capture 全高 1465 截图确认概览态山脉图下方完整学期表。单文件 30638KB，push 23bd3b5。**教训：通用/常驻模块不得被视图态 guard 隐藏；视图切换只应替换视图专属子树（地图区），常驻模块保持挂载。**
- **v38（支线中央橙色光团，用户七问）**：真因 `pathMotion` side 分支给每个 `.tp-good` 挂绝对定位 `tp-goodglow`(inset:-6)，但 `.tp-good` **未设 position** → 光晕锚到最近定位祖先 `.tp-margin`（1300×530）→ 画面中央一团橙色 radial 呼吸光；`tp-sideglow` 亦为稿面不存在的自造叠层。底图 path-side.webp 与 v27ref 均干净（取证排除底图）。修：删除两个光晕叠层（JS+CSS），`.tp-good` 补 `position:relative` 防再犯。验证：side 运行态 `.d2d-mofx` 光晕条目 0、截图中央干净与稿一致。单文件 30492KB，push 8603bb8。**教训：绝对定位装饰叠层(inset 负值)的父元素必须 position:relative，否则锚到外层大容器变成满屏光斑；自造光晕须对照设计稿确认存在性。**
- **v41（菜单文案 + AI知识库新页，Figma 78:4941）**：读稿得新菜单 7 项：学习首页/学业探索(原三年路径)/岗位探索(原岗位地图)/资源中心/成长档案/小鹭学伴/**AI知识库**(第7, 73:17832)。改 d2d `NAVS`/`META` 与 app.js `NAVS.student`/`PAGES`/`BUILD`；kb 图标切 `nav-kb-on/off`(40×40, 节点 I78:4942;73:17832;22:3584 / I73:17832;22:3596)。`buildBody(kb)`=统一壳+空奶油卡 `bg-g97` 1616×(scr−100) r24（78:4946 内容区设计稿留空，待产品补内容）；顶栏 t=AI知识库、c=学生端·AI 知识库（稿面 crumb 为占位"AI自由填充"故填实义）。字体子集重跑（_subset_fonts/_subset_serif）fontcheck 八档 MISS 0。验证（`v41verify.py`）：nav 7 标签逐字对稿、kb 激活 sideSame=true、空卡 children=0、nav-kb icon naturalWidth=40、切 path 标题/标签=学业探索、控制台 0；kb↔参照 FULL mean 3.22（side 2.14/top 1.23/panel 0.30，top 差为 crumb 占位填实义）。单文件 30546KB，push 8823d29。
- **v44（学业探索内容语义"全改"，用户课程/产品视角评审后批准）**：① 主线按钮语义：课程`去学习+标记完成/已完成`、教材`去阅读`(不设完成确认)、能力素养`自评升档/已升档`(真动作,升档留记录)、实践`去实践+提交证据/已提交`；全部带 title 解释"自我确认/非教务成绩"。② 课程/教材区分：副标前缀`课程·/教材·`+列头计数拆`X 课程 · Y 教材`。③ 能力素养进度改 `effLv=min(3,cp.lv+done)/3` 四档均匀(0/33/67/100)随升档实时刷新+只读档位 chip `.tp-lvchip`+title 解释。④ 支线五维统一四字(证书职级/职业竞赛/岗位探索/绿色素养/成果证据)+限定语副标(行业阅读/志愿实践/实习体验)。⑤ 支线动词按类型分化(去考取/去参赛/去参与/去阅读/去探索/去实践/去观察/去听讲/去实习/去体验/去记录)。命名/动词映射放 d2d `TP_SIDE_NAME/TP_SIDE_VERB`（data.js 被 IDE 待审锁未改，解锁后可归并）。修两 bug：`p2Items(i)` 未选学期兜底首学期；去实践按钮改 `data-dsem/data-di` 避开 app.js 全局 `[data-sem]→semDetail(0)` 截胡。验证（v44verify/v44err）：主线计数/按钮/进度/升档 33→67%/实践抽屉/支线四字+动词全对、全序列 pageerror 0、四页破图 0。字体子集重跑 MISS 0。单文件 23342KB，push 5ea96a6。
- **v45（AI知识库 1:1，Figma 78:4941 内容区已补全）**：替换 v41 空卡为完整内容 `buildKb(S)`（坐标均内容卡 1616×1196 相对）：左上自然语言搜索卡(mascot 切图+20px 标题+15px 副标+60h 圆角搜索条+48 绿发送+3 个"试试这些"chip)、右上文件知识图谱卡(标题+右箭头圆钮+107 个/84 条 Serif28 指标+482×226 图谱插画切图)、个人文件头(section-icon+Serif22 标题+4 胶囊切换+分隔线+上传/新建文件夹+列表/宫格切换+筛选)、三统计卡(80×80 插画切图+20px 类目+14px 趋势+Serif24 计数+去查看)、10 行文件表(54h 表头+64h 行斑马纹+checkbox+30 类型图标+名称/摘要双行+AI已理解 chip/`-`+日期/大小/种类+问文件/模板填充)。切图 18 枚(kb-mascot/graph/3 插画/13 图标)。CAP setH 1311。验证：kb↔参照 FULL mean **5.67**(search 9.39/graph 7.58/head 11.35/stats 6.71/table 7.87，残差为径向渐变近似+字形 AA)、pageerror 0、字体子集 MISS 0。单文件 23792KB，push 77bfa7e。
- **v46（kb 边框缺失+可点击+入场动效，用户反馈）**：① 边框：读 Figma strokes 真值——search/graph/stat/table 均 1px INSIDE 三层(gold+白.8+黑.1)=**#E5D8B8**、搜索条 1px **#E3DDCB**；v45 漏装致"边框看不清/似裁切"，补 `box-shadow:inset 0 0 0 1px`。② 可点击：搜索条改真实 `<input class=kb-input>`+`:focus-within` 绿环；发送/chips/胶囊/视图/筛选/问文件/模板填充全挂 data-act + hover/active 反馈；检索 Enter/发送实时过滤表格(含空态行)、chips 回填输入、胶囊切换同步文字色/字重(修白底白字隐形)、视图/来源切换 toast。③ 入场动效：enterMotion 增 kb 分支(卡级 units=.kb-search/.kb-graphcard/.kb-stat/.kb-table + 级联 .kb-row/.kb-chip/.kb-pill)，与其它二级页同口径(capture/static/reduced 不启动)。验证：边框 computed=#E5D8B8/#E3DDCB、检索 10→1、chip 回填、胶囊/视图切换、send hover brightness1.1、入场 15 元素、pageerror 0；干净对稿 FULL **5.71**(table 7.86；此前 74.96 系 toast 遮表所致非缺陷)。单文件 23796KB，push af6ad63。
- **v47（kb 全做：表格描边/真实数据/页码 + 搜索背景/单层聚焦 + 图谱瓷片动效，用户勾选 ABC）**：① 表格描边改 `::after` 覆层 inset 1px **#E5DFCF**(稿面 gold+白.9+黑.1；v46 用 inset 被满宽行背景盖住故"似裁切")，搜索卡同加 ::after 防 mascot 溢出遮边；数据润色 24 条真实学生文件(8 类型)，类型图标以稿面 doc/xls/folder 切图+PIL 换色派生 pdf/ppt/md/img/zip；页码组件按 91:5088(上一页/1..N/下一页/第x页跳转/每页数量) live 分页(kbPage/kbPer/kbQuery，检索重置页)。② 搜索卡背景按稿面 fills handles 精确复算三层 radial(金.42 rx2646.9/黄.22 rx1600.6/绿.10 rx2264，ry226，stop .3197/.213)+白.97；聚焦收敛单层圆角环(`.kb-input:focus` border/outline/box-shadow !important none，修内层矩形描边)。③ 图谱拆层：4 虚线正圆 SVG **自转**(WAAPI 登记 moIdle，**须在 enterMotion 清理之后登记**否则被 moClean 取消——构建期登记的老坑)、装饰/文件夹下/15 文件icon/文件夹上分层切图；整卡 hover 可点击+icons 沿径向 --ox/--oy 外移 6px+scale1.06 回弹。验证：ring running 60s、focus outline none、分页 next/jump3/per20=20 行、icon hover matrix(1.06,..,-4.2,-4.3)、pageerror 0；capture 对稿 FULL **5.845**(pg 3.81/table 8.38/search 9.62/graph 7.54/head 11.35)。单文件 24192KB，push fdb2915。
- **v48（kb 整页逐区走查修漏，用户批评"顾头不顾尾"后强化验收）**：方法升级=导出最新参照+capture 全高+分区 impl/稿 并排裁图目视+墨迹中心量化，一次修完所有偏差：① 个人文件标题 y286→**279.5** 使墨迹中心=icon 中心 294（此前偏 6px），并换稿面 kb 专用 `kb-sec-icon`(I84:5491;22:5995，与首页 section-icon 变体不同)；② 页码改**连体分段**：直角 r0、共享 1px **#D4D6D9** 描边(x 步进 w-1)、active 绿底绿描边、跳转组连体、每页数量 r4 描边 #E2E2E2（v47 误做带间隙圆角#E3DDCB）；③ 待解析"去查看"改 **kb-btn-soft 绿底#E0F3E9+绿字#009A44**(稿面 87:6288=green+白.88；v47 误用白底黑字)；④ 图谱卡背景按稿面真值=白.9→.97 竖直+黄.22@408.1(rx1372,stop37%)+亮绿#00FF70 .17@680.8(rx1940,stop34.6%)，去掉误加的左侧金径向；⑤ 搜索标题改**多色**(文件=#FFB300/灵感=#009A44，`.kb-title` flow+span)，v47 误做单色。复验 FULL **5.639**(graph 5.5/head 9.5/stats 6.49/pg 4.07/search 9.41/table 8.38，残差为字形 AA+数据页数差)。长期记忆 f9c448ca 已强化为"整页逐区元素级走查"。单文件 24193KB，push 14c3246。
- **v49（kb 图标字母/页码间距/按钮色 复核修漏，用户二次批评）**：① **文件类型图标**：稿面表格各行图标是 Document Icon 的**实例 override**(内层 3.icon/未知/excel/… 换库)，本就含 W蓝/X绿/pdf红Acrobat/T黄/E绿/dbf紫/folder 多种；v47/v48 误用单张 W 切图换色导致"全 W"。现按稿面逐行实例节点切图(84:5718 W/84:5809 X/84:5780 folder/90:5078 pdf/90:5113 E/90:5100 dbf/90:5072 T)，种子类型收敛为稿面支持的 folder/docx/xlsx/pdf/txt/dbf/csv（pptx/md/png/zip 稿面无图标故改 txt/dbf/csv 实义名），删废弃派生图。② **页码右对齐自适应**：页码组宽=127+43n 随页数变，右缘钉 1302，与跳转组(1332)/每页数量(1486)间隔恒 **30**（v48 固定 x954 致 3 页时下一页↔第1页间距 118≠30）。③ 去查看按钮底精确 **#E0F3E8**、字 #009A44，像素取证与稿面逐点一致（用户若仍见旧色为部署/缓存滞后）。复验 FULL 5.824（pg 12.98 系稿 5 页 vs 真实 3 页的数据差，非缺陷）；字体八档 MISS 0。单文件 24190KB，push 47e266c。
- **v50（学业探索主线地图：默认学期/单按钮/文字压按钮，用户反馈）**：① 进 main 视图重置 `pt().tab=0` → 默认选中第一学期（L1 on）。② 删除全部确认类按钮 tpCheckBtn（标记完成/自评升档/提交证据）及函数本体；每卡仅一个动作按钮：课程=去学习、教材=去阅读、素养=**去提升**(新增 data-act ptcap 开抽屉展示掌握度+提升路径)、实践=去实践；素养进度改静态 `cp.lv/3`+lvchip=TP_LV[cp.lv]（不再随打卡 eff）。③ 文字压按钮 bug：`.tp-itxt .dt{width:100%}`+`.tp-itxt .dt i{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}`，标题/副标墨迹限宽在 .tp-acts 左侧（flex:1 min-width:0 + gap12），超长省略不压按钮。验证（v50verify）：onSem=L1、13 卡 btnCounts 全=1、overlap=0、pageerror 0；字体八档 MISS 0。单文件 24191KB，push c5467ce。
- **v51（首页学伴输入框聚焦双描边，用户红框）**：根因=全局 `#d2dApp :focus-visible{outline:2px solid #009A44;outline-offset:2px}`(特异性 1,1,0) 压过 `.d2d-chat-input:focus{outline:none}`(0,2,0)，textarea 聚焦时套直角绿 outline，与容器 `.d2d-chat-in.is-focus` 圆角绿环叠成"圆环内套直角矩形"。修：新增 `#d2dApp input:focus-visible,#d2dApp textarea:focus-visible{outline:none}`(1,1,1) 排除输入类（聚焦环统一由容器 focus-within 圆角环承担），按钮/链接保留 outline 无障碍。验证：ta outlineStyle=none + 容器 is-focus 圆角环在、kb 输入单环回归、pageerror 0。单文件 24192KB，push da21e5c。
- **v52（岗位地图四统计卡数据未居中，用户红框）**：根因=数字/标签 T 用固定 `wd:252`+x0 左锚，而 `.cm-stat` 宽为 flex 自适应≈286，文本盒中心 126 vs 卡中心 143 → 偏左 17px。修：去 wd，改 `sn/sl.style.width='100%'` 满宽+al:center。验证（v52verify 墨迹中心探针）：四卡数字/标签中心偏差全 **0.0**、pageerror 0。单文件 24193KB，push 1a1b1cb。
- **v53（岗位探索补发展路径/岗位漫游两档，Figma 118:3485/118:6519）**：career 增三档切换（岗位地图/发展路径/岗位漫游，392×44 居中顶栏，`cvSwitch` 挂在 buildCareer 内确保壳复用时也存在；syncShell 离开 career 时移除）。**发展路径** `buildCareerDev`：左 1180 卡=标题+虚线时间轴(5 锁节点)+5 阶段（01 入职/02 骨干/04 专家 各=徽章+标题+岗位卡[图标+岗位+薪酬+阶段详情]+三列所需能力/涉及课程/岗位相关证书；03 分叉=双方向卡[设为目标]+薪酬+chips；05 在校=四模块选二 2×2 卡[当前方向 chip 可切换,限选2]+涉及课程学分/对应岗位 chips）；右 420 卡=更换岗位 ribbon+当前目标岗位 Serif24+人物切图 cd-person+岗位信息卡(推荐度95/薪酬/企业/地点/规模)。**岗位漫游** `buildCareerRoam`：左 1040=求职准备工作台(简历诊断/简历优化/面试训练三 tab 真切换)+让经历更好地被看见+3 统计卡+4 行(职业方向/个人贡献/成果支撑/面试准备)+绿色优化简历按钮；右 560=mascot+自然语言岗位检索(多色标题)+搜索条+地区/薪资 select 筛选+适合关注的岗位方向 5 张 Article 卡(高职 tag+chips+3 行描述+查看岗位对照)。交互：cvtab/cvstage/cvtarget/cvmod/cvchange/cvinfo/cvwork/cvsearch/cvregion/cvsalary/cvcompare/cvpractice/cvopt/cvrewrite/cvmock 全活。入场动效 career 分支扩 cd-/cr- 卡类。修：cvSync 同步切换态(含内层 i 字色)+面包屑隐藏+fit() 重置页高；阶段薪酬改 flex 防标题重叠；cr-label 去 relative+left 双重偏移；cr-desc line-clamp3+white-space:normal。验证：dev/roam capture 全高对稿 FULL **5.13/4.61**、交互全过、pageerror 0、字体八档 MISS 0。单文件 24984KB，push ccaf08f。
- **v54/v54b（用户要求"最严格截图走查"后的元素级审计修漏）**：方法=①数值轨分区 mean 仅作回归报警；②语义轨 DOM rect 逐元素对 Figma 真值表（`_d2d/v54geo.py`，dev 真值 rel 卡、roam 真值 rel page 需减 (244,12)）+ 分区 impl/稿 并排裁图 Read 目视。发现并修：① 时间轴锁节点 y 误用 rel-left（101..）改 rel-tl（25/335/645/949/1229）；② 三列 gap 8→16（列 x 108/464/820 对稿）；③ 岗位卡头「阶段详情」cd-more 零尺寸致子绝对锚到卡左上 → 改 relative+flow 子；④ 课程/证书箭头 absolute left0 压字 → static 跟随文字后；⑤ 漫游行 chip 改 right:24 右对齐（设计右缘恒 1284）；⑥ 模块/分叉/岗位卡 body 改白底承托奶油内盒（原整卡渐变错）；⑦ 模块 chips 白底+描边；⑧ 漫游筛选 cr-label 改 relative（static 致两标签文字叠印）、select pill r19、高职 tag 去描边。复验：几何审计 dev/roam **0 偏差(>1.5px)**；capture FULL dev **3.53**(>24 2.19%) / roam **4.57**；pageerror 0。单文件 24984KB，push 4b18803→f2b3f88。
- **v55/v56（用户澄清 99%=元素级准确率并给线上红框图后的逐项修漏）**：用户红框 7 处逐一对 Figma 节点真值修复：① 切换容器=392×44/选项各 128（实例 override，非 master 的 364/114）、描边淡金 #EADFC6、**无分隔线**、active 渐变=对角深绿 `to top right,#009A44 55%,#12A91F`（原 90deg 酸绿错）；② 左卡头标题 y26.5→21.5（墨迹对稿低 5.5px）；③ 阶段徽章渐变改竖向 `180deg,#25DB00 -40%,#009A44 60%`（原 135deg 横向酸绿错）；④ 岗位头 icon→title gap 16→10、padding-top 2（墨迹 x 偏 6/y 偏 1）；⑤ 「阶段详情」flow+static 箭头归位右侧；⑥ 更换岗位 ribbon 改三段真造型（50×20 左 tab + 113×41 主块 r0 24 0 0 + 22×22 右下 scoop），原整块矩形错；⑦ 岗位信息行改 18px 稿面真图标（热度/公文包/单位/定位/两人3 切图 cd-i-*）、文本 x26、括注 14px rgba(0,154,68,.3)（原 14px 图标+12px 灰括注错）；⑧ 模块 body 列 top20（原漏 padding 致内容高 20px）、chip 行距 44、chip 描边恢复、当前方向 check 20px；⑨ 漫游右卡暖金渐变收敛（45% 60% at 10% 0%）。复验：dev FULL **2.88**(header 99.10%/stage1 99.24%)、roam **4.41**；几何审计 0 偏差；pageerror 0。单文件 24991KB，push cb11010。残差区 mods 7.12/right 4.3/roam header 7.72 为渐变与字形 AA，元素级已对齐。
- **v57（用户崩溃质疑"取不到准确设计效果?"后的复现方式根因修复）**：根因三类=① CSS 近似渐变（方向/stops/旋转椭圆错）② 读 master 而非实例 override ③ 烘焙切图把文字一起 bake（pill 带"发展路径"、badge 带"01"）致切换错位/叠字。修：新增 `figRads`/`figLin` 仿射精确复现（Figma gradientHandlePositions→CSS matrix，径向 circle closest-side 2px 盒 / 线性 clamp-stops 3×4 局部盒，transform-origin 对齐 h0），kb-search 与漫游右卡改用 figRads；撤 pill/badge 带字烘焙（active 渐变改 figLin、badge 改竖向 CSS）；ribbon 保留烘焙（无活字）；cvSync 改为重建 .cv-switch 使渐变随 active；.cv-opt overflow:hidden 裁切仿射层。复验：dev FULL **2.87**(header 99.22%)、roam **4.52**；几何 0 偏差；pageerror 0。单文件 25025KB，push 6444d52。仍存残差（未宣称通过）：roam active 渐变 stops/文字 AA、roam 顶栏铃铛/用户底色实例差、mods chips 间距、右卡人物 AA。线上域名解析 404，待用户给准确 URL 复验部署滞后可能。
- **v61-63b（用户提出"参数还原→截图定位→回读真值返工"自主闭环后的首轮闭环执行）**：新增三件闭环工具：`v55walk.py`(分区 diff 定位)、`v61loop.py`(设计 TEXT run vs 渲染 computed 审计)、`v62ink.py`(**光栅真值**：impl/ref 同 bbox 取墨迹芯色+墨迹高，逐 run 报差，不靠渐变数学猜色)。闭环三轮返工修 ~25 处 run 级缺陷：信息卡整块降强调（标签/值/括注统一 #62826E 400 14px，**95 改橙 #E27516 17px 700**，原灰标签+加粗黑值+红 95 全错）；dev 列表/chips/模块 desc/方向 chip/薪酬(#007B36)/阶段详情与设为目标(#66542C)/当前目标岗位(#998047)/岗位信息头(#233C2E)/更多(#779880)；roam 已完成初步梳理(#657266)/开始练习(13px #4D4126)/行标题 18px/检索副标(#798668)/高职 tag(#3F6650)/article desc(#33312E)/req(#7F7866)/查看岗位对照(#E5A100)；active pill 加黑罩 .1、用户钮底 #F5F3EA(#d2dApp 提权覆盖 bg-g96)。复验：dev FULL **2.79**(header 99.24%/stage1 99.28%)、roam **4.21**；run 审计仅剩白字_on_绿底的采样伪影；pageerror 0。单文件 25026KB，push 785b700→8465b79。残差：roam header 10.75（pill 右缘/标题 AA/用户钮）、mods 7.2、righttop 6.41 待下轮闭环。闭环法已写入长期记忆 f9c448ca。
- **v64（用户红框：徽章数字居中/内卡圆角与描边/时间轴对位/更多箭头切图/当前方向胶囊白底截断）**：① 阶段卡外层与内层白卡统一补描边 inset 1px **#F7F0DF**（稿面 strokes=gold+白.9+黑.03 合成）、内卡统一 r20（原 job-bd 无圆角致"矩形"）；② 时间轴锁节点 y 改 [6,363,720,1017,1348] 与右侧绿徽章圆心逐一对中；③ 「更多」箭头改切**实例** 120:3018 → cd-arrow-more.png（弃复用绿箭头）；④ 当前方向胶囊改定宽 102 + flex + check 静态 18px，修白底只显一截（原 check 绝对定位脱离 flex 致宽度塌缩）；⑤ 徽章数字 flex 居中复核。复验 dev FULL **2.73**(stage1 99.31%/branch 98.99%)、roam 4.21；pageerror 0。**新增长期记忆 8378dc5e：所有 UI 还原 Icon 一律切图、禁止手写 SVG/代码绘制**。单文件 25027KB，push 1325d8a。
- **v65（用户：间距不对/卡片高度不自适应/节点标题字重细/分叉卡名薪不对齐）**：① **全卡高度自适应**重写 buildCareerDev：内盒高=48+19+12+(rows×18+(rows−1)×8)、job 卡=66+40+内盒、分叉卡=55+48+22+20+(chips×32+(n−1)×12)、模块卡=83+40+(25+16+(n×27+(n−1)×16))；stage y/时间轴/左卡/CAP setH 全部由内容累加；当前种子下与稿面逐值吻合（jobs 281/281/255、branch 221×2、module 234×4、left 1974、tl 1882），增减条目自动伸缩。② 分叉卡名+薪酬改 flex 居中 gap16（原薪酬写死 x165 致短名卡间距 52≠16）。③ 时间轴锁节点与徽章圆心对位保留（用户意图优先；稿面自身锁节点偏徽章 +19px，geo 审计该条 -19 为有意偏离）。④ 字重核验：阶段标题设计 500，光栅墨迹密度 impl 0.251 vs ref 0.254 一致，**不凭观感加粗**。复验 dev FULL **2.64**(branch 99.04%)、roam 4.21；pageerror 0。**新增长期记忆 85df797a：卡片高度必须内容自适应、禁止写死单帧高度**。单文件 25028KB，push 4298acf。
- **v66（用户：右 IP 卡应填充可视高且不随滚轮滚动）**：右卡运行态改 `position:sticky;top:76px;align-self:flex-start`，高=scr.clientHeight−100（填充可视高），人物高=ah−283.8 宽按 0.4152 比例居中、信息卡 top=ah−244 锚底；SH.onH 随 resize 重算。**根因坑**：左卡原 box() absolute 脱离 flex 流致行高塌成右卡高、滚动范围不足 → 左卡改 relative 入流。CAP 保持 absolute+856 稿面几何不受 sticky 影响。探针：scroll 600 后右卡 top 恒 88、左卡 top −512 ✓ 仅左卡滚动。复验 dev FULL 2.74 / roam 4.21、pageerror 0。单文件 25029KB，push cafef67。
- **v69（用户：首页本周学习方案加封面，Figma 52:7054/134:10938 新稿）**：4 行任务卡（1132×104 r20 gap12）各加 **70×70 类型封面切图**（134:11042 课程橙 / 134:10997 视频紫 / 134:10982 自测绿 / 134:10968 文档蓝 → plan-cov-*.png）；行内封面(21,17)+标题(107,26.5,18/700)+课程胶囊(112×22 r24 描边 #EADFC6, icon14+11px 金字)+描述(107,60.5,14/400 clip)+右侧忽略 52×34 白 / 去学习 80×34 绿浅底 gap14；模块高 483→536，今日课程/产业与校园 y783→836，META today H 1269→1322。交互：ignore/go 走既有 toast handler（探针确认文案）。模块级对稿 **99.04%**（mean 2.44）达标；pageerror 0。单文件 26940KB，push 3d19667。

## 24. v35c 资源中心头部/卡片/底栏重还原（12-04，Figma 58:19092 / 内容 58:19807）

- **诉求**：用户「资源中心二级页不够还原，顶部切换和搜索等元素都不是我设计稿里的内容」。v31 只换了卡片语言，头部仍是旧原型件：28h 圆角8类别块 + 40h 圆角12 宽搜索盒 + 统计条落在工具行下方；稿面实为 **36h r40 胶囊切换（激活实绿 #009A44 白700、非激活白底 #494759 400、描边 #E3DDCB、平台口径计数 1249/123/231/123/5）+ 220×36 r42 搜索胶囊（18 搜索切图 + 12px 占位合成色 #988A7D）+ 右侧 520 宽四张 121×77 统计卡（宋700 18 #0C1F1A + 14 #66756D）**，且宫格在头卡内、默认两行 6 卡、无展开钮/计数/恢复槽。
- **结构**：`buildRes()` 头卡 = headrow（左列 gap20：20h 标题行 + 胶囊行 gap24 接搜索）+ 520 统计 + 头卡内 `#resGrid`；`resCard()` = rc-body(60 tile/18 题/14 提供方/20 星切图两态/14 描述/12 奶油标签 #FAF4E6 描边 #F0E1C0) + 1px rgba(229,216,184,.5) 分隔 + 15 链接(#368056 + 16 切图)/34h 忽略(skc-cf)/去使用(#E5F5EC + arrow10)；底栏 22/24 pad + 20 头隙 + 16 行隙：足迹 40 色 tile(#E6EFE4/#F6EEDA + 16 切图) + 再用一次(#E5E4EB 描边 12 600 #3A4A42)，feed 页签改 30h r40 渐变胶囊(17deg #009A44→#25DB00 + 黑.1)。`resUseRows()` 仅 res 用，档案页 `useRows()` 不动。
- **资产**：`v35icons.py` 补切 10 枚 @2x：res-search18(60:3755)/res-fav-off(71:17096)/res-fav-on(I71:16895;71:17096)/res-link16(71:17611)/res-chip-use12(58:19936)/res-chip-book12(58:19944，与 58:19951 同 md5 删重)/res-again15(58:20614)/res-row-play16(58:20604)/res-row-book16(58:20622)/res-feed-arrow12(71:17748)。动态名取源 `d2dAsset()` 先查 `__D2D_ASSETS`。
- **功能保真**：忽略后恢复入口稿面不存在 → toast 第三参 act（`#toast .toast-act` 4.2s 可点，`data-resrestoreone`）；搜索清空 X 仅有词时出现；展开/计数/恢复槽删除（稿面无）。
- **几何对账（@2x capture，`v35res.py`）**：head(268,88,1616,667)/filterrow y152 h36/search 220×36/四统计 121×77 @1340/1473/1606/1739/六卡 509.3×249 @213/482/底栏 800×390 @771/足迹行 86h @837/939/feed 行 88h @843/947/1051 —— **全部 d=0**。墨迹 bbox 逐块 ≤1.5 device（±1 量化地板）。分区 mean@2x：head 4.84 / card1 4.03 / botL 4.10 / botR 4.21（字形 AA + webp 封面底噪）；botL 第三行zone 4.94 = 稿面占位重复行（fanya×2）与真实 2 条足迹之差，记录不修。
- **坑（并行会话覆写）**：本轮与另一会话（v35/v35b/v36）同目录并行，22:02 其保存覆写了我已落的 app-pages/app/app.css 编辑、22:03 覆写 d2d.css；且我误覆写其 `v35verify.py`/`v35ab.py`（已从 diff 旧侧恢复，我的改名 `v35res.py`/`v35cab.py`）。**教训：同目录多会话时每次编辑前先 stat mtime + grep 自有标记，验收脚本命名带轮次后缀避免撞名；对方 push 后再 rebase 式重放自己的编辑。**
- **验收**：交互 smoke（`v35smoke.py`）胶囊 AI→3 卡/搜索「电池」→1/清空回 6/收藏两态 img 切换/忽略→toast 恢复→6/抽屉/页签 acts/再用一次×2 全过；1280 横溢 0、三列保持；A/B（`v35cab.py`，8792=worktree 7a54db5）today/path/career/archive/chat **mean 0.0000 max≤1**；fontcheck 九档 MISS 0；单文件 **31135KB** `v35cfile.py` file:// 全绿（破图 0、外部请求 0、控制台 0、图标全 data URI）。
- **同步与推送**：09 → 工作副本 4 源码 + 10 图标（单文件与对方 v36 提交字节相同无需改），**push 779dc6e**。脚本 `v35icons/res/smoke/cab/cfile.py`；截图 `shot/v35-res.png`、并排 `v35-sbs-{head,card1,botL,botR}.png`、`v35c-file-res.png`、A/B `v35ab-879{1,2}-*.png`。
## 25. v40 教师/教务同壳适配 + 加载中间页唯一口径（12-05，壳规范贯穿三角色）

- **诉求**：用户「切换身份后教师/管理员页面左侧菜单、头像组件、内容标题 Icon 还是原型那一套…加载页只有一个，奔跑 IP 动画页就是加载页，切换身份等等待中间页只能用我亲自设计的那个」。
- **壳适配**：`go()` 去掉 `S.role==='student'` 限制 → 学校端五页（mwork/mstu/aover/anode/areview）同走 `D2D.render` 物理搬迁；d2d-pages 新增 `ROLE_NAVS`（mentor 2 / admin 3）+ `roleNow()/navSet()`，buildShell/syncShell 按角色取导航；META 补五页；顶栏副标 x 改 `36+题宽`（四字题仍 116 与稿同）；头像组件：学生照片切图不变，教师/教务 = 26×26 r8 圆角色牌（#E6EFE4/#F6EEDA）+ 宋体姓 + 姓名 14 600 + chev；`SH.role` 入壳状态，角色变化强制整壳重建（reuse 条件加 role 比对）。
- **导航图标**：设计稿侧边菜单icon集仅学生六枚 → 教师/教务从设计稿线性组件补切（`v40icons.py`：线性/消息 19:2819、两人3 3:98、单位 16:10784、时间 3:95、搜索4 60:3753，@2x 批量导出后 LANCZOS 到 40×40），保 alpha 重着色为学生切图同口径：off=(205,235,219,a×178/255)、on=(255,179,0,a)。**坑：Figma /images 单节点 fractional scale 连发 503 → 改单次批量 scale=2 + 退避重试。**
- **内容规范层（d2d.css v40 段，作用域 .d2d-legacy）**：KPI=统计卡语言（#FFFFFC/inset #F7F0E3/r16/宋700 24 #0C1F1A/14 灰标/语义色只留在 kl icon）；task/week/risk/cond/rec/mem 行=白底 r12 inset #F0EDE3 行卡；表格 14px 实线分隔；node-card r16 + now 金环；engage/dist/cred/boundary/stat-row 全收令牌；身份下拉 body.d2d-on #drop 奶油卡。**坑：`.db` 与档案维度球类名碰撞（d2d.css:70 position:absolute）致学校分布条塌缩宽 0 → 学校层补 position:static;display:block;flex:1。**
- **加载唯一口径**：`startPathLoad` 重构为 `startLoad(done)`（奔跑 IP webp + 进度 ≥2s，挂 .d2d-scroll 内 = 稿面 41:11203 壳内加载态）；enterRole 改「先落目标角色壳 → startLoad → done 里留学生引导」；首屏未登录 / 退出 / 身份切换 / 引导落地全走它；旧 `#veil`（egret.png bob + 墨绿底）CSS 废弃 + init 物理 remove 节点。**index.html 因 IDE 旧会话待审冲突不可编辑 → 节点留待用户接受待审后删除（运行时已不存在）。**
- **验收**：`v40verify.py` 五页壳参数（导航集合/激活/切图名、副标 x=136/116、色牌、section-icon ::before、KPI 令牌、veil removed、横溢 0）+ 切换时 #pload .run 起播 veil 不现 + 抽屉/1280 全过；`v35cab.py`（基线 worktree 8603bb8）学生六页 **mean 0.0000 / max≤2**（path 1465 高为对方 v37 学期表常驻的设计变更，非回归）；fontcheck 缺字 0；单文件 **30518KB** `v40file.py` file:// 三角色往返（学生→教师→教务→学生）+ 审核发布 + 节点卡 12 + 破图 0 / 外部请求 0 / 控制台 0。
- **并行会话**：对方本轮提交 v37(23bd3b5)/v39(7d6b6e2)/v38(8603bb8，占用 v38 号) → 我方轮次改号 v40；A/B 基线须取对方最新 HEAD 否则把对方设计变更误判成回归。
- **同步与推送**：09 → 工作副本 5 源码 + 10 导航切图 + 单文件，**push ccd3869**。脚本 `v40icons/verify/file.py`；截图 `shot/v38-{mwork,mstu,aover,anode,areview,drop,load-switch}.png`、`v38-file-{load,anode}.png`（截图名沿用取证时点 v38 前缀）。
## 26. v41 滚轮失效修复：档案 nofx 在壳复用下残留（12-05）

- **症状**：用户「资源中心向下滚动 bug，鼠标滚轮失效只能拖滚动条」。实测复现（`v41wheel.py` 跑修复前 HEAD）：进过成长档案后，res/today/path/chat 的 `.d2d-body` 仍带 `nofx`（`overflow:hidden`），wheel 位移恒 0 而自绘条 opacity 1 可拖——hidden 盒仍可编程 scrollTop，故「只有滚动条能滑」。
- **根因**：`buildArchive()` 给 `S.scr` 加 `nofx`（档案设计为不滚动、右列内滚）；v36 壳复用保留同一 `.d2d-body` 节点且从不清该类 → 跨页残留。直进 res 不经过档案则正常，故此前 smoke 未暴露。
- **修复**：`buildBody()` 入口 `S.scr.classList.toggle('nofx', page === 'archive')`，按页收回；archive 自身行为不变。
- **验收**：修复后六页 wheel 实测 res 121 / today 189 / path 385 往返归 0，archive 恒 0 且 `.d2d-acol2` 内滚 200 活，chat 内容_fit 不滚（条 opacity 0）正确；A/B 六页 mean 0.0000/max≤2；单文件 30518KB file:// archive→res 滚轮 121 往返 0、外部请求 0、控制台 0。**push 856acaf**。
- **教训**：壳复用（DOM 保留跨页）后，任何挂在共享壳节点上的页级状态类（nofx/scrolled 等）必须在 buildBody/render 入口按页重置；「滚轮不动但编程滚动可用」= 滚动容器 overflow 被置 hidden 的典型指纹。
## 27. v42 代码缩减（12-05，用户勾选 B=P0+P1）

- **切除**：旧原型五套渲染器（buildToday/buildPath+TR_*+巡览/buildCareer+buildCityMap/buildArchive+维度球/buildChat+演示引擎）、旧壳 renderSide/syncTop、死抽屉（courseDrawer/nodesDrawer/jobDrawer/dimDrawer/condDrawer/resDrawer 保留因 res 存活）、约 70 个死 data-* handlers、死常量（AVATARS/ARCH_TABS/DEMO_FLOW/CHAT_INTENTS_EXTRA/WEEK_PLAN/TODAY/LAB_RECORDS/ARCH_DIMS/TR_*/tour/demo/XL_SKILL_CARDS）。app.js 840→520、app-pages 918→322、data 571→478。
- **存活审计教训**：d2d 原生层经 `setAttribute('data-pcheck'/'data-plearn-*')` 复用旧 handler、经 `pt()/sideNode()/p2Check()/p2NodeDrawer()/semDetail()/allJobs()/filteredJobs()` 复用旧函数——按"grep data-x=" 判 emitter 会漏 setAttribute 形式；首切后运行时探针报 `pt is not defined` 立即从备份恢复四函数+四 handler。**结论：删共享层函数前必须 grep 三种引用形（直调/setAttribute/handler）。**
- **CSS**：死规则自动审计（selector token 在 js+html 词边界匹配；@keyframes 用法须跨两份 CSS 搜；旧壳 token 强制死表）。app.css 1638→1083、d2d.css 920→910。首版审计误删 d2d 活 keyframes（用法在 CSS 内）→ 恢复备份重跑修正。
- **P0**：go() 对 path/career 不再构建被原生层丢弃的旧 DOM；209 张 PNG 无损重压（PIL optimize，逐张 RGBA 全等断言，−396KB）；删 taihu.jpg/egret-3d.png/product-logo.png（零引用）；index.html 因 IDE 待审冲突不可改 → veil 节点运行时 init 移除、单文件以 1px 透明 PNG 替代 egret.png 引用防 file:// 404。
- **门禁**：12 页（含对方新增 kb）运行时破图 0/横溢 0/控制台 0；交互 sweep（res 筛选/抽屉、path 三态+学期抽屉、career 城市筛选、archive→res 滚轮、教师抽屉、教务发布）全活；A/B 对 8823d29：10 页 mean 0.0000，path/career 为动效相位底噪（max≤23、>16%≤0.001%）；fontcheck 缺字 0；单文件 **30518→23363KB（−23.4%）**，file:// 三角色往返+kb+滚轮全绿、外部请求 0。
- **并行会话**：对方 8823d29（菜单改名+AI知识库第七导航）曾以我的缩减版为基重放合并；BUILD 表须保留 kb 入口（buildKb 返回空串、原生壳装配空奶油卡）。
- **push 6148a20**。脚本 `_d2d/v42slim.py`（配平扫描切除器）、`v42sweep.py`、`v42ab.py`；备份 `_d2d/v42bak/`；截图 `shot/v42ab-*`、`v42-side-sbs.png`。
## 28. v44 填充修复：学伴舞台 / 档案中栏（12-05，用户红框两处"没充满+双滚动条"）

- **症状**：① 小鹭学伴父级卡片不随视口铺满（窄屏等比后 H 变大仍 865 固定高）；② 成长档案左/右栏充满但中栏（人物形象+综合成长分）留空白，且综合成长分出现横+纵双滚动条。
- **根因**：① `.d2d-stg` CSS 固定 865（稿面高），运行态未跟随 `SH.scr.clientHeight`；② 中栏 `W1` 固定 825 而列高 `LH−40` 更大 → 空白；矮窗时 `C1.overflowY=auto` 且 **overflow-x 计算为 auto**（visible+auto 配对规则）+ 原生条未隐藏 → 纵条占宽触发横条 = 双条 absurd。
- **修复**：`buildStage` 增 `stageFit(h)`：运行态 h=max(865, scr.clientHeight−100)，输入区 top=h−303、技能卡 top=h−127 锚底、背景拉伸 h+17、IP+两侧胶囊下移 (h−865)/2 居中平衡；`SH.onH` 挂 resize；CAP 恒 865/900 保对稿。档案 `W1H=max(825,LH−40)`、成长分卡高=max(394,W1H−431)、AI 分析条 `bottom:20` 锚卡底；`C1` overflow-x 恒 hidden、y 仅矮窗 auto 且 `scrollbar-width:none`；**CAP 双轴 visible**（hidden+visible 会被计算成 auto 裁掉 orbit 上溢的稿面像素——首版 archive 对稿 max65 即此因）。
- **验收**：五视口 (1920×1080/1440×900/1280×800/900×1200/1920×800) 实测：chat 舞台=可视高铺满、输入区底隙恒 143 舞台px；archive 中栏 W1=列高、成长分卡底隙 0、hbar/vbar 全 false（矮窗 y-auto 隐藏条滚轮可用）；A/B 对 942a378 十二页：archive/chat **mean 0 max 0**，余页 0 或动效底噪；12 页 sweep 破图 0/交互全活；单文件 23334KB file:// 全绿。**push b1dcf40**。
- **教训**：overflow 单轴 auto/hidden 会联动另一轴计算值；"填充型"页面的稿面固定高只能用于 capture，运行态必须接 `onH` resize 钩子；增高构图用"锚底+中部居中"分配余量，避免单侧大空洞。
- 脚本 `_d2d/v43fill.py`；截图 `shot/v43-{chat,archive}-*.png`、`v43-chat-balanced-900x1200.png`、`v43-arch-sbs.png`、`v43b-{arch,chat}-879*.png`。
## 29. v45 综合成长分六边形补上下两维（12-05，用户报"只看到四个维度"）

- **根因**：非裁切亦非 v44 回归——`arch-radar.png` 切图只 bake 了四侧标签；稿面上下两维是独立 TEXT 节点 **38:7111 课程学习 / 38:7114 绿色素养**（父组 38:7091），v10 还原时漏装。对照修复前后截图逐像素相同证实与填充改动无关。
- **稿面真值**（34-3817.d9.json）：score 卡 34:3900 原点 (5333,880)；两标签 rel (701.7,50.6)/(701.7,222.0)，37×13，PuHuiTi 400 **9.3946/13.1524** #5F6F66 居中；下标签底 235 与图例行 238 不叠。
- **修复**：`buildArchive` 在 `img('arch-radar')` 后补两条 `T()`（wd37 al:center），六维齐全；sc overflow:hidden 不再"裁"任何稿面内容。
- **验收**：2x 同尺度 A/B 对 b1dcf40：差异 **仅两标签列 x1226–1262 / y592–771，1264px**，其余零回归；fontcheck 九档缺字 0；截图 `shot/v45-radar-fixed.png` 六维目视齐全。**push f9ef9a9**，单文件 23334KB 重打包同步。
- **教训**：切图 bake 的文本≠稿面全部文本；还原雷达/图表类节点须逐 TEXT 子节点核装，"图里只有四个标签"要先查设计树而不是先查 overflow。
## 30. v46 学伴 IP 与八胶囊水平中线对齐（12-05，用户报"线上 IP 太靠下"）

- **根因**：v44 `stageFit` 直接写 `hero.style.top=255+d`，覆盖了 `heroSet(live)` 的律动图顶坐标（255−44s−30）；且律动图视觉中心（内容 bbox y213/432）本就低于胶囊带中心 293 约 65px → 线上 IP 明显偏下。
- **修复**：新增 `HERO_D/HERO_LIVE/heroTop()` 单一顶坐标来源：live 顶 = 293−213·s（s=500/634）+ HERO_D，静态 = 255 + HERO_D；`heroSet` 与 `stageFit` 共用，IO 回调/resize 不再互相覆盖；胶囊同步 +HERO_D → 任意视口 IP 视觉中心与胶囊带中心同线。
- **验收**：1920×1080 与 900×1200 实测中心差 −0.3 / −0.2px；capture 2x 对 f9ef9a9 mean 0.0242 / max 2（静态稿面坐标未动）；目视 `shot/v46-chat-1080.png` IP 居胶囊带中线。**push（v46）**，单文件重打包同步。
- **教训**：同一元素顶坐标有多个写入者（初始化/IO 回调/resize）时必须收敛到单一函数；"对齐"要按**视觉内容 bbox 中心**而非元素盒中心（律动图含透明边）。
## 31. v47 概览地图内边距修复（12-06，用户红框"左右没间距像 bug"）

- **根因**：v43 `gateFit` 只按高向铺满 `k=(ah−40)/780`，ah>820 时 k>1 → 地图宽 1576k>1576 溢出，被 `mc.overflow:hidden` 裁切 → 左右贴边、山体两侧被切；稿面地图在卡内恒有 20 内边距（mp 布局 (20,20)）。
- **修复**：`k=min((ah−40)/780, (1616−40)/1576)`，`tx=(1576−1576k)/2`、`ty=(ah−40−780k)/2` 双轴余量均分 → 左右/上下恒 ≥20（屏幕 px 随 s 等比）；CAP ah=820 → k=1/tx=ty=0 稿面逐像素不变。
- **验收**：1920×1080 L/R=20、T/B=88；1440×900 15/111；1280×800 13.3/98.7；900×1200 9.4/388.1（均 L=R、T=B）；capture 2x 对 2809495 mean 0 / max 1；目视 `shot/v47-gate-1080.png` 地图圆角与四边留白齐全。**push（v47）**，单文件重打包同步。
- **教训**："铺满"类 transform 缩放必须双轴取 min 并均分余量，单轴铺满+裁切会把稿面内边距吃掉变成贴边观感。
## 32. v69 岗位匹配背景纹理换用户直切整图（12-10）

- **诉求**：用户调整了岗位匹配（决策）页背景视觉纹理并直切整图提供（1743×714 @2x，含左右图标簇+光斑+等高线）；旧实现 rm-ill-hero+rm-deco-l+rm-deco-r 三层拼贴有变形。
- **实现**：`assets/d2d/rm-ill-bg.png` 单层 `img(...,372.9,-12,877.2,359.3)` 等比装配（k=871.1/1731 内容宽；偏移按切图内容 bbox 左上对齐设计组 134:11512 原点 (375.4,-12)）；删除三张旧拼贴资产（09+repo）。
- **验收**：渲染 aspect 2.4414 == 素材 natural 2.4412（零拉伸）；rel 卡 (372.9,-12)；左酸绿簇芯色 centroid 与设计导出差 (−1.7,−2.1)px；破图 0、控制台 0；capture 2x 截图 `_d2d/shot/v69-roam-impl.png`、并排 `v69-card-sbs.png`（vs  live Figma 123:4540 @2x 导出 `_d2d/v68ref/ref-roam-card-new.png`）。
- **残差归因**：card 区 sim 95.5% 的残差来自尚未装配的「小鹭岗位助手」气泡节点 134:11556 与岗位卡数据顺序（并行会话 v68  scope），非纹理；纹理自身几何已按用户切图 1:1 等比落位。
- **push e351499**；单文件 26813KB 重打包同步。
## 33. v70 岗位匹配照用户最新稿更新 + 小鹭岗位助手对话入口（12-10）

- **助手入口**：稿面 134:11556 @(1393,82) 103×104（Image 90×90 r400 #FFF3D6+三層描边 + Italic Text pill 103×30 r80 #009A44，gap −16）。切图 `rm-assist-ava.png`（134:11557 @2x）；`.rm-assist` 绝对定位 + hover −3px/active .96；点击 `data-act=rmassist` → `go('chat')` + `render('conv','环太湖有哪些适合我的岗位？')`，新增 CV_QA 条目（三说三不说：13 岗清单/95 项缺口 61 已备/15 分钟补量纲动作）+ 知识 chips + 引申问。实测点击落 conv 且答案正文在域。
- **用户改动镜像**：第三筛选照稿改「岗位薪资/不限薪资」（节点名 Experience 但 characters 为薪资，visible=true）→ id rmsalary2 与 rmsalary 共享状态、双 select 显示值同步；卡 padding 40/120/0、gap 20；排序胶囊 on 33/off 34（.dt lh 17/18）+ on 描边 #E3DDCB；job 标题/副标/描述 lh 23.4/16.8/22.4；**查看更多 I123:4989;19:2692 visible=false → 不装配**（首版误加后移除）。
- **不镜像项**：稿面 Job Grid 左右列重复占位岗位（自动化/电气自动化/3C 跨列重复）→ 按既定决策保持 ROAM_JOBS 真实数据驱动与 half/half 分列。
- **验收**：assist rect (1393,82,103,104) 逐位；dd 183×38×3；sels [rmregion,rmsalary,rmsalary2]；破图 0/errs 0；fontcheck 九档 0；capture 顶部 sim 97.98%（残差=用户切图与 live 组微差 + 数据驱动列表）；整卡 97.24%。截图 `shot/v70-roam-impl.png`、`v70-assist-conv.png`、`v70-top-sbs.png`、`v70-card-sbs.png`；ref `_d2d/v70ref/ref-roam-card.png` + tree-roam-new.txt。
- **push 205a4d0**；单文件 26990KB；字体子集重跑（1555/1728 字）。
## 34. v77 第三筛选语义修正：双「岗位薪资」占位 → 经验要求（12-11，用户走查报缺陷）

- **缺陷**：v70 照稿镜像的第三筛选 rmsalary2 与第二筛选同名同选项、共享 rmsalary 状态且双 select 互相同步＝死控件；稿面该槽位图层名 Experience/Experience Label 而 characters 为薪资，系设计师占位复制。v70 未报错镜像，被用户走查指出。
- **流程新规（用户确立）**：还原即产品功能走查；稿面占位/重复/语义冲突须先报错讨论，用户授权自决时按项目背景与真实产品逻辑调整（已入长期记忆）。
- **修正（用户勾选「经验要求」）**：第三筛选改 `['经验要求','rmexp',['不限经验','应届可投','1年以内','1—3年']]`；ROAM_JOBS 13 卡补 exp 字段（应届可投 3/不限经验 3/1年以内 4/1—3年 3，四桶均非空）；renderJobs 按 exp 精确桶过滤（与地区/薪资正交）；删除 rmsalary2  remap 与双 select 同步、删除不可达 rmcat 残留逻辑；副标改「按关键词、地区、薪资与经验检索高职起点可投岗位」；岗位对照抽屉 jd-meta 增 exp chip 使筛选维度可查验。
- **几何不变**：标签与默认值均四字换四字（岗位薪资→经验要求、不限薪资→不限经验），筛选行几何与稿面逐像素不变，仅第三槽字形与副标字数（+2）为经批准的语义差异。
- **验收**：v68check 第三筛选断言改 rmexp（应届可投=3 卡/1—3年=3 卡/不串薪资/抽屉 meta 含经验档）；fontcheck 九档；单文件重打包同步。
## 35. v78 AI知识库四处走查修复 + 三统计 Count-Up（12-11，用户报障）

- **报障**：①左上搜索卡背景色"又消失"；②个人文件三统计数字要 UI Kit 数字滚动；③标题栏中间装饰线稿面没有；④上传/新建文件夹按钮与横纵切换还原不足（"感觉没做截屏比对"）。
- **根因与修复**：①v57 `figRads` 仿射中心映射错（2×2 盒 origin:0 0 + 平移 h0 → 渐变中心甩出卡外整层不可见）；改 origin:1px 1px、平移 h0−1，搜索卡三层径向恢复；o 按活稿 @2x 干净点逐层光栅标定 .26/.10/.04（稿面 fill.opacity .42/.22/.10，Figma 渐变插值空间≠CSS sRGB）；图谱卡补活稿三层径向 GRAPH_RAD（首层旋转/剪切 handles 走仿射）o=.037/.103/.079。②三统计值节点 MO 档打 data-odo/data-si，enterMotion `today||kb` 复用 studyRollSetup（Count-Up：1.4s easeOutCubic、6s 重滚、IO 视口暂停、120ms 错峰），锚点泛化为 .d2d-sum 或首个 data-odo；静帧/capture 纯文本终值。③稿面 I84:5491;19:2690 线 fill visible=false → 删 kb-rule 节点与 CSS。④新建文件夹=绿底+白 .88 合成 #E0F3E9 无描边、文字纯绿 #009A44（黑 .7 层 visible=false）；切换/筛选=gold+白 .90+黑 .02 且**黑层在上**（CSS background-image 首层为顶，旧序致底色浅 4~7/通道，chip/zebra 同根因一并修正）；未选中格 r0/选中格 r6；list/grid/filter 切图为 16×16 实例盒 @2x，旧按 12×12 矢量盒装配二次缩小 → 改 16×16 @实例原点(7,7)/(7,7)/(10,10)；选中胶囊 h33@277.5。
- **整页 1px 垂直偏移**：活稿内容原点 y=87（旧 margin 76 落 88）→ buildKb margin 75；热图"全字形边缘红"即此偏移，回正后分区 mean 7.93→2.26。
- **验收**：活稿 lastModified 12-10 重取 tree+@2x 参照 `_d2d/v78ref/`；v78diff 四分区 sim search 99.12 / graph 99.32 / head 99.30 / stats 99.49（残差=±1 device 字形量化地板+切图 AA，±2 device 平移搜索最优 0,0 证实无剩余位移）；并排目视 search/head/stats 全过；MO 抽帧 t250[17,7,0]→t700[34,23,8]→t2300[37,27,10]；v46verify 交互全过、v68check 40 项 FAILS 0；fontcheck 九档 0；单文件 26997KB。
## 36. v79 搜索卡光晕溢到父级修复（12-11，用户报"背景色跑到父级布局"）

- **根因**：v78 恢复的 figRads 径向渐变以**子元素**仿射装配（2×2 盒 matrix 放大，椭圆 rx≈2647/ry=226），覆盖域远超宿主盒；Figma fills 裁于节点自身几何，CSS 子元素不受父背景盒裁切；`.kb-search` 又不能 overflow:hidden（吉祥物草帽故意溢出卡顶 7.4px）→ 椭圆上半溢到父 kb-card 顶带/左带/卡间。
- **修复**：figRads 内先建 `.d2d-gradclip`（position:absolute;inset:0;overflow:hidden;border-radius:inherit;pointer-events:none）裁切层，渐变子元素改挂其下；宿主溢出语义不变。图谱卡 a2 自身已有 overflow:hidden，裁切层冗余但无害。
- **验收**：v78diff 增父级三区 cardtop/cardleft/cardgap → sim 99.80/99.91/99.92（溢出归零）；卡内 search 99.12 保持；草帽卡顶溢出像素与稿同；并排目视 `shot/v79-clip-sbs.png` 光晕锁卡内、父带干净；fontcheck 0；单文件 27001KB；**push dd0450e**。
## 37. v80 岗位匹配视觉增强：裁切 + 背景律动 + 标题打字机 + 主视觉入场（12-11，用户诉求）

- **裁切**：rm-ill-bg 装配 y=-12（对齐设计组原点）但 .rm-card 旧无 overflow → 背景光斑溢到顶带（用户红框）；.rm-card 加 overflow:hidden（卡内无故意溢出元素，rm-assist 在卡内），与 Figma clipsContent 语义对齐。
- **背景律动**：img() 第七参补类名 'rm-ill-bg'（旧 cls='' 致选择器落空）；enterMotion career roam 分支 moFloat(ill,5,4,9000,0,0) 整层 9s 缓慢漂移（Icon 磁片随层律动），idle 登记 moReg → capture/static/moFreeze 取消后 transform 回 none。
- **打字机**：rmTypewriter(ht) 把标题 run 拆逐字 <i class=rm-tw-ch>（继承 run 内联色），arm 类隐藏未揭示字（visibility 占位不回流），rvT 计时 260ms 起 60ms/字 + 绿 caret 闪烁跟随，播完摘 arm/caret 塌回全显；moClean 增 arm/caret 兜底清理；静帧/capture 不 arm 不拆字。
- **主视觉入场**：career units 前置 '.rm-htitle,.rm-sbar,.rm-form,.rm-assist,.rm-head'；casSel career 增 '.rm-chip,.rm-cchip,.rm-select' 级联；cvSync 切页签重跑 enterMotion 故打字机每次进入重播。
- **验收**：v80roam.py 静帧 overflow=hidden/标题全显/caret0/arm0/running0、卡顶上方 8px 与 30px 同色(245,243,234)=溢出归零；MO 早帧 sbar/htitle opacity 0（入场覆盖主视觉）、中段 5/10 字+caret、终帧 10/10+caret0+arm0+ill transform matrix(…3.38,−2.70) 律动在跑；roam 卡对稿 sim 97.17% 与 v70 基线 97.24% 同档（残差=数据驱动列表+用户切图微差，既定归因）；v68check 40 项 FAILS 0；fontcheck 0；单文件 27003KB；**push 82ba425**。
