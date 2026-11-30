/* 湖职·一鹭同行 PC 汇报优化版 — 页面与交互 */
(function () {
'use strict';
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const KEY = 'huzhi_pc_v1';

/* ---------- 状态 ---------- */
const defaultState = () => ({
  avatar: 'pine', nick: STU.name, job: CURRENT_JOB_DEFAULT, wizard: false,
  records: RECORDS_DEFAULT.slice(), memory: MEMORY_DEFAULT.slice(),
  checked: {}, letterLater: false, feedback: [], feedTab: 'news', filter: 'all', city: null
});
let S;
try { S = Object.assign(defaultState(), JSON.parse(localStorage.getItem(KEY) || '{}')); }
catch (e) { S = defaultState(); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const job = () => JOBS.find(j => j.id === S.job) || JOBS[0];
const plan = () => JOB_PATHS[S.job] || JOB_PATHS.j1;
const jplan = () => JOB_PLANS[S.job] || JOB_PLANS.j1;
const recScore = j => Math.round(j.fit * j.weight);
const avatar = () => AVATARS.find(a => a.id === S.avatar) || AVATARS[0];
const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2200); };

/* ---------- 路由 ---------- */
const PAGES = {
  today: { title: '今日', crumb: '学生端 · 每天的第一屏' },
  path: { title: '三年路径', crumb: '学生端 · 规定培养 × 自主发展，一条路上两段风景', wide: true },
  career: { title: '岗位地图', crumb: '学生端 · 环湖州 · 浙江 · 环太湖' },
  archive: { title: '成长档案', crumb: '学生端 · 有证据的能力护照' },
  chat: { title: '小鹭学伴', crumb: '学生端 · 说人话、给选择、讲依据、留余地', wide: true },
  mentor: { title: '就业指导教师', crumb: '学校端 · 我的学生与指导任务', wide: true },
  admin: { title: '教务管理概览', crumb: '学校端 · 年级学情 · 服务节点 · 内容审核', wide: true }
};
let cur = 'today';
function go(page) {
  cur = page;
  $$('.side .nav').forEach(b => b.classList.toggle('on', b.dataset.page === page));
  $('#pageTitle').textContent = PAGES[page].title;
  $('#pageCrumb').textContent = PAGES[page].crumb;
  const c = $('#content');
  c.className = 'content' + (PAGES[page].wide ? ' wide' : '');
  c.innerHTML = BUILD[page]();
  c.style.animation = 'none'; void c.offsetWidth; c.style.animation = '';
  window.scrollTo(0, 0);
  syncTop();
}

/* ---------- 抽屉 ---------- */
function openDrawer(title, html) {
  $('#drawerTitle').textContent = title;
  $('#drawerBody').innerHTML = html;
  $('#drawer').classList.add('show'); $('#drawerMask').classList.add('show');
}
function closeDrawer() { $('#drawer').classList.remove('show'); $('#drawerMask').classList.remove('show'); }

/* ---------- 公共片段 ---------- */
const stateBadge = st => st === '进行中' || st === '在修' ? '<span class="badge">进行中</span>'
  : st === '待对接' ? '<span class="badge warn">待对接</span>'
  : st === '已达成' ? '<span class="badge lake">已达成</span>'
  : st === '可报名' ? '<span class="badge lake">可报名</span>'
  : '<span class="badge gray">' + esc(st || '未开始') + '</span>';
const riskBadge = r => r === '高' ? '<span class="badge clay">高风险</span>' : r === '中' ? '<span class="badge warn">需关注</span>' : '<span class="badge">正常</span>';
function creditBar() {
  const total = PROGRAM.parts.reduce((s, p) => s + p.value, 0);
  return '<div class="creditbar">' + PROGRAM.parts.map(p => '<i style="width:' + (p.value / total * 100) + '%;background:' + p.color + '" title="' + p.name + ' ' + p.value + ' 学分"></i>').join('') + '</div>'
    + '<div class="creditlegend">' + PROGRAM.parts.map(p => '<span><i style="background:' + p.color + '"></i>' + p.name + ' ' + p.value + '</span>').join('') + '</div>';
}
function condTable() {
  const rows = [
    ['总学分', '培养要求 148 学分', '已修 6 · 在修 11', '进行中', 'sem'],
    ['第二课堂', '不少于 6 学分', '0 / 6', '待对接', 'extra0'],
    ['技能证书', '至少 1 个高级证书', '未开始', '未开始', 'extra1'],
    ['体质健康测试', '达到合格标准', '本学期测', '进行中', 'extra2']
  ];
  return rows.map(r => '<div class="condrow"><b>' + r[0] + '</b><span class="muted">' + r[1] + '</span><span>' + r[2] + '</span>' + stateBadge(r[3]) + '<button class="lk" data-act="cond" data-id="' + r[4] + '">下钻</button></div>').join('');
}
function condDrawer(id) {
  if (id === 'sem') {
    openDrawer('总学分 · 六个模块', '<p class="muted" style="margin-bottom:10px">148 学分拆到六个模块；已修 6 学分来自第 1 学期在修课程认定后的累计，成绩以教务为准。</p>' + creditBar()
      + '<div style="margin-top:14px">' + PROGRAM.parts.map(p => '<div class="row"><div class="t"><b>' + p.name + '</b></div><span class="m">' + p.value + ' 学分</span></div>').join('') + '</div>');
  } else {
    const e = PROGRAM.extra[+id.slice(-1)];
    openDrawer(e.name, '<div class="stats" style="grid-template-columns:repeat(2,1fr);margin-bottom:12px"><div><b>' + e.need + '</b><span>毕业要求</span></div><div><b>' + e.now + '</b><span>当前</span></div></div>'
      + '<p class="muted">认定方：' + e.owner + '。平台只核对不认定；数据未接通时按「' + e.state + '」降级显示，不填 0 冒充。</p>');
  }
}

/* ---------- 今日 ---------- */
function buildToday() {
  const p = plan(), j = job();
  const nowNode = NODES.find(n => n.state === 'now');
  const checkedN = TODAY.todo.filter(t => S.checked[t.id]).length;
  const feed = S.feedTab === 'news' ? NEWS : S.feedTab === 'act' ? ACTIVITIES : null;
  let feedHtml;
  if (feed) feedHtml = feed.map(f => '<div class="feeditem"><span class="chip ' + (f.tag === '绿色' ? '' : f.tag === '竞赛' ? 'warn' : 'lake') + '">' + f.tag + '</span><div class="t"><b>' + esc(f.title) + '</b><span class="m">' + f.source + ' · ' + f.date + (f.place ? ' · ' + f.place : '') + '</span></div></div>').join('');
  else feedHtml = '<p class="muted" style="margin-bottom:8px">' + GREEN.intro + '</p>' + GREEN.acts.map(a => '<div class="feeditem"><div class="t"><b>' + a.name + '</b><span class="m">' + a.evidence + '</span></div>' + stateBadge(a.state) + '</div>').join('');
  const upcoming = NODES.filter(n => n.state === 'now' || n.state === 'next').slice(0, 4);
  return '<div class="col">'
    + '<div class="hero"><div class="hi">' + TODAY.date + ' · ' + TODAY.week + '</div><h2>早上好，' + esc(S.nick) + '</h2><div class="wx">' + TODAY.weather + '</div><div class="enc">今天只做三件事：交掉实验报告、推进检验记录、核对证书清单。一件一件来，路就不会远。</div><img src="assets/egret.png" alt="小鹭"></div>'
    + '<div class="ask"><img src="assets/egret.png" alt=""><div class="box"><input id="askInput" placeholder="问小鹭：这些课学来干嘛？离毕业还差什么？"><button data-act="askGo">问一句</button></div></div>'
    + '<div class="lettercard"><span class="who">小鹭来信 · ' + nowNode.label + '</span><h3>' + nowNode.title + '</h3><p>' + nowNode.body + '</p><div class="acts"><button class="btn tiny" data-act="nodeGo" data-id="' + nowNode.id + '">' + nowNode.act + '</button><button class="btn ghost tiny" data-act="letterLater">今晚再说</button></div></div>'
    + '<div class="panel"><div class="head"><h2>今日课表</h2><span class="fine">以教务为准 · 平台只读</span></div>'
    + TODAY.classes.map(c => '<div class="cls"><span class="tm">' + c.time + '</span><div class="t"><b>' + c.name + '</b><span class="rm">' + c.room + ' · ' + c.teacher + '</span></div><span class="chip plain">' + c.tag + '</span></div>').join('') + '</div>'
    + '<div class="panel"><div class="head"><h2>今日任务</h2><span class="muted" id="todoCount">' + checkedN + ' / ' + TODAY.todo.length + ' 已完成</span></div>'
    + TODAY.todo.map(t => '<div class="todo' + (S.checked[t.id] ? ' done' : '') + '" data-act="todo" data-id="' + t.id + '"><span class="ck">' + (S.checked[t.id] ? '✓' : '') + '</span><span class="tx">' + t.text + '</span><span class="src">' + t.due + ' · ' + t.from + '</span></div>').join('') + '</div>'
    + '<div class="panel"><div class="head"><h2>为你推荐</h2><span class="fine">专业 · 产业 · 校园 · 绿色素养</span></div>'
    + '<div class="feedtabs"><button class="' + (S.feedTab === 'news' ? 'on' : '') + '" data-act="feed" data-id="news">产业资讯</button><button class="' + (S.feedTab === 'act' ? 'on' : '') + '" data-act="feed" data-id="act">校园活动</button><button class="' + (S.feedTab === 'green' ? 'on' : '') + '" data-act="feed" data-id="green">绿色素养</button></div>' + feedHtml + '</div>'
    + '</div><div class="col">'
    + '<div class="panel tint snap"><div class="head"><h2>我的档案</h2><button class="more" data-act="nav" data-id="archive">全部</button></div>'
    + '<div class="stats" style="grid-template-columns:repeat(2,1fr)"><div><b>6 / 148</b><span>已修 / 培养要求学分</span></div><div><b>' + S.records.length + '</b><span>成长记录</span></div></div>'
    + '<div class="row" style="margin-top:8px"><div class="t"><b>' + j.name + '</b><span class="muted" style="display:block">' + p.route + '</span></div><button class="lk" style="color:var(--green);font-size:12px;font-weight:600" data-act="jobModal">换岗位</button></div>'
    + '<div class="row"><div class="t"><b>' + p.gaps.length + ' 项补齐</b><span class="muted" style="display:block">方向课 · 证书 · 练习各一</span></div><button class="lk" style="color:var(--green);font-size:12px;font-weight:600" data-act="nav" data-id="career">去看</button></div></div>'
    + '<div class="panel"><div class="head"><h2>临近节点</h2><span class="fine">学伴会在对的时间出现</span></div>'
    + upcoming.map(n => '<div class="upnode' + (n.state === 'now' ? ' now' : '') + '"><span class="dot"></span><span class="t">' + n.label + '</span><span class="m">' + n.m + '</span></div>').join('') + '</div>'
    + '<div class="panel gold-tint"><div class="head"><h2>本周小目标</h2></div><p class="muted">一周完成 3 次有效学习行动即达标，允许请假，不做连续签到。你本周已完成 <b style="color:var(--gold)">' + Math.min(3, checkedN + S.records.length) + ' / 3</b>。</p></div>'
    + '</div>';
}

/* ---------- 三年路径（双线地图） ---------- */
const STATIONS = [{ x: 95, y: 430 }, { x: 285, y: 462 }, { x: 475, y: 372 }, { x: 660, y: 328 }, { x: 855, y: 422 }, { x: 1065, y: 318 }];
function catmull(pts) {
  let d = 'M ' + pts[0].x + ' ' + pts[0].y;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    const c1x = p1.x + (p2.x - p0.x) / 6, c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6, c2y = p2.y - (p3.y - p1.y) / 6;
    d += ' C ' + c1x + ' ' + c1y + ', ' + c2x + ' ' + c2y + ', ' + p2.x + ' ' + p2.y;
  }
  return d;
}
function pill(x, y, text, gold, sub) {
  const w = Math.min(178, text.length * 11.5 + (sub ? 40 : 22));
  return '<g><rect x="' + (x - w / 2) + '" y="' + (y - 11) + '" width="' + w + '" height="22" rx="11" fill="' + (gold ? '#f5ead6' : '#fffdf6') + '" stroke="' + (gold ? '#e4d3ae' : '#d5dcc9') + '"/>'
    + '<text x="' + x + '" y="' + (y + 4) + '" text-anchor="middle" font-size="11" fill="' + (gold ? '#8a5b21' : '#26443a') + '">' + esc(text) + (sub ? '  ' + sub : '') + '</text></g>';
}
function buildTrail() {
  const p = plan();
  const START = { x: 22, y: 474 };
  const full = catmull([START].concat(STATIONS));
  const walked = catmull([START, STATIONS[0]]);
  let svg = '<svg viewBox="0 0 1160 640" xmlns="http://www.w3.org/2000/svg" font-family="PingFang SC,Microsoft YaHei,sans-serif">'
    + '<defs><linearGradient id="hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dcebdc"/><stop offset="1" stop-color="#cfe0c6"/></linearGradient></defs>'
    + '<path d="M0 560 C 180 520 300 555 460 535 C 640 512 760 550 940 528 C 1050 515 1120 535 1160 525 L1160 640 L0 640 Z" fill="url(#hill)" opacity=".7"/>'
    + '<path d="M0 600 C 220 575 420 605 640 585 C 860 565 1020 595 1160 580 L1160 640 L0 640 Z" fill="#c3d8bd" opacity=".55"/>'
    + '<ellipse cx="200" cy="90" rx="70" ry="18" fill="#ffffff" opacity=".5"/><ellipse cx="260" cy="100" rx="50" ry="14" fill="#ffffff" opacity=".4"/>'
    + '<ellipse cx="900" cy="70" rx="80" ry="16" fill="#ffffff" opacity=".45"/>'
    + '<g opacity=".55"><path d="M390 620 v-12 M758 577 v-12 M1080 562 v-12" stroke="#7d9c86" stroke-width="2"/><path d="M379 610 l11 -18 l11 18 z M747 567 l11 -18 l11 18 z M1069 552 l11 -18 l11 18 z" fill="#8fb79c"/></g>'
    + '<path d="' + full + '" fill="none" stroke="#a9c8a4" stroke-width="7" stroke-linecap="round" class="dashmove" opacity=".8"/>'
    + '<path d="' + walked + '" fill="none" stroke="#166349" stroke-width="7" stroke-linecap="round"/>'
    + '<circle cx="22" cy="474" r="5" fill="#166349"/><text x="22" y="452" text-anchor="middle" font-size="10.5" fill="#5d7268">入学</text>';
  /* 岔口 */
  [[2, '模块四选二'], [4, '路线分流']].forEach(([i, label]) => {
    const st = STATIONS[i];
    svg += '<path d="M ' + st.x + ' ' + (st.y - 26) + ' C ' + (st.x + 20) + ' ' + (st.y - 90) + ', ' + (st.x + 60) + ' ' + (st.y - 110) + ', ' + (st.x + 95) + ' ' + (st.y - 130) + '" fill="none" stroke="#b07a34" stroke-width="2.5" stroke-dasharray="5 5"/>'
      + '<rect x="' + (st.x + 88) + '" y="' + (st.y - 142) + '" width="14" height="14" transform="rotate(45 ' + (st.x + 95) + ' ' + (st.y - 135) + ')" fill="#f5ead6" stroke="#b07a34"/>'
      + '<text x="' + (st.x + 112) + '" y="' + (st.y - 130) + '" font-size="11.5" fill="#8a5b21" font-weight="600">' + label + '</text>';
  });
  STATIONS.forEach((st, i) => {
    const sem = SEMESTERS[i];
    const credits = sem.courses.reduce((s, c) => s + c.credits, 0);
    const isCur = !!sem.cur;
    svg += '<g class="station" data-act="sem" data-id="' + sem.id + '">';
    if (isCur) svg += '<circle cx="' + st.x + '" cy="' + st.y + '" r="34" fill="#b07a34" opacity=".4" class="pulse"/>';
    svg += '<circle class="card" cx="' + st.x + '" cy="' + st.y + '" r="26" fill="' + (isCur ? '#166349' : '#fffdf6') + '" stroke="' + (isCur ? '#0d3d2c' : '#6aa07f') + '" stroke-width="2.5"/>'
      + '<text x="' + st.x + '" y="' + (st.y + 6) + '" text-anchor="middle" font-size="16" font-weight="700" fill="' + (isCur ? '#f2e8d2' : '#166349') + '" font-family="Songti SC,serif">' + sem.id + '</text>'
      + '<text x="' + st.x + '" y="' + (st.y + 44) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#14352a">' + sem.title + '</text>'
      + '<text x="' + st.x + '" y="' + (st.y + 59) + '" text-anchor="middle" font-size="10.5" fill="#5d7268">' + sem.courses.length + ' 门 · ' + credits + ' 学分</text>';
    if (isCur) svg += '<image href="assets/egret.png" x="' + (st.x - 22) + '" y="' + (st.y - 86) + '" width="44" height="44"/><rect x="' + (st.x - 34) + '" y="' + (st.y - 104) + '" width="68" height="18" rx="9" fill="#14352a"/><text x="' + st.x + '" y="' + (st.y - 91) + '" text-anchor="middle" font-size="10.5" fill="#f2e8d2">你在这里</text>';
    if (i === 5) svg += '<path d="M ' + (st.x + 30) + ' ' + (st.y - 30) + ' v-34 l24 7 l-24 7" fill="#b07a34" stroke="#8a5b21" stroke-width="1.5"/><text x="' + (st.x + 60) + '" y="' + (st.y - 40) + '" font-size="11" fill="#8a5b21">毕业</text>';
    /* 规定课程（线下） */
    sem.courses.forEach((c, k) => { svg += pill(st.x, st.y + 82 + k * 25, c.name.length > 9 ? c.name.slice(0, 9) + '…' : c.name, false, c.credits + '分'); });
    /* 自主发展（线上） */
    let ups = [];
    if (i === 2) ups = p.fork3.slice();
    if (i === 3) ups = p.s4add.map(x => x.name);
    if (i === 4) ups = p.s5set.map(x => x.name);
    if (i === 1) ups = ['产业与岗位认知 · 选方向'];
    if (i === 5) ups = ['毕业设计 · 按方向选题'];
    const upBase = i === 5 ? 96 : 66;
    ups.forEach((u, k) => { svg += pill(st.x, st.y - upBase - k * 25, u.length > 10 ? u.slice(0, 10) + '…' : u, true); });
    svg += '</g>';
  });
  svg += '</svg>';
  return svg;
}
function buildPath() {
  const p = plan(), j = job();
  return '<div class="col">'
    + '<div class="pathhead"><span class="chip">目标岗位 · ' + j.name + '</span><span class="chip warn">' + p.route + '</span><button class="btn ghost tiny" data-act="jobModal">换目标岗位</button>'
    + '<span class="legend"><span><i></i>规定培养路径（培养方案）</span><span><i class="gold"></i>自主发展路径（按目标岗位）</span></span></div>'
    + '<div class="mapwrap">' + buildTrail() + '</div>'
    + '<div class="panel"><div class="head"><h2>六个学期</h2><span class="fine">点学期行或地图关卡看明细 · 数字按当前目标岗位统计</span></div>'
    + '<table class="semtable"><thead><tr><th>学期</th><th>主题</th><th>门数 / 学分</th><th>本学期重点（' + p.route + '）</th><th>状态</th><th></th></tr></thead><tbody>'
    + SEMESTERS.map(s => '<tr' + (s.cur ? ' class="cur"' : '') + '><td><b>第 ' + s.id + ' 学期</b></td><td>' + s.title + (s.fork ? '<br><span class="chip warn" style="margin-top:3px">' + s.fork + '</span>' : '') + '</td><td>' + s.courses.length + ' 门 · ' + s.courses.reduce((a, c) => a + c.credits, 0) + ' 学分</td><td class="muted">' + p.focus[s.id] + '</td><td>' + (s.cur ? stateBadge('进行中') : stateBadge('未开始')) + '</td><td><button class="lk" data-act="sem" data-id="' + s.id + '">查看详情</button></td></tr>').join('')
    + '</tbody></table></div>'
    + '<div class="panel"><div class="head"><h2>学分与毕业</h2><span class="fine">148 是培养要求，不是已得学分</span></div>'
    + '<div class="stats"><div><b>148</b><span>培养要求学分</span></div><div><b>6</b><span>已修</span></div><div><b>11</b><span>本学期在修</span></div><div><b>131</b><span>还差</span></div></div>'
    + creditBar()
    + '<div style="margin-top:12px">' + condTable() + '</div></div>'
    + '</div>';
}
function semDrawer(id) {
  const s = SEMESTERS.find(x => x.id === +id), p = plan();
  let extra = '';
  if (+id === 3) extra = '<div class="panel gold-tint" style="margin-top:12px"><b>自主发展 · 专业限选</b><p class="muted">' + p.fork3.join(' ＋ ') + '（按' + p.route + '推荐，选课在教务系统完成）</p></div>';
  if (+id === 4) extra = '<div class="panel gold-tint" style="margin-top:12px"><b>自主发展 · 方向课</b>' + p.s4add.map(x => '<div class="row"><div class="t"><b>' + x.name + '</b></div><span class="m">' + x.cred + ' 学分</span></div>').join('') + '</div>';
  if (+id === 5) extra = '<div class="panel gold-tint" style="margin-top:12px"><b>自主发展 · 路线课</b>' + p.s5set.map(x => '<div class="row"><div class="t"><b>' + x.name + '</b></div><span class="m">' + x.tag + ' · ' + x.cred + ' 学分</span></div>').join('') + '</div>';
  const jp = jplan();
  const side = (+id === 2 || +id === 4) ? '<div class="panel" style="margin-top:12px"><b>证书 / 竞赛 / 实践支线</b>' + jp.cert.concat(jp.race, jp.practice).slice(0, 4).map(n => '<div class="row"><div class="t"><b>' + n.name + '</b><span class="muted" style="display:block;font-size:11px">' + n.evidence + '</span></div>' + stateBadge(n.state) + '</div>').join('') + '</div>' : '';
  openDrawer('第 ' + s.id + ' 学期 · ' + s.title,
    '<div class="stats" style="grid-template-columns:repeat(3,1fr);margin-bottom:12px"><div><b>' + s.courses.length + '</b><span>门数</span></div><div><b>' + s.courses.reduce((a, c) => a + c.credits, 0) + '</b><span>学分</span></div><div><b>' + s.courses.reduce((a, c) => a + c.hours, 0) + '</b><span>学时</span></div></div>'
    + '<p class="muted" style="margin-bottom:10px">本学期重点：' + p.focus[s.id] + '</p>'
    + '<table class="semtable"><thead><tr><th>课程</th><th>类别</th><th>学分</th><th>状态</th></tr></thead><tbody>'
    + s.courses.map(c => '<tr><td><b>' + c.name + '</b></td><td class="muted">' + c.cat + '</td><td>' + c.credits + '</td><td>' + stateBadge(c.state) + '</td></tr>').join('')
    + '</tbody></table>' + extra + side);
}/* ---------- 岗位地图 ---------- */
const ALL_JOBS = JOBS.concat(JOB_LIB_EXTRA);
function cityCount(id) { return ALL_JOBS.filter(j => j.city === id).length; }
function buildCityMap() {
  let svg = '<svg viewBox="0 0 820 600" xmlns="http://www.w3.org/2000/svg" font-family="PingFang SC,Microsoft YaHei,sans-serif">'
    + '<path d="M 480 120 C 560 90 660 110 700 170 C 740 230 700 300 620 310 C 540 320 470 280 460 210 C 455 165 450 135 480 120 Z" fill="#cfe0e6" stroke="#a9c4cd" stroke-width="1.5"/>'
    + '<text x="590" y="215" text-anchor="middle" font-size="15" fill="#5d8794" font-family="Songti SC,serif" letter-spacing="4">太 湖</text>'
    + '<circle cx="430" cy="300" r="165" fill="none" stroke="#6aa07f" stroke-width="1.5" stroke-dasharray="6 6" opacity=".7"/>'
    + '<text x="270" y="180" font-size="12" fill="#166349" font-weight="600">环湖州</text>'
    + '<text x="300" y="560" font-size="12" fill="#3d6b75" font-weight="600">浙江方向</text>'
    + '<text x="640" y="60" font-size="12" fill="#3d6b75" font-weight="600">环太湖 · 苏锡</text>'
    + '<path d="M 430 470 C 400 500 370 510 340 518" stroke="#a9c4cd" stroke-width="2" fill="none" opacity=".6"/>'
    + '<g font-size="10.5" fill="#5d7268"><circle cx="66" cy="536" r="4" fill="#166349"/><circle cx="82" cy="536" r="6.5" fill="#166349" opacity=".7"/><text x="96" y="540">圆点大小＝在库岗位数</text><text x="60" y="562">点击城市可筛选右侧岗位库</text></g>';
  CITIES.forEach(c => {
    const n = cityCount(c.id);
    const r = 5 + Math.min(5, n * 1.6);
    const sel = S.city === c.id;
    svg += '<g class="citydot" data-act="city" data-id="' + c.id + '">'
      + (sel ? '<circle cx="' + c.x + '" cy="' + c.y + '" r="' + (r + 8) + '" fill="#b07a34" opacity=".25"/>' : '')
      + '<circle class="core" cx="' + c.x + '" cy="' + c.y + '" r="' + r + '" fill="' + (sel ? '#b07a34' : '#166349') + '" stroke="#fffdf6" stroke-width="2"/>'
      + '<text x="' + c.x + '" y="' + (c.y - r - 7) + '" text-anchor="middle" font-size="12" font-weight="600" fill="#14352a">' + c.name + '</text>'
      + '<text x="' + c.x + '" y="' + (c.y + r + 14) + '" text-anchor="middle" font-size="10.5" fill="#5d7268">' + n + ' 个岗位</text></g>';
  });
  svg += '</svg>';
  return svg;
}
function jobMatches(j) {
  if (S.city && j.city !== S.city) return false;
  if (S.filter === 'all') return true;
  if (S.filter === 'huzhou') return CITIES.find(c => c.id === j.city).ring === '环湖州';
  if (S.filter === 'zhejiang') return j.area.indexOf('浙江') === 0 || CITIES.find(c => c.id === j.city).ring === '环湖州';
  if (S.filter === 'taihu') return CITIES.find(c => c.id === j.city).ring === '环太湖';
  return j.tag === S.filter;
}
function buildCareer() {
  const j = job(), p = plan();
  const list = ALL_JOBS.filter(jobMatches).sort((a, b) => recScore(b) - recScore(a));
  const filters = [['all', '全部'], ['专业相关', '专业相关'], ['huzhou', '环湖州'], ['zhejiang', '浙江'], ['taihu', '环太湖'], ['跨行业', '跨行业']];
  return '<div class="col">'
    + '<div class="panel tint"><div class="head"><h2>我的目标岗位</h2><button class="more" data-act="jobModal">换目标岗位</button></div>'
    + '<div style="display:flex;gap:16px;align-items:flex-start;flex-wrap:wrap"><div style="flex:1;min-width:220px"><b style="font-size:16px;color:var(--ink)">' + j.name + '</b><div class="muted">' + j.company + ' · ' + j.area + ' · ' + j.size + '</div><div style="margin-top:6px"><span class="chip">' + p.route + '</span><span class="chip warn">推荐度 ' + recScore(j) + ' ＝ 支撑分 ' + j.fit + ' × 本地权重 ' + j.weight.toFixed(2) + '</span></div><p class="fine" style="margin-top:6px">推荐度为参考值，权重未定稿；岗位与薪资为采集样例，需学校审核后发布。</p></div>'
    + '<div style="min-width:250px;flex:1"><b style="font-size:13px;color:var(--ink)">还差三件事</b>'
    + p.gaps.map((g, i) => '<div class="gaprow"><span class="n">' + (i + 1) + '</span><span class="t">' + g + '</span><button class="a" data-act="nav" data-id="' + (i === 0 ? 'path' : 'archive') + '">' + (i === 0 ? '看路径' : '看档案') + '</button></div>').join('') + '</div></div></div>'
    + '<div class="citymap">' + buildCityMap() + '</div>'
    + '<p class="fine" style="margin:6px 2px 12px">风格化区域示意图，非精确地理；点城市可筛选。就业服务优先环湖州、浙江与太湖区域。</p>'
    + '</div><div class="col">'
    + '<div class="panel sticky"><div class="head"><h2>岗位库</h2><span class="muted">' + list.length + ' 个' + (S.city ? ' · ' + CITIES.find(c => c.id === S.city).name : '') + '</span></div>'
    + '<div class="filters">' + filters.map(f => '<button class="' + (S.filter === f[0] ? 'on' : '') + '" data-act="filter" data-id="' + f[0] + '">' + f[1] + '</button>').join('') + (S.city ? '<button data-act="city" data-id="' + S.city + '">✕ 清除城市</button>' : '') + '</div>'
    + '<div class="joblist">' + (list.length ? list.map(x => '<div class="jobcard' + (x.id === S.job ? ' target' : '') + '"><div class="fit"><b>' + recScore(x) + '</b><span>推荐度</span></div><div class="sal">' + x.salary + '</div><h3>' + x.name + (x.id === S.job ? ' <span class="badge">我的方向</span>' : '') + '</h3><div class="meta"><span>' + x.company + '</span><span>' + x.area + '</span><span><b style="color:var(--ink)">' + x.size + '</b></span><span>' + x.exp + '</span></div><div>' + x.support.map(s => '<span class="chip plain">' + s + '</span>').join('') + '<span class="chip ' + (x.tag === '跨行业' ? 'clay' : x.tag === '环太湖' ? 'lake' : '') + '">' + x.tag + '</span></div></div>').join('') : '<p class="muted">该筛选下暂无岗位，换个条件看看。</p>') + '</div>'
    + '</div></div>';
}

/* ---------- 成长档案 ---------- */
function buildArchive() {
  const jp = jplan(), j = job();
  const tags = [
    { g: '专业基础能力', items: SEMESTERS[0].courses.map(c => ({ n: c.name.replace('与电子技术', ''), st: c.state === '在修' ? '进行中' : '未开始', e: '课程修读' })) },
    { g: '专项技术能力（' + j.name + '）', items: j.support.map(s => ({ n: s, st: '未开始', e: '方向课支撑' })) },
    { g: '证书与资质', items: jp.cert.map(c => ({ n: c.name, st: c.state, e: c.evidence })) },
    { g: '岗位实践', items: jp.practice.map(c => ({ n: c.name, st: c.state, e: c.evidence })) },
    { g: '绿色素养', items: GREEN.acts.map(a => ({ n: a.name, st: a.state === '今天 14:00' ? '进行中' : a.state, e: a.evidence })) }
  ];
  return '<div class="col">'
    + '<div class="passport"><h2>' + esc(S.nick) + ' · 能力护照</h2><div class="sub">' + STU.major + ' · 2026 级 SGAVE · 目标方向：' + j.name + ' · 标签均由真实记录与认定状态支撑</div>'
    + tags.map(t => '<div class="taggrp"><div class="gt">' + t.g + '</div>' + t.items.map(i => '<span class="ctag' + (i.st === '已达成' ? ' done' : i.st === '待对接' ? ' warn' : '') + '"><i></i>' + i.n + '<small>' + i.st + '</small></span>').join('') + '</div>').join('')
    + '<p class="fine" style="color:#8fb39d;margin-top:8px">学生可补充说明，不可自行新增标签；认定由教务、学院、学工完成。企业端看到的是一份有证据的简历。</p></div>'
    + '<div class="panel"><div class="head"><h2>学分构成</h2><button class="more" data-act="nav" data-id="path">路径页下钻</button></div>'
    + '<div class="stats"><div><b>148</b><span>培养要求</span></div><div><b>6</b><span>已修</span></div><div><b>3.42</b><span>平均绩点（样例）</span></div><div><b>0</b><span>不及格门数</span></div></div>' + creditBar() + '</div>'
    + '<div class="panel"><div class="head"><h2>毕业条件核对</h2><span class="fine">平台只核对，不认定</span></div>' + condTable() + '</div>'
    + '<div class="greenbox"><h3>绿色素养 · 湖职育人特色</h3><p class="muted" style="margin-bottom:8px">' + GREEN.intro + '</p>'
    + '<div style="margin-bottom:8px">' + GREEN.courses.map(c => '<span class="chip plain">' + c + '</span>').join('') + '</div>'
    + GREEN.acts.map(a => '<div class="row"><div class="t"><b>' + a.name + '</b><span class="muted" style="display:block;font-size:11.5px">' + a.evidence + '</span></div>' + stateBadge(a.state) + '</div>').join('') + '</div>'
    + '</div><div class="col">'
    + '<div class="panel"><div class="head"><h2>成长记录</h2><span class="muted">' + S.records.length + ' 条</span></div>'
    + '<div class="recform" style="margin-bottom:14px"><input id="recTitle" placeholder="标题，如：做了一份检验记录" style="width:100%;border:1px solid var(--line2);border-radius:10px;padding:8px 12px;font:inherit;font-size:13px;margin-bottom:8px;outline:0"><textarea id="recText" placeholder="写下做了什么、卡在哪、下次怎么办。记录默认私密，不进社区。"></textarea><div class="fr"><select id="recType"><option>练习</option><option>绿色观察</option><option>实践</option><option>竞赛</option><option>讲座</option></select><button class="btn tiny" data-act="addRec">记一笔</button></div></div>'
    + S.records.map(r => '<div class="rec"><b>' + esc(r.title) + '</b><div class="m">' + r.date + ' · ' + r.type + ' <button class="del" style="color:var(--faint);font-size:11px" data-act="delRec" data-id="' + r.id + '">删除</button></div><p>' + esc(r.text) + '</p></div>').join('')
    + '</div>'
    + '<div class="panel gold-tint"><div class="head"><h2>成长印记</h2></div><p class="muted">个人纪念，不计学分、不进评价。</p><div style="margin-top:8px">'
    + [['第一份检验记录', S.records.some(r => r.type === '练习')], ['绿色观察员', S.records.some(r => r.type === '绿色观察')], ['方向已确认', !!S.job], ['学伴首次对话', true], ['白鹭徽章 · 毕业', false]].map(b => '<span class="chip ' + (b[1] ? 'warn' : 'plain') + '">' + (b[1] ? '✦ ' : '○ ') + b[0] + '</span>').join('') + '</div></div>'
    + '</div>';
}

/* ---------- 小鹭学伴 ---------- */
let chatMsgs = [{ who: 'lu', t: '我是小鹭。你的培养方案、目标岗位和成长记录我都读得到；涉及成绩和认定的事，我一律以教务和学院为准。想聊点什么？下面这些我答得上来。', src: '示意对话 · 未接真实模型' }];
function bubbleHtml(m) {
  return '<div class="bubble' + (m.who === 'me' ? ' me' : '') + '"><span class="n">' + (m.who === 'me' ? esc(S.nick) : '小鹭 · 学伴') + '</span>' + esc(m.t)
    + (m.src ? '<span class="src">' + esc(m.src) + '</span>' : '')
    + (m.act ? '<div class="act"><button class="btn ghost tiny" data-act="nav" data-id="' + m.act.page + '">' + m.act.label + '</button></div>' : '') + '</div>';
}
function buildChat() {
  const groups = ['本人自述', '学校记录', 'AI 建议', '教师反馈'];
  return '<div class="chatlayout"><div class="chatwin"><div class="chatbody" id="chatBody">' + chatMsgs.map(bubbleHtml).join('') + '</div>'
    + '<div class="chatfoot"><div class="quickchips">' + CHAT_INTENTS.map(i => '<button data-act="chip" data-id="' + i.key + '">' + i.chip + '</button>').join('') + '</div>'
    + '<div class="chatinput"><input id="chatInput" placeholder="输入问题，回车发送"><button class="btn tiny" data-act="send">发送</button></div></div></div>'
    + '<div class="col"><div class="panel"><div class="head"><h2>小鹭的记忆</h2><span class="fine">按来源分组</span></div>'
    + groups.map(g => { const items = S.memory.filter(m => m.from === g); if (!items.length) return '';
      return '<div class="memgrp"><div class="gt">' + g + (g === '学校记录' || g === '教师反馈' ? ' <span class="badge gray">只读</span>' : '') + '</div>'
        + items.map(m => '<div class="memitem' + (g === '学校记录' || g === '教师反馈' ? ' lock' : '') + '">' + esc(m.text) + '<div class="m">' + m.time + '</div>' + (g === '本人自述' || g === 'AI 建议' ? '<button class="del" data-act="delMem" data-id="' + m.id + '">删除</button>' : '') + '</div>').join('') + '</div>'; }).join('')
    + '<p class="fine">本人自述与 AI 建议可删；学校记录与教师反馈只读。原始对话只留在本人账号内。</p></div>'
    + '<div class="panel tint"><div class="head"><h2>小鹭的边界</h2></div><p class="muted">只读档案，不写档案；不改学分与认定状态；不做心理诊断、不替你做决定、不给你贴标签。每句涉及制度的回答都带依据。</p></div></div></div>';
}
function chatPush(msgs) {
  const body = $('#chatBody'); if (!body) return;
  const tp = document.createElement('div'); tp.className = 'bubble typing'; tp.innerHTML = '<i></i><i></i><i></i>'; body.appendChild(tp); body.scrollTop = body.scrollHeight;
  setTimeout(() => { tp.remove(); msgs.forEach(m => { chatMsgs.push(m); body.insertAdjacentHTML('beforeend', bubbleHtml(m)); }); body.scrollTop = body.scrollHeight; }, 650);
}
function chatAnswer(text) {
  chatMsgs.push({ who: 'me', t: text });
  const body = $('#chatBody'); if (body) { body.insertAdjacentHTML('beforeend', bubbleHtml({ who: 'me', t: text })); body.scrollTop = body.scrollHeight; }
  const hit = CHAT_INTENTS.find(i => i.kw.some(k => text.indexOf(k) > -1));
  if (hit) chatPush(hit.reply.map(r => Object.assign({ who: 'lu' }, r)));
  else chatPush([Object.assign({ who: 'lu' }, CHAT_FALLBACK)]);
}

/* ---------- 学校端 · 就业指导教师 ---------- */
function buildMentor() {
  const tasks = TEACHER_STUDENTS.filter(s => s.pending !== '—');
  return '<div class="col">'
    + '<div class="rolebar"><span class="badge lake">角色 · 就业指导教师</span><span class="muted">陈静 · 智能制造学院 · 新能源 2601 等 3 个班</span><span class="fine" style="margin-left:auto">一期教师端以就业指导教师为主，专业课程教师不承担核心工作</span></div>'
    + '<div class="kpis"><div class="kpi"><div class="v">6</div><div class="l">我的学生（演示名单）</div></div><div class="kpi"><div class="v">4</div><div class="l">方向已选</div></div><div class="kpi"><div class="v">2</div><div class="l">未探索 · 建议约谈</div></div><div class="kpi"><div class="v">' + tasks.length + '</div><div class="l">待处理指导事项</div></div></div>'
    + '<div class="panel"><div class="head"><h2>我的学生</h2><span class="fine">点学生看摘要与指导记录 · 教师可见为聚合与摘要，不公开个体隐私</span></div>'
    + '<table class="stutable"><thead><tr><th>学生</th><th>目标方向</th><th>学分</th><th>状态</th><th>待办</th><th>最近活跃</th><th>关注</th><th></th></tr></thead><tbody>'
    + TEACHER_STUDENTS.map(s => '<tr><td><b>' + s.name + '</b><br><span class="fine">' + s.sid + '</span></td><td>' + (s.job ? JOBS.find(j => j.id === s.job).name : '<span class="muted">未设定</span>') + '</td><td>' + s.credits + '</td><td>' + (s.state === '方向已选' ? '<span class="badge">方向已选</span>' : '<span class="badge gray">未探索</span>') + '</td><td class="muted">' + s.pending + '</td><td class="muted">' + s.active + '</td><td>' + riskBadge(s.risk) + '</td><td><button class="lk" data-act="student" data-id="' + s.sid + '">摘要</button></td></tr>').join('')
    + '</tbody></table></div>'
    + '<div class="panel gold-tint"><div class="head"><h2>指导任务</h2><span class="fine">来自学生状态与节点提醒</span></div>'
    + tasks.map(s => '<div class="row"><div class="t"><b>' + s.name + '</b><span class="muted" style="display:block">' + s.pending + '</span></div><button class="btn ghost tiny" data-act="student" data-id="' + s.sid + '">去处理</button></div>').join('') + '</div>'
    + '</div>';
}
function studentDrawer(sid) {
  const s = TEACHER_STUDENTS.find(x => x.sid === sid);
  const j = s.job ? JOBS.find(x => x.id === s.job) : null;
  const p = s.job ? JOB_PATHS[s.job] : null;
  const fbs = S.feedback.filter(f => f.sid === sid);
  openDrawer(s.name + ' · 学生摘要',
    '<div class="stats" style="grid-template-columns:repeat(3,1fr);margin-bottom:12px"><div><b>' + s.credits + '</b><span>学分进度</span></div><div><b style="font-size:16px;line-height:2">' + (j ? '已选定' : '未设定') + '</b><span>目标方向</span></div><div><b>' + s.active + '</b><span>最近活跃</span></div></div>'
    + (p ? '<p class="muted" style="margin-bottom:10px">目标：' + j.name + '（' + p.route + '）。补齐项：' + p.gaps.join('；') + '。</p>' : '<p class="muted" style="margin-bottom:10px">尚未设定目标岗位，建议结合岗位地图约谈一次。</p>')
    + '<div class="panel" style="margin-bottom:12px"><b>指导记录</b>' + (fbs.length ? fbs.map(f => '<div class="rec" style="margin:10px 0 0"><b>' + f.date + '</b><p>' + esc(f.text) + '</p></div>').join('') : '<p class="fine" style="margin-top:6px">暂无指导记录。</p>') + '</div>'
    + '<div class="fbform"><b style="font-size:13px;color:var(--ink)">写一条指导反馈</b><p class="fine" style="margin:4px 0 8px">反馈会进入学生学伴记忆的「教师反馈」组，学生只读。</p><textarea id="fbText" placeholder="如：先按检测方向准备一份记录，证书的事下周面谈。"></textarea><div style="margin-top:8px"><button class="btn tiny" data-act="fbSend" data-id="' + sid + '">发送给学生</button></div></div>');
}

/* ---------- 学校端 · 教务管理概览 ---------- */
function buildAdmin() {
  const max = Math.max.apply(null, COHORT.dist.map(d => d.n));
  return '<div class="col">'
    + '<div class="rolebar"><span class="badge lake">角色 · 教务管理者</span><span class="muted">2026 级新能源汽车技术专业 · 试点年级概览（样例口径）</span></div>'
    + '<div class="kpis"><div class="kpi"><div class="v">' + COHORT.total + '</div><div class="l">年级人数</div><div class="s">演示样例</div></div><div class="kpi"><div class="v">' + Math.round(COHORT.explored / COHORT.total * 100) + '%</div><div class="l">已探索方向</div><div class="s">' + COHORT.explored + ' 人已设目标岗位</div></div><div class="kpi"><div class="v">27%</div><div class="l">节点行动转化</div><div class="s">提醒后 48h 内行动</div></div><div class="kpi"><div class="v">46%</div><div class="l">周活跃</div><div class="s">试点班级口径</div></div></div>'
    + '<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">'
    + '<div class="panel"><div class="head"><h2>方向分布</h2><span class="fine">六条路线 · 人均口径</span></div><div class="barlist">'
    + COHORT.dist.map(d => '<div class="bl"><span>' + d.route + '</span><span class="tr"><i style="width:' + (d.n / max * 100) + '%;background:' + d.color + '"></i></span><span class="v">' + d.n + '</span></div>').join('') + '</div>'
    + '<p class="fine" style="margin-top:14px">口径：已设目标岗位的 ' + COHORT.explored + ' 人按路线归集，未设定方向的 ' + (COHORT.total - COHORT.explored) + ' 人不计入。质量与检测、总装与装调两条路线合计 ' + (COHORT.dist[0].n + COHORT.dist[1].n) + ' 人，占已探索学生的 ' + Math.round((COHORT.dist[0].n + COHORT.dist[1].n) / COHORT.explored * 100) + '%，与湖州本地产业结构一致。</p></div>'
    + '<div class="panel"><div class="head"><h2>需要关注</h2><span class="fine">预警只提示，不自动处置</span></div>'
    + COHORT.risks.map(r => '<div class="row"><div class="t"><b>' + r.name + '</b><span class="muted" style="display:block">' + r.issue + '</span></div>' + riskBadge(r.level) + '</div>').join('')
    + '<div class="head" style="margin-top:14px"><h2>参与与成效</h2></div>'
    + COHORT.engage.map(e => '<div class="row"><div class="t"><b>' + e.name + '</b><span class="muted" style="display:block;font-size:11px">' + e.note + '</span></div><span class="m" style="font-weight:700;color:var(--green)">' + e.v + '</span></div>').join('') + '</div></div>'
    + '<div class="panel"><div class="head"><h2>学年服务节点</h2><span class="fine">一期 12 个主节点 · 点节点看触发规则与数据依赖 · 专业级子节点由学院配置</span></div>'
    + '<div class="nodegrid">' + NODES.map(n => '<div class="nodecell ' + n.state + '" data-act="node" data-id="' + n.id + '"><div class="m">' + n.m + '</div><b>' + n.label + '</b><span class="st">' + (n.state === 'now' ? '<span class="badge warn">进行中</span>' : n.state === 'done' ? '<span class="badge gray">已过</span>' : '<span class="badge">待启用</span>') + ' <span class="fine">数据：' + n.data + '</span></span></div>').join('') + '</div></div>'
    + '<div class="panel"><div class="head"><h2>内容与岗位审核</h2><span class="fine">资讯、活动、岗位发布前由学校审核</span></div>'
    + '<table class="stutable"><thead><tr><th>类型</th><th>标题</th><th>来源</th><th>状态</th><th></th></tr></thead><tbody>'
    + REVIEW_ITEMS.map((r, i) => '<tr><td><span class="chip plain">' + r.type + '</span></td><td><b>' + r.title + '</b></td><td class="muted">' + r.from + '</td><td>' + (r.state === '已发布' ? '<span class="badge">已发布</span>' : '<span class="badge warn">待审核</span>') + '</td><td>' + (r.state === '待审核' ? '<button class="lk" data-act="review" data-id="' + i + '">通过发布</button>' : '<span class="fine">—</span>') + '</td></tr>').join('')
    + '</tbody></table></div>'
    + '</div>';
}
function nodeDrawer(id) {
  const n = NODES.find(x => x.id === id);
  openDrawer(n.label + ' · ' + n.m,
    '<div class="letter" style="box-shadow:none;margin-bottom:12px"><div class="letter-top"><span class="who">小鹭来信 · 示意文案</span></div><h4>' + n.title + '</h4><p>' + n.body + '</p><div class="tip">' + n.tip + '</div></div>'
    + '<div class="row"><div class="t"><b>触发时机</b></div><span class="m">' + n.when + '</span></div>'
    + '<div class="row"><div class="t"><b>数据依赖</b></div><span class="m">' + (n.data === '已具备' ? '培养方案 / 课表 / 待办（已有）' : '需教学平台或学院名单对接，先降级呈现') + '</span></div>'
    + '<div class="row"><div class="t"><b>频控</b></div><span class="m">每日 ≤ 1 条，可推迟、可关闭</span></div>'
    + '<div class="row"><div class="t"><b>落地动作</b></div><span class="m">' + n.act + ' → ' + PAGES[n.target].title + '</span></div>');
}

/* ---------- 首次进入 ---------- */
let wizStep = 0, wizJob = CURRENT_JOB_DEFAULT, wizAva = 'pine';
function renderWizard() {
  const w = $('#wizard');
  if (wizStep === 0) {
    w.innerHTML = '<div class="wizwin"><div class="steps"><i class="on"></i><i></i><i></i></div><h2>先设一个你自己的形象</h2><div class="sub">学伴小鹭的形象是固定的；这里设的是你。不采集人脸、不上传照片，只在你的账号里显示。</div>'
      + '<div class="avapick">' + AVATARS.map(a => '<button class="' + (wizAva === a.id ? 'on' : '') + '" style="background:' + a.color + '" data-act="wava" data-id="' + a.id + '">' + STU.name.slice(-1) + '<span class="nm">' + a.name + '</span></button>').join('') + '</div>'
      + '<div class="wizfoot"><button class="btn ghost" data-act="wskip">跳过</button><span class="sp"></span><button class="btn" data-act="wnext">下一步 · 看看专业能去哪</button></div></div>';
  } else if (wizStep === 1) {
    const top = JOBS.slice().sort((a, b) => recScore(b) - recScore(a));
    w.innerHTML = '<div class="wizwin"><div class="steps"><i class="on"></i><i class="on"></i><i></i></div><h2>按你的培养方案，推荐三个方向</h2><div class="sub">推荐度 ＝ 课程支撑分 × 学校本地权重，两个乘数都摊开给你看。权重未定稿，推荐度只作参考。点一个卡片选中。</div>'
      + '<div class="wizjobs">' + top.slice(0, 3).map(j => '<button class="wizjob' + (wizJob === j.id ? ' on' : '') + '" data-act="wjob" data-id="' + j.id + '"><span class="fit">' + recScore(j) + '</span><b>' + j.name + '</b><span class="m">' + j.area + ' · ' + j.salary + ' · ' + j.size + '</span><div class="calc">支撑分 ' + j.fit + ' × 权重 ' + j.weight.toFixed(2) + ' · 支撑课：' + j.support.join('、') + '</div></button>').join('') + '</div>'
      + '<p class="fine">还有试制与工艺、销售与客户、内容与传播三个方向（含跨行业），入学后随时可在岗位地图展开对比。</p>'
      + '<div class="wizfoot"><button class="btn ghost" data-act="wback">上一步</button><span class="sp"></span><button class="btn" data-act="wnext">确认方向 · 生成我的路径</button></div></div>';
  } else {
    const p = JOB_PATHS[wizJob], j = JOBS.find(x => x.id === wizJob);
    w.innerHTML = '<div class="wizwin"><div class="steps"><i class="on"></i><i class="on"></i><i class="on"></i></div><h2>你的三年路径，按这个方向排好了</h2><div class="sub">' + j.name + ' · ' + p.route + '。换方向随时可以，已写下的记录不会丢。</div>'
      + '<div class="wizpreview"><b>这条路径会给你：</b><ul><li>第 3 学期限选：' + p.fork3.join(' ＋ ') + '</li><li>第 4 学期方向课：' + p.s4add.map(x => x.name).join('、') + '</li><li>第 5 学期路线课：' + p.s5set.map(x => x.name).join('、') + '</li><li>证书 / 竞赛 / 实践三条支线，以及要补的 ' + p.gaps.length + ' 件事</li></ul></div>'
      + '<p class="fine">公共基础课、毕业实践不变；培养方案与学分以学校为准。</p>'
      + '<div class="wizfoot"><button class="btn ghost" data-act="wback">上一步</button><span class="sp"></span><button class="btn gold" data-act="wdone">进入我的一鹭同行</button></div></div>';
  }
}
function startWizard() { wizStep = 0; wizJob = S.job; wizAva = S.avatar; $('#wizard').classList.add('show'); renderWizard(); }
function finishWizard() {
  S.avatar = wizAva; S.job = wizJob; S.wizard = true; save();
  $('#wizard').classList.remove('show'); syncTop(); go('path');
  toast('路径已按「' + JOBS.find(j => j.id === wizJob).name + '」重排');
  setTimeout(() => showLetter(true), 900);
}

/* ---------- 学伴来信 ---------- */
function showLetter(force) {
  const n = NODES.find(x => x.state === 'now');
  if (!force && S.letterLater) return;
  $('#letterTitle').textContent = n.title; $('#letterBody').textContent = n.body; $('#letterTip').textContent = n.tip;
  $('#letterAct').textContent = n.act; $('#letterAct').dataset.target = n.target;
  $('#letterMask').classList.add('show');
}

/* ---------- 换岗位 ---------- */
function openJobModal() {
  const list = JOBS.slice().sort((a, b) => recScore(b) - recScore(a));
  $('#jobList').innerHTML = list.map(j => '<button class="jobopt' + (j.id === S.job ? ' cur' : '') + '" data-act="setJob" data-id="' + j.id + '"><div class="t"><b>' + j.name + (j.id === S.job ? '（当前）' : '') + '</b><span class="m">' + JOB_PATHS[j.id].route + ' · ' + j.area + ' · ' + j.salary + '</span></div><span class="fit">' + recScore(j) + '</span></button>').join('');
  $('#jobMask').classList.add('show');
}

/* ---------- 顶栏 ---------- */
function syncTop() {
  if (cur === 'mentor') {
    $('#topAva').textContent = '陈'; $('#topAva').style.background = '#3d6b75';
    $('#topName').textContent = '陈静'; $('#topMajor').textContent = '就业指导教师 · 智能制造学院';
    $('#topMap').textContent = '学生端视角'; $('#topJob').textContent = '教务管理概览';
  } else if (cur === 'admin') {
    $('#topAva').textContent = '教'; $('#topAva').style.background = '#9c3d33';
    $('#topName').textContent = '教务处'; $('#topMajor').textContent = '教学管理 · 内容与节点审核';
    $('#topMap').textContent = '学生端视角'; $('#topJob').textContent = '就业指导教师';
  } else {
    const a = avatar();
    $('#topAva').textContent = S.nick.slice(-1); $('#topAva').style.background = a.color;
    $('#topName').textContent = S.nick; $('#topMajor').textContent = STU.major + ' · 2026 级';
    $('#topMap').textContent = '三年路径'; $('#topJob').textContent = '岗位地图';
  }
}

/* ---------- 事件 ---------- */
const BUILD = { today: buildToday, path: buildPath, career: buildCareer, archive: buildArchive, chat: buildChat, mentor: buildMentor, admin: buildAdmin };
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]'); if (!el) return;
  const act = el.dataset.act, id = el.dataset.id;
  if (act === 'nav') { closeDrawer(); go(id); }
  else if (act === 'sem') semDrawer(id);
  else if (act === 'cond') condDrawer(id);
  else if (act === 'todo') { S.checked[id] = !S.checked[id]; save(); go('today'); }
  else if (act === 'feed') { S.feedTab = id; save(); go('today'); }
  else if (act === 'filter') { S.filter = id; save(); go('career'); }
  else if (act === 'city') { S.city = S.city === id ? null : id; save(); go('career'); }
  else if (act === 'jobModal') openJobModal();
  else if (act === 'setJob') { S.job = id; save(); $('#jobMask').classList.remove('show'); toast('已切换到「' + JOBS.find(j => j.id === id).name + '」，路径与支线已重排'); go(cur === 'chat' ? 'path' : cur); }
  else if (act === 'addRec') {
    const t = $('#recTitle').value.trim(), x = $('#recText').value.trim();
    if (!t || !x) { toast('标题和内容都写一点，才是一条记录'); return; }
    S.records.unshift({ id: 'r' + Date.now(), title: t, date: '11-30', type: $('#recType').value, text: x }); save(); go('archive'); toast('已记进成长档案');
  }
  else if (act === 'delRec') { S.records = S.records.filter(r => r.id !== id); save(); go('archive'); toast('记录已删除'); }
  else if (act === 'delMem') { S.memory = S.memory.filter(m => m.id !== id); save(); go('chat'); }
  else if (act === 'chip') { const it = CHAT_INTENTS.find(i => i.key === id); chatAnswer(it.chip); }
  else if (act === 'send') { const inp = $('#chatInput'); const v = inp.value.trim(); if (v) { inp.value = ''; chatAnswer(v); } }
  else if (act === 'askGo') { const v = $('#askInput').value.trim(); go('chat'); if (v) setTimeout(() => chatAnswer(v), 350); }
  else if (act === 'student') studentDrawer(id);
  else if (act === 'fbSend') {
    const v = $('#fbText').value.trim(); if (!v) { toast('写一句再发送'); return; }
    const st = TEACHER_STUDENTS.find(s => s.sid === id);
    S.feedback.push({ sid: id, date: '11-30', text: v });
    S.memory.push({ id: 'm' + Date.now(), text: v, from: '教师反馈', time: '11-30' }); save();
    studentDrawer(id); toast('反馈已发送给 ' + st.name + '，进入其学伴记忆');
  }
  else if (act === 'review') { REVIEW_ITEMS[+id].state = '已发布'; go('admin'); toast('已通过审核并发布'); }
  else if (act === 'node') nodeDrawer(id);
  else if (act === 'nodeGo') { const n = NODES.find(x => x.id === id); go(n.target); }
  else if (act === 'letterLater') { S.letterLater = true; save(); $('#letterMask').classList.remove('show'); toast('好，今晚不再提醒'); }
  else if (act === 'wava') { wizAva = id; renderWizard(); }
  else if (act === 'wjob') { wizJob = id; renderWizard(); }
  else if (act === 'wskip') { wizStep = 1; renderWizard(); }
  else if (act === 'wnext') { wizStep++; renderWizard(); }
  else if (act === 'wback') { wizStep--; renderWizard(); }
  else if (act === 'wdone') finishWizard();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.id === 'chatInput') { const v = e.target.value.trim(); if (v) { e.target.value = ''; chatAnswer(v); } }
  if (e.key === 'Enter' && e.target.id === 'askInput') { const v = e.target.value.trim(); go('chat'); if (v) setTimeout(() => chatAnswer(v), 350); }
  if (e.key === 'Escape') { closeDrawer(); $('#letterMask').classList.remove('show'); $('#jobMask').classList.remove('show'); }
});
$('#drawerClose').addEventListener('click', closeDrawer);
$('#drawerMask').addEventListener('click', closeDrawer);
$('#letterClose').addEventListener('click', () => $('#letterMask').classList.remove('show'));
$('#letterAct').addEventListener('click', e => { $('#letterMask').classList.remove('show'); go(e.target.dataset.target || 'today'); });
$('#letterLater').addEventListener('click', () => { S.letterLater = true; save(); $('#letterMask').classList.remove('show'); });
$('#jobClose').addEventListener('click', () => $('#jobMask').classList.remove('show'));
$('#jobMask').addEventListener('click', e => { if (e.target === $('#jobMask')) $('#jobMask').classList.remove('show'); });
$('#topMap').addEventListener('click', () => go(cur === 'mentor' || cur === 'admin' ? 'today' : 'path'));
$('#topJob').addEventListener('click', () => go(cur === 'mentor' ? 'admin' : cur === 'admin' ? 'mentor' : 'career'));
$('#btnReplay').addEventListener('click', startWizard);
$$('.side .nav').forEach(b => b.addEventListener('click', () => go(b.dataset.page)));

/* ---------- 启动 ---------- */
syncTop();
if (!S.wizard) startWizard(); else { go('today'); if (!S.letterLater) setTimeout(() => showLetter(false), 700); }
})();