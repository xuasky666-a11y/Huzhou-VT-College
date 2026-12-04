/* 湖职·一鹭同行 PC 汇报优化版 — 数据
   培养方案/课程/学分取自学校真实材料；岗位、薪资、权重、学情为演示样例口径。 */

const STU = {
  name: '林知远', sid: '2026010231', major: '新能源汽车技术', cohort: 2026, track: 'SGAVE',
  college: '智能制造学院', cls: '新能源 2601', advisor: '陈静（就业指导教师）',
  gpa: 3.42, coursesDone: 2, creditsEarned: 6, failed: 0
};

const PROGRAM = {
  name: '2026 级新能源汽车技术专业人才培养方案（工程师／SGAVE）',
  code: '460702', credits: 148, hours: 2632, practice: 1638,
  parts: [
    { name: '必修', value: 54, color: '#166349' },
    { name: '公共选修', value: 21.5, color: '#2f7d5c' },
    { name: '专业限选', value: 10, color: '#6aa07f' },
    { name: '专业任选', value: 15.5, color: '#9dc0a4' },
    { name: 'SGAVE', value: 15, color: '#b07a34' },
    { name: '综合实践', value: 32, color: '#3d6b75' }
  ],
  extra: [
    { name: '第二课堂', need: '不少于 6 学分', now: '0 / 6', state: '待对接', owner: '学工与团委' },
    { name: '技能证书', need: '至少 1 个高级证书', now: '未开始', state: '未开始', owner: '二级学院' },
    { name: '体质健康测试', need: '达到合格标准', now: '本学期测', state: '进行中', owner: '体育部门' }
  ]
};

const SEMESTERS = [
  { id: 1, title: '专业基础', summary: '机械基础 · 电工与电子技术', cur: true, courses: [
    { name: '机械基础', credits: 2, hours: 32, cat: '专业基础课', state: '在修' },
    { name: '电工与电子技术', credits: 4, hours: 64, cat: '专业基础课', state: '在修' },
    { name: '军事技能', credits: 2, hours: 32, cat: '公共基础课', state: '在修' },
    { name: '思想道德与法治', credits: 3, hours: 48, cat: '公共基础课', state: '在修' }
  ]},
  { id: 2, title: '构造与感知', summary: '构造 · 制图 · 传感与岗位认知', courses: [
    { name: '工程制图与计算机绘图', credits: 4, hours: 64, cat: '专业核心课', state: '未开始' },
    { name: '新能源汽车构造', credits: 4, hours: 64, cat: '专业核心课', state: '未开始' },
    { name: '传感器与检测技术', credits: 2, hours: 32, cat: '专业核心课', state: '未开始' },
    { name: '产业与岗位认知', credits: 0.5, hours: 8, cat: '专业拓展课', state: '未开始' }
  ]},
  { id: 3, title: '电气与驱动', summary: '车身制造 · 电气 · 驱动电机', fork: '专业限选：模块四选二', courses: [
    { name: '新能源汽车车身智能制造', credits: 2, hours: 32, cat: '专业核心课', state: '未开始' },
    { name: '新能源汽车电气技术', credits: 3, hours: 48, cat: '专业核心课', state: '未开始' },
    { name: '新能源汽车驱动电机及控制技术', credits: 4, hours: 64, cat: '专业核心课', state: '未开始' },
    { name: '汽车 3D 设计绘图', credits: 3, hours: 48, cat: '专业拓展课', state: '未开始' }
  ]},
  { id: 4, title: '底盘与整车', summary: '底盘 · 智能制造 · 总装', courses: [
    { name: '新能源汽车底盘技术', credits: 4, hours: 64, cat: '专业核心课', state: '未开始' },
    { name: '汽车智能制造技术', credits: 2, hours: 32, cat: '专业核心课', state: '未开始' },
    { name: '新能源汽车总装技术', credits: 2, hours: 32, cat: '专业核心课', state: '未开始' },
    { name: '校外岗位实习', credits: 4, hours: 96, cat: '综合实践', state: '未开始' }
  ]},
  { id: 5, title: '系统诊断', summary: '电气 · 驱动 · 电池 · 高压 · 底盘诊断', fork: '路线分流：三条路线选一', courses: [
    { name: '电气系统诊断与维修', credits: 3, hours: 48, cat: 'SGAVE', state: '未开始' },
    { name: '驱动电机系统诊断与维修', credits: 3, hours: 48, cat: 'SGAVE', state: '未开始' },
    { name: '动力电池系统诊断与维修', credits: 3, hours: 48, cat: 'SGAVE', state: '未开始' },
    { name: '高压系统诊断与维修', credits: 3, hours: 48, cat: 'SGAVE', state: '未开始' },
    { name: '岗位综合实践', credits: 5, hours: 120, cat: '综合实践', state: '未开始' }
  ]},
  { id: 6, title: '毕业实践', summary: '毕业实习 · 毕业设计', courses: [
    { name: '毕业实习', credits: 12, hours: 480, cat: '综合实践', state: '未开始' },
    { name: '毕业设计', credits: 6, hours: 240, cat: '综合实践', state: '未开始' }
  ]}
];

/* 六个目标岗位（推荐与路径用） */
const JOBS = [
  { id: 'j1', name: '汽车零部件质量检验员', company: '湖州某动力电池企业', salary: '5—6.5K', area: '湖州·长兴', city: 'changxing', size: '1000 人以上', tag: '专业相关', exp: '应届', support: ['动力电池检测技术', '汽车智能制造技术'], weight: 1.30, fit: 82 },
  { id: 'j2', name: '汽车零部件装调员', company: '湖州某新能源汽车零部件企业', salary: '5.5—7K', area: '湖州·南太湖新区', city: 'huzhou', size: '50—100 人', tag: '专业相关', exp: '应届', support: ['新能源汽车总装技术', '新能源汽车电气技术'], weight: 1.25, fit: 76 },
  { id: 'j3', name: '售后服务顾问', company: '无锡某汽车检测机构', salary: '5.5—7.5K', area: '湖州·南太湖新区', city: 'huzhou', size: '500—1000 人', tag: '专业相关', exp: '经验不限', support: ['驱动电机及控制技术', '新能源汽车充电技术'], weight: 1.10, fit: 71 },
  { id: 'j4', name: '试制试验技术员', company: '苏州某整车厂试制中心', salary: '6—8K', area: '江苏·苏州', city: 'suzhou', size: '1000 人以上', tag: '环太湖', exp: '应届', support: ['汽车 3D 设计绘图', '汽车智能制造技术'], weight: 0.90, fit: 64 },
  { id: 'j5', name: '销售顾问', company: '湖州某新能源汽车零部件企业', salary: '5.5—7K', area: '湖州·南太湖新区', city: 'huzhou', size: '500—1000 人', tag: '跨行业', exp: '经验不限', support: ['产业与岗位认知', '新能源汽车构造'], weight: 1.00, fit: 95 },
  { id: 'j6', name: '新媒体运营助理', company: '湖州某文旅企业', salary: '4.5—6K', area: '湖州·吴兴', city: 'wuxing', size: '20—50 人', tag: '跨行业', exp: '经验不限', support: ['产业与岗位认知'], weight: 0.95, fit: 52 }
];

/* 岗位库扩充条目（仅浏览，不设目标路径） */
const JOB_LIB_EXTRA = [
  { id: 'x1', name: '电池工艺技术员', company: '湖州某锂电材料企业', salary: '5.5—7.5K', area: '湖州·德清', city: 'deqing', size: '500—1000 人', tag: '专业相关', exp: '应届', support: ['动力电池检测技术', '传感器与检测技术'], weight: 1.15, fit: 70 },
  { id: 'x2', name: '充电桩运维技术员', company: '湖州某新能源汽车零部件企业', salary: '6—8K', area: '湖州·南太湖新区', city: 'huzhou', size: '200—500 人', tag: '专业相关', exp: '经验不限', support: ['新能源汽车充电技术', '电工与电子技术'], weight: 1.05, fit: 85 },
  { id: 'x3', name: '绿色文旅运营助理', company: '安吉某生态文旅企业', salary: '4—5.5K', area: '湖州·安吉', city: 'anji', size: '20—50 人', tag: '跨行业', exp: '经验不限', support: ['产业与岗位认知', '绿色素养实践'], weight: 0.90, fit: 48 },
  { id: 'x4', name: '试验认证助理工程师', company: '无锡某汽车检测机构', salary: '6—8K', area: '江苏·无锡', city: 'wuxi', size: '1000 人以上', tag: '环太湖', exp: '应届', support: ['汽车智能制造技术', '试验数据分析'], weight: 0.95, fit: 60 }
];


/* v25：岗位库扩充至稿面统计口径（29 在库 / 17 专业相关 / 9 城） */
const JOB_LIB_V25 = [
  { id: 'v01', name: '电池检测技术员', company: '长兴某动力电池企业', salary: '5—6.5K', area: '湖州·长兴', city: 'changxing', size: '1000 人以上', tag: '专业相关', exp: '应届', support: ['动力电池检测技术'], weight: 1.2, fit: 80 },
  { id: 'v02', name: '电芯工艺助理', company: '长兴某锂电材料企业', salary: '5—6K', area: '湖州·长兴', city: 'changxing', size: '500—1000 人', tag: '专业相关', exp: '应届', support: ['动力电池检测技术'], weight: 1.1, fit: 74 },
  { id: 'v03', name: '整车质检员', company: '吴兴某新能源整车厂', salary: '5.5—7K', area: '湖州·吴兴', city: 'wuxing', size: '1000 人以上', tag: '专业相关', exp: '应届', support: ['汽车智能制造技术'], weight: 1.2, fit: 78 },
  { id: 'v04', name: '总装工艺技术员', company: '吴兴某新能源整车厂', salary: '5.5—7K', area: '湖州·吴兴', city: 'wuxing', size: '1000 人以上', tag: '专业相关', exp: '应届', support: ['新能源汽车总装技术'], weight: 1.15, fit: 76 },
  { id: 'v05', name: '底盘装调员', company: '吴兴某底盘系统企业', salary: '5—6.5K', area: '湖州·吴兴', city: 'wuxing', size: '500—1000 人', tag: '专业相关', exp: '应届', support: ['新能源汽车底盘技术'], weight: 1.1, fit: 72 },
  { id: 'v06', name: '电驱测试技术员', company: '吴兴某电驱系统企业', salary: '6—8K', area: '湖州·吴兴', city: 'wuxing', size: '200—500 人', tag: '专业相关', exp: '应届', support: ['驱动电机及控制技术'], weight: 1.2, fit: 80 },
  { id: 'v07', name: '高压安全检测员', company: '吴兴某检测认证机构', salary: '6—8K', area: '湖州·吴兴', city: 'wuxing', size: '100—500 人', tag: '专业相关', exp: '经验不限', support: ['高压系统诊断与维修'], weight: 1.15, fit: 75 },
  { id: 'v09', name: '充电桩巡检员', company: '湖州市区某能源服务公司', salary: '4.5—6K', area: '湖州·吴兴', city: 'wuxing', size: '100—500 人', tag: '专业相关', exp: '经验不限', support: ['新能源汽车充电技术'], weight: 1.05, fit: 66 },
  { id: 'v10', name: '电池回收工艺员', company: '安吉某再生资源企业', salary: '4.5—6K', area: '湖州·安吉', city: 'anji', size: '100—500 人', tag: '专业相关', exp: '应届', support: ['绿色素养实践'], weight: 1.0, fit: 64 },
  { id: 'v12', name: '锂电材料质检员', company: '德清某锂电材料企业', salary: '5—6.5K', area: '湖州·德清', city: 'deqing', size: '500—1000 人', tag: '专业相关', exp: '应届', support: ['动力电池检测技术'], weight: 1.1, fit: 72 },
  { id: 'v13', name: '储能系统运维员', company: '德清某储能科技企业', salary: '5.5—7K', area: '湖州·德清', city: 'deqing', size: '100—500 人', tag: '专业相关', exp: '应届', support: ['新能源汽车电气技术'], weight: 1.1, fit: 70 },
  { id: 'v14', name: '试制试验技术员', company: '苏州某整车厂试制中心', salary: '6—8K', area: '江苏·苏州', city: 'suzhou', size: '1000 人以上', tag: '环太湖', exp: '应届', support: ['汽车智能制造技术'], weight: 0.95, fit: 66 },
  { id: 'v15', name: '整车试验助理', company: '苏州某汽车检测机构', salary: '5.5—7K', area: '江苏·苏州', city: 'suzhou', size: '500—1000 人', tag: '环太湖', exp: '应届', support: ['试验数据分析'], weight: 0.95, fit: 64 },
  { id: 'v16', name: '零部件测量员', company: '苏州某精密零部件企业', salary: '5—6.5K', area: '江苏·苏州', city: 'suzhou', size: '500—1000 人', tag: '环太湖', exp: '应届', support: ['汽车 3D 设计绘图'], weight: 0.9, fit: 62 },
  { id: 'v17', name: '检测认证助理', company: '无锡某汽车检测机构', salary: '5.5—7.5K', area: '江苏·无锡', city: 'wuxi', size: '500—1000 人', tag: '环太湖', exp: '应届', support: ['试验数据分析'], weight: 0.95, fit: 66 },
  { id: 'v18', name: '电池包测试员', company: '无锡某电池系统企业', salary: '6—8K', area: '江苏·无锡', city: 'wuxi', size: '500—1000 人', tag: '环太湖', exp: '应届', support: ['动力电池检测技术'], weight: 1.0, fit: 70 },
  { id: 'v19', name: '电驱装配技术员', company: '无锡某电驱系统企业', salary: '5.5—7K', area: '江苏·无锡', city: 'wuxi', size: '200—500 人', tag: '环太湖', exp: '应届', support: ['驱动电机及控制技术'], weight: 1.0, fit: 68 },
  { id: 'v20', name: '汽车销售顾问', company: '杭州某汽车销售集团', salary: '5—9K', area: '浙江·杭州', city: 'hangzhou', size: '200—500 人', tag: '跨行业', exp: '经验不限', support: ['产业与岗位认知'], weight: 0.95, fit: 56 },
  { id: 'v22', name: '南浔电梯维保技术员', company: '南浔某电梯制造企业', salary: '5—6.5K', area: '湖州·南浔', city: 'nanxun', size: '500—1000 人', tag: '专业相关', exp: '应届', support: ['电工与电子技术'], weight: 1.0, fit: 66 }
];

const CURRENT_JOB_DEFAULT = 'j1';

/* 岗位日常一句话（详情抽屉用，演示口径） */
const JOB_DUTY = {
  j1: '按检验单核对尺寸、外观与电性能，记录数据、判定合格与否，异常时开不合格单并追到批次。',
  j2: '照工艺单把零部件装到指定位置，拧到规定扭矩、做完自检，再流转到下一道工序。',
  j3: '接待车主、听清故障描述，转成维修工单交给车间，修完回访并把费用讲明白。',
  j4: '跟着试制计划装样件、跑试验，记录温度振动数据，把样件和量产件的差异写清楚。',
  j5: '在门店讲清一台车好在哪，陪试驾、算方案，成交后把交付与售后衔接好。',
  j6: '给企业账号选题、写图文、剪短视频，盯发布后的数据，下周据此改选题。',
  x1: '在锂电材料产线盯工艺参数，取样送检、比对曲线，参数漂了先停线再报工艺工程师。',
  x2: '巡检充电桩与配电柜，处理离线与故障工单，做完绝缘检测再恢复上线。',
  x3: '把生态文旅线路讲给游客听，带自然教育活动，顺手记录物料回收与用电情况。',
  x4: '按标准做整车与零部件试验，操作台架、导出报告，认证资料缺一项都补不齐。'
};

const TODAY = {
  date: '11 月 30 日 周一', week: '第 12 教学周', weather: '9° 多云 · 湖边风大，带件外套',
  classes: [
    { time: '08:00—09:35', name: '电工与电子技术', room: '智造楼 B108 实训室', teacher: '李工', tag: '实验课' },
    { time: '10:05—11:40', name: '机械基础', room: '智造楼 A302', teacher: '王工', tag: '理论课' },
    { time: '14:00—15:35', name: '绿色素养讲座：电池的一生', room: '图书馆报告厅', teacher: '学工办 · 环保协会', tag: '讲座' }
  ],
  todo: [
    { id: 't1', text: '电工实验报告第 2 次', due: '今天课上交', from: '课程任务' },
    { id: 't2', text: '检验记录练习第 2 步', due: '本周内', from: '你自己确认' },
    { id: 't3', text: '技能证书清单核对', due: '待学院确认', from: '小鹭提醒' }
  ]
};

const MEMORY_DEFAULT = [
  { id: 'm1', text: '对动手拆装更感兴趣，理论课听不进去', from: '本人自述', time: '11-03' },
  { id: 'm2', text: '2026 级新能源 SGAVE 方案，培养要求 148 学分', from: '学校记录', time: '入学前' },
  { id: 'm3', text: '想先了解检测方向，怕自己不够细心', from: '本人自述', time: '11-05' },
  { id: 'm4', text: '建议先做一次检验记录练习', from: 'AI 建议', time: '11-05' },
  { id: 'm5', text: '可以先按检测方向准备一份记录，证书的事下周面谈', from: '教师反馈', time: '11-06' }
];

const RECORDS_DEFAULT = [
  { id: 'r1', title: '做了一份检验记录', date: '11-05', type: '练习', text: '读数比想象中慢，写单位的时候犹豫了一下。下次先把范围和单位抄在纸上再念。' },
  { id: 'r2', title: '身边用电与回收观察', date: '11-02', type: '绿色观察', text: '实训室的废旧电池回收箱贴了标签，但没人说清回收后的流程。' }
];

const NEWS = [
  { title: '充电网络继续扩大，县域覆盖提速', source: '国家能源局', date: '10-22', tag: '产业' },
  { title: '电池护照记录了什么？', source: '宁德时代', date: '10-12', tag: '产业' },
  { title: '从样车抽检看汽车质量', source: '工信部', date: '07-24', tag: '质量' }
];
const ACTIVITIES = [
  { title: '校园美育活动 · 湖笔书法工作坊', source: '学工部', date: '12-03', tag: '美育', place: '人文楼 201' },
  { title: '新能源汽车技能大赛校赛报名', source: '智能制造学院', date: '12-10 截止', tag: '竞赛', place: '智造楼实训中心' },
  { title: '废旧电池回收志愿行动', source: '团委 · 环保协会', date: '12-05', tag: '绿色', place: '各实训楼回收点' }
];
const GREEN = {
  intro: '绿色素养是湖职的育人特色：从身边用电、电池回收到绿色制造，培养方案里就有对应的课程与实践。学伴会在日常服务里有意识地把它带出来。',
  courses: ['思想道德与法治（生态观）', '新能源汽车构造（电池全生命周期）', '岗位综合实践（绿色制造规范）'],
  acts: [
    { name: '身边用电与回收观察', state: '进行中', evidence: '本人观察记录 1 条' },
    { name: '废旧电池回收志愿行动', state: '可报名', evidence: '活动名单比对 · 12-05' },
    { name: '绿色素养讲座：电池的一生', state: '今天 14:00', evidence: '听讲记录' }
  ]
};

/* 学年服务节点（一期 12 个；data 标注数据是否已具备） */
const NODES = [
  { id: 'n1', m: '8 月 · 报到前', label: '入学锦囊', when: '报到前 7 天', state: 'done', data: '已具备',
    title: '还有 7 天，先把三件事办了', body: '① 完成线上报到与宿舍选择；② 绑定校园卡与统一身份；③ 做一份 3 分钟的专业认知小测，我好知道从哪儿陪你。', tip: '本节点共推送 2 次（前 7 天 / 前 1 天）。依据：迎新流程。', act: '去办这三件事', target: 'today' },
  { id: 'n2', m: '9 月 · 报到日', label: '第一张白鹭卡', when: '报到当天', state: 'done', data: '已具备',
    title: '欢迎来到西塞山下', body: '这是你的「栖岸卡」：从今天起，你的每一次学习、实践与求职都会被记在这条山径上。先去认一认你的专业。', tip: '动作：领取新生任务包（5 个 10 分钟内可完成的小任务）。', act: '领取任务包', target: 'path' },
  { id: 'n3', m: '9 月 · 第 1 周', label: '第一课导航', when: '开课第 1 周', state: 'done', data: '已具备',
    title: '这学期你一共 4 门课', body: '我把培养方案拆成了六个学期。第一阶段的重点只有一件事：把《机械基础》和《电工与电子技术》的底打牢——它们是后面专业课的先修。', tip: '依据：2026 级新能源汽车技术人才培养方案（SGAVE）。', act: '看我的路径', target: 'path' },
  { id: 'n4', m: '10 月 · 第 4 周', label: '节律体检', when: '开课第 4 周', state: 'done', data: '待对接',
    title: '学习节律，想不想一起看看', body: '等作业平台接通后，我可以帮你看看提交时间和正确率的关系，排一个不熬夜的尝试计划。现在先从不缺实验课开始。', tip: '作业提交数据待教学平台对接，本节点先以课程提醒降级呈现。', act: '看今日课表', target: 'today' },
  { id: 'n5', m: '11 月 · 第 8 周', label: '期中补强', when: '第 8 周', state: 'done', data: '待对接',
    title: '期中过去了，哪里还卡着', body: '错题数据接通后，我会只挑你最卡的一个知识点，给一个 25 分钟的补强包。现在可以先约一次学伴答疑。', tip: '优先提醒成绩下滑风险高的学生，其余不打扰。', act: '问小鹭', target: 'chat' },
  { id: 'n6', m: '11 月 · 选课周', label: '方案体检', when: '选课前 3 天', state: 'done', data: '已具备',
    title: '下学期的课，别选错顺序', body: '第 3 学期专业限选是模块四选二。按你现在的检测方向，我建议模块 B 检测与质量＋模块 D 电池与电气，先修关系我都核过了。', tip: '依据：培养方案学期课程表 + 你的目标岗位路径。选课仍在教务系统完成。', act: '看岔口说明', target: 'path' },
  { id: 'n7', m: '12 月 · 第 12–16 周', label: '期末冲刺', when: '第 12 周起', state: 'now', data: '已具备',
    title: '期末还有 4 周，先把最稳的分拿住', body: '《电工与电子技术》实验报告还差第 2 次，《机械基础》平时分稳。这周把报告交掉，再每天留 20 分钟给制图预习，期末会从容很多。', tip: '依据：本学期课程任务 + 你的待办。每日最多 1 条提醒，可推迟。', act: '看今日任务', target: 'today' },
  { id: 'n8', m: '1 月 · 成绩发布', label: '成绩解读', when: '成绩发布当日', state: 'next', data: '待对接',
    title: '这学期，你进步最大的是哪门', body: '成绩接通后，我只和上学期的你比，不排名。进步最大的一门，值得写进成长记录。', tip: '仅展示本人数据；不显示班级排名与平均分对比。', act: '看成长档案', target: 'archive' },
  { id: 'n9', m: '1–2 月 · 寒假', label: '返乡实践', when: '寒假第 2 周', state: 'next', data: '待对接',
    title: '寒假可以顺手推进一个证', body: '低压电工操作证的培训报名通常在年初。证书名录学院确认后，我会把报名时间和备考清单一起给你。', tip: '证书信息由二级学院维护；名录待确认前不承诺具体时间。', act: '看证书支线', target: 'path' },
  { id: 'n10', m: '3 月 · 春季开学', label: '方向再确认', when: '开学第 1 周', state: 'next', data: '已具备',
    title: '新学期，方向要不要再想想', body: '大一下是了解岗位的好时候。看看岗位地图，环湖州的企业春招实习已经开始放名额了。', tip: '换方向随时可以，已认定的学分与记录不动。', act: '看岗位地图', target: 'career' },
  { id: 'n11', m: '4–5 月 · 技能节', label: '竞赛与作品', when: '技能节期间', state: 'next', data: '已具备',
    title: '校赛报名开了，要不要试一次', body: '新能源汽车技能大赛校赛开始报名。按你的检测方向，检验记录练习做扎实了，就是很好的参赛底子。', tip: '参赛证明与获奖记录由二级学院认定。', act: '看竞赛支线', target: 'path' },
  { id: 'n12', m: '6 月 · 毕业季', label: '离校清单', when: '毕业前 30 天', state: 'next', data: '待对接',
    title: '离校前，把几件事办完', body: '学分核对、图书归还、实习鉴定盖章、校友卡领取。清单与教务、图书馆实时核对后，我会逐项陪你办完。', tip: '面向毕业班；2026 级将在 2029 年启用本节点。', act: '看毕业核对', target: 'archive' }
];

const AVATARS = [
  { id: 'pine', name: '松林', color: '#cfe0c6', ring: '#8fb79c', tag: '沉一点的绿' },
  { id: 'lake', name: '湖蓝', color: '#c6dbe2', ring: '#8fb3c4', tag: '安静的蓝' },
  { id: 'sun', name: '暖阳', color: '#efe0c2', ring: '#d3b884', tag: '亮一点的黄' },
  { id: 'clay', name: '陶土', color: '#e6cfc6', ring: '#c49f93', tag: '偏暖的橙' }
];

const JOB_PLANS = {
  j1: { cert: [
      { name: '低压电工操作证', state: '未开始', evidence: '培训记录 + 证书编号' },
      { name: '新能源汽车维修工（高级）', state: '未开始', evidence: '等级证书编号' },
      { name: '质量检验员岗位培训', state: '待对接', evidence: '企业培训证明' } ],
    race: [ { name: '新能源汽车技能大赛（校赛）', state: '未开始', evidence: '报名表 + 获奖证明' }, { name: '质量检验技能比武', state: '待对接', evidence: '赛项是否开设待定' } ],
    practice: [ { name: '检验岗位认识实习', state: '未开始', evidence: '实习协议 + 单位鉴定' }, { name: '一次完整检验记录', state: '进行中', evidence: '记录表照片或文字' } ] },
  j2: { cert: [ { name: '低压电工操作证', state: '未开始', evidence: '培训记录 + 证书编号' }, { name: '装配钳工（中级）', state: '未开始', evidence: '等级证书编号' } ],
    race: [ { name: '新能源汽车技能大赛（校赛）', state: '未开始', evidence: '报名表 + 获奖证明' }, { name: '装配工艺编程赛项', state: '未开始', evidence: '参赛证明' } ],
    practice: [ { name: '总装线岗位实习', state: '未开始', evidence: '实习协议 + 单位鉴定' }, { name: '按工艺单完成一次装配', state: '进行中', evidence: '工艺单 + 复核签名' } ] },
  j3: { cert: [ { name: '低压电工操作证', state: '未开始', evidence: '培训记录 + 证书编号' }, { name: '汽车维修工（高级）', state: '未开始', evidence: '等级证书编号' } ],
    race: [ { name: '售后服务技能赛项', state: '待对接', evidence: '赛项是否开设待定' } ],
    practice: [ { name: '售后接待岗位实习', state: '未开始', evidence: '实习协议 + 单位鉴定' }, { name: '一次客户问题转工单练习', state: '未开始', evidence: '工单样例' } ] },
  j4: { cert: [ { name: '汽车 3D 绘图软件认证', state: '未开始', evidence: '认证编号' }, { name: '新能源汽车维修工（高级）', state: '未开始', evidence: '等级证书编号' } ],
    race: [ { name: '智能汽车竞赛', state: '未开始', evidence: '参赛证明' }, { name: '汽车设计类赛项', state: '未开始', evidence: '参赛证明' } ],
    practice: [ { name: '试制试验岗位实践', state: '未开始', evidence: '实践报告' } ] },
  j5: { cert: [ { name: '普通话水平测试', state: '未开始', evidence: '等级证书编号' } ],
    race: [ { name: '汽车营销赛项', state: '未开始', evidence: '参赛证明' } ],
    practice: [ { name: '销售门店跟岗实践', state: '未开始', evidence: '实践报告 + 单位评价' }, { name: '一次产品讲解练习', state: '未开始', evidence: '讲解录音或提纲' } ] },
  j6: { cert: [ { name: '新媒体运营技能证书', state: '待对接', evidence: '证书清单待学院确认' } ],
    race: [ { name: '创新创业类赛项', state: '未开始', evidence: '参赛证明' } ],
    practice: [ { name: '企业账号运营实践', state: '未开始', evidence: '作品链接 + 单位评价' }, { name: '写一篇产品图文', state: '未开始', evidence: '发布链接或稿子' } ] }
};

const JOB_PATHS = {
  j1: { route: '质量与检测路线', fork3: ['模块B 检测与质量', '模块D 电池与电气'],
    s4add: [{ name: '动力电池检测技术', tag: '方向课', cred: 3 }],
    s5set: [ { name: '动力电池系统诊断与维修', tag: '路线课', cred: 3 }, { name: '电气系统诊断与维修', tag: '路线课', cred: 3 }, { name: '质量体系与检验规范', tag: '方向课', cred: 2 } ],
    focus: { 1: '先打电工与机械基础，实验课一次不缺', 2: '认全构造与制图，留意哪些项要检测', 3: '进检测模块，学会照着检验单核对', 4: '动力电池检测加质量体系，能独立填一张记录', 5: '系统诊断与高压安全，进企业做检验岗实践', 6: '毕业设计做一份完整的检验方案' },
    gaps: ['动力电池检测技术（第 4 学期开课）', '新能源汽车维修工（高级）', '一次完整检验记录'] },
  j2: { route: '总装与装调路线', fork3: ['模块A 装调工艺', '模块D 电池与电气'],
    s4add: [{ name: '总装工艺与工装', tag: '方向课', cred: 3 }],
    s5set: [ { name: '新能源汽车总装技术', tag: '路线课', cred: 3 }, { name: '电气系统诊断与维修', tag: '路线课', cred: 3 }, { name: '装配工艺编程', tag: '方向课', cred: 2 } ],
    focus: { 1: '机械基础是装调的手感来源，多上手', 2: '看懂图纸与配合公差', 3: '进装调模块，按工艺单走一遍工序', 4: '总装工艺与工装，能说出每道工序为什么这么排', 5: '总装与诊断并行，进总装线实践', 6: '毕业设计做一条工序的改善方案' },
    gaps: ['总装工艺与工装（第 4 学期开课）', '装配钳工（中级）', '按工艺单完成一次装配'] },
  j3: { route: '诊断与服务路线', fork3: ['模块C 电气与驱动', '模块D 电池与电气'],
    s4add: [{ name: '售后服务流程与工单', tag: '方向课', cred: 2 }],
    s5set: [ { name: '电气系统诊断与维修', tag: '路线课', cred: 3 }, { name: '底盘系统诊断与维修', tag: '路线课', cred: 3 }, { name: '高压系统诊断与维修', tag: '路线课', cred: 3 } ],
    focus: { 1: '电工基础决定后面能不能听懂故障现象', 2: '构造与传感，先把车看明白', 3: '电气与驱动模块，能复述常见故障', 4: '售后流程与工单，练着把车主的话转成工单', 5: '三门诊断课打底，进售后岗位实践', 6: '毕业设计做一个典型故障的诊断记录' },
    gaps: ['售后服务流程与工单（第 4 学期开课）', '汽车维修工（高级）', '一次客户问题转工单练习'] },
  j4: { route: '试制与工艺路线', fork3: ['模块A 装调工艺', '模块C 电气与驱动'],
    s4add: [{ name: '样件试制与试验设计', tag: '方向课', cred: 3 }],
    s5set: [ { name: '底盘系统诊断与维修', tag: '路线课', cred: 3 }, { name: '电气系统诊断与维修', tag: '路线课', cred: 3 }, { name: '试验数据分析', tag: '方向课', cred: 2 } ],
    focus: { 1: '机械与电工并行，数学别落下', 2: '制图是试制的语言，画准一张图', 3: '装调与电气模块，知道样件怎么做出来', 4: '试制与试验设计，能写清试验条件', 5: '诊断课加数据分析，进试制中心实践', 6: '毕业设计做一组样件的前后对比' },
    gaps: ['样件试制与试验设计（第 4 学期开课）', '汽车 3D 绘图软件认证', '一组样件的对比记录'] },
  j5: { route: '销售与客户路线', fork3: ['模块B 检测与质量', '模块A 装调工艺'],
    s4add: [{ name: '客户沟通与产品讲解', tag: '方向课', cred: 2 }],
    s5set: [ { name: '新能源汽车充电技术', tag: '路线课', cred: 3 }, { name: '汽车营销实务', tag: '方向课', cred: 2 }, { name: '岗位综合实践（销售岗）', tag: '实践', cred: 3 } ],
    focus: { 1: '先懂车，才讲得清车好在哪', 2: '构造与制图，客户问细节时不慌', 3: '检测与装调模块，知道质量从哪来', 4: '客户沟通与产品讲解，练一次完整讲车', 5: '充电与营销实务，进门店跟岗', 6: '毕业设计做一份区域客户需求分析' },
    gaps: ['客户沟通与产品讲解（第 4 学期开课）', '普通话水平测试', '一次产品讲解录音'] },
  j6: { route: '内容与传播路线', fork3: ['模块B 检测与质量', '模块C 电气与驱动'],
    s4add: [{ name: '短视频拍摄与图文编辑', tag: '方向课', cred: 2 }],
    s5set: [ { name: '新能源汽车充电技术', tag: '路线课', cred: 3 }, { name: '产业与品牌传播', tag: '方向课', cred: 2 }, { name: '岗位综合实践（内容岗）', tag: '实践', cred: 3 } ],
    focus: { 1: '先把专业术语搞懂，写东西才不出错', 2: '构造与传感，能讲清一台车由什么组成', 3: '检测与电气模块，找得到可写的选题', 4: '拍摄与编辑，先做出三条能发的图文', 5: '充电技术与品牌传播，进企业账号实践', 6: '毕业设计做一个专业内容的账号方案' },
    gaps: ['短视频拍摄与图文编辑（第 4 学期开课）', '新媒体运营技能证书', '一条能发布的成品'] }
};

/* 岗位地图城市坐标（叠在太湖实景插画上，风格化示意，非精确地理） */
const CITIES = [
  { id: 'huzhou', name: '湖州市区', x: 456, y: 384, ring: '环湖州' },
  { id: 'wuxing', name: '吴兴', x: 352, y: 412, ring: '环湖州' },
  { id: 'nanxun', name: '南浔', x: 600, y: 368, ring: '环湖州' },
  { id: 'changxing', name: '长兴', x: 250, y: 128, ring: '环湖州' },
  { id: 'anji', name: '安吉', x: 140, y: 446, ring: '环湖州' },
  { id: 'deqing', name: '德清', x: 398, y: 486, ring: '环湖州' },
  { id: 'hangzhou', name: '杭州', x: 210, y: 540, ring: '浙江' },
  { id: 'suzhou', name: '苏州', x: 700, y: 258, ring: '环太湖' },
  { id: 'wuxi', name: '无锡', x: 471, y: 99, ring: '环太湖' }
];
/* 本校出发通勤示意（演示口径） */
const CITY_COMMUTE = {
  huzhou: '本校所在', wuxing: '约 15 分钟', nanxun: '约 35 分钟', changxing: '约 40 分钟',
  anji: '约 50 分钟', deqing: '约 30 分钟', hangzhou: '约 40 分钟 · 高铁', suzhou: '约 1 小时 · 高铁', wuxi: '约 50 分钟 · 高铁'
};
/* 成长档案 · 六维考核（权重合计 100；班级 / 专业均分为演示口径） */
const ARCH_DIMS = [
  { id: 'study', icon: 'book', name: '课程学习', w: 30, cls: 68, maj: 74 },
  { id: 'cert', icon: 'award', name: '证书技能', w: 15, cls: 45, maj: 50 },
  { id: 'prac', icon: 'briefcase', name: '实践经历', w: 20, cls: 40, maj: 48 },
  { id: 'green', icon: 'leaf', name: '绿色素养', w: 15, cls: 62, maj: 66 },
  { id: 'res', icon: 'library', name: '资源使用', w: 10, cls: 50, maj: 55 },
  { id: 'rec', icon: 'edit', name: '成长记录', w: 10, cls: 40, maj: 46 }
];
const ARCH_TABS = [
  { id: 'profile', icon: 'idcard', t: '能力画像' },
  { id: 'records', icon: 'edit', t: '成长记录' },
  { id: 'credits', icon: 'award', t: '学分毕业' },
  { id: 'green', icon: 'leaf', t: '绿色素养' },
  { id: 'certs', icon: 'briefcase', t: '证书实践' },
  { id: 'footprint', icon: 'library', t: '资源足迹' }
];

/* 城市产业带标签（汇报示意口径，与在库岗位企业所在行业一致，待就业部门确认） */
const CITY_IND = {
  huzhou: '新能源汽车', wuxing: '汽车服务', changxing: '动力电池',
  anji: '生态文旅', deqing: '锂电材料', hangzhou: '汽车销售', suzhou: '整车试制', wuxi: '汽车检测'
};

/* 学伴对话脚本（未接真实模型，示意回复） */
const CHAT_INTENTS = [
  { key: 'why', chip: '这些课学来干嘛', kw: ['学来干嘛', '为什么学', '有什么用', '干嘛'],
    reply: [
      { t: '你现在这学期四门课，我按你的检测方向说：《电工与电子技术》是后面看懂电池与高压系统的地基；《机械基础》让你读得懂检验单上的公差和配合。它们不是孤立的课，是路径上第 1 学期的两块垫脚石。' },
      { t: '想看整条路怎么走，可以去三年路径页，我把每门课和岗位的关系都标出来了。', src: '依据：2026 级新能源汽车技术培养方案（SGAVE）· 课程支撑关系', act: { label: '看三年路径', page: 'path' } }
    ] },
  { key: 'switch', chip: '我想换方向', kw: ['换方向', '换岗位', '不想做检测', '换专业'],
    reply: [
      { t: '可以换，而且随时能换。换的是第 3 学期限选模块、第 4 学期方向课、第 5 学期路线课，还有证书、竞赛、实践三条支线；公共基础课、毕业实践和你已经写下的记录都不动。' },
      { t: '不用急着定。先去岗位地图看看环湖州的企业都在招什么人，对比一下再决定。', src: '依据：岗位路径模板 · 选择层变更规则', act: { label: '去岗位地图', page: 'career' } }
    ] },
  { key: 'fail', chip: '挂科了怎么办', kw: ['挂科', '不及格', '考砸', '重修'],
    reply: [
      { t: '先别慌，一次没过不代表这条路断了。按学校学籍管理的一般口径，不及格课程可以重修，重修通过后学分照常计入；具体安排以教务通知为准，我不替教务下结论。' },
      { t: '你现在没有不及格记录。如果是担心期末，我们可以先把最卡的一章挑出来，每天 20 分钟补一补。', src: '依据：学籍管理办法（样例口径，正式以教务文件为准）', act: { label: '看学分核对', page: 'archive' } }
    ] },
  { key: 'grad', chip: '离毕业还差什么', kw: ['毕业', '还差', '学分够', '148'],
    reply: [
      { t: '按 2026 级方案，毕业要 148 学分，你现在已修 6、在修 11，还差 131 学分——这是新生第一学期的正常进度，不用焦虑。' },
      { t: '除了学分，还有三件事：第二课堂不少于 6 学分（待对接）、至少 1 个高级技能证书（未开始）、体质健康测试合格（本学期测）。核对表里每一项都能点开看缺口。', src: '依据：培养方案毕业条件条款', act: { label: '看毕业核对', page: 'archive' } }
    ] },
  { key: 'green', chip: '绿色素养是什么', kw: ['绿色', '素养', '环保', '回收'],
    reply: [
      { t: '绿色素养是湖职的育人特色：从身边用电、电池回收到绿色制造，培养方案里就有对应的内容。你上次写的回收箱观察就是一条很好的绿色记录。' },
      { t: '今天 14:00 图书馆有场讲座《电池的一生》，12 月 5 日还有回收志愿行动，都算绿色实践。要不要我帮你记进待办？', src: '依据：培养方案素养要求 + 学工活动安排', act: { label: '看绿色素养', page: 'archive' } }
    ] },
  { key: 'cert', chip: '要考什么证', kw: ['证书', '考证', '考什么证', '电工证'],
    reply: [
      { t: '按你的检测方向，先看两个：低压电工操作证（上岗基础）、新能源汽车维修工高级（毕业条件里的高级证书）。第三个质量检验员岗位培训，学院名录还在确认。' },
      { t: '证书名录没定稿前，我不给你承诺报名时间。可以先从低压电工的培训准备起。', src: '依据：岗位路径模板 · 证书支线（名录待学院确认）', act: { label: '看证书支线', page: 'path' } }
    ] }
];
const CHAT_FALLBACK = { t: '这个问题我先记下来。我现在还没接真实模型，回答以培养方案和你的档案为限；涉及成绩、认定的事，一律以教务和学院为准。你可以试试下面这些我答得上来的问题。', src: '示意回复 · 未接真实模型' };

/* 学伴 AI 工作台 · 技能清单（输入 / 调用） */
const XUEBAN_SKILLS = [
  { id: 'sk-lab', icon: 'check', name: '查作业与实验提交', desc: '学习通提交记录 · 缺交与截止', prompt: '帮我查电工实验报告还差几次' },
  { id: 'sk-grade', icon: 'trend', name: '算平时分影响', desc: '按课程考核构成折算缺口', prompt: '实验二缺交会扣多少平时分' },
  { id: 'sk-res', icon: 'library', name: '找这节课的配套资源', desc: '图书 / 课程 / 虚拟仿真入口', prompt: '电工实验二有什么配套资源' },
  { id: 'sk-plan', icon: 'route', name: '排本周学习方案', desc: '按目标岗位与课程生成五步', prompt: '帮我排一下本周学习方案' },
  { id: 'sk-rec', icon: 'idcard', name: '写一条成长记录', desc: '练习 / 观察 / 实践留下证据', prompt: '把这次实验核对写进成长档案' },
  { id: 'sk-grad', icon: 'award', name: '核对毕业缺口', desc: '148 学分与证书实践支线', prompt: '离毕业还差什么' }
];

/* 学习通《电工与电子技术》2026-2027-1 提交记录（演示口径，接通后以平台为准） */
const LAB_RECORDS = [
  { no: '实验一', name: '直流电路电位测量', score: 82, state: '已交', at: '11-06 21:42 提交' },
  { no: '实验二', name: '日光灯电路功率因数', score: null, state: '缺交', at: '截止 12-04 17:00' },
  { no: '实验三', name: '三相异步电机正反转', score: null, state: '未开放', at: '12-11 开放提交' }
];
const GRADE_PARTS = [
  { k: '实验报告', w: 30, v: '已交 1/3 · 均分 82（缺交按 0 计 → 41）' },
  { k: '课后作业', w: 20, v: '已交 4/4 · 均分 88' },
  { k: '考勤与课堂', w: 10, v: '12/12 周 · 96' },
  { k: '期末笔试', w: 40, v: '第 16 周 · 未考' }
];
const LIB_LOANS = [
  { t: '电路分析基础（第 2 版）', call: 'TM13/2024-08', state: '在借', at: '11-12 借 · 12-12 应还' },
  { t: '电工实验指导书', call: 'TM-33/2025-03', state: '在馆 3 册', at: '图书馆三层 / 智造楼资料室' }
];

/* 学伴对话脚本增补：带数据卡的技能回复 */
const CHAT_INTENTS_EXTRA = [
  { key: 'lab', chip: '实验报告还差几次', kw: ['还差几次', '缺交', '提交记录', '实验报告还', '查电工'],
    reply: [
      { t: '查到了：实验二《日光灯电路功率因数》缺交，截止 12-04 17:00；实验一 82 分已在 11-06 提交。缺交按 0 计，实验项现在只有 41 分。', card: 'lab', src: '学习通 · 2026-2027-1《电工与电子技术》提交记录（演示口径）' },
      { t: '15 分钟一步：泛雅里打开实验二模板，补齐「读数」与「单位」两栏再上传，今天课上交给李工。', act: { label: '看配套资源', page: 'res' } }
    ] },
  { key: 'grade', chip: '缺交扣多少平时分', kw: ['扣多少', '平时分', '扣分会', '扣几分'],
    reply: [
      { t: '按这门课的考核构成算：实验占 30%。补交后按两次均分 83.5 计，实验项从 12.3 分回到 25.1 分，平时分能回补约 12.8 分。', card: 'grade', src: '课程教学大纲 · 考核构成（样例口径，以教务为准）' }
    ] },
  { key: 'res', chip: '实验二配套资源', kw: ['配套资源', '什么资源', '有什么资源'],
    reply: [
      { t: '实验二能用上的两个入口：泛雅里有报告模板与讲解视频；汇雅能查到《电工实验指导书》对应章节，图书馆三层也在馆 3 册。', card: 'res', src: '资源中心 · 按课程挂接' }
    ] },
  { key: 'lib', chip: '借的书何时应还', kw: ['应还', '借阅', '借的书', '图书馆借'],
    reply: [
      { t: '你名下在借 1 册：《电路分析基础（第 2 版）》，11-12 借出、12-12 应还，还剩 12 天。实验二要用的《电工实验指导书》图书馆三层与智造楼资料室在馆 3 册，不用等还书。', card: 'lib', src: '图书馆借阅系统 · 11-30 查询（演示口径）' }
    ] },
  { key: 'plan', chip: '排本周方案', kw: ['排一下', '本周方案', '排方案', '怎么安排'],
    reply: [
      { t: '本周方案已按你的检测方向排好五步：先交实验报告（25 分钟），再看电池检测对照课、虚拟仿真预练、检验记录练习，周五听讲座写一条绿色观察。', act: { label: '看本周方案', page: 'today' }, src: '学习首页 · 本周学习方案' }
    ] },
  { key: 'rec', chip: '写进成长档案', kw: ['写进成长档案', '写一条', '记进档案', '成长记录'],
    reply: [
      { t: '可以。记录只写事实与证据：这次核对的证据是学习通提交记录 11-30；认定权在学院，我不替学院下结论。', act: { label: '去成长档案', page: 'archive' }, src: '成长档案 · 记录与认定规则' }
    ] },
  { key: 'tasks', chip: '本课程有哪些未完成的任务', kw: ['未完成的任务', '未完成任务', '还有哪些任务', '什么任务没'],
    reply: [
      { t: '按学习通与本周方案对了一遍：《电工与电子技术》实验报告第 2 次还没交，截止 12-04 17:00；检验记录练习第 2 步排在本周内完成。实验二是现在最要紧的一件。', card: 'lab', src: '学习通提交记录 + 本周学习方案（演示口径）' },
      { t: '建议现在就做第一步：打开泛雅实验二模板，补齐「读数」与「单位」两栏，今天课上交给李工。', act: { label: '看本周方案', page: 'today' } }
    ] },
  { key: 'ch4', chip: '第四章重点是什么', kw: ['第四章', '重点是什么', '这章重点', '章重点'],
    reply: [
      { t: '《电工与电子技术》第四章是正弦交流电路：有效值与相量表示、RLC 串联、功率因数——实验二《日光灯电路功率因数》就是这一章的配套实验。', src: '课程教学大纲 · 章节安排（以任课教师口径为准）' },
      { t: '复习顺序建议：先看相量图的画法，再对照中国大学 MOOC 把功率因数补偿的例题过一遍，最后做课后作业第 4 组。', act: { label: '去资源中心', page: 'res' } }
    ] }
];

/* 流程演示 · 实验报告补交闭环（六步，含真实状态写入） */
const DEMO_FLOW = [
  { who: 'me', t: '小鹭，帮我看下《电工与电子技术》实验报告还差几次，我不想再翻学习通了。' },
  { who: 'ai', t: '查到了。实验二《日光灯电路功率因数》还没交，截止 12 月 4 日 17:00；实验一 82 分已在 11-06 提交。缺交按 0 计的话，实验项现在只有 41 分。', card: 'lab', src: '学习通 · 提交记录 11-30 抓取（演示口径）' },
  { who: 'ai', t: '算一下影响：补交后按两次均分 83.5 计，实验项回到 25.1 分，平时分能回补约 12.8 分。这是本周最值得先做的一件事。', card: 'grade', src: '课程考核构成 · 实验 30 / 作业 20 / 考勤 10 / 期末 40' },
  { who: 'ai', t: '15 分钟能做完的一步：打开泛雅 → 实验二报告模板 → 补齐「读数」与「单位」两栏 → 上传。指导书在馆 3 册；你借的《电路分析基础》12-12 应还，别逾期。', card: 'lib', act: 'plan', src: '图书馆借阅系统 + 资源中心挂接（演示口径）' },
  { who: 'ai', t: '勾进方案后，我再帮你把这次核对写进成长档案：证据＝学习通提交记录 11-30。记录只写事实，认定权在学院。', act: 'record', src: '成长档案 · 记录规则' },
  { who: 'ai', t: '闭环走完：查记录 → 算影响 → 给一步 → 勾方案 → 记档案。实验二今天课上交给李工；档案里这条记录，毕业核对时能直接引用。', card: 'done', act: 'archive', src: '本次演示写入：本周方案 1/5 · 成长档案 +1 条' }
];

/* 学校端 */
const TEACHER_STUDENTS = [
  { name: '林知远', sid: '2026010231', job: 'j1', credits: '6 / 148', state: '方向已选', pending: '证书准备待确认', active: '今天', risk: '低' },
  { name: '周文博', sid: '2026010233', job: null, credits: '6 / 148', state: '未探索', pending: '建议约谈方向', active: '3 天前', risk: '中' },
  { name: '沈嘉禾', sid: '2026010236', job: 'j2', credits: '6 / 148', state: '方向已选', pending: '实践节点待认定', active: '今天', risk: '低' },
  { name: '王一帆', sid: '2026010240', job: 'j3', credits: '6 / 148', state: '方向已选', pending: '—', active: '昨天', risk: '低' },
  { name: '李慕白', sid: '2026010242', job: 'j5', credits: '6 / 148', state: '方向已选', pending: '跨行业需面谈', active: '5 天前', risk: '中' },
  { name: '赵小满', sid: '2026010245', job: null, credits: '6 / 148', state: '未探索', pending: '建议约谈方向', active: '8 天前', risk: '高' }
];
const COHORT = {
  total: 186, explored: 121, dist: [
    { route: '质量与检测', n: 34, color: '#166349' }, { route: '总装与装调', n: 28, color: '#2f7d5c' },
    { route: '诊断与服务', n: 22, color: '#6aa07f' }, { route: '试制与工艺', n: 14, color: '#b07a34' },
    { route: '销售与客户', n: 13, color: '#3d6b75' }, { route: '内容与传播', n: 10, color: '#9c3d33' }
  ],
  risks: [
    { name: '赵小满', issue: '入学 12 周未探索方向，活跃度低', level: '高' },
    { name: '周文博', issue: '未设目标岗位，证书支线未启动', level: '中' },
    { name: '李慕白', issue: '跨行业方向，建议面谈确认', level: '中' }
  ],
  engage: [ { name: '第二课堂参与', v: '38%', note: '待对接，按名单估算' }, { name: '绿色素养活动', v: '52%', note: '讲座 + 观察记录' }, { name: '节点行动转化', v: '27%', note: '提醒后 48h 内行动' }, { name: '周活跃', v: '46%', note: '试点班级口径' } ]
};
const REVIEW_ITEMS = [
  { type: '资讯', title: '充电网络继续扩大，县域覆盖提速', from: '国家能源局', state: '已发布' },
  { type: '活动', title: '废旧电池回收志愿行动', from: '团委 · 环保协会', state: '已发布' },
  { type: '岗位', title: '湖州某动力电池企业 · 质量检验员', from: '企业采集', state: '待审核' },
  { type: '岗位', title: '安吉某生态文旅企业 · 绿色文旅运营助理', from: '企业采集', state: '待审核' },
  { type: '资讯', title: '电池护照记录了什么？', from: '宁德时代', state: '已发布' }
];

/* ---------- v4 · 学习工作台：资源 / 工具 / 本周方案 ---------- */
/* 资源入口为公网真实地址；馆藏量与学习时长为演示口径，页面已注明 */
const RESOURCES = [
  { id: 'r-lib', name: '超星汇雅电子书', kind: '图书资源', provider: '超星 · 汇雅', icon: 'library', url: 'https://www.sslibrary.com', desc: '128 万种电子图书全文检索与在线阅读，专业参考书不用抢馆藏复本。', courses: ['机械基础', '电工与电子技术'], use: '查参考书 / 报告引文' },
  { id: 'r-find', name: '超星发现系统', kind: '图书资源', provider: '超星 · 发现', icon: 'search', url: 'https://www.zhizhen.com', desc: '跨库一站式检索期刊、论文与图书，写课程报告先在这里找可引用的依据。', courses: ['思想道德与法治'], use: '文献检索 / 报告依据' },
  { id: 'r-fanya', name: '泛雅课程平台', kind: '课程资源', provider: '超星 · 泛雅', icon: 'play', url: 'https://fanya.chaoxing.com', desc: '本校在线课程主阵地：课件、作业、测验与平时成绩都在对应课程里。', courses: ['电工与电子技术', '机械基础'], use: '课件 / 作业 / 测验' },
  { id: 'r-erya', name: '尔雅通识课', kind: '课程资源', provider: '超星 · 尔雅', icon: 'play', url: 'https://erya.mooc.chaoxing.com', desc: '通识选修在线课，美育与生态观类第二课堂学分可在这里修读。', courses: ['思想道德与法治'], use: '通识选修 / 第二课堂' },
  { id: 'r-mooc', name: '中国大学 MOOC', kind: '课程资源', provider: '网易 · 高教社', icon: 'play', url: 'https://www.icourse163.org', desc: '国家级精品课补强：电工电子、机械制图都有对照课程可课后自学。', courses: ['电工与电子技术', '工程制图与计算机绘图'], use: '课后补强 / 自学' },
  { id: 'r-smart', name: '国家智慧教育平台', kind: '课程资源', provider: '教育部', icon: 'grid', url: 'https://www.smartedu.cn', desc: '职业教育智慧教育平台：专业教学资源库与在线精品课免费开放。', courses: ['新能源汽车构造'], use: '资源库 / 精品课' },
  { id: 'r-ilab', name: '虚拟仿真实验共享平台', kind: '课程资源', provider: '教育部 · ilab-x', icon: 'cpu', url: 'https://www.ilab-x.com', desc: '高压电、电池拆装等高危实验先在线上走一遍流程，再进实训室动手。', courses: ['电工与电子技术', '新能源汽车构造'], use: '高危实验预练' },
  { id: 'r-xxt', name: '学习通 APP / 小程序', kind: '小程序', provider: '超星 · 学习通', icon: 'phone', url: 'https://www.chaoxing.com', desc: '扫码签到、课堂互动与消息提醒；微信搜「学习通」小程序同账号登录。', courses: [], use: '签到 / 互动 / 提醒' },
  { id: 'r-ai-note', name: 'AI 笔记与错题本', kind: 'AI工具', provider: '学习通 · AI', icon: 'edit', url: 'https://www.chaoxing.com', desc: '课堂录音转笔记、错题自动归集到知识点；在学习通对应课程内开启。', courses: ['电工与电子技术'], use: '笔记 / 错题归集' },
  { id: 'r-kimi', name: 'Kimi 智能助手', kind: 'AI工具', provider: '月之暗面', icon: 'spark', url: 'https://kimi.moonshot.cn', desc: '长文档阅读与整理：把实验指导书丢进去，先问清步骤与单位再动手。', courses: [], use: '长文档 / 步骤梳理' },
  { id: 'r-doubao', name: '豆包 AI', kind: 'AI工具', provider: '字节跳动', icon: 'chat', url: 'https://www.doubao.com', desc: '口语化问答与思路草稿；制度性问题仍以教务与培养方案口径为准。', courses: [], use: '思路草稿 / 口语问答' },
  { id: 'r-ncss', name: '国家大学生就业服务平台', kind: '校园服务', provider: '教育部', icon: 'briefcase', url: 'https://www.ncss.cn', desc: '官方岗位与政策源：环太湖岗位地图的采集口径之一，可对照核验。', courses: ['产业与岗位认知'], use: '岗位核验 / 政策' },
  { id: 'r-seat', name: '图书馆座位与借阅', kind: '校园服务', provider: '校图书馆', icon: 'idcard', url: 'https://www.hzvtc.net.cn', desc: '馆藏借阅、自习座位预约与讲座报名；讲座听讲记录进绿色素养。', courses: [], use: '借阅 / 座位 / 讲座' },
  { id: 'r-green', name: '绿色素养实践地图', kind: '校园服务', provider: '学工办 · 环保协会', icon: 'leaf', url: 'https://www.hzvtc.net.cn', desc: '回收点、志愿行动与讲座日历；参与后由主办部门认定进成长档案。', courses: ['岗位综合实践'], use: '实践报名 / 认定' }
];
const RES_KINDS = ['图书资源', '课程资源', 'AI工具', '小程序', '校园服务'];
/* 本周学习方案：照着走的五步，每步挂真实资源入口 */
const WEEK_PLAN = [
  { id: 'w1', t: '交掉电工实验报告第 2 次', detail: '按指导书模板补齐读数与单位两栏，课上交给李工。', mins: 25, res: ['r-fanya'], course: '电工与电子技术', tag: '今天' },
  { id: 'w2', t: '看一节电池检测对照课', detail: '中国大学 MOOC 动力电池检测第 3 讲，对照课堂笔记看差异。', mins: 30, res: ['r-mooc'], course: '电工与电子技术', tag: '周二' },
  { id: 'w3', t: '虚拟仿真预练：高压断电流程', detail: '在 ilab-x 把断电与验电顺序走一遍，再进实训室动手。', mins: 20, res: ['r-ilab'], course: '新能源汽车构造', tag: '周三' },
  { id: 'w4', t: '检验记录练习第 2 步', detail: '先抄范围与单位再读数，写完对照上次记录改一处。', mins: 15, res: ['r-ai-note'], course: '目标岗位补齐', tag: '周四' },
  { id: 'w5', t: '听讲座并写一条绿色观察', detail: '14:00 电池的一生；听完在成长档案写一条观察记录。', mins: 40, res: ['r-green'], course: '绿色素养', tag: '今天 14:00' }
];
/* 薄弱知识点：演示口径，按练习与测验归集 */
const WEAK = [
  { name: '实验报告读数与单位规范', course: '电工与电子技术', rate: 51 },
  { name: '检验记录的范围界定', course: '目标岗位 · 质量检验', rate: 56 },
  { name: '高压断电与验电顺序', course: '新能源汽车构造', rate: 62 }
];
const STUDY_WEEK = { hours: 4.5, sessions: 6 };
/* ---------- v22 · 三年路径双轨：主线学期清单 + 常驻支线五维 ----------
   主线属于学期（有截止/逾期）；支线属于维度（全学期恒可选，window 仅为推荐窗）。 */
const PATH_BOOKS = {
  1: [{ name: '机械基础（第 3 版）', ed: '高教社' }, { name: '电工与电子技术实训指导书', ed: '校本' }],
  2: [{ name: '新能源汽车构造图解', ed: '机械工业' }, { name: '工程制图习题集', ed: '高教社' }],
  3: [{ name: '驱动电机及控制技术', ed: '人民邮电' }, { name: '新能源汽车电气系统检修', ed: '校本' }],
  4: [{ name: '新能源汽车底盘技术', ed: '机械工业' }, { name: '智能制造技术导论', ed: '高教社' }],
  5: [{ name: '动力电池系统诊断与维修', ed: '校本' }, { name: '高压安全操作规范', ed: '企业标准' }],
  6: [{ name: '毕业设计（论文）指导手册', ed: '校本' }, { name: '岗位实习日志模板', ed: '企业' }]
};
/* 能力素养指标：lv 0认知 1了解 2掌握 3熟悉（打卡自评可升档） */
const PATH_CAPS = {
  1: [{ name: '识读机械图样与公差', dim: '课程学习', lv: 1 }, { name: '电工仪表读数与单位规范', dim: '课程学习', lv: 0 }, { name: '安全用电与实训规范', dim: '实践经历', lv: 1 }, { name: '校园绿色观察入门', dim: '绿色素养', lv: 0 }],
  2: [{ name: '整车构造拆装认知', dim: '课程学习', lv: 0 }, { name: '传感信号采集与记录', dim: '课程学习', lv: 0 }, { name: '岗位认知访谈一次', dim: '实践经历', lv: 0 }, { name: '制图公差标注规范', dim: '课程学习', lv: 0 }],
  3: [{ name: '驱动电机控制回路读图', dim: '课程学习', lv: 0 }, { name: '电气故障排查顺序', dim: '实践经历', lv: 0 }, { name: '限选模块方向抉择', dim: '成长记录', lv: 0 }, { name: '高压断电与验电顺序', dim: '实践经历', lv: 0 }],
  4: [{ name: '底盘装配扭矩与自检', dim: '实践经历', lv: 0 }, { name: '总装工艺文件执行', dim: '课程学习', lv: 0 }, { name: '实习日志证据链', dim: '成长记录', lv: 0 }, { name: '绿色制造规范执行', dim: '绿色素养', lv: 0 }],
  5: [{ name: '四系统诊断路线选择', dim: '课程学习', lv: 0 }, { name: '诊断报告结论与依据', dim: '成长记录', lv: 0 }, { name: '综合实践团队协作', dim: '实践经历', lv: 0 }, { name: '电池全生命周期评估', dim: '绿色素养', lv: 0 }],
  6: [{ name: '顶岗岗位独立作业', dim: '实践经历', lv: 0 }, { name: '毕业设计答辩表达', dim: '成长记录', lv: 0 }, { name: '作品集与证据归档', dim: '成长记录', lv: 0 }, { name: '职业伦理与安全底线', dim: '绿色素养', lv: 0 }]
};
/* 主线必做实践/竞赛：有学期截止与证据口径 */
const PATH_DUTY = {
  1: [{ name: '电工实验报告第 2 次', due: '12-04', ev: '提交记录' }, { name: '军事技能训练考核', due: '12-20', ev: '考核表' }, { name: '回收点观察一条', due: '12-31', ev: '观察记录' }],
  2: [{ name: '构造拆装实训报告', due: '学期末', ev: '提交记录' }, { name: '岗位认知访谈纪要', due: '学期末', ev: '访谈纪要' }],
  3: [{ name: '限选模块确认单', due: '学期初', ev: '学院确认' }, { name: '驱动电机实训报告', due: '学期末', ev: '提交记录' }, { name: '校技能节报名', due: '12-10', ev: '报名回执' }],
  4: [{ name: '岗位实习日志 ×8', due: '学期末', ev: '企业签字' }, { name: '总装自检记录', due: '学期末', ev: '提交记录' }],
  5: [{ name: '路线分流确认单', due: '学期初', ev: '学院确认' }, { name: '综合实践成果汇报', due: '学期末', ev: '汇报材料' }],
  6: [{ name: '毕业实习鉴定表', due: '学期末', ev: '企业鉴定' }, { name: '毕业设计答辩', due: '学期末', ev: '答辩记录' }]
};
/* 支线五维：window = 推荐学期窗（非权限窗），权限恒为全学期 */
const SIDE_DIMS = [
  { id: 'cert', name: '证书职级', hue: 'gold', icon: 'award', nodes: [
    { id: 'c1', name: '低压电工操作证', win: [2, 3], hours: 40, ev: '培训记录 + 证书编号', entry: { res: 'r-fanya' }, sup: ['电工与电子技术'], desc: '岗位准入类证书，实训带电作业前建议先拿。' },
    { id: 'c2', name: '新能源汽车维修工（中级）', win: [3, 4], hours: 60, ev: '培训 + 技能考核', entry: { res: 'r-erya' }, sup: ['新能源汽车电气技术'], desc: '技能等级证，对接装调与检修岗位晋升。' },
    { id: 'c3', name: '1+X 传感网应用开发', win: [4, 5], hours: 48, ev: '证书编号', entry: { res: 'r-mooc' }, sup: ['传感器与检测技术'], desc: '课证融通试点，课程学分可互认。' },
    { id: 'c4', name: '红十字急救员证', win: [1, 2, 3, 4, 5, 6], hours: 16, ev: '证书编号', entry: { res: 'r-green' }, sup: ['安全用电与实训规范'], desc: '任何学期都可报，实训安全加分项。' }]},
  { id: 'race', name: '职业竞赛', hue: 'clay', icon: 'target', nodes: [
    { id: 'r1', name: '校技能节 · 电池检测赛项', win: [1, 2], hours: 12, ev: '报名 + 参赛证明', entry: { page: 'career' }, sup: ['动力电池检测技术'], desc: '校级选拔，省赛苗子从这里出。' },
    { id: 'r2', name: '省赛 · 新能源检测与维修', win: [3, 4], hours: 40, ev: '获奖 / 参赛证明', entry: { page: 'career' }, sup: ['驱动电机及控制技术'], desc: '省赛获奖可置换综合实践学分。' },
    { id: 'r3', name: '互联网+ 创新创业赛', win: [3, 4, 5], hours: 30, ev: '项目书 + 回执', entry: { res: 'r-smart' }, sup: ['产业与岗位认知'], desc: '跨专业组队，作品可进作品集。' },
    { id: 'r4', name: '湖笔书法 / 美育展演', win: [1, 2, 3, 4, 5, 6], hours: 8, ev: '参与证明', entry: { res: 'r-erya' }, sup: ['思想道德与法治'], desc: '兴趣类展演，全学期开放报名。' }]},
  { id: 'explore', name: '岗位探索 · 行业阅读', hue: 'lake', icon: 'search', nodes: [
    { id: 'e1', name: '读一份动力电池行业报告', win: [2, 3], hours: 3, ev: '阅读足迹 + 摘记', entry: { res: 'r-find' }, sup: ['新能源汽车构造'], desc: '用超星发现找报告，学伴帮你梳步骤。' },
    { id: 'e2', name: '看懂「电池护照」', win: [3, 4], hours: 2, ev: '摘记一条', entry: { res: 'r-lib' }, sup: ['新能源汽车构造'], desc: '欧盟电池法规关键词，出口岗位必懂。' },
    { id: 'e3', name: '跟踪充电网络政策一月', win: [4, 5], hours: 4, ev: '摘记 ×4', entry: { res: 'r-find' }, sup: ['产业与岗位认知'], desc: '每周一条政策摘记，养成行业嗅觉。' },
    { id: 'e4', name: '拆解一台快充桩（课外）', win: [2, 3, 4, 5, 6], hours: 6, ev: '图解笔记', entry: { res: 'r-ilab' }, sup: ['新能源汽车充电技术'], desc: '先在虚拟仿真走一遍，再进实训室动手。' }]},
  { id: 'green', name: '绿色素养 · 志愿实践', hue: 'jade', icon: 'leaf', nodes: [
    { id: 'g1', name: '宿舍 / 实训室用电观察', win: [1, 2], hours: 2, ev: '观察记录', entry: { res: 'r-green' }, sup: ['思想道德与法治'], desc: '从身边用电开始，写一条具体观察。' },
    { id: 'g2', name: '废旧电池回收志愿', win: [1, 2, 3, 4, 5, 6], hours: 4, ev: '主办部门认定', entry: { res: 'r-green' }, sup: ['岗位综合实践'], desc: '团委环保协会常年招募，全学期可报。' },
    { id: 'g3', name: '绿色制造讲座 + 摘记', win: [3, 4], hours: 2, ev: '听讲记录', entry: { res: 'r-erya' }, sup: ['新能源汽车构造'], desc: '讲座听讲记录进绿色素养档案。' },
    { id: 'g4', name: '社区电池科普一次', win: [4, 5, 6], hours: 3, ev: '活动证明', entry: { res: 'r-green' }, sup: ['绿色素养实践'], desc: '把专业讲给社区居民，表达也是能力。' }]},
  { id: 'proof', name: '成果证据 · 实习体验', hue: 'blue', icon: 'briefcase', nodes: [
    { id: 'p1', name: '认识实习（检测岗位）', win: [3], hours: 16, ev: '实习日志', entry: { page: 'career' }, sup: ['动力电池检测技术'], desc: '一天看懂岗位日常，再决定要不要深走。' },
    { id: 'p2', name: '岗位影子一天', win: [4, 5], hours: 8, ev: '影子记录', entry: { page: 'career' }, sup: ['汽车智能制造技术'], desc: '跟着师傅走一天，记录三个关键动作。' },
    { id: 'p3', name: '作品集一页（检验记录范本）', win: [5], hours: 4, ev: '作品', entry: { res: 'r-ai-note' }, sup: ['检验记录练习'], desc: '把最好的一份记录排成可展示的一页。' },
    { id: 'p4', name: '顶岗实习证据包', win: [6], hours: 40, ev: '企业鉴定', entry: { page: 'career' }, sup: ['毕业实习'], desc: '日志 + 鉴定 + 作品，毕业核对一次过。' }]}
];

/* ---------- v25 · 岗位地图 1:1（Figma 58:9460）----------
   地图节点配置：坐标为地图容器内 locationRelativeToParent；badge 直径/描边/数字字号按稿面。 */
const CAREER_NODES = [
  { id: 'wuxi', name: '无锡', ring: '环太湖', pill: '汽车检测', n: 3, x: 545.15, y: 152.61, d: 26.06, sw: 3, fs: 12, row: true },
  { id: 'anji', name: '安吉', ring: '环湖州', pill: '生态文旅', n: 2, x: 343.87, y: 226.44, d: 26.06, sw: 3, fs: 12 },
  { id: 'suzhou', name: '苏州', ring: '环太湖', pill: '整车试制', n: 3, x: 805.84, y: 225.05, d: 26.06, sw: 3, fs: 12 },
  { id: 'wujiang', name: '吴江区', ring: '待入库', pill: '', n: 0, x: 940, y: 329, d: 20, sw: 2, fs: 12 },
  { id: 'changxing', name: '长兴', ring: '环湖州', pill: '动力电池', n: 2, x: 289.82, y: 402.72, d: 26.06, sw: 3, fs: 12 },
  { id: 'nanxun', name: '南浔', ring: '待入库', pill: '', n: 1, x: 821.84, y: 451.3, d: 20, sw: 2, fs: 12 },
  { id: 'huzhou', name: '湖州市区 · 本校', ring: '环湖州', pill: '新能源汽车', n: 3, x: 454.32, y: 483.8, d: 30, sw: 3, fs: 13, gold: true },
  { id: 'wuxing', name: '吴兴', ring: '环湖州', pill: '汽车服务', n: 5, x: 661, y: 480.3, d: 36, sw: 3, fs: 20 },
  { id: 'deqing', name: '德清', ring: '环湖州', pill: '锂电材料', n: 2, x: 291.74, y: 579, d: 26.06, sw: 3, fs: 12, white: true },
  { id: 'hangzhou', name: '杭州', ring: '浙江', pill: '汽车销售', n: 2, x: 847.92, y: 606, d: 26.06, sw: 3, fs: 14, white: true, halo: 64.19, ringGray: true }
];
/* 通勤线切图落点（地图容器内） */
const CAREER_ROUTES = [
  ['career-route1', 529.32, 336.5, 66.68, 147.3],
  ['career-route2', 599.1, 335.11, 236.74, 116.19],
  ['career-route3', 396.47, 246.08, 199.53, 86.03],
  ['career-route4', 342.85, 333.56, 256.25, 75.38],
  ['career-route5', 599.1, 335.11, 95.9, 147.67],
  ['career-route6', 347.27, 336.5, 248.73, 247.5],
  ['career-route7', 599.1, 246.08, 236.74, 87.42],
  ['career-route8', 562.66, 185.11, 36.44, 147]
];

/* ---------- v26 · 三年路径页重构（Figma 58:7622）学期明细表 ---------- */
const PATH_ROWS = [
  { t: '第1学期 · 专业基础', sub: '机械基础 · 电工与电子技术', cr: '4 门 · 11 学分', focus: '电工基础决定后面能不能听懂故障现象', st: '在修' },
  { t: '第2学期 · 构造与感知', sub: '构造 · 制图 · 传感与岗位认知', cr: '4 门 · 10.5 学分', focus: '构造与传感，先把车看明白', st: '未开始' },
  { t: '第3学期 · 电气与驱动', sub: '车身制造 · 电气 · 驱动电机', cr: '4 门 · 12 学分', focus: '电气与驱动模块，能复述常见故障', st: '岔口' },
  { t: '第4学期 · 底盘与整车', sub: '底盘 · 智能制造 · 总装', cr: '4 门 · 12 学分', focus: '售后流程与工单，练着把车主的话转成工单', st: '未开始' },
  { t: '第5学期 · 系统诊断', sub: '电气 · 驱动 · 电池 · 高压 · 底盘诊断', cr: '5 门 · 17 学分', focus: '三门诊断课打底，进售后岗位实践', st: '岔口' },
  { t: '第6学期 · 毕业实践', sub: '毕业实习 · 毕业设计', cr: '2 门 · 18 学分', focus: '毕业设计做一个典型故障的诊断记录', st: '未开始' }
];
