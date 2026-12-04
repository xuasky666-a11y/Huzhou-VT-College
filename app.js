/* 湖职·一鹭同行 PC 汇报优化版 v2 — 核心：图标 / 角色 / 路由 / 弹窗 / 今日 / 路径 / 向导 */
'use strict';
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- 图标系统（24 viewBox · stroke 1.7） ---------- */
const ICONS = {
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  route: '<circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="5.5" r="2.5"/><path d="M8 18.5h6.5a3.5 3.5 0 0 0 0-7h-5a3.5 3.5 0 0 1 0-7H16" stroke-dasharray="3 3"/>',
  pin: '<path d="M12 21s-6.5-5.4-6.5-10.5a6.5 6.5 0 1 1 13 0C18.5 15.6 12 21 12 21z"/><circle cx="12" cy="10.5" r="2.3"/>',
  briefcase: '<rect x="3" y="7.5" width="18" height="13" rx="2"/><path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5M3 12.5h18"/>',
  idcard: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10.5" r="2"/><path d="M5.5 15.5c.7-1.5 5.3-1.5 6 0M14 9.5h5M14 13h5"/>',
  chat: '<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5c-1.5 0-3-.4-4.2-1.1L3 20l1.2-4.2A8.5 8.5 0 1 1 21 11.5z"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5 6.5-5s5.7 1.5 6.5 5M16 4.6a3.5 3.5 0 0 1 0 6.8M17.5 15.2c2 .6 3.4 2 4 4.8"/>',
  clipboard: '<rect x="5" y="4.5" width="14" height="17" rx="2"/><path d="M9 4.5a2 2 0 0 1 6 0M9 10.5h6M9 14.5h6"/>',
  grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
  flag: '<path d="M5 21V4"/><path d="M5 4c4-2 8 2 14 0v9c-6 2-10-2-14 0"/>',
  shield: '<path d="M12 3l7 3v5c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6z"/><path d="M9 11.5l2 2 4-4.5"/>',
  bell: '<path d="M6 9.5a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6"/><path d="M10 19.5a2 2 0 0 0 4 0"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  trash: '<path d="M4 7h16M9 7V5h6v2M6.5 7l1 13h9l1-13M10 11v6M14 11v6"/>',
  send: '<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  chev: '<path d="M6 9l6 6 6-6"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  swap: '<path d="M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>',
  spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M9 7h7M9 11h5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  map: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/>',
  award: '<circle cx="12" cy="9" r="5"/><path d="M8.5 13L7 21l5-3 5 3-1.5-8"/>',
  leaf: '<path d="M5 19C5 9.5 12.5 4 20 4c0 8-4.5 15-13 15"/><path d="M5 19c3-5 7-8.5 11-9.5"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
  trend: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7.5l9 6 9-6"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  mountain: '<path d="M3 20l6-11 4 7 3-4 5 8z"/>',
  wave: '<path d="M2 10c2-2 4-2 6 0s4 2 6 0 4-2 6 0M2 16c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.1"/>',
  home: '<path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/>',
  library: '<path d="M5 3h4v18H5z"/><path d="M9 3h4v18H9z"/><path d="M13.5 5l4-1 3 16-4 1z"/><path d="M3 21h18"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',
  star: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.8z"/>',
  ext: '<path d="M14 4h6v6"/><path d="M20 4L11 13"/><path d="M19 14v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/>',
  play: '<rect x="3" y="4.5" width="18" height="15" rx="3"/><path d="M10 9l5 3-5 3z"/>',
  pause: '<path d="M9 5v14M15 5v14"/>',
  arrowl: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="10" y="10" width="4" height="4"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  smile: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5c1 1.2 2.2 1.8 3.5 1.8s2.5-.6 3.5-1.8M9 9.6h.01M15 9.6h.01"/>',
  image: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10" r="1.5"/><path d="M21 15l-5-5-9 9"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>',
  attach: '<path d="M20 11.5l-7.1 7.1a5 5 0 0 1-7-7l8.4-8.4a3.3 3.3 0 0 1 4.7 4.7l-8.3 8.3a1.65 1.65 0 0 1-2.3-2.3l7-7"/>',
  expand: '<path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/>',
  bars: '<path d="M5 20v-7M12 20V6M19 20v-4"/>'
};
function IC(n, cls) { return '<span class="icon ' + (cls || '') + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[n] || ICONS.info) + '</svg></span>'; }
function hydrateIcons() { $$('[data-ic]').forEach(el => { el.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[el.dataset.ic] || '') + '</svg>'; }); }

/* ---------- 角色与导航 ---------- */
const ROLES = {
  student: { name: '林知远', sub: '新能源汽车技术 · 2026 级', ava: '知', color: '#c6dbe2', icon: 'book', label: '学生端', desc: '看今日安排、三年路径与成长档案' },
  mentor: { name: '陈静', sub: '就业指导教师', ava: '陈', color: '#bcd6cf', icon: 'users', label: '就业指导教师', desc: '跟进学生方向与补齐项，发送指导反馈' },
  admin: { name: '教务处', sub: '教学管理', ava: '教', color: '#d8c9b8', icon: 'grid', label: '教务管理', desc: '年级概览、服务节点与内容审核' }
};
const NAVS = {
  student: [
    { id: 'today', icon: 'home', t: '学习首页', d: '方案 · 课程 · 资源 · 学伴' },
    { id: 'path', icon: 'route', t: '三年路径', d: '课程地图 · 目标岗位' },
    { id: 'career', icon: 'pin', t: '岗位地图', d: '环太湖机会 · 匹配度' },
    { id: 'res', icon: 'library', t: '资源中心', d: '超星图书 · 课程 · AI工具' },
    { id: 'archive', icon: 'idcard', t: '成长档案', d: '六维画像 · 毕业核对' },
    { id: 'chat', icon: 'chat', t: '小鹭学伴', d: '问答 · 记忆 · 边界' }
  ],
  mentor: [
    { id: 'mwork', icon: 'clipboard', t: '指导工作台', d: 'KPI · 待办指导' },
    { id: 'mstu', icon: 'users', t: '我的学生', d: '六人跟进 · 摘要抽屉' }
  ],
  admin: [
    { id: 'aover', icon: 'trend', t: '年级概览', d: '186 人 · 方向分布' },
    { id: 'anode', icon: 'flag', t: '服务节点', d: '12 节点 · 触发与频控' },
    { id: 'areview', icon: 'shield', t: '内容审核', d: '资讯 · 活动 · 岗位' }
  ]
};
const PAGES = {
  today: { t: '学习首页', c: '学习工作台' }, path: { t: '三年路径', c: '学生端 · 课程地图与目标岗位' },
  career: { t: '岗位地图', c: '学生端 · 环太湖机会' }, res: { t: '资源中心', c: '学生端 · 超星资源与学习工具' },
  archive: { t: '成长档案', c: '学生端 · 六维档案袋与毕业核对' },
  chat: { t: '小鹭学伴', c: '问答与记忆' }, mwork: { t: '指导工作台', c: '学校端 · 就业指导教师' },
  mstu: { t: '我的学生', c: '学校端 · 就业指导教师' }, aover: { t: '年级概览', c: '学校端 · 教务管理' },
  anode: { t: '服务节点', c: '学校端 · 教务管理' }, areview: { t: '内容审核', c: '学校端 · 教务管理' }
};
const BUILD = { today: () => buildToday(), path: () => buildPath(), career: () => buildCareer(), res: () => buildRes(), archive: () => buildArchive(), chat: () => buildChat(), mwork: () => buildMwork(), mstu: () => buildMstu(), aover: () => buildAover(), anode: () => buildAnode(), areview: () => buildAreview() };

/* ---------- 状态 ---------- */
const KEY = 'huzhi_pc_v2';
function defaultState() {
  return { nick: '林知远', ava: 'lake', job: CURRENT_JOB_DEFAULT, wizard: false, loggedIn: false, role: 'student',
    done: {}, memory: MEMORY_DEFAULT.map(m => Object.assign({}, m)), records: RECORDS_DEFAULT.map(r => Object.assign({}, r)),
    feedback: [], letterSeen: false, city: null, filter: 'all', feed: 'news',
    planDone: {}, favRes: [], resUse: [{ id: 'r-fanya', t: '11-28' }, { id: 'r-lib', t: '11-26' }], resKind: 'all', resQ: '', chatStarted: false,
    archTab: 'profile', archDim: 0, archTerm: '2026-2027-1', mapLayers: { jobs: true, ind: true, route: true, label: true },
    chat: [{ who: 'me', t: '这些课学来干嘛' }].concat(CHAT_INTENTS[0].reply.map(r => ({ who: 'ai', t: r.t, src: r.src, act: r.act }))),
    reviews: REVIEW_ITEMS.map(r => Object.assign({}, r)) };
}
function load() { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.role) return Object.assign(defaultState(), s); } catch (e) {} return defaultState(); }
let S = load();
function save() { localStorage.setItem(KEY, JSON.stringify(S)); }
let cur = 'today';
const avatar = () => AVATARS.find(a => a.id === S.ava) || AVATARS[1];
const job = () => JOBS.find(j => j.id === S.job) || JOBS[0];
const jp = () => JOB_PATHS[S.job] || JOB_PATHS.j1;
const score = j => Math.round(j.fit * j.weight);

/* ---------- 登录 / 身份 ---------- */
function renderLogin() {
  const cards = Object.keys(ROLES).map(k => { const r = ROLES[k]; return '<button class="role-card" data-role="' + k + '"><span class="rava" style="background:' + r.color + '">' + r.ava + '</span><span><b>' + r.label + ' · ' + r.name + '</b><span>' + r.desc + '</span></span><span class="go">' + IC('arrow') + '</span></button>'; }).join('');
  $('#login').innerHTML =
    '<div class="login-brand"><div class="logo"><img src="assets/product-logo.png" alt=""></div><h1>一鹭同行</h1><div class="tagline">湖州职业技术学院智学平台</div><p>一鹭同行·湖州职业技术学院智学平台。把三年的课、环太湖的岗位和你做过的事，放在同一条看得见的山径上。</p><div class="login-feats">' +
    '<div>' + IC('route') + '<span><b>一条三年路径</b>学校规定的课不变，金色是你为岗位多走的路</span></div>' +
    '<div>' + IC('pin') + '<span><b>一张环太湖岗位地图</b>10 个真实岗位样例，匹配度摊开给你看</span></div>' +
    '<div>' + IC('mail') + '<span><b>一封信一件事</b>12 个学年服务节点，每天最多一条，可推迟</span></div></div></div>' +
    '<div class="login-side"><h2>选择身份进入</h2><div class="hint">演示环境 · 三个身份一键进入，各自独立界面</div>' + cards +
    '<div class="login-note">培养方案与课程取自学校真实材料；岗位、薪资、权重、学情为演示样例口径。学生端首次进入会走三步引导。</div></div>';
  $('#login').style.display = 'flex';
  $('#app').classList.remove('on');
}
function enterRole(role) {
  S.role = role; S.loggedIn = true; save();
  $('#login').style.display = 'none'; $('#app').classList.add('on');
  $('#veilText').textContent = '正在进入 ' + ROLES[role].label + ' · ' + ROLES[role].name;
  $('#veil').classList.add('on');
  setTimeout(() => {
    $('#veil').classList.remove('on');
    renderSide(); syncTop(); go(NAVS[role][0].id);
    if (role === 'student') {
      preloadWzRun();
      if (!S.wizard) setTimeout(openWizard, 350);
    }
  }, 620);
}
function logout() {
  /* v37：身份选择页已删除 → 退出登录 = 清空会话并回到学生默认入口（加载 + 三步引导） */
  S.loggedIn = false; S.wizard = false; S.role = 'student'; save();
  closeDrop(); closeModal(); closeDrawer();
  if (window.D2D && D2D.hide) D2D.hide();
  toast('已退出登录，回到学生默认入口', 'logout');
  enterRole('student');
}

/* ---------- 侧栏 / 顶栏 ---------- */
function renderSide() {
  const r = ROLES[S.role];
  $('#navs').innerHTML = NAVS[S.role].map(n =>
    '<button class="nav" data-page="' + n.id + '">' + IC(n.icon) + '<b>' + n.t + '</b></button>').join('');
  const terms = {
    student: '<b>' + IC('calendar') + '2026–2027 学年 第一学期</b>第 12 教学周 · 11 月 30 日',
    mentor: '<b>' + IC('users') + '跟进 6 名学生</b>新能源 2601 · 试点班',
    admin: '<b>' + IC('grid') + '2026 级 · 186 人</b>一期 12 节点 · 5 条内容'
  };
  $('#sideTerm').innerHTML = terms[S.role];
  $('#btnReplay').innerHTML = S.role === 'student' ? IC('swap') + '重走首次引导' : IC('logout') + '退出登录';
}
function syncTop() {
  const r = ROLES[S.role];
  $('#topAva').textContent = r.ava; $('#topAva').style.background = r.color;
  $('#topName').textContent = r.name;
  $$('.nav').forEach(n => n.classList.toggle('on', n.dataset.page === cur));
}
function toggleDrop() {
  const d = $('#drop');
  if (d.classList.contains('on')) { d.classList.remove('on'); return; }
  const items = Object.keys(ROLES).map(k => { const r = ROLES[k]; const curR = k === S.role;
    return '<button class="ditem" ' + (curR ? 'disabled' : 'data-switch="' + k + '"') + '>' + IC(r.icon) + r.label + ' · ' + r.name + (curR ? '<small>当前</small>' : '<small style="background:var(--paper);color:var(--mist)">切换</small>') + '</button>'; }).join('');
  d.innerHTML = '<div class="dhead"><b>' + ROLES[S.role].name + '</b><span>' + ROLES[S.role].sub + '</span></div>' + items + '<div class="dsep"></div><button class="ditem danger" data-logout>' + IC('logout') + '退出登录</button>';
  /* 锚点：d2d 壳接管时用舞台内的头像组件（旧 #avaBtn 已 visibility:hidden）；
     #drop 挂到 body 下，否则随 #app 一起被隐藏 */
  const on = document.body.classList.contains('d2d-on');
  const anchor = (on && document.querySelector('.d2d-tb-user')) || $('#avaBtn');
  if (d.parentNode !== document.body) document.body.appendChild(d);
  const b = anchor.getBoundingClientRect();
  d.style.position = 'fixed'; d.style.top = (b.bottom + 8) + 'px'; d.style.right = (window.innerWidth - b.right) + 'px'; d.style.left = 'auto';
  d.classList.add('on');
}
function closeDrop() { $('#drop').classList.remove('on'); }

/* ---------- 路由 ---------- */
function go(page) {
  if (!NAVS[S.role].some(n => n.id === page)) return;
  if (tour.on) tourStop();
  cur = page;
  $('#pageTitle').textContent = PAGES[page].t; $('#pageCrumb').textContent = PAGES[page].c;
  /* 学生端六页统一走 Figma 壳：侧栏 / 顶栏（大标题 + 头像组件）参数贯穿全部二级页。
     三年路径 / 岗位地图 / 资源中心先构建旧原型内容，再由 D2D 物理搬进统一壳的 body。 */
  if (window.D2D && S.role === 'student') {
    if (page === 'path') S.ptView = 'gate';   /* v32：每次进入三年路径默认山脉概览 */
    const p = $('#page');
    if (page === 'today' || page === 'chat' || page === 'archive') p.innerHTML = '';
    else { p.innerHTML = BUILD[page](); hydrateIcons(); }
    syncTop(); closeDrop(); D2D.render(page); return;
  }
  if (window.D2D) D2D.hide();
  const p = $('#page'); p.innerHTML = BUILD[page]();
  p.classList.remove('pagein'); void p.offsetWidth; p.classList.add('pagein');
  p.scrollTop = 0; syncTop(); closeDrop();
}

/* ---------- 统一弹窗 / 抽屉 / 提示 ---------- */
function openModal(o) {
  $('#modalRoot').innerHTML = '<div class="mask" data-mclose><div class="modal ' + (o.size || 'M') + '">' +
    '<div class="mhead"><div class="mi ' + (o.tone || '') + '">' + IC(o.icon || 'info') + '</div><div><b>' + o.title + '</b>' + (o.sub ? '<span>' + o.sub + '</span>' : '') + '</div><button class="x" data-mclose>' + IC('x') + '</button></div>' +
    (o.headExtra || '') + '<div class="mbody">' + o.body + '</div>' + (o.foot ? '<div class="mfoot">' + o.foot + '</div>' : '') + '</div></div>';
}
function closeModal() { $('#modalRoot').innerHTML = ''; }
function openDrawer(o) {
  $('#drawerRoot').innerHTML = '<div class="dmask" data-dclose></div><aside class="drawer"><div class="mhead"><div class="mi ' + (o.tone || '') + '">' + IC(o.icon || 'info') + '</div><div><b>' + o.title + '</b>' + (o.sub ? '<span>' + o.sub + '</span>' : '') + '</div><button class="x" data-dclose>' + IC('x') + '</button></div><div class="mbody">' + o.body + '</div>' + (o.foot ? '<div class="mfoot">' + o.foot + '</div>' : '') + '</aside>';
}
function closeDrawer() { $('#drawerRoot').innerHTML = ''; }
let toastTimer = null;
function toast(msg, icon, act) {
  const t = $('#toast'); t.innerHTML = IC(icon || 'check') + esc(msg) + (act ? '<button class="toast-act" ' + act.attr + '>' + esc(act.label) + '</button>' : ''); t.classList.add('on');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('on'), act ? 4200 : 2200);
}

/* ---------- 学习首页 · 工作台 ---------- */
function resById(id) { return RESOURCES.find(r => r.id === id); }
function kindCls(k) { return k === '图书资源' ? 'k-book' : k === '课程资源' ? 'k-course' : k === 'AI工具' ? 'k-ai' : k === '小程序' ? 'k-app' : 'k-serv'; }
function morePill(page) { return '<button class="more-pill" data-page="' + page + '">查看更多' + IC('arrow') + '</button>'; }
function buildToday() {
  const doneN = TODAY.todo.filter(t => S.done[t.id]).length;
  const planN = WEEK_PLAN.filter(w => S.planDone[w.id]).length;
  const hero = '<div class="wb-hero"><h2>早上好，' + esc(S.nick.slice(1)) + '</h2>' +
    '<p>' + IC('spark') + '<span>今天 <b>3 节课</b>、<b>' + (3 - doneN) + ' 件待办</b>，本周方案已走 <b>' + planN + '/5</b> 步。先交实验报告，再照着方案走，期末会从容很多。</span></p></div>';
  const hot = ['r-lib', 'r-fanya', 'r-xxt', 'r-mooc', 'r-ilab', 'r-kimi', 'r-ai-note', 'r-green'];
  const apps = '<div class="panel"><div class="phead"><h3>资源与工具</h3><span class="rule"></span>' + morePill('res') + '</div>' +
    '<div class="v8-apps">' + hot.map(id => { const r = resById(id); return '<button class="v8-app" data-resuse="' + id + '" title="' + r.name + ' · ' + r.use + '"><span class="v8a-ic a-' + id + '">' + IC(r.icon) + '</span><span class="v8a-b"><b>' + r.name + '</b><span>' + r.use + '</span></span><span class="v8a-go">' + IC('arrow') + '</span></button>'; }).join('') + '</div></div>';
  const plan = '<div class="panel" id="planPanel"><div class="phead"><h3>本周学习方案</h3><span class="rule"></span>' + morePill('path') + '</div>' +
    '<div class="plan-list">' + WEEK_PLAN.slice(0, 3).map(w => '<div class="plan-row' + (S.planDone[w.id] ? ' done' : '') + '">' +
      '<div class="pl-b"><b>' + w.t + '</b><span>' + w.detail + '</span><div class="pl-m"><span class="chip chip-mist">' + IC('book') + w.course + '</span><span class="chip chip-mist">' + IC('clock') + w.mins + ' 分钟</span>' +
      w.res.map(rid => { const r = resById(rid); return '<button class="chip chip-g pl-res" data-res="' + rid + '">' + IC(r.icon) + r.name + '</button>'; }).join('') + '</div></div>' +
      '<div class="pl-act"><button class="lk-skip" data-planskip="' + w.id + '">忽略</button><button class="lk-go" data-plango="' + w.id + '">去学习' + IC('arrow') + '</button></div></div>').join('') + '</div></div>';
  const courses = '<div class="panel" id="coursePanel"><div class="phead"><h3>今日课程</h3><span class="rule"></span>' + morePill('path') + '</div><div class="course-row">' +
    TODAY.classes.map((c, i) => '<div class="ccard' + (i === 0 ? ' now' : '') + '"><div class="cc-top"><b>' + c.name + '</b><span class="live">进行中</span></div>' +
      '<div class="cc-m"><span>' + IC('clock') + '时间：' + c.time + '</span><span>' + IC('pin') + '教室：' + c.room + '</span><span>' + IC('users') + '教师：' + c.teacher + '</span></div>' +
      '<div class="cc-f"><span class="cc-tag"># ' + c.tag + '</span><button class="btn btn-o btn-sm" data-course="' + i + '">' + IC('library') + '课程资源</button><button class="lk-go" data-course="' + i + '">去学习' + IC('arrow') + '</button></div></div>').join('') + '</div></div>';
  const n7 = NODES.find(n => n.id === 'n7');
  const tasks = '<div class="panel"><div class="phead"><h3>待办与提醒</h3><span class="rule"></span>' + morePill('archive') + '</div>' +
    TODAY.todo.map(t => '<div class="v8-task' + (S.done[t.id] ? ' done' : '') + '"><div class="tx"><b>' + t.text + '</b><small>' + t.due + '</small></div><button class="lk-skip" data-todoskip="' + t.id + '">忽略</button><button class="lk-go" data-todogo="' + t.id + '">去学习' + IC('arrow') + '</button></div>').join('') +
    '<div class="v8-task letter"><div class="tx"><b>' + n7.title + '</b><small>' + n7.when + ' · 一封信一件事</small></div><button class="lk-skip" data-letter-later>忽略</button><button class="lk-go" data-letter="n7">去学习' + IC('arrow') + '</button></div></div>';
  const chatChips = ['这些课学来干嘛', '挂科了怎么办', '我想换方向', '本课程有哪些未完成的任务', '第四章重点是什么'];
  const chat = '<div class="panel v8-chat"><img class="v8c-egret" src="assets/egret-bust.png" alt="小鹭">' +
    '<div class="v8c-head"><div><b>小鹭学伴</b><span>AI智能体随时为你解答教学问题</span></div><button class="v8c-x" data-page="chat" title="完整对话">' + IC('expand') + '</button></div>' +
    '<div class="v8c-input"><input id="wbChatInput" placeholder="请输入你的问题和我聊聊 ~（Enter 发送）">' +
    '<div class="v8c-bar"><button class="v8c-ic" data-act-toast="演示环境 · 表情面板未接入">' + IC('smile') + '</button><button class="v8c-ic" data-act-toast="演示环境 · 图片上传未接入">' + IC('image') + '</button><button class="v8c-ic" data-act-toast="演示环境 · 语音输入未接入">' + IC('mic') + '</button><button class="v8c-send" data-wbsend>' + IC('send') + '</button></div></div>' +
    '<div class="v8c-chips">' + chatChips.map(c => '<button data-wbchip="' + c + '">' + c + '</button>').join('') + '</div></div>';
  const study = '<div class="panel"><div class="phead"><h3>我的学情</h3><span class="rule"></span>' + morePill('archive') + '</div>' +
    '<div class="v8-stats"><div class="v8s-grid">' +
    '<div><span>已修学分</span><b>6<i>分</i></b></div><div><span>GPA</span><b>' + STU.gpa + '<i>分</i></b></div><div><span>本周学习</span><b>' + STUDY_WEEK.hours + '<i>分</i></b></div><div><span>资源使用</span><b id="useCount">' + S.resUse.length + '<i>分</i></b></div></div>' +
    '<div class="v8s-prog"><span>毕业进度</span><div class="v8s-bar"><i style="width:74%"></i></div><b>74%</b></div></div>' +
    '<h4 class="jd-h v8">' + IC('award') + '薄弱知识点</h4>' +
    WEAK.slice(0, 2).map(w => '<div class="weak-row"><div class="wk-b"><b>' + w.name + '</b><span>' + w.course + '</span></div><span class="wk-chip ' + (w.rate < 55 ? 'wc-clay' : 'wc-gold') + '">' + IC('clock') + '掌握 ' + w.rate + '%</span></div>').join('') +
    '<div class="wz-note" style="margin-top:12px">' + IC('spark') + '<span>建议本周先补「实验报告读数与单位规范」：方案第 1 步 25 分钟可完成，完成后在档案写一条记录，我再核对下一步。</span></div></div>';
  const nodes = '<div class="panel"><div class="phead"><h3>临近节点</h3><span class="rule"></span><button class="more-pill" data-nodeall>查看更多' + IC('arrow') + '</button></div>' +
    [NODES[6], NODES[7], NODES[8]].map(n => '<button class="node-row v8-node" data-letter="' + n.id + '"><div class="nr-b"><div class="nr-t"><b>' + n.label + '</b><span class="dt">' + n.m.split(' · ')[0].replace(' ', '') + '</span></div><span>' + n.when + '</span></div>' + IC('arrow') + '</button>').join('') + '</div>';
  const picks = [NEWS[0], NEWS[1], ACTIVITIES[1]];
  const feed = '<div class="panel"><div class="phead"><h3>产业与校园</h3><span class="rule"></span>' + morePill('res') + '</div>' +
    picks.map(f => '<div class="feed-item"><div class="fi-top"><b>' + f.title + '</b><span class="chip ' + (f.tag === '竞赛' ? 'chip-gold' : 'chip-g') + '">' + f.tag + '</span>' + IC('arrow') + '</div><div class="fm"><span>' + IC('briefcase') + '企业：' + f.source + '</span><span>' + IC('clock') + '时间：' + f.date + '</span></div></div>').join('') + '</div>';
  return '<div class="wb-grid"><div class="wb-main">' + hero + apps + plan + courses + tasks + '</div><div class="wb-right">' + chat + study + nodes + feed + '</div></div>';
}
function courseDrawer(i) {
  const c = TODAY.classes[i];
  const rel = RESOURCES.filter(r => r.courses.includes(c.name));
  openDrawer({ icon: 'book', title: c.name, sub: c.time + ' · ' + c.room + ' · ' + c.teacher,
    body: '<div class="jd-meta"><span class="chip ' + (c.tag === '实验课' ? 'chip-g' : c.tag === '讲座' ? 'chip-lake' : 'chip-mist') + '">' + c.tag + '</span><span class="chip">' + IC('users') + c.teacher + '</span><span class="chip">' + IC('pin') + c.room + '</span></div>' +
      '<h4 class="jd-h">这节课的配套资源</h4>' +
      (rel.length ? rel.map(r => '<div class="use-row"><span class="at-ic ' + kindCls(r.kind) + '">' + IC(r.icon) + '</span><div class="ur-b"><b>' + r.name + '</b><span>' + r.provider + ' · ' + r.use + '</span></div><button class="btn btn-o btn-sm" data-res="' + r.id + '">详情</button><button class="btn btn-p btn-sm" data-resuse="' + r.id + '">' + IC('ext') + '去使用</button></div>').join('') : '<p class="muted">本节课暂无挂接资源，可在资源中心按课程检索。</p>') +
      '<div class="wz-note" style="margin-top:14px">' + IC('info') + '<span>课表与成绩以教务系统为准，平台只读；资源使用会记入成长档案「资源足迹」。</span></div>',
    foot: '<button class="btn btn-o" data-dclose>关闭</button><button class="btn btn-p" data-gores>' + IC('library') + '去资源中心</button>' });
}
function nodesDrawer() {
  const st = { done: ['已推送', 'chip-mist'], now: ['进行中', 'chip-g'], next: ['待触发', 'chip-lake'] };
  openDrawer({ icon: 'flag', title: '全部服务节点', sub: '一封信一件事 · 三年共 ' + NODES.length + ' 个节点',
    body: NODES.map(n => '<button class="node-row" data-letter="' + n.id + '"><span class="dt' + (n.state === 'now' ? ' now' : '') + '">' + n.m.split(' · ')[0] + '</span><div><b>' + n.label + '</b><span>' + n.m.split(' · ')[1] + ' · ' + n.when + '</span></div><span class="chip ' + st[n.state][1] + '">' + st[n.state][0] + '</span>' + IC('arrow') + '</button>').join('') +
      '<div class="wz-note" style="margin-top:12px">' + IC('info') + '<span>点开任一节点可读这封信。每日最多 1 条提醒，可随时推迟；「待对接」节点在数据接通前降级为课程提醒。</span></div>',
    foot: '<button class="btn btn-o" data-dclose>关闭</button>' });
}

/* ---------- 三年路径 ---------- */
function catmull(pts) {
  let d = 'M' + pts[0].x + ' ' + pts[0].y;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    d += 'C' + (p1.x + (p2.x - p0.x) / 6) + ' ' + (p1.y + (p2.y - p0.y) / 6) + ',' + (p2.x - (p3.x - p1.x) / 6) + ' ' + (p2.y - (p3.y - p1.y) / 6) + ',' + p2.x + ' ' + p2.y;
  }
  return d;
}
/* ---------- 三年路径 · v12 路径图 ----------
   双线语义：规定＝连续墨绿实线脊线（未走段淡实线），自主＝金虚线支线岔出脊线；
   节点四态 + 学期站牌卡（基线对齐）+ 学年刻度 + 本学年 12 服务节点落点 + 巡览模式。
   坐标空间固定 1576×620（= 旧壳 #page 1616 − panel padding 40），SVG 与 HTML 卡共用同一套列心。 */
const TR_W = 1576, TR_H = 620, TR_GAP = 16, TR_COL = (TR_W - TR_GAP * 5) / 6;
const TR_Y = [150, 158, 146, 156, 144, 152];
const TR_TOP = 196, TR_CARD_H = 320;
const trX = i => i * (TR_COL + TR_GAP) + TR_COL / 2;
const TR_BANDS = [0, 2 * TR_COL + 1.5 * TR_GAP, 4 * TR_COL + 3.5 * TR_GAP, TR_W];
const TR_YEARS = ['学年一 · 基础与认知', '学年二 · 核心与分流', '学年三 · 诊断与上岗'];
/* 12 节点属「当前学年」引擎：落在学年一脊线段下的节点尺上，不跨三年假装时间 */
let tour = { on: false, i: 0, t: null, cum: 0, raf: 0 };
function trGolds(i) { const p = jp(), n = i + 1; return n === 3 ? p.fork3 : n === 4 ? p.s4add.map(c => c.name) : n === 5 ? p.s5set.map(c => c.name) : []; }
function trMatched() { const p = jp(); return p.s4add.map(c => c.name).concat(p.s5set.map(c => c.name)); }
function trWalkD(upto) {
  const pts = [{ x: 18, y: 158 }].concat(TR_Y.map((y, i) => ({ x: trX(i), y })), [{ x: 1540, y: 146 }]);
  return catmull(pts.slice(0, 2 + upto));
}
function buildTrail() {
  const pts = [{ x: 18, y: 158 }].concat(TR_Y.map((y, i) => ({ x: trX(i), y })), [{ x: 1540, y: 146 }]);
  const full = catmull(pts), walked = trWalkD(tour.on ? tour.i : 0);
  let svg = '<svg viewBox="0 0 ' + TR_W + ' ' + TR_H + '" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">';
  svg += '<defs><linearGradient id="walk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#166349"/><stop offset="1" stop-color="#5d8a6a"/></linearGradient></defs>';
  /* 学年分段底纹 */
  for (let k = 0; k < 3; k++) svg += '<rect x="' + TR_BANDS[k] + '" y="170" width="' + (TR_BANDS[k + 1] - TR_BANDS[k]) + '" height="' + (TR_H - 178) + '" fill="#166349" opacity="' + (k === 1 ? '.028' : '.045') + '"/>';
  /* 远景装饰：云 / 山 / 树 / 太湖 / 西塞山，全部低 opacity 退为远景层 */
  svg += '<g fill="#fffdf6" opacity=".55"><ellipse cx="300" cy="34" rx="46" ry="12"/><ellipse cx="332" cy="26" rx="30" ry="9"/><ellipse cx="760" cy="30" rx="40" ry="10"/></g>';
  svg += '<g fill="none" stroke="#9dc0a4" stroke-width="1.4" opacity=".3"><path d="M60 96c40-46 90-46 130 0"/><path d="M80 96c30-32 70-32 100 0"/><path d="M620 84c30-34 70-34 100 0"/><path d="M640 84c20-22 50-22 70 0"/><path d="M1180 92c40-46 90-46 130 0"/><path d="M1200 92c30-32 70-32 100 0"/></g>';
  svg += '<g opacity=".45"><path d="M390 606v-12M760 600v-12M1120 604v-12" stroke="#7d9c86" stroke-width="2"/><path d="M379 596l11-18 11 18zM749 590l11-18 11 18zM1109 594l11-18 11 18z" fill="#8fb79c"/></g>';
  svg += '<g opacity=".14" fill="#166349"><path d="M0 612c30-40 60-64 96-64s66 24 96 64z"/><path d="M60 612c22-28 44-44 70-44s48 16 70 44z" opacity=".7"/></g>';
  svg += '<text x="24" y="606" font-size="12" fill="#5f6f66" opacity=".8">西塞山 · 起点</text>';
  svg += '<path d="M1540 168C1542 240 1318 260 1318 340L1318 500C1318 540 1340 552 1395 556" fill="none" stroke="#2f6f7e" stroke-opacity=".3" stroke-width="1.6"/>';
  svg += '<ellipse cx="1395" cy="584" rx="150" ry="28" fill="#e3edee" stroke="#2f6f7e" stroke-opacity=".3"/><ellipse cx="1395" cy="584" rx="112" ry="20" fill="none" stroke="#2f6f7e" stroke-opacity=".22"/><ellipse cx="1395" cy="584" rx="74" ry="12" fill="none" stroke="#2f6f7e" stroke-opacity=".18"/><path d="M1335 582c8-5 16-5 24 0s16 5 24 0M1395 592c8-5 16-5 24 0s16 5 24 0" stroke="#2f6f7e" stroke-opacity=".4" fill="none"/><text x="1395" y="588" text-anchor="middle" font-size="12" fill="#2f6f7e" opacity=".75" font-family="Songti SC,serif">太 湖</text><text x="1395" y="606" text-anchor="middle" font-size="12" fill="#2f6f7e" opacity=".6">环太湖岗位带</text>';
  /* 规定脊线：连续实线（未走段淡实线，语义与图例一致） */
  svg += '<path d="' + full + '" fill="none" stroke="#166349" stroke-opacity=".42" stroke-width="3" stroke-linecap="round"/>';
  svg += '<path id="t2Walk" d="' + walked + '" fill="none" stroke="url(#walk)" stroke-width="6" stroke-linecap="round"/>';
  svg += '<path id="t2Flow" d="' + walked + '" fill="none" stroke="#c19a3d" stroke-width="2" stroke-dasharray="1 13" stroke-linecap="round" style="animation:dashmove 1.2s linear infinite"/>';
  svg += '<circle cx="18" cy="158" r="5" fill="#166349"/><text x="18" y="140" text-anchor="middle" font-size="12" fill="#166349">入学</text>';
  svg += '<path d="M1540 146v-34" stroke="#a8842e" stroke-width="2.5"/><path d="M1540 112c10-5 18 4 30 0v14c-12 4-20-5-30 0z" fill="#c19a3d"/><text x="1540" y="170" text-anchor="middle" font-size="12" fill="#a8842e">毕业</text>';
  /* 学年标签 + 学期刻度 */
  for (let k = 0; k < 3; k++) svg += '<text x="' + ((TR_BANDS[k] + TR_BANDS[k + 1]) / 2) + '" y="186" text-anchor="middle" font-size="12" font-weight="600" fill="#5f6f66">' + TR_YEARS[k] + '</text>';
  TR_Y.forEach((y, i) => { svg += '<path d="M' + trX(i) + ' 176v8" stroke="#d3ccb6" stroke-width="1.4"/>'; });
  /* 本学年 12 服务节点尺（学年一段） */
  svg += '<path d="M30 166H505" stroke="#c19a3d" stroke-opacity=".35" stroke-width="1.4"/>';
  svg += '<text x="30" y="182" font-size="12" fill="#a8842e">本学年 12 服务节点</text>';
  NODES.forEach((n, k) => {
    const x = 30 + k * (475 / 11);
    const fill = n.state === 'done' ? '#c19a3d' : '#fffdf6';
    const op = n.state === 'next' ? '.55' : '1';
    svg += '<g class="t2-ndot" data-letter="' + n.id + '" opacity="' + op + '"><title>' + n.m + ' · ' + n.label + '（' + n.when + '）</title><circle cx="' + x + '" cy="166" r="4" fill="' + fill + '" stroke="#c19a3d" stroke-width="1.6"/>' +
      (n.state === 'now' ? '<circle cx="' + x + '" cy="166" r="6" fill="none" stroke="#c19a3d" stroke-width="1.2"><animate attributeName="r" values="5;9;5" dur="2.2s" repeatCount="indefinite"/><animate attributeName="opacity" values=".7;.1;.7" dur="2.2s" repeatCount="indefinite"/></circle>' : '') + '</g>';
  });
  /* 自主发展支线：金虚线从脊线岔出，连到节点上方的模块 / 方向课簇 */
  [2, 3, 4].forEach(i => {
    const gs = trGolds(i); if (!gs.length) return;
    svg += '<path d="M' + trX(i) + ' ' + (TR_Y[i] - 20) + 'C' + trX(i) + ' ' + (TR_Y[i] - 40) + ' ' + trX(i) + ' 140 ' + trX(i) + ' 124" fill="none" stroke="#c19a3d" stroke-width="1.8" stroke-dasharray="5 5" stroke-linecap="round"/>';
  });
  svg += '<path d="M' + (trX(4) + 78) + ' 58H1372" fill="none" stroke="#c19a3d" stroke-width="1.6" stroke-dasharray="5 5" stroke-linecap="round"/>';
  svg += '<text x="' + ((trX(4) + 78 + 1372) / 2) + '" y="30" text-anchor="middle" font-size="12" fill="#a8842e">自主发展 → 目标岗位</text>';
  /* 学期站点：四态节点（在修实心＋呼吸 / 岔口金菱 / 未开始空心） */
  TR_Y.forEach((y, i) => {
    const s = SEMESTERS[i], x = trX(i), n = i + 1;
    if (s.fork) svg += '<rect x="' + (x + 12) + '" y="' + (y - 24) + '" width="9" height="9" transform="rotate(45 ' + (x + 16.5) + ' ' + (y - 19.5) + ')" fill="#c19a3d"><title>' + s.fork + '</title></rect>';
    if (s.cur) {
      svg += '<image href="assets/egret.png" x="' + (x - 24) + '" y="' + (y - 108) + '" width="48" height="48"/>';
      svg += '<rect x="' + (x - 32) + '" y="' + (y - 58) + '" width="64" height="18" rx="9" fill="#c19a3d"/><text x="' + x + '" y="' + (y - 45) + '" text-anchor="middle" font-size="10" fill="#fffdf6">你在这里</text>';
      svg += '<circle cx="' + x + '" cy="' + y + '" r="21" fill="none" stroke="#c19a3d" stroke-width="1.5" opacity=".6"><animate attributeName="r" values="18;26;18" dur="2.4s" repeatCount="indefinite"/><animate attributeName="opacity" values=".6;.1;.6" dur="2.4s" repeatCount="indefinite"/></circle>';
    }
    svg += '<g class="trail2-node" data-node="' + i + '" data-sem="' + n + '"><title>第' + n + '学期 · ' + s.title + '（点击查看学期详情）</title>' +
      '<circle class="nd" cx="' + x + '" cy="' + y + '" r="15" fill="' + (s.cur ? '#166349' : '#fffdf6') + '" stroke="' + (s.cur ? '#166349' : s.fork ? '#a8842e' : '#166349') + '" stroke-width="2.5" stroke-opacity="' + (s.cur || s.fork ? '1' : '.55') + '"/>' +
      '<text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" font-size="14" font-family="Songti SC,serif" fill="' + (s.cur ? '#f5f1e2' : '#166349') + '">' + n + '</text></g>';
  });
  svg += '</svg>';
  return svg;
}
function trRing(earned, total) {
  const C = 2 * Math.PI * 14, f = total ? Math.min(1, earned / total) : 0;
  return '<svg viewBox="0 0 34 34" class="t2-ring"><circle cx="17" cy="17" r="14" fill="none" stroke="#e3ddcb" stroke-width="4"/>' +
    '<circle cx="17" cy="17" r="14" fill="none" stroke="#166349" stroke-width="4" stroke-linecap="round" stroke-dasharray="' + (C * f) + ' ' + C + '" transform="rotate(-90 17 17)"/>' +
    '<text x="17" y="21" text-anchor="middle" font-size="11" font-weight="700" fill="#166349">' + Math.round(f * 100) + '</text></svg>';
}
function trCards() {
  const matched = trMatched(), p = jp();
  return SEMESTERS.map((s, i) => {
    const total = s.courses.reduce((a, c) => a + c.credits, 0);
    const earned = s.cur ? STU.creditsEarned : 0;
    const st = s.cur ? '<span class="chip chip-g">在修</span>' : s.fork ? '<span class="chip chip-gold">岔口</span>' : '<span class="chip chip-mist">未开始</span>';
    const chips = s.courses.map(c => {
      const hit = matched.indexOf(c.name) >= 0;
      return '<span class="t2-chip' + (hit ? ' hit' : '') + (c.state === '在修' ? ' on' : '') + '" title="' + c.name + ' · ' + c.credits + ' 学分 · ' + c.cat + (hit ? ' · 支撑当前岗位' : '') + '">' + c.name + '</span>';
    }).join('');
    return '<div class="trail2-card" data-node="' + i + '" data-sem="' + s.id + '">' +
      '<div class="t2-ch"><b>第' + s.id + '学期 · ' + s.title + '</b>' + st + '</div>' +
      '<div class="t2-cr">' + trRing(earned, total) + '<span><b>应修 ' + total + ' 学分</b><i>已修 ' + earned + ' · ' + s.courses.length + ' 门课</i></span></div>' +
      '<div class="t2-cs">' + chips + '</div>' +
      (s.fork ? '<div class="t2-fork">' + IC('swap') + '<span>' + s.fork + '</span></div>' : '') +
      '<div class="t2-focus">' + IC('target') + '<span>' + p.focus[s.id] + '</span></div>' +
      '<div class="t2-sum">' + s.summary + '</div></div>';
  }).join('');
}
function trClusters() {
  return [2, 3, 4].map(i => {
    const gs = trGolds(i); if (!gs.length) return '';
    return '<div class="t2-cluster" style="left:' + (trX(i) / TR_W * 100) + '%">' + gs.map(g => '<span class="t2-gpill">' + g + '</span>').join('') + '</div>';
  }).join('');
}
/* ---------- v22 · 三年路径双轨：学期页签主线 + 常驻支线五维 ----------
   页签骨架移植教师能力模型（交互 idiom 复用 UIkit about-tabs：active 态 + 仅换内容 + 滚动回顶）。
   主线属于学期（有截止/逾期）；支线属于维度（全学期恒可选，win 仅为推荐窗）。
   页签切换只重排主线；支线轨容器不卸载，仅刷新推荐徽标与排序。 */
function pt() { return S.pt || (S.pt = { main: {}, side: {}, tab: 0, matrix: false }); }
function sideNode(id) { for (const d of SIDE_DIMS) { const n = d.nodes.find(x => x.id === id); if (n) return n; } return null; }
function sideDimOf(id) { return SIDE_DIMS.find(d => d.nodes.some(x => x.id === id)); }
function p2Items(i) {
  const s = SEMESTERS[i];
  return s.courses.map((c, k) => ({ key: 'c' + s.id + ':' + k, name: c.name }))
    .concat(PATH_DUTY[s.id].map((d, k) => ({ key: 'd' + s.id + ':' + k, name: d.name })))
    .concat(PATH_CAPS[s.id].map((c, k) => ({ key: 'k' + s.id + ':' + k, name: c.name })));
}
function p2Done(i) { const t = pt(); return p2Items(i).filter(x => t.main[x.key]).length; }
function p2Ring(f, size) {
  const r = (size - 6) / 2, C = 2 * Math.PI * r;
  return '<svg viewBox="0 0 ' + size + ' ' + size + '" class="p2-ring" style="width:' + size + 'px;height:' + size + 'px"><circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="#E3DDCB" stroke-width="3.4"/>' +
    '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="#166349" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="' + (C * Math.min(1, f)) + ' ' + C + '" transform="rotate(-90 ' + size / 2 + ' ' + size / 2 + ')"/></svg>';
}
function p2Summary() {
  const t = pt();
  const stations = SEMESTERS.filter((s, i) => p2Done(i) === p2Items(i).length).length;
  const all = SIDE_DIMS.reduce((a, d) => a + d.nodes.length, 0);
  const lit = SIDE_DIMS.reduce((a, d) => a + d.nodes.filter(n => t.side[n.id]).length, 0);
  const cur = SEMESTERS.findIndex(s => s.cur) + 1;
  return '<div class="p2-sum"><span>主线 <b>' + stations + '/6</b> 站完成</span><i></i><span>支线 <b>' + lit + '/' + all + '</b> 点亮</span><i></i><span class="p2-now"><em></em>你在第 ' + cur + ' 学期</span><i></i><span class="muted">主线按学期截止 · 支线全学期累计</span></div>';
}
function p2Main() {
  const t = pt(), i = t.tab, s = SEMESTERS[i], p = jp();
  const LV = ['认知', '了解', '掌握', '熟悉'];
  const courseRows = s.courses.map((c, k) => {
    const key = 'c' + s.id + ':' + k, done = t.main[key];
    return '<div class="p2-row' + (done ? ' done' : '') + '"><span class="p2-dot"></span><div class="p2-rb"><b>' + c.name + '</b><i>' + c.credits + ' 学分 · ' + c.hours + ' 学时 · ' + c.cat + '</i></div>' +
      '<span class="chip ' + (done ? 'chip-g' : 'chip-mist') + '">' + (done ? '已完成' : c.state) + '</span>' +
      '<button class="btn btn-o btn-sm" data-plearn-course="' + c.name + '">去学习</button>' +
      '<button class="btn ' + (done ? 'btn-o' : 'btn-p') + ' btn-sm" data-pcheck="' + key + '">' + (done ? '撤销' : '打卡') + '</button></div>';
  });
  const bookRows = (PATH_BOOKS[s.id] || []).map(b => '<div class="p2-row book"><span class="p2-dot book"></span><div class="p2-rb"><b>' + b.name + '</b><i>' + b.ed + ' · 教材</i></div><button class="btn btn-o btn-sm" data-plearn-book="1">去阅读</button></div>');
  const capRows = PATH_CAPS[s.id].map((c, k) => {
    const key = 'k' + s.id + ':' + k, done = t.main[key], lv = Math.min(3, c.lv + (done ? 1 : 0));
    return '<div class="p2-row' + (done ? ' done' : '') + '"><span class="p2-dot cap"></span><div class="p2-rb"><b>' + c.name + '</b><i>' + c.dim + '</i><span class="p2-bar"><i style="width:' + (lv / 3 * 100) + '%"></i></span></div>' +
      '<span class="chip chip-lake">' + LV[lv] + '</span><button class="btn ' + (done ? 'btn-o' : 'btn-p') + ' btn-sm" data-pcheck="' + key + '">' + (done ? '撤销' : '打卡') + '</button></div>';
  });
  const dutyRows = PATH_DUTY[s.id].map((d, k) => {
    const key = 'd' + s.id + ':' + k, done = t.main[key];
    return '<div class="p2-row' + (done ? ' done' : '') + '"><span class="p2-dot duty"></span><div class="p2-rb"><b>' + d.name + '</b><i>截止 ' + d.due + ' · 证据 ' + d.ev + '</i></div>' +
      '<span class="chip ' + (done ? 'chip-g' : 'chip-gold') + '">' + (done ? '已完成' : '主线') + '</span>' +
      '<button class="btn ' + (done ? 'btn-o' : 'btn-p') + ' btn-sm" data-pcheck="' + key + '">' + (done ? '撤销' : '打卡') + '</button></div>';
  });
  const col = (k, title, rows) => '<div class="p2-col" style="--i:' + k + '"><div class="p2-ch"><span class="p2-lb">' + 'ABC'[k] + '</span><b>' + title + '</b><i>' + rows.length + ' 项</i></div>' + rows.join('') + '</div>';
  return '<div class="p2-focus">' + IC('target') + '<span>本学期重点（按「' + p.route + '」）：' + p.focus[s.id] + '</span></div>' +
    '<div class="p2-grid">' + col(0, '课程与教材', courseRows.concat(bookRows)) + col(1, '能力素养', capRows) + col(2, '主线实践与竞赛', dutyRows) + '</div>';
}
function p2Lanes() {
  const t = pt(), sem = SEMESTERS[t.tab].id;
  return SIDE_DIMS.map(d => {
    const lit = d.nodes.filter(n => t.side[n.id]).length;
    const nodes = d.nodes.slice().sort((a, b) => (b.win.indexOf(sem) >= 0) - (a.win.indexOf(sem) >= 0)).map(n => {
      const done = t.side[n.id], hot = n.win.indexOf(sem) >= 0;
      return '<button class="p2-node hue-' + d.hue + (done ? ' done' : '') + (hot ? ' hot' : '') + '" data-pnode="' + n.id + '"><i class="p2-nd"></i><b>' + n.name + '</b><span class="p2-win">' + (done ? '已点亮' : hot ? '本学期好时机' : '随时可学') + '</span></button>';
    }).join('');
    return '<div class="p2-lane hue-' + d.hue + '"><div class="p2-ll">' + IC(d.icon) + '<b>' + d.name + '</b>' + p2Ring(lit / d.nodes.length, 30) + '<i>' + lit + '/' + d.nodes.length + '</i></div><div class="p2-ln">' + nodes + '</div></div>';
  }).join('');
}
function p2Matrix() {
  const t = pt();
  const head = '<div class="p2-mrow head"><span></span>' + SEMESTERS.map(s => '<span>S' + s.id + '</span>').join('') + '</div>';
  const rows = SIDE_DIMS.map(d => '<div class="p2-mrow"><b>' + d.name + '</b>' + SEMESTERS.map(s => {
    const ns = d.nodes.filter(n => n.win.indexOf(s.id) >= 0);
    const done = ns.filter(n => t.side[n.id]).length;
    return '<button class="p2-cell hue-' + d.hue + (done ? ' some' : '') + (ns.length ? '' : ' empty') + '" data-pdim="' + d.id + '" title="' + d.name + ' · 第' + s.id + '学期推荐 ' + ns.length + ' 项">' + (ns.length ? done + '/' + ns.length : '·') + '</button>';
  }).join('') + '</div>').join('');
  return head + rows + '<p class="muted">每格皆可点：支线权限恒为全学期；格内数字 = 该学期推荐窗内节点数与已点亮数。</p>';
}
function p2Side() {
  const t = pt();
  return '<div class="p2-side" id="p2Side"><div class="p2-sh"><b>自由支线 · 全学期可选</b><span class="muted">支线不属于任何学期：推荐窗只是时机建议，不是门槛</span><button class="btn btn-o btn-sm" data-pmatrix>' + (t.matrix ? '收起全景' : '全景矩阵') + '</button></div>' +
    '<div class="p2-lanes">' + p2Lanes() + '</div>' +
    '<div class="p2-matrix" id="p2Matrix"' + (t.matrix ? '' : ' hidden') + '>' + p2Matrix() + '</div></div>';
}
function p2Rail() {
  const t = pt();
  return '<div class="p2-rail">' + SEMESTERS.map((s, i) => {
    const total = p2Items(i).length, done = p2Done(i), full = done === total;
    return '<button class="p2-tab' + (i === t.tab ? ' on' : '') + (s.cur ? ' cur' : '') + (full ? ' full' : '') + '" data-ptab="' + i + '"><span class="p2-tn">' + s.id + '</span><span class="p2-tt"><b>' + s.title + '</b><i>' + (s.cur ? '在修' : full ? '已完成' : '未开始') + ' · ' + done + '/' + total + '</i></span>' + p2Ring(done / total, 30) + (s.cur ? '<span class="p2-pulse"></span>' : '') + '</button>';
  }).join('') + '</div>';
}
function p2Refresh() {
  const t = pt();
  const rail = document.querySelector('.p2-rail'); if (rail) rail.outerHTML = p2Rail();
  const m = document.getElementById('p2Main'); if (m) m.innerHTML = p2Main();
  const sum = document.querySelector('.p2-sum'); if (sum) sum.outerHTML = p2Summary();
  /* 支线轨容器不卸载：只换泳道内容，保持「支线不属于任何学期」的连续感 */
  const lanes = document.querySelector('.p2-lanes'); if (lanes) lanes.innerHTML = p2Lanes();
  const mx = document.getElementById('p2Matrix'); if (mx && !mx.hidden) mx.innerHTML = p2Matrix();
  /* v27：三年路径已换 d2d 组件集三态壳，打卡/点亮后重渲染新 DOM */
  if (cur === 'path' && document.querySelector('.tp-wrap') && window.D2D) window.D2D.render('path');
}
function p2Switch(i) { pt().tab = i; save(); p2Refresh(); const m = document.getElementById('p2Main'); if (m) m.scrollTop = 0; }
function p2Check(key) {
  const t = pt(), on = !t.main[key];
  if (on) t.main[key] = 1; else delete t.main[key];
  const item = p2Items(t.tab).find(x => x.key === key);
  const name = item ? item.name : key;
  if (on) { S.records.unshift({ id: 'pt' + Date.now(), title: '完成主线：' + name, date: '12-04', type: '练习', text: '三年路径主线打卡确认；成绩与认定仍以教务 / 学院口径为准。' }); }
  save(); p2Refresh();
  toast(on ? '已打卡：' + name + ' · 记入成长档案' : '已撤销：' + name, 'check');
}
function p2SideCheck(id) {
  const t = pt(), n = sideNode(id), d = sideDimOf(id), on = !t.side[id];
  if (on) t.side[id] = 1; else delete t.side[id];
  const TYPE = { cert: '证书', race: '竞赛', explore: '阅读', green: '绿色观察', proof: '实习' };
  if (on) S.records.unshift({ id: 'sd' + Date.now(), title: '支线点亮：' + n.name, date: '12-04', type: TYPE[d.id] || '练习', text: n.desc + ' 证据：' + n.ev + '（认定以主办 / 学院为准）。' });
  save(); p2Refresh(); closeDrawer();
  toast(on ? '已点亮：' + n.name + ' · ' + d.name + ' +1' : '已撤销点亮：' + n.name, 'check');
}
function p2NodeDrawer(id) {
  const n = sideNode(id), d = sideDimOf(id), t = pt();
  openDrawer({ icon: d.icon, tone: d.hue === 'gold' ? 'gold' : '', title: n.name, sub: d.name + ' · 支线 · 全学期可选',
    body: '<div class="jd-meta"><span class="chip chip-gold">推荐窗 S' + n.win.join(' / S') + '</span><span class="chip">约 ' + n.hours + ' 学时</span><span class="chip chip-mist">证据 ' + n.ev + '</span></div>' +
      '<h4 class="jd-h">为什么推荐</h4><p class="jd-duty">' + n.desc + '</p>' +
      '<h4 class="jd-h">支撑课程</h4><div class="jd-sup">' + n.sup.map(s => '<span class="chip chip-g">' + s + '</span>').join('') + '</div>' +
      '<div class="wz-note" style="margin-top:14px">' + IC('info') + '<span>支线不属于任何学期：任何学期都可以开始与打卡，推荐窗只是时机建议。点亮后写入成长档案「' + d.name + '」对应维度。</span></div>',
    foot: '<button class="btn btn-o" data-dclose>关闭</button><button class="btn btn-o" data-plearn-node="' + id + '">去学习</button><button class="btn btn-p" data-psidecheck="' + id + '">' + (t.side[id] ? '撤销点亮' : '打卡点亮') + '</button>' });
}
function p2DimDrawer(id) {
  const d = SIDE_DIMS.find(x => x.id === id), t = pt();
  openDrawer({ icon: d.icon, title: d.name + ' · 全部节点', sub: '支线 · 全学期可选 · 已点亮 ' + d.nodes.filter(n => t.side[n.id]).length + '/' + d.nodes.length,
    body: d.nodes.map(n => '<div class="condrow"><b>' + n.name + '</b><span class="chip ' + (t.side[n.id] ? 'chip-g' : 'chip-mist') + '">' + (t.side[n.id] ? '已点亮' : '推荐 S' + n.win.join('/S')) + '</span><button class="btn btn-o btn-sm" data-pnode="' + n.id + '">查看</button></div>').join(''),
    foot: '<button class="btn btn-o" data-dclose>关闭</button>' });
}
let p2TourT = null;
function p2TourSync() { const b = document.querySelector('[data-ptour]'); if (b) b.innerHTML = p2TourT ? IC('x') + '停止巡览' : IC('play') + '播放三年'; }
function p2Tour() {
  if (p2TourT) { clearInterval(p2TourT); p2TourT = null; p2TourSync(); return; }
  p2Switch(0);
  p2TourT = setInterval(() => {
    const t = pt();
    if (t.tab >= 5) { clearInterval(p2TourT); p2TourT = null; p2TourSync(); toast('巡览完成 · 六学期主线 + 五维支线', 'route'); return; }
    p2Switch(t.tab + 1);
  }, 3000);
  p2TourSync();
}
function buildPath() {
  const j = job();
  const head = '<div class="panel p2-head"><div class="phead map-head"><h3>三年路径 · 双轨成长图</h3>' +
    '<span class="target-mini">' + IC('briefcase') + '<b>' + j.name + '</b></span>' +
    '<button class="btn btn-o btn-sm" data-jobmodal>' + IC('swap') + '换岗位</button>' +
    '<button class="btn btn-o btn-sm" data-ptour>' + IC('play') + '播放三年</button>' +
    '<span class="rule"></span><div class="legend"><span><i></i>主线 · 学期规定</span><span><i class="dash"></i>支线 · 自由累计</span></div></div>' +
    p2Summary() + '</div>';
  const body = '<div class="panel p2-body"><div class="p2-wrap">' + p2Rail() + '<div class="p2-main" id="p2Main">' + p2Main() + '</div></div>' + p2Side() + '</div>';
  const bar = PROGRAM.parts.map(pt2 => '<i style="width:' + (pt2.value / PROGRAM.credits * 100) + '%;background:' + pt2.color + '" title="' + pt2.name + ' ' + pt2.value + '"></i>').join('');
  const legend = PROGRAM.parts.map(pt2 => '<span><i style="background:' + pt2.color + '"></i>' + pt2.name + ' ' + pt2.value + '</span>').join('');
  const extra = PROGRAM.extra.map(e => '<div class="condrow"><b>' + e.name + '</b><span class="chip ' + (e.state === '进行中' ? 'chip-g' : e.state === '待对接' ? 'chip-lake' : 'chip-mist') + '">' + e.state + '</span><span class="need">' + e.need + '</span></div>').join('');
  const credits = '<div class="panel"><div class="phead"><h3>学分与毕业条件</h3><span class="rule"></span></div><div style="display:flex;align-items:baseline;gap:10px"><span class="cred-big">148</span><span class="muted">毕业要求学分 · 已修 6 · 在修 11</span></div><div class="cred-bar">' + bar + '</div><div class="cred-legend">' + legend + '</div><div style="margin-top:12px">' + extra + '</div><button class="btn btn-o btn-sm" data-cond style="margin-top:12px">' + IC('clipboard') + '毕业核对清单</button></div>';
  return head + body + credits;
}

/* ---------- 巡览：沿脊线逐站自动叙事（汇报动线用） ---------- */
function tourCum(i) { let s = 0; for (let k = 0; k <= i; k++) s += SEMESTERS[k].courses.reduce((a, c) => a + c.credits, 0); return s; }
function syncTourBtn() { const b = document.querySelector('[data-tour]'); if (b) b.innerHTML = tour.on ? IC('x') + '停止巡览' : IC('play') + '播放三年'; }
function tourApply() {
  const cards = $$('.trail2-card'), pop = $('#t2Pop');
  cards.forEach((c, k) => { c.classList.toggle('dim', k !== tour.i); c.classList.toggle('spot', k === tour.i); });
  const d = trWalkD(tour.i);
  const w = $('#t2Walk'), f = $('#t2Flow'); if (w) w.setAttribute('d', d); if (f) f.setAttribute('d', d);
  if (!pop) return;
  const s = SEMESTERS[tour.i], p = jp(), target = tourCum(tour.i);
  pop.hidden = false;
  pop.style.left = (Math.max(8, Math.min(TR_W - 316, trX(tour.i) - 154)) / TR_W * 100) + '%';
  pop.innerHTML = '<div class="t2-ph"><b>第' + s.id + '学期 · ' + s.title + '</b><span>' + (tour.i + 1) + ' / 6</span></div>' +
    '<p>' + s.summary + '</p><p class="f">' + IC('target') + '<span>' + p.focus[s.id] + '</span></p>' +
    '<div class="t2-pc"><b id="t2Cum">' + tour.cum + '</b><span>课程累计学分</span></div>' +
    '<div class="t2-pf"><button class="btn btn-o btn-sm" data-tour-prev><span class="flip">' + IC('arrow') + '</span>上一站</button><button class="btn btn-o btn-sm" data-tour-next>下一站' + IC('arrow') + '</button><button class="btn btn-g btn-sm" data-tour-stop>停止</button></div>';
  const el = $('#t2Cum'), from = tour.cum, t0 = performance.now();
  cancelAnimationFrame(tour.raf);
  const step = now => {
    const k = Math.min(1, (now - t0) / 450);
    el.textContent = (from + (target - from) * k).toFixed(1).replace(/\.0$/, '');
    if (k < 1) tour.raf = requestAnimationFrame(step); else tour.cum = target;
  };
  tour.raf = requestAnimationFrame(step);
}
function tourTimer() { clearInterval(tour.t); tour.t = setInterval(() => { if (tour.i >= 5) { tourStop(true); return; } tour.i++; tourApply(); }, 3200); }
function tourStart() { tour.on = true; tour.i = 0; tour.cum = 0; tourApply(); tourTimer(); syncTourBtn(); }
function tourStep(d) { if (!tour.on) return; tour.i = Math.max(0, Math.min(5, tour.i + d)); tourApply(); tourTimer(); }
function tourStop(done) {
  clearInterval(tour.t); cancelAnimationFrame(tour.raf);
  tour.on = false; tour.t = null; tour.cum = 0;
  const pop = $('#t2Pop'); if (pop) pop.hidden = true;
  $$('.trail2-card').forEach(c => c.classList.remove('dim', 'spot'));
  const d = trWalkD(0), w = $('#t2Walk'), f = $('#t2Flow'); if (w) w.setAttribute('d', d); if (f) f.setAttribute('d', d);
  syncTourBtn();
  if (done) toast('巡览完成 · 六学期课程共 ' + tourCum(5) + ' 学分', 'route');
}
/* ---------- 首次引导（v12.2 新壳 · Figma 38:8546 / 44:3367 / 44:4837） ---------- */
let wz = { step: 1, job: null };
/* 单文件里 assets/d2d 已内联为 __D2D_ASSETS 查表；开发版回落到相对路径 */
function wzImg(n) { const k = n.replace(/\.(png|gif|webp)$/, ''); return (window.__D2D_ASSETS && window.__D2D_ASSETS[k]) || ('assets/d2d/' + (/\.(png|gif|webp)$/.test(n) ? n : n + '.png')); }
const WZ_FEATS = [
  ['wz-feat-monitor', '看清三年怎么走', '六个学期的课排成一条山径，哪些是学校规定的、哪些是你自己选的，一眼分清。'],
  ['wz-feat-pin', '找到环太湖的岗位', '湖州及周边的真实岗位样例信息，匹配度是如何计算的的，摊开给你看。'],
  ['wz-feat-note', '记住你做过的事', '练习、观察、实习都写进成长档案，毕业时核对的是事实，不是感觉。']
];
/* 岗位图上溢卡片：left/top/width/height（相对卡片 padding box，Figma 逐张量取） */
const WZ_JOBIMG = { j1: [27.7, -11.6, 77.6, 156.8], j2: [29.9, -10.2, 73.4, 160], j3: [35.7, -9.1, 62.2, 151.8] };
/* 默认态圆徽内图：left/top/width/height（相对 46 圆徽，Figma 44:5458 / 47:5919 / 47:5938 量取） */
const WZ_JOBCIR = { j1: [-1.2, 4.2, 50.8, 102.6], j2: [-2.1, 2.6, 50.2, 109.4], j3: [1.6, 4.4, 42.5, 103.7] };
/* 推荐度从大到小取前三；进入第二步未选时默认选中第一名 */
function wzJobs() { return JOBS.filter(j => WZ_JOBIMG[j.id]).sort((a, b) => score(b) - score(a)).slice(0, 3); }
function wzTint(cls) { return '<span class="wz2-tint ' + cls + '"><i class="g"></i><i class="y"></i><i class="e"></i></span>'; }
function openWizard() {
  wz = { step: 1, job: null };
  $('#modalRoot').innerHTML = '<div class="mask wz2-mask"><div class="modal WZ">' +
    '<div class="wz2-head"><b>欢迎来到一鹭同行·湖州职业技术学院智学平台</b><button class="x wz2-x" data-mclose aria-label="关闭引导"><img src="' + wzImg('wz-close') + '" alt=""></button></div>' +
    '<div class="wz2-main"><div class="wz2-steps" id="wzSteps"></div><div class="wz2-body" id="wzBody"></div></div>' +
    '<div class="wz2-foot" id="wzFoot"></div></div></div>';
  renderWizard();
  fitWizard();
  preloadWzRun();
}
// 弹窗恒居视口正中心，且缩放口径与正文舞台完全一致：s = min(1, 舞台宽/1920)（d2d-pages.js fit()）
// 高度项仅作极端矮窗兜底，保证 660 壳 + 56 呼吸位整壳可见；transform-origin:center 故缩放不动中心
function fitWizard() {
  const el = document.querySelector('.modal.WZ');
  if (!el) return;
  const wrap = document.querySelector('#d2dApp.on .d2d-wrap');
  const base = (wrap && wrap.clientWidth) || window.innerWidth;
  const s = Math.min(1, base / 1920, (window.innerHeight - 56) / Math.max(660, el.offsetHeight));
  el.style.setProperty('--wzs', s);
}
window.addEventListener('resize', fitWizard);
/* 加载页奔跑 GIF 预载：弹窗一出现就在后台拉满，落加载页时同 URL 命中缓存、挂载即播 */
let wzRunPre = null;
function preloadWzRun() {
  if (!wzRunPre) { wzRunPre = new Image(); wzRunPre.decoding = 'async'; wzRunPre.src = wzImg('wz-run.webp'); }
  return wzRunPre;
}
function renderWizard() {
  const names = ['认识小鹭', '选个方向', '看看路径'];
  $('#wzSteps').innerHTML = names.map((t, i) => {
    const n = i + 1, on = n === wz.step;
    return '<div class="wz2-st' + (on ? ' on' : '') + '"><i class="bar"' + (on ? ' style="background-image:url(' + wzImg('wz-bar-on') + ')"' : '') + '></i><span class="in"><img class="num" src="' + wzImg('wz-n' + n + (on ? '-on' : '-off')) + '" alt=""><b>' + t + '</b></span></div>';
  }).join('');
  let body = '', foot = '', bcls = 'b1';
  if (wz.step === 1) {
    body = '<div class="wz2-s1"><div class="wz2-hero">' + wzTint('t-hero') +
      '<img class="egret" src="' + wzImg('wz-egret') + '" alt="">' +
      '<div class="hb"><div class="ht"><b class="nm">7*24小时在线的专属 智能学伴</b><p>AI 智能学伴小鹭为您保驾护航，随时为你解答教学问题～</p></div>' +
      '<button class="wz2-explore" data-wexplore>前往探索<img src="' + wzImg('wz-explore') + '" alt=""></button></div></div>' +
      '<div class="wz2-feats">' + WZ_FEATS.map(f => '<div class="wz2-feat"><img src="' + wzImg(f[0]) + '" alt=""><div><b>' + f[1] + '</b><p>' + f[2] + '</p></div></div>').join('') + '</div></div>';
    foot = '<button class="wz2-btn grad next" data-wnext>下一步<img src="' + wzImg('wz-arrow-r14') + '" alt=""></button>';
  } else if (wz.step === 2) {
    bcls = 'b2';
    body = '<div class="wz2-s2"><div class="wz2-intro">' + wzTint('t-intro') +
      '<div class="ir"><img class="ava" src="' + wzImg('wz-avatar') + '" alt=""><b>智能岗位推荐</b>' +
      '<button class="wz2-skip" data-wskip>先不选，入学后再说<img src="' + wzImg('wz-arrow-r12') + '" alt=""></button></div>' +
      '<p>我们整理了湖州及周边 10 个 <em>真实岗位样例</em>，按你专业已开的课算了匹配度。先挑一个感兴趣的方向——不确定也没关系，入学后随时能换，下面是 <em>匹配度最高</em> 的三个👇：</p></div>' +
      '<div class="wz2-jobs">' + wzJobs().map((j, i) => {
        const g = WZ_JOBIMG[j.id], c = WZ_JOBCIR[j.id];
        return '<button class="wz2-job' + (wz.job === j.id ? ' on' : '') + '" data-wjob="' + j.id + '">' +
          '<span class="jcir"><img src="' + wzImg('wz-job' + (i + 1)) + '" alt="" style="left:' + c[0] + 'px;top:' + c[1] + 'px;width:' + c[2] + 'px;height:' + c[3] + 'px"></span>' +
          '<img class="jp" src="' + wzImg('wz-job' + (i + 1)) + '" alt="" style="left:' + g[0] + 'px;top:' + g[1] + 'px;width:' + g[2] + 'px;height:' + g[3] + 'px">' +
          '<span class="jt"><span class="sc"><b>' + score(j) + '</b><span>推荐度</span></span></span>' +
          '<span class="jb"><b>' + j.name + '</b><span class="jm">' +
          '<span><img class="md" src="' + wzImg('wz-meta-pin-g') + '" alt=""><img class="ms" src="' + wzImg('wz-meta-pin') + '" alt="">工作地点：' + j.area + '</span>' +
          '<span><img class="md" src="' + wzImg('wz-meta-bag-g') + '" alt=""><img class="ms" src="' + wzImg('wz-meta-bag') + '" alt="">公司规模：' + j.size + '</span>' +
          '<span><img class="md" src="' + wzImg('wz-meta-coin-g') + '" alt=""><img class="ms" src="' + wzImg('wz-meta-coin') + '" alt="">薪酬：' + j.salary + '</span>' +
          '</span></span><img class="ck" src="' + wzImg('wz-job-check') + '" alt=""></button>';
      }).join('') + '</div></div>';
    foot = '<button class="wz2-btn plain" data-wback><img src="' + wzImg('wz-arrow-l16') + '" alt="">上一步</button>' +
      '<button class="wz2-btn grad next" data-wnext>下一步<img src="' + wzImg('wz-arrow-r14') + '" alt=""></button>';
  } else {
    bcls = 'b3';
    const j = wz.job ? JOBS.find(x => x.id === wz.job) : null;
    body = '<div class="wz2-s3"><div class="wz2-intro p3">' + wzTint('t-path') +
      '<b class="pt">' + (j ? '路径已经按「' + j.name + '」重排好了，你的三年这样走' : '路径已经按你的专业排好了，你的三年这样走') + '</b>' +
      '<p>第 3 学期的专业限选、第 4 学期的方向课、第 5 学期的分流路线，以及证书、竞赛、实践三条支线，都会按这个方向重排。公共基础课、毕业实践和已经写下的记录不动。之后随时可以换。</p></div>' +
      '<div class="wz2-sems">' + SEMESTERS.map(s => '<div class="wz2-sem"><img class="sn" src="' + wzImg('wz-s' + s.id + (s.cur ? '-on' : '-off')) + '" alt=""><span class="sb"><b>' + s.title + '</b><span>' + s.courses.length + ' 门课</span></span></div>').join('') + '</div>' +
      '<div class="wz2-note2"><img src="' + wzImg('wz-spark') + '" alt=""><span>绿色是学校规定的课，金色是你为「你感兴趣的方向」多走的路。换方向时，规定的课和你已写下的记录都不动。第 3 学期限选四选二、第 5 学期路线分流，是两个岔口。</span></div></div>';
    foot = '<button class="wz2-btn plain" data-wback><img src="' + wzImg('wz-arrow-l16') + '" alt="">上一步</button>' +
      '<button class="wz2-btn grad next" data-wdone>进入学习路径<img src="' + wzImg('wz-arrow-r14') + '" alt=""></button>';
  }
  const b = $('#wzBody'); b.className = 'wz2-body ' + bcls;
  /* 换步方向性：前进从右推入、回退从左推入（只动效参数，节点结构与文案不变） */
  b.innerHTML = '<div class="wz-swap' + (wz.dir < 0 ? ' back' : '') + '">' + body + '</div>';
  $('#wzFoot').innerHTML = foot;
  fitWizard();
}

/* ---------- 引导完成 → 加载中间页（41:11203）：奔跑 GIF + 进度条，至少 2s 再落三年路径 ---------- */
function startPathLoad() {
  const scroll = document.querySelector('.d2d-scroll');
  if (!scroll) { toast('引导完成，这是你的三年路径', 'route'); return; }
  const old = document.getElementById('pload'); if (old) old.remove();
  const ov = document.createElement('div');
  ov.className = 'pload'; ov.id = 'pload';
  ov.innerHTML = '<div class="pload-in">' +
    '<div class="pl-b"><div class="pl-t">正在加载中，请稍候.....</div>' +
    '<div class="pl-row"><span class="pl-track"><i class="pl-fill"></i></span><b class="pl-pct">0%</b></div></div></div>';
  /* 预载已 complete 时直接克隆该 img：图像数据已在内存，挂载当帧即起播，不再等网络 */
  const pre = preloadWzRun();
  const run = (pre.complete && pre.naturalWidth) ? pre.cloneNode() : document.createElement('img');
  run.className = 'run'; run.alt = ''; run.src = wzImg('wz-run.webp');
  const pin = ov.querySelector('.pload-in');
  pin.insertBefore(run, pin.firstChild);
  scroll.appendChild(ov);
  const fill = ov.querySelector('.pl-fill'), pct = ov.querySelector('.pl-pct'), t0 = performance.now();
  (function tick(now) {
    const p = Math.min(1, (now - t0) / 2000); /* GIF 一圈约 2s：网络再快也跑满 */
    fill.style.width = (p * 100).toFixed(1) + '%';
    pct.textContent = Math.round(p * 100) + '%';
    if (p < 1) return requestAnimationFrame(tick);
    ov.classList.add('out');
    setTimeout(() => { ov.remove(); toast('引导完成，这是你的三年路径', 'route'); }, 240);
  })(t0);
}

/* ---------- 来信 / 换岗位 ---------- */
function openLetter(n) {
  openModal({ size: 'M', icon: 'mail', tone: 'gold', title: n.title, sub: '小鹭 · 学伴来信 · ' + n.label,
    body: '<p style="font-size:13.5px;line-height:1.8">' + n.body + '</p><p class="muted" style="margin-top:12px;padding-top:10px;border-top:1px dashed var(--line)">' + n.tip + '</p>',
    foot: '<button class="btn btn-o left" data-letter-later>今晚再说</button><button class="btn btn-g" data-letter-act="' + n.target + '">' + n.act + IC('arrow') + '</button>' });
}
function jobModal() {
  openModal({ size: 'M', icon: 'briefcase', title: '换一个目标岗位', sub: '规定课程不动，自主发展按新方向重排',
    body: '<p class="muted" style="margin-bottom:13px">换岗位后：第 3 学期限选模块、第 4 学期方向课、第 5 学期路线课、证书 / 竞赛 / 实践支线与补齐项按新方向重排；公共基础课、毕业实践与已写下的记录不动。</p><div class="wz-jobs">' +
      JOBS.map(j => '<button class="wz-job' + (S.job === j.id ? ' on' : '') + '" data-setjob="' + j.id + '"><span class="radio">' + IC('check') + '</span><span><b>' + j.name + '</b><span class="wm"><span>' + IC('pin') + j.area + '</span><span>' + JOB_PATHS[j.id].route + '</span></span></span><span class="fit"><b>' + score(j) + '</b><span>推荐度</span></span></button>').join('') + '</div>',
    foot: '<button class="btn btn-o" data-mclose>取消</button>' });
}
function setJob(id) {
  S.job = id; save(); closeModal();
  toast('已切换目标方向：' + JOBS.find(j => j.id === id).name, 'swap');
  if (cur === 'career' && window.D2D && window.D2D.cmSync) window.D2D.cmSync(); else if (cur === 'path') go('path'); else syncTop();
}
/* ---------- 事件 ---------- */
document.addEventListener('click', e => {
  const t = e.target;
  const hit = sel => t.closest(sel);
  let el;
  if (!hit('#drop') && !hit('#avaBtn') && !hit('.d2d-tb-user')) closeDrop();
  if (el = hit('[data-role]')) return enterRole(el.dataset.role);
  if (el = hit('[data-switch]')) return enterRole(el.dataset.switch);
  if (hit('[data-logout]')) return logout();
  if (hit('#avaBtn') || hit('.d2d-tb-user')) return toggleDrop();
  if (el = hit('[data-page]')) return go(el.dataset.page);
  if (hit('.mask') && t.classList.contains('mask')) return closeModal();
  if (hit('.x[data-mclose]')) return closeModal();
  if (hit('[data-dclose]')) return closeDrawer();
  if (el = hit('[data-feed]')) { S.feed = el.dataset.feed; save(); return go('res'); }
  if (el = hit('[data-scroll]')) { const tgt = $(el.dataset.scroll); if (tgt) tgt.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
  if (hit('[data-nodeall]')) return nodesDrawer();
  if (el = hit('[data-letter]')) { closeDrawer(); return openLetter(NODES.find(n => n.id === el.dataset.letter)); }
  if (hit('[data-letter-later]')) { S.letterSeen = true; save(); closeModal(); return toast('已推迟，今天不再打扰', 'clock'); }
  if (el = hit('[data-letter-act]')) { S.letterSeen = true; save(); closeModal(); return go(el.dataset.letterAct); }
  if (hit('[data-jobmodal]')) return jobModal();
  if (el = hit('[data-setjob]')) return setJob(el.dataset.setjob);
  if (hit('[data-tour-stop]')) return tourStop();
  if (hit('[data-tour-next]')) return tourStep(1);
  if (hit('[data-tour-prev]')) return tourStep(-1);
  if (hit('[data-tour]')) return tour.on ? tourStop() : tourStart();
  /* v22 双轨路径交互 */
  if (el = hit('[data-ptab]')) return p2Switch(+el.dataset.ptab);
  if (el = hit('[data-pcheck]')) return p2Check(el.dataset.pcheck);
  if (el = hit('[data-pnode]')) return p2NodeDrawer(el.dataset.pnode);
  if (el = hit('[data-psidecheck]')) return p2SideCheck(el.dataset.psidecheck);
  if (el = hit('[data-plearn-node]')) { const n = sideNode(el.dataset.plearnNode); closeDrawer(); if (n.entry.res) return recordUse(n.entry.res); return go(n.entry.page); }
  if (el = hit('[data-plearn-course]')) {
    const name = el.dataset.plearnCourse;
    const hitRes = RESOURCES.some(r => r.courses.indexOf(name) >= 0);
    S.resQ = hitRes ? name : ''; save(); go('res');
    return toast(hitRes ? '已按「' + name + '」筛出挂接资源' : '该课程暂无挂接入口，已为你打开全部资源', 'library');
  }
  if (hit('[data-plearn-book]')) return recordUse('r-lib');
  if (hit('[data-pmatrix]')) {
    const t = pt(); t.matrix = !t.matrix; save();
    const mx = document.getElementById('p2Matrix');
    if (mx) { mx.hidden = !t.matrix; if (t.matrix) mx.innerHTML = p2Matrix(); }
    const b = document.querySelector('[data-pmatrix]'); if (b) b.innerHTML = t.matrix ? '收起全景' : '全景矩阵';
    return;
  }
  if (el = hit('[data-pdim]')) return p2DimDrawer(el.dataset.pdim);
  if (hit('[data-ptour]')) return p2Tour();
  if (el = hit('[data-sem]')) return semDetail(+el.dataset.sem);
  if (hit('[data-cond]')) return condDrawer();
  if (hit('[data-wexplore]')) { S.wizard = true; save(); closeModal(); go('chat'); return toast('已带你来到小鹭学伴，随时问我', 'spark'); }
  if (el = hit('[data-wjob]')) {
    /* 就地切换选中态：不重渲染，避免入场动效重跑（闪烁） */
    wz.job = el.dataset.wjob;
    document.querySelectorAll('.wz2-job').forEach(b => b.classList.toggle('on', b.dataset.wjob === wz.job));
    return;
  }
  if (hit('[data-wskip]')) { wz.job = null; wz.step = 3; wz.dir = 1; return renderWizard(); }
  if (hit('[data-wnext]')) { wz.step = Math.min(3, wz.step + 1); wz.dir = 1; if (wz.step === 2 && !wz.job) wz.job = wzJobs()[0].id; return renderWizard(); }
  if (hit('[data-wback]')) { wz.step = Math.max(1, wz.step - 1); wz.dir = -1; if (wz.step === 2 && !wz.job) wz.job = wzJobs()[0].id; return renderWizard(); }
  if (hit('[data-wdone]')) {
    S.wizard = true; if (wz.job) S.job = wz.job; save(); closeModal(); syncTop(); go('path');
    startPathLoad();
    return;
  }
  if (hit('#bell')) return toast('没有新的通知', 'bell');
  if (hit('#btnReplay')) { if (S.role === 'student') { S.wizard = false; save(); openWizard(); } else logout(); return; }
  /* 学校端 / 学伴 / 档案 / 岗位 的事件在 app-pages.js 注册 */
  if (window.pageClick) window.pageClick(e);
});
/* 站牌卡 ↔ 脊线节点 hover 联动：指哪边，两边一起亮 */
document.addEventListener('pointerover', e => {
  if (!e.target.closest) return;
  const c = e.target.closest('.trail2-card'), n = e.target.closest('.trail2-node');
  const i = c ? c.dataset.node : n ? n.dataset.node : null;
  if (i === null && !c && !n && !e.target.closest('.trail2')) return;
  $$('.trail2-card').forEach(x => x.classList.toggle('hot', x.dataset.node === i));
  $$('.trail2-node').forEach(x => x.classList.toggle('hot', x.dataset.node === i));
});
document.addEventListener('keydown', e => {
  if (tour.on && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { e.preventDefault(); return tourStep(e.key === 'ArrowRight' ? 1 : -1); }
  if (tour.on && e.key === 'Escape') return tourStop();
  if (e.key === 'Escape') { closeModal(); closeDrawer(); closeDrop(); }
  if (e.key === 'Enter') {
    if (e.target.id === 'wbChatInput' && window.xlSend) { const v = e.target.value.trim(); e.target.value = ''; xlSend(v); }
    if (e.target.id === 'chatInput' && window.chatSend) { const v = e.target.value.trim(); e.target.value = ''; chatSend(v); }
    if (e.target.id === 'xlInput' && window.xlSend) { const v = e.target.value.trim(); e.target.value = ''; xlSend(v); }
  }
});

/* ---------- 启动 ---------- */
function init() {
  hydrateIcons();
  const qs = new URLSearchParams(location.search);
  if (qs.get('d2d') === '1') { S.role = 'student'; S.loggedIn = true; }
  if (S.loggedIn) {
    $('#login').style.display = 'none'; $('#app').classList.add('on');
    renderSide(); syncTop(); go(NAVS[S.role][0].id);
    if (qs.get('d2d') === '1' && qs.get('page')) go(qs.get('page'));
    if (S.role === 'student') {
      /* 汇报口径：每次刷新都重走三步首次引导，不看 S.wizard 历史标记 */
      preloadWzRun(); /* 进学生端即后台预载奔跑动画，弹窗期已缓存 */
      setTimeout(openWizard, 400);
    }
  } else { S.role = 'student'; enterRole('student'); }  /* v37：删除首屏身份选择，默认学生直接进入 */
}