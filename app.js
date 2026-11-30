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
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>'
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
  today: { t: '学习首页', c: '学生端 · 学习工作台' }, path: { t: '三年路径', c: '学生端 · 课程地图与目标岗位' },
  career: { t: '岗位地图', c: '学生端 · 环太湖机会' }, res: { t: '资源中心', c: '学生端 · 超星资源与学习工具' },
  archive: { t: '成长档案', c: '学生端 · 六维档案袋与毕业核对' },
  chat: { t: '小鹭学伴', c: '学生端 · 问答与记忆' }, mwork: { t: '指导工作台', c: '学校端 · 就业指导教师' },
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
    '<div class="login-brand"><div class="logo"><img src="assets/product-logo.png" alt=""></div><h1>一鹭同行</h1><div class="tagline">西塞山下 · 一鹭同行</div><p>湖职学生成长服务平台。把三年的课、环太湖的岗位和你做过的事，放在同一条看得见的山径上。</p><div class="login-feats">' +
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
      if (!S.wizard) setTimeout(openWizard, 350);
    }
  }, 620);
}
function logout() { S.loggedIn = false; save(); closeDrop(); closeModal(); closeDrawer(); renderLogin(); }

/* ---------- 侧栏 / 顶栏 ---------- */
function renderSide() {
  const r = ROLES[S.role];
  $('#navs').innerHTML = NAVS[S.role].map(n =>
    '<button class="nav" data-page="' + n.id + '">' + IC(n.icon) + '<span><b>' + n.t + '</b></span></button>').join('');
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
  $('#topName').textContent = r.name; $('#topSub').textContent = r.sub;
  $$('.nav').forEach(n => n.classList.toggle('on', n.dataset.page === cur));
}
function toggleDrop() {
  const d = $('#drop');
  if (d.classList.contains('on')) { d.classList.remove('on'); return; }
  const items = Object.keys(ROLES).map(k => { const r = ROLES[k]; const curR = k === S.role;
    return '<button class="ditem" ' + (curR ? 'disabled' : 'data-switch="' + k + '"') + '>' + IC(r.icon) + r.label + ' · ' + r.name + (curR ? '<small>当前</small>' : '<small style="background:var(--paper);color:var(--mist)">切换</small>') + '</button>'; }).join('');
  d.innerHTML = '<div class="dhead"><b>' + ROLES[S.role].name + '</b><span>' + ROLES[S.role].sub + '</span></div>' + items + '<div class="dsep"></div><button class="ditem danger" data-logout>' + IC('logout') + '退出登录</button>';
  d.classList.add('on');
}
function closeDrop() { $('#drop').classList.remove('on'); }

/* ---------- 路由 ---------- */
function go(page) {
  if (!NAVS[S.role].some(n => n.id === page)) return;
  cur = page;
  $('#pageTitle').textContent = PAGES[page].t; $('#pageCrumb').textContent = PAGES[page].c;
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
function toast(msg, icon) {
  const t = $('#toast'); t.innerHTML = IC(icon || 'check') + esc(msg); t.classList.add('on');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('on'), 2200);
}

/* ---------- 学习首页 · 工作台 ---------- */
function resById(id) { return RESOURCES.find(r => r.id === id); }
function kindCls(k) { return k === '图书资源' ? 'k-book' : k === '课程资源' ? 'k-course' : k === 'AI工具' ? 'k-ai' : k === '小程序' ? 'k-app' : 'k-serv'; }
function morePill(page) { return '<button class="more-pill" data-page="' + page + '">查看更多' + IC('arrow') + '</button>'; }
function buildToday() {
  const doneN = TODAY.todo.filter(t => S.done[t.id]).length;
  const planN = WEEK_PLAN.filter(w => S.planDone[w.id]).length;
  const week = 12, total = 18, C = 2 * Math.PI * 30;
  const hero = '<div class="wb-hero"><div class="wh-l">' +
    '<div class="date"><span class="chip">' + IC('calendar') + TODAY.date + '</span><span class="chip">' + IC('clock') + TODAY.week + '</span><span class="chip">' + IC('wave') + TODAY.weather + '</span></div>' +
    '<h2>早上好，' + esc(S.nick.slice(1)) + '</h2>' +
    '<p>今天 <b>3 节课</b>、<b>' + (3 - doneN) + ' 件待办</b>，本周方案已走 <b>' + planN + '/5</b> 步。先交实验报告，再照着方案走，期末会从容很多。</p>' +
    '<div class="tri"><button data-scroll="#planPanel">' + IC('route') + '本周方案</button><button data-scroll="#coursePanel">' + IC('clock') + '今日课程</button><button data-gores>' + IC('library') + '找资源</button></div></div>' +
    '<div class="wh-r"><svg width="76" height="76" viewBox="0 0 76 76"><circle cx="38" cy="38" r="30" fill="none" stroke="rgba(233,228,210,.18)" stroke-width="6"/><circle cx="38" cy="38" r="30" fill="none" stroke="#c19a3d" stroke-width="6" stroke-linecap="round" stroke-dasharray="' + (C * week / total) + ' ' + C + '" transform="rotate(-90 38 38)"/><text x="38" y="36" text-anchor="middle" font-family="Alibaba PuHuiTi 3.0,PingFang SC,sans-serif" font-size="17" fill="#f5f1e2">12</text><text x="38" y="50" text-anchor="middle" font-size="8.5" fill="#b9c6bc">/ 18 周</text></svg><img class="egret" src="assets/egret.png" alt=""></div></div>';
  const plan = '<div class="panel" id="planPanel"><div class="phead"><h3>本周学习方案</h3><span class="rule"></span>' + morePill('path') + '</div>' +
    '<div class="prog-cap"><span>按目标岗位「' + job().name + '」与本学期课程生成</span><b>' + Math.round(planN / 5 * 100) + '%</b></div><div class="progress"><i style="width:' + (planN / 5 * 100) + '%"></i></div>' +
    '<div class="plan-list">' + WEEK_PLAN.map(w => '<div class="plan-row' + (S.planDone[w.id] ? ' done' : '') + '"><button class="cb" data-plan="' + w.id + '">' + IC('check') + '</button>' +
      '<div class="pl-b"><b>' + w.t + '</b><span>' + w.detail + '</span><div class="pl-m"><span class="chip chip-mist">' + IC('clock') + w.mins + ' 分钟</span><span class="chip chip-gold">' + w.tag + '</span>' +
      w.res.map(rid => { const r = resById(rid); return '<button class="chip chip-g pl-res" data-res="' + rid + '">' + IC(r.icon) + r.name + '</button>'; }).join('') + '</div></div>' +
      '<span class="pl-course">' + w.course + '</span></div>').join('') + '</div></div>';
  const courses = '<div class="panel" id="coursePanel"><div class="phead"><h3>今日课程</h3><span class="rule"></span>' + morePill('path') + '</div><div class="course-row">' +
    TODAY.classes.map((c, i) => '<div class="ccard' + (i === 0 ? ' now' : '') + '"><div class="cc-t">' + c.time + (i === 0 ? '<span class="live">进行中</span>' : '') + '</div><b>' + c.name + '</b>' +
      '<div class="cc-m"><span>' + IC('pin') + c.room + '</span><span>' + IC('users') + c.teacher + '</span></div>' +
      '<div class="cc-f"><span class="chip ' + (c.tag === '实验课' ? 'chip-g' : c.tag === '讲座' ? 'chip-lake' : 'chip-mist') + '">' + c.tag + '</span><button class="btn btn-o btn-sm" data-course="' + i + '">' + IC('library') + '课程资源</button></div></div>').join('') + '</div></div>';
  const n7 = NODES.find(n => n.id === 'n7');
  const fromChip = f => f === '课程任务' ? 'chip-g' : f === '你自己确认' ? 'chip-gold' : 'chip-lake';
  const tasks = '<div class="panel"><div class="phead"><h3>待办与提醒</h3><span class="rule"></span><span class="more">' + doneN + ' / 3 已完成</span>' + morePill('archive') + '</div>' +
    TODAY.todo.map(t => '<div class="task' + (S.done[t.id] ? ' done' : '') + '"><button class="cb" data-todo="' + t.id + '">' + IC('check') + '</button><div class="tx">' + t.text + '<small>' + t.due + '</small></div><span class="chip from ' + fromChip(t.from) + '">' + t.from + '</span></div>').join('') +
    '<div class="task letter-row"><span class="cb gold">' + IC('mail') + '</span><div class="tx"><b>' + n7.title + '</b><small>' + n7.when + ' · 一封信一件事</small></div><button class="btn btn-g btn-sm" data-letter="n7">' + IC('mail') + '查看来信</button><button class="btn btn-o btn-sm" data-letter-later>稍后</button></div>' +
    '<div class="progress"><i style="width:' + (doneN / 3 * 100) + '%"></i></div></div>';
  const hot = ['r-lib', 'r-fanya', 'r-xxt', 'r-mooc', 'r-ilab', 'r-ai-note', 'r-kimi', 'r-green'];
  const apps = '<div class="panel"><div class="phead"><h3>资源与工具</h3><span class="rule"></span>' + morePill('res') + '</div>' +
    '<div class="app-grid">' + hot.map(id => { const r = resById(id); return '<button class="app-tile" data-resuse="' + id + '" title="' + r.name + ' · ' + r.use + '"><span class="at-ic ' + kindCls(r.kind) + '">' + IC(r.icon) + '</span><span class="at-b"><b>' + r.name + '</b><span>' + r.provider + '</span></span><span class="at-go">' + IC('ext') + '</span></button>'; }).join('') + '</div>' +
    '<div class="recent" id="recentRow">' + recentChips() + '</div></div>';
  const chat = '<div class="panel wb-chat"><div class="wc-head"><img src="assets/egret.png" alt=""><div><b>小鹭学伴</b><span>问答 · 示意对话 · 未接真实模型</span></div><button class="btn btn-o btn-sm" data-page="chat">完整对话</button></div>' +
    '<div class="msgs wc-msgs" id="wbMsgs"></div>' +
    '<div class="chips-row wc-chips">' + CHAT_INTENTS.slice(0, 3).map(it => '<button data-wbchip="' + it.chip + '">' + it.chip + '</button>').join('') + '</div>' +
    '<div class="chat-input"><div class="box"><input id="wbChatInput" placeholder="问小鹭…（Enter 发送）"></div><button class="send-btn" data-wbsend>' + IC('send') + '</button></div></div>';
  const study = '<div class="panel"><div class="phead"><h3>我的学情</h3><span class="rule"></span><span class="more">演示口径</span>' + morePill('archive') + '</div>' +
    '<div class="mini-stats"><div><b>6</b><span>已修学分</span></div><div><b>' + STU.gpa + '</b><span>GPA</span></div><div><b>' + STUDY_WEEK.hours + '</b><span>本周学习 h</span></div><div><b id="useCount">' + S.resUse.length + '</b><span>资源使用次</span></div></div>' +
    '<div class="prog-cap"><span>毕业进度</span><b>' + Math.round(6 / 148 * 100) + '%</b></div><div class="progress"><i style="width:' + (6 / 148 * 100) + '%"></i></div>' +
    '<h4 class="jd-h">薄弱知识点 · 按练习与测验</h4>' + WEAK.map((w, i) => '<div class="weak-row"><span class="wk-n">' + (i + 1) + '</span><div class="wk-b"><b>' + w.name + '</b><span>' + w.course + '</span></div><span class="chip ' + (w.rate < 55 ? 'chip-clay' : 'chip-gold') + '">掌握 ' + w.rate + '%</span></div>').join('') +
    '<div class="wz-note" style="margin-top:12px">' + IC('spark') + '<span>建议本周先补「实验报告读数与单位规范」：方案第 1 步 25 分钟可完成，完成后在档案写一条记录，我再核对下一步。</span></div>' +
    '<div style="display:flex;gap:8px;margin-top:12px"><button class="btn btn-o btn-sm" data-page="path">' + IC('route') + '看三年路径</button><button class="btn btn-o btn-sm" data-page="archive">' + IC('idcard') + '看成长档案</button></div></div>';
  const nodes = '<div class="panel"><div class="phead"><h3>临近节点</h3><span class="rule"></span><span class="more">一封信一件事</span><button class="more-pill" data-nodeall>查看更多' + IC('arrow') + '</button></div>' +
    [NODES[6], NODES[7], NODES[8]].map(n => '<button class="node-row" data-letter="' + n.id + '"><span class="dt' + (n.state === 'now' ? ' now' : '') + '">' + n.m.split(' · ')[0] + '</span><div><b>' + n.label + '</b><span>' + n.when + '</span></div>' + IC('arrow') + '</button>').join('') + '</div>';
  const picks = [NEWS[0], NEWS[1], ACTIVITIES[1]];
  const feed = '<div class="panel"><div class="phead"><h3>产业与校园</h3><span class="rule"></span><span class="more">审核后发布</span>' + morePill('res') + '</div>' +
    picks.map(f => '<div class="feed-item"><b>' + f.title + '</b><div class="fm"><span class="chip ' + (f.place ? 'chip-g' : 'chip-lake') + '">' + f.tag + '</span><span>' + IC('info') + f.source + '</span><span>' + IC('clock') + f.date + '</span></div></div>').join('') +
    '<button class="btn btn-o btn-sm" data-gores style="margin-top:10px">' + IC('library') + '全部资讯与活动</button></div>';
  setTimeout(() => renderMsgs('#wbMsgs', 6), 0);
  return hero + '<div class="wb-grid"><div class="wb-main">' + plan + courses + tasks + apps + '</div><div class="wb-right">' + chat + study + nodes + feed + '</div></div>';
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
const STATIONS = [{ x: 120, y: 268 }, { x: 300, y: 300 }, { x: 480, y: 256 }, { x: 660, y: 296 }, { x: 840, y: 250 }, { x: 1020, y: 290 }];
const START = { x: 28, y: 300 }, END = { x: 1092, y: 258 };
function catmull(pts) {
  let d = 'M' + pts[0].x + ' ' + pts[0].y;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    d += 'C' + (p1.x + (p2.x - p0.x) / 6) + ' ' + (p1.y + (p2.y - p0.y) / 6) + ',' + (p2.x - (p3.x - p1.x) / 6) + ' ' + (p2.y - (p3.y - p1.y) / 6) + ',' + p2.x + ' ' + p2.y;
  }
  return d;
}
function pill(x, y, text, gold) {
  const w = text.length * 10 + 14;
  return '<g><rect x="' + (x - w / 2) + '" y="' + (y - 9) + '" width="' + w + '" height="18" rx="9" fill="' + (gold ? '#f6eeda' : '#fffdf6') + '" stroke="' + (gold ? '#c19a3d' : '#5d8a6a') + '" stroke-width="1.1"/><text x="' + x + '" y="' + (y + 3.5) + '" text-anchor="middle" font-size="10" fill="' + (gold ? '#a8842e' : '#166349') + '">' + text + '</text></g>';
}
function buildTrail() {
  const p = jp();
  const full = catmull([START].concat(STATIONS, [END]));
  const walked = catmull([START, STATIONS[0]]);
  let svg = '<svg viewBox="0 60 1160 440" xmlns="http://www.w3.org/2000/svg">';
  svg += '<defs><linearGradient id="walk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#166349"/><stop offset="1" stop-color="#5d8a6a"/></linearGradient></defs>';
  svg += '<circle cx="1080" cy="96" r="22" fill="#c19a3d" opacity=".22"/><circle cx="1080" cy="96" r="32" fill="none" stroke="#c19a3d" opacity=".18"/>';
  svg += '<g fill="none" stroke="#9dc0a4" stroke-width="1.4" opacity=".5"><path d="M60 140c40-46 90-46 130 0"/><path d="M80 140c30-32 70-32 100 0"/><path d="M100 140c20-18 50-18 70 0"/><path d="M880 140c40-46 90-46 130 0"/><path d="M900 140c30-32 70-32 100 0"/><path d="M920 140c20-18 50-18 70 0"/><path d="M430 120c30-34 70-34 100 0"/><path d="M450 120c20-22 50-22 70 0"/></g>';
  svg += '<g fill="#fffdf6" opacity=".85"><ellipse cx="320" cy="86" rx="46" ry="13"/><ellipse cx="352" cy="77" rx="30" ry="10"/><ellipse cx="700" cy="80" rx="40" ry="11"/></g>';
  svg += '<g opacity=".6"><path d="M390 470v-12M760 462v-12M60 452v-12" stroke="#7d9c86" stroke-width="2"/><path d="M379 460l11-18 11 18zM749 452l11-18 11 18zM49 442l11-18 11 18z" fill="#8fb79c"/></g>';
  svg += '<ellipse cx="1010" cy="452" rx="150" ry="34" fill="#e3edee" stroke="#2f6f7e" stroke-opacity=".3"/><ellipse cx="1010" cy="452" rx="112" ry="24" fill="none" stroke="#2f6f7e" stroke-opacity=".22"/><ellipse cx="1010" cy="452" rx="74" ry="14" fill="none" stroke="#2f6f7e" stroke-opacity=".18"/><path d="M950 450c8-5 16-5 24 0s16 5 24 0M1010 460c8-5 16-5 24 0s16 5 24 0" stroke="#2f6f7e" stroke-opacity=".4" fill="none"/><text x="1010" y="456" text-anchor="middle" font-size="12" fill="#2f6f7e" opacity=".7" font-family="Songti SC,serif">太 湖</text>';
  svg += '<path d="' + full + '" fill="none" stroke="#166349" stroke-opacity=".4" stroke-width="3" stroke-dasharray="7 7" stroke-linecap="round"/>';
  svg += '<path d="' + walked + '" fill="none" stroke="url(#walk)" stroke-width="6" stroke-linecap="round"/>';
  svg += '<path d="' + walked + '" fill="none" stroke="#c19a3d" stroke-width="2" stroke-dasharray="1 13" stroke-linecap="round" style="animation:dashmove 1.2s linear infinite"/>';
  svg += '<circle cx="28" cy="300" r="5" fill="#166349"/><text x="28" y="282" text-anchor="middle" font-size="11" fill="#166349">入学</text>';
  svg += '<path d="M1092 258v-32" stroke="#a8842e" stroke-width="2.5"/><path d="M1092 226c10-5 18 4 30 0v14c-12 4-20-5-30 0z" fill="#c19a3d"/><text x="1092" y="276" text-anchor="middle" font-size="11" fill="#a8842e">毕业</text>';
  STATIONS.forEach((st, i) => {
    const sem = SEMESTERS[i], n = i + 1;
    const golds = n === 3 ? p.fork3 : n === 4 ? p.s4add.map(c => c.name) : n === 5 ? p.s5set.map(c => c.name) : [];
    golds.forEach((g, k) => { svg += pill(st.x, st.y - 56 - k * 21, g, true); });
    if (n === 3 || n === 5) svg += '<rect x="' + (st.x - 5) + '" y="' + (st.y - 26) + '" width="10" height="10" transform="rotate(45 ' + st.x + ' ' + (st.y - 21) + ')" fill="#c19a3d"/>';
    if (n === 1) {
      svg += '<image href="assets/egret.png" x="' + (st.x - 26) + '" y="' + (st.y - 118) + '" width="52" height="52"/>';
      svg += '<rect x="' + (st.x - 32) + '" y="' + (st.y - 64) + '" width="64" height="18" rx="9" fill="#c19a3d"/><text x="' + st.x + '" y="' + (st.y - 51) + '" text-anchor="middle" font-size="10" fill="#fffdf6">你在这里</text>';
      svg += '<circle cx="' + st.x + '" cy="' + st.y + '" r="21" fill="none" stroke="#c19a3d" stroke-width="1.5" opacity=".6"><animate attributeName="r" values="18;24;18" dur="2.4s" repeatCount="indefinite"/><animate attributeName="opacity" values=".6;.1;.6" dur="2.4s" repeatCount="indefinite"/></circle>';
    }
    svg += '<circle cx="' + st.x + '" cy="' + st.y + '" r="15" fill="' + (n === 1 ? '#166349' : '#fffdf6') + '" stroke="#166349" stroke-width="2.5"/><text x="' + st.x + '" y="' + (st.y + 5) + '" text-anchor="middle" font-size="14" font-family="Songti SC,serif" fill="' + (n === 1 ? '#f5f1e2' : '#166349') + '">' + n + '</text>';
    svg += '<text x="' + st.x + '" y="' + (st.y + 30) + '" text-anchor="middle" font-size="11" font-weight="600" fill="#22312b">第' + n + '学期 · ' + sem.title + '</text>';
    sem.courses.forEach((c, k) => { svg += pill(st.x, st.y + 44 + k * 21, c.name, false); });
    const cred = sem.courses.reduce((s, c) => s + c.credits, 0), bw = 52, by = st.y + 44 + sem.courses.length * 21 + 2;
    svg += '<g><title>第' + n + '学期共 ' + cred + ' 学分</title><rect x="' + (st.x - 50) + '" y="' + by + '" width="' + bw + '" height="4" rx="2" fill="#e3ddcb"/><rect x="' + (st.x - 50) + '" y="' + by + '" width="' + Math.min(bw, cred / 20 * bw) + '" height="4" rx="2" fill="#5d8a6a"/><text x="' + (st.x + 8) + '" y="' + (by + 4.5) + '" font-size="9.5" fill="#93a198">' + cred + ' 学分</text></g>';
  });
  svg += '</svg>';
  return svg;
}
function buildPath() {
  const j = job(), p = jp();
  const map = '<div class="panel map-panel"><div class="phead map-head"><h3>三年课程地图</h3>' +
    '<span class="target-mini">' + IC('briefcase') + '<b>' + j.name + '</b></span>' +
    '<button class="btn btn-o btn-sm" data-jobmodal>' + IC('swap') + '换岗位</button>' +
    '<span class="rule"></span><div class="legend"><span><i></i>学校规定</span><span><i class="dash"></i>自主发展</span><span><i class="stone"></i>学期站点</span></div></div>' +
    '<div class="map-wrap">' + buildTrail() + '</div><div class="map-hint">' + IC('swap') + '窄屏可横向滑动看完整六学期</div></div>';
  const rows = SEMESTERS.map(s => {
    const cred = s.courses.reduce((a, c) => a + c.credits, 0);
    const st = s.cur ? '<span class="chip chip-g">在修</span>' : s.fork ? '<span class="chip chip-gold">岔口</span>' : '<span class="chip chip-mist">未开始</span>';
    return '<tr><td><span class="sem-num' + (s.cur ? ' cur' : '') + '">' + s.id + '</span></td><td><b>第' + s.id + '学期 · ' + s.title + '</b><span class="sm">' + s.summary + '</span></td><td>' + s.courses.length + ' 门 · ' + cred + ' 学分</td><td style="max-width:250px">' + p.focus[s.id] + '</td><td>' + st + '</td><td><button class="btn btn-o btn-sm" data-sem="' + s.id + '">' + IC('eye') + '详情</button></td></tr>';
  }).join('');
  const table = '<div class="panel"><div class="phead"><h3>学期明细</h3><span class="rule"></span><span class="more">本学期重点按「' + p.route + '」给出</span></div><table class="sem-table"><thead><tr><th>学期</th><th>主题</th><th>课程 / 学分</th><th>本学期重点</th><th>状态</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></div>';
  const bar = PROGRAM.parts.map(pt => '<i style="width:' + (pt.value / PROGRAM.credits * 100) + '%;background:' + pt.color + '" title="' + pt.name + ' ' + pt.value + '"></i>').join('');
  const legend = PROGRAM.parts.map(pt => '<span><i style="background:' + pt.color + '"></i>' + pt.name + ' ' + pt.value + '</span>').join('');
  const extra = PROGRAM.extra.map(e => '<div class="condrow"><b>' + e.name + '</b><span class="chip ' + (e.state === '进行中' ? 'chip-g' : e.state === '待对接' ? 'chip-lake' : 'chip-mist') + '">' + e.state + '</span><span class="need">' + e.need + '</span></div>').join('');
  const credits = '<div class="panel"><div class="phead"><h3>学分与毕业条件</h3><span class="rule"></span></div><div style="display:flex;align-items:baseline;gap:10px"><span class="cred-big">148</span><span class="muted">毕业要求学分 · 已修 6 · 在修 11</span></div><div class="cred-bar">' + bar + '</div><div class="cred-legend">' + legend + '</div><div style="margin-top:12px">' + extra + '</div><button class="btn btn-o btn-sm" data-cond style="margin-top:12px">' + IC('clipboard') + '毕业核对清单</button></div>';
  const plan = JOB_PLANS[S.job];
  const branch = (icon, title, list) => '<div class="branch"><h4>' + IC(icon) + title + '</h4>' + list.map(b => '<div class="bitem"><b>' + b.name + '</b><span>' + b.evidence + '</span><span class="tag ' + (b.state === '进行中' ? 'ok' : b.state === '待对接' ? 'info' : '') + '" style="margin-top:4px"><i></i>' + b.state + '</span></div>').join('') + '</div>';
  const branches = '<div class="panel"><div class="phead"><h3>三条支线 · 按当前岗位</h3><span class="rule"></span><span class="more">认定以学院 / 企业为准</span></div><div class="branch-grid">' + branch('award', '证书', plan.cert) + branch('target', '竞赛', plan.race) + branch('briefcase', '实践', plan.practice) + '</div></div>';
  return map + table + '<div class="grid" style="grid-template-columns:minmax(0,1fr) minmax(0,1.5fr)">' + credits + branches + '</div>';
}

/* ---------- 首次引导（固定 L 弹窗 · 三步内容显隐 · 底色不消失） ---------- */
let wz = { step: 1, job: null };
function openWizard() {
  wz = { step: 1, job: null };
  openModal({ size: 'L', icon: 'spark', tone: 'gold', title: '欢迎来到一鹭同行', sub: '学生端 · 首次引导（三步，约 1 分钟）',
    headExtra: '<div class="steps" id="wzSteps"></div>',
    body: '<div class="wz-body" id="wzBody"></div>',
    foot: '<span id="wzFoot" style="display:contents"></span>' });
  renderWizard();
}
function renderWizard() {
  const steps = ['认识小鹭', '选个方向', '看看路径'].map((t, i) => {
    const n = i + 1, cls = n === wz.step ? 'on' : n < wz.step ? 'done' : '';
    return '<div class="st ' + cls + '"><i>' + (n < wz.step ? '✓' : n) + '</i>' + t + (n < 3 ? '<span class="bar"></span>' : '') + '</div>';
  }).join('');
  let body = '', foot = '';
  if (wz.step === 1) {
    body = '<div class="wz-hero"><img src="assets/egret.png" alt=""><div><h4>你好，我是小鹭</h4><p>接下来三年，我陪你把课上好、把方向找清楚、把做过的事记下来。我只说能核实的事，不说空话。</p></div></div>' +
      '<div class="wz-feats"><div>' + IC('route') + '<span><b>看清三年怎么走</b><span>六个学期的课排成一条山径，哪些是学校规定的、哪些是你自己选的，一眼分清。</span></span></div><div>' + IC('pin') + '<span><b>找到环太湖的岗位</b><span>湖州及周边的真实岗位样例，匹配度怎么算的，摊开给你看。</span></span></div><div>' + IC('idcard') + '<span><b>记住你做过的事</b><span>练习、观察、实习都写进成长档案，毕业时核对的是事实，不是感觉。</span></span></div></div>' +
      '<div class="wz-note">' + IC('shield') + '<span>成绩与认定以教务 / 学院为准；缺的数据我会标「待对接」，不填 0、不猜测。</span></div>';
    foot = '<button class="btn btn-p" data-wnext>下一步' + IC('arrow') + '</button>';
  } else if (wz.step === 2) {
    body = '<p style="font-size:13px;margin-bottom:6px">我们整理了湖州及周边 <b>10 个真实岗位样例</b>，按你专业已开的课算了匹配度。先挑一个感兴趣的方向——<b>不确定也没关系，入学后随时能换。</b></p><p class="muted" style="margin-bottom:14px">下面是匹配度最高的三个：</p>' +
      '<div class="wz-jobs">' + JOBS.slice(0, 3).map(j => '<button class="wz-job' + (wz.job === j.id ? ' on' : '') + '" data-wjob="' + j.id + '"><span class="radio">' + IC('check') + '</span><span><b>' + j.name + '</b><span class="wm"><span>' + IC('pin') + j.area + '</span><span>' + IC('briefcase') + j.size + '</span><span>' + IC('award') + j.salary + '</span></span></span><span class="fit"><b>' + score(j) + '</b><span>推荐度</span></span></button>').join('') + '</div>' +
      '<div class="wz-note" style="margin-top:14px">' + IC('info') + '推荐度＝课程匹配 × 方向权重。权重还没定稿，仅供探索参考，不是录取或就业承诺。</div>';
    foot = '<button class="btn btn-o left" data-wskip>先不选，入学后再说</button><button class="btn btn-o" data-wback>上一步</button><button class="btn btn-p" data-wnext>下一步' + IC('arrow') + '</button>';
  } else {
    const jn = wz.job ? JOBS.find(j => j.id === wz.job).name : '你感兴趣的方向';
    body = '<h4 style="font-family:var(--serif);font-size:18px;margin-bottom:4px">你的三年这样走</h4><p class="muted">六个学期，两个岔口。我会提前提醒你每个岔口要选什么。</p>' +
      '<div class="wz-path">' + SEMESTERS.map(s => '<div class="wp' + (s.cur ? ' cur' : '') + '"><i>' + s.id + '</i><b>' + s.title + '</b><span>' + s.courses.length + ' 门课</span></div>').join('') + '</div>' +
      '<div class="wz-note">' + IC('spark') + '<span><b>绿色</b>是学校规定的课，<b>金色</b>是你为「' + jn + '」多走的路。换方向时，规定的课和你已写下的记录都不动。第 3 学期限选四选二、第 5 学期路线分流，是两个岔口。</span></div>';
    foot = '<button class="btn btn-o" data-wback>上一步</button><button class="btn btn-g" data-wdone>进入我的三年' + IC('arrow') + '</button>';
  }
  $('#wzSteps').innerHTML = steps;
  $('#wzBody').innerHTML = '<div class="wz-swap">' + body + '</div>';
  $('#wzFoot').innerHTML = foot;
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
  if (cur === 'career') go('career'); else if (cur === 'path') go('path'); else syncTop();
}
/* ---------- 事件 ---------- */
document.addEventListener('click', e => {
  const t = e.target;
  const hit = sel => t.closest(sel);
  let el;
  if (!hit('#drop') && !hit('#avaBtn')) closeDrop();
  if (el = hit('[data-role]')) return enterRole(el.dataset.role);
  if (el = hit('[data-switch]')) return enterRole(el.dataset.switch);
  if (hit('[data-logout]')) return logout();
  if (hit('#avaBtn')) return toggleDrop();
  if (el = hit('[data-page]')) return go(el.dataset.page);
  if (hit('.mask') && t.classList.contains('mask')) return closeModal();
  if (hit('.x[data-mclose]')) return closeModal();
  if (hit('[data-dclose]')) return closeDrawer();
  if (el = hit('[data-todo]')) { S.done[el.dataset.todo] = !S.done[el.dataset.todo]; save(); return go('today'); }
  if (el = hit('[data-feed]')) { S.feed = el.dataset.feed; save(); return go('res'); }
  if (el = hit('[data-scroll]')) { const tgt = $(el.dataset.scroll); if (tgt) tgt.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
  if (hit('[data-nodeall]')) return nodesDrawer();
  if (el = hit('[data-letter]')) { closeDrawer(); return openLetter(NODES.find(n => n.id === el.dataset.letter)); }
  if (hit('[data-letter-later]')) { S.letterSeen = true; save(); closeModal(); return toast('已推迟，今天不再打扰', 'clock'); }
  if (el = hit('[data-letter-act]')) { S.letterSeen = true; save(); closeModal(); return go(el.dataset.letterAct); }
  if (hit('[data-jobmodal]')) return jobModal();
  if (el = hit('[data-setjob]')) return setJob(el.dataset.setjob);
  if (el = hit('[data-sem]')) return semDetail(+el.dataset.sem);
  if (hit('[data-cond]')) return condDrawer();
  if (el = hit('[data-wjob]')) { wz.job = el.dataset.wjob; return renderWizard(); }
  if (hit('[data-wskip]')) { wz.job = null; wz.step = 3; return renderWizard(); }
  if (hit('[data-wnext]')) { wz.step = Math.min(3, wz.step + 1); return renderWizard(); }
  if (hit('[data-wback]')) { wz.step = Math.max(1, wz.step - 1); return renderWizard(); }
  if (hit('[data-wdone]')) {
    S.wizard = true; if (wz.job) S.job = wz.job; save(); closeModal(); syncTop(); go('path');
    toast('引导完成，这是你的三年路径', 'route');
    return;
  }
  if (hit('#bell')) return toast('没有新的通知', 'bell');
  if (hit('#btnReplay')) { if (S.role === 'student') { S.wizard = false; save(); openWizard(); } else logout(); return; }
  /* 学校端 / 学伴 / 档案 / 岗位 的事件在 app-pages.js 注册 */
  if (window.pageClick) window.pageClick(e);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeModal(); closeDrawer(); closeDrop(); }
  if (e.key === 'Enter') {
    if (e.target.id === 'wbChatInput' && window.chatSend) { const v = e.target.value.trim(); e.target.value = ''; chatSend(v, '#wbMsgs', 6); }
    if (e.target.id === 'chatInput' && window.chatSend) { const v = e.target.value.trim(); e.target.value = ''; chatSend(v); }
    if (e.target.id === 'xlInput' && window.xlSend) { const v = e.target.value.trim(); e.target.value = ''; xlSend(v); }
  }
});

/* ---------- 启动 ---------- */
function init() {
  hydrateIcons();
  if (S.loggedIn) {
    $('#login').style.display = 'none'; $('#app').classList.add('on');
    renderSide(); syncTop(); go(NAVS[S.role][0].id);
    if (S.role === 'student') {
      if (!S.wizard) setTimeout(openWizard, 400);
    }
  } else renderLogin();
}