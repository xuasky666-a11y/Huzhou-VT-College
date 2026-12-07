/* 湖职·一鹭同行 PC 汇报优化版 v2 — 页面：岗位 / 档案 / 学伴 / 学校端 */
'use strict';
const STU_COLORS = ['#c6dbe2', '#cfe0c6', '#efe0c2', '#e6cfc6', '#bcd6cf', '#d8c9b8'];
const riskChip = r => r === '高' ? 'chip-clay' : r === '中' ? 'chip-gold' : 'chip-g';

/* ---------- 岗位地图 ---------- */
function allJobs() { return JOBS.concat(JOB_LIB_EXTRA, typeof JOB_LIB_V25 !== 'undefined' ? JOB_LIB_V25 : []); }
function filteredJobs() {
  return allJobs().filter(j => (S.filter === 'all' || j.tag === S.filter) && (!S.city || j.city === S.city));
}
/* v53：恢复岗位详情抽屉 —— v42 删死代码时误删，d2d career 卡片点击（cmjob）仍在调用。
   库内岗位无 JOB_PATHS 时降级为「仅浏览」，JOB_DUTY 缺失时给兜底文案。 */
function jobDrawer(id) {
  const j = allJobs().find(x => x.id === id); if (!j) return;
  const canSet = JOBS.some(x => x.id === id), isCur = S.job === id;
  const p = JOB_PATHS[id];
  const fitW = Math.round(j.fit), wt = j.weight;
  openDrawer({ icon: 'briefcase', tone: isCur ? 'gold' : '', title: j.name, sub: j.company + ' · ' + j.area,
    body: '<div class="jd-sal"><b>' + j.salary + '</b><span>月薪 · 演示口径</span></div>' +
      '<div class="jd-meta"><span class="chip">' + IC('users') + j.size + '</span><span class="chip">' + IC('clock') + j.exp + '</span><span class="chip ' + (j.tag === '专业相关' ? 'chip-g' : j.tag === '环太湖' ? 'chip-lake' : 'chip-gold') + '">' + j.tag + '</span></div>' +
      '<h4 class="jd-h">这个岗位每天做什么</h4><p class="jd-duty">' + (JOB_DUTY[id] || '岗位日常描述待企业确认后补充。') + '</p>' +
      '<h4 class="jd-h">支撑课程</h4><div class="jd-sup">' + j.support.map(s => '<span class="chip chip-g">' + IC('book') + s + '</span>').join('') + '</div>' +
      '<h4 class="jd-h">推荐度怎么算</h4><div class="jd-calc"><div class="row"><span>课程匹配</span><span class="bar"><i style="width:' + fitW + '%"></i></span><b>' + fitW + '</b></div><div class="row"><span>方向权重</span><span class="bar"><i style="width:' + (wt / 1.3 * 100) + '%;background:var(--gold)"></i></span><b>×' + wt.toFixed(2) + '</b></div><div class="total">推荐度 <b>' + score(j) + '</b><span>＝ 匹配 × 权重 · 权重未定稿</span></div></div>' +
      (p ? '<h4 class="jd-h">选它之后要补</h4>' + p.gaps.map(g => '<div class="condrow"><b>' + g + '</b></div>').join('') : '<p class="muted" style="margin-top:12px">该岗位仅浏览，不设目标路径。</p>'),
    foot: isCur ? '<button class="btn btn-o" data-dclose>关闭</button><span class="chip chip-gold" style="align-self:center">' + IC('check') + '当前目标</span>' : canSet ? '<button class="btn btn-o" data-dclose>关闭</button><button class="btn btn-p" data-setjob="' + id + '">' + IC('target') + '设为目标</button>' : '<button class="btn btn-o" data-dclose>关闭</button>' });
}
/* v21：地图拖拽平移 + 滚轮缩放（指针捕获 / 点击与拖拽区分 / 边界钳制 / 视图状态跨重绘保留） */

/* ---------- 成长档案 · 学生档案袋（参考教师档案袋：身份栏 + 维度球 + 维度卡） ---------- */
function semDetail(id) {
  const s = SEMESTERS.find(x => x.id === id), p = jp();
  const names = s.courses.map(c => c.name);
  const rel = RESOURCES.filter(r => r.courses.some(c => names.indexOf(c) >= 0));
  openDrawer({ icon: 'book', title: '第' + id + '学期 · ' + s.title, sub: s.summary,
    body: (s.fork ? '<div class="wz-note" style="margin-bottom:14px">' + IC('swap') + s.fork + '。按当前方向建议：' + (id === 3 ? p.fork3.join(' ＋ ') : p.route) + '。</div>' : '') +
      '<table class="sem-table"><thead><tr><th>课程</th><th>类别</th><th>学分 / 学时</th><th>状态</th></tr></thead><tbody>' +
      s.courses.map(c => '<tr><td><b>' + c.name + '</b></td><td>' + c.cat + '</td><td>' + c.credits + ' / ' + c.hours + '</td><td><span class="chip ' + (c.state === '在修' ? 'chip-g' : 'chip-mist') + '">' + c.state + '</span></td></tr>').join('') + '</tbody></table>' +
      '<div class="wz-note" style="margin-top:14px">' + IC('target') + '本学期重点（' + p.route + '）：' + p.focus[id] + '</div>' +
      '<h4 class="jd-h">这学期能用的资源</h4>' +
      (rel.length ? '<div class="jd-sup">' + rel.map(r => '<button class="chip ' + kindChip(r.kind) + '" data-res="' + r.id + '">' + IC(r.icon) + r.name + '</button>').join('') + '</div>' : '<p class="muted">本学期课程暂未挂接资源，可在资源中心按课程名检索。</p>') +
      '<button class="btn btn-o btn-sm" data-gores style="margin-top:12px">' + IC('library') + '去资源中心</button>' });
}

/* ---------- 资源中心 ---------- */
function kindChip(k) { return k === '图书资源' ? 'chip-gold' : k === '课程资源' ? 'chip-g' : k === 'AI工具' ? 'chip-lake' : k === '小程序' ? 'chip-mist' : 'chip-serv'; }
function resMatch(r) {
  if ((S.resIgnore || []).indexOf(r.id) >= 0) return false;
  if (S.resKind !== 'all' && r.kind !== S.resKind) return false;
  const q = (S.resQ || '').trim();
  if (!q) return true;
  return (r.name + r.provider + r.desc + r.use).indexOf(q) >= 0 || r.courses.some(c => c.indexOf(q) >= 0);
}
/* v21：封面源优先查单文件内联映射（__D2D_ASSETS），服务态回退相对路径 */
function resCover(id) { return (window.__D2D_ASSETS && window.__D2D_ASSETS['res-' + id]) || ('assets/d2d/res-' + id + '.webp'); }
/* v35c：设计稿线性图标同口径取源（动态拼接名须先查内联映射） */
function d2dAsset(n) { return (window.__D2D_ASSETS && window.__D2D_ASSETS[n]) || ('assets/d2d/' + n + '.png'); }
function resCard(r) {
  const fav = S.favRes.indexOf(r.id) >= 0;
  /* v35c：照 Figma 58:19092 卡片 —— 60 图标 tile + 18 题/14 提供方 + 20 星标 + 14 描述 + 12 奶油标签 + 分隔线 + 15 链接/忽略/去使用 */
  const tags = '<span class="chip">' + r.kind + '</span>' +
    '<span class="chip"><img class="ck-ic" src="' + d2dAsset('res-chip-use12') + '" alt="">' + r.use + '</span>' +
    r.courses.slice(0, 2).map(c => '<span class="chip"><img class="ck-ic" src="' + d2dAsset('res-chip-book12') + '" alt="">' + c + '</span>').join('');
  return '<div class="res-card" data-res="' + r.id + '">' +
    '<div class="rc-body">' +
    '<div class="rc-top"><span class="rc-ic"><img src="' + resCover(r.id) + '" alt="" loading="lazy"></span>' +
    '<div class="rc-t"><b>' + r.name + '</b><span>' + r.provider + '</span></div>' +
    '<button class="fav' + (fav ? ' on' : '') + '" data-favres="' + r.id + '" title="' + (fav ? '取消收藏' : '收藏') + '"><img class="f-off" src="' + d2dAsset('res-fav-off') + '" alt=""><img class="f-on" src="' + d2dAsset('res-fav-on') + '" alt=""></button></div>' +
    '<p>' + r.desc + '</p>' +
    '<div class="rc-m">' + tags + '</div>' +
    '</div>' +
    '<div class="rc-rule"></div>' +
    '<div class="rc-f"><span class="url"><img src="' + d2dAsset('res-link16') + '" alt="">' + r.url.replace('https://', '') + '</span>' +
    '<span class="rc-acts"><button class="btn btn-o" data-resignore="' + r.id + '">忽略</button>' +
    '<button class="btn btn-use" data-resuse="' + r.id + '">去使用<img src="' + d2dAsset('arrow10-green') + '" alt=""></button></span></div></div>';
}
function buildRes() {
  /* v43：计数口径统一为本地真实数据 —— 胶囊按 RESOURCES.kind 实计（补全校园服务），
     统计卡同口径（资源入口/类别/挂接课程/我的使用），不再混入平台级「128 万」外部体量 */
  const kindN = k => RESOURCES.filter(r => r.kind === k).length;
  const pills = [['all', '全部', String(RESOURCES.length)]].concat(RES_KINDS.map(k => [k, k, String(kindN(k))]));
  const filters = pills.map(k => '<button data-reskind="' + k[0] + '" class="' + (S.resKind === k[0] ? 'on' : '') + '">' + k[1] + ' ' + k[2] + '</button>').join('');
  const courseN = Object.keys(RESOURCES.reduce((m, r) => { r.courses.forEach(c => { m[c] = 1; }); return m; }, {})).length;
  const stats = '<div class="res-stats"><div><b>' + RESOURCES.length + '</b><span>资源入口</span></div><div><b>' + RES_KINDS.length + '</b><span>资源类别</span></div><div><b>' + courseN + '</b><span>挂接课程</span></div><div><b id="resUseStat">' + S.resUse.length + '次</b><span>我的使用记录</span></div></div>';
  const head = '<div class="panel res-head"><div class="res-headrow"><div class="res-headleft">' +
    '<div class="phead res-title"><h3>学习与资源工具</h3></div>' +
    '<div class="res-filterrow"><div class="filters res-kinds">' + filters + '</div>' +
    '<div class="res-search"><img class="rs-ic" src="' + d2dAsset('res-search18') + '" alt=""><input id="resSearch" placeholder="输入搜索内容" value="' + esc(S.resQ) + '"><button class="rc-x" id="resClear" data-resclear title="清空筛选">' + IC('x') + '</button></div>' +
    '</div></div>' + stats + '</div>' +
    '<div class="res-grid" id="resGrid"></div></div>';
  const mine = '<div class="panel"><div class="phead res-subhead"><h3>我的收藏与足迹</h3><span class="more" id="resFavCount">' + S.favRes.length + ' 收藏 · ' + S.resUse.length + ' 次使用</span></div>' +
    '<div id="resRecent">' + resUseRows(3) + '</div></div>';
  const tabs = '<div class="res-tabs"><button data-feed="news" class="' + (S.feed === 'news' ? 'on' : '') + '">产业资讯</button><button data-feed="acts" class="' + (S.feed === 'acts' ? 'on' : '') + '">校园活动</button></div>';
  const items = (S.feed === 'news' ? NEWS : ACTIVITIES).slice(0, 3).map(f =>
    '<div class="feed-item"><div class="fi-b"><div class="fi-l"><span class="chip chip-feed">' + f.tag + '</span><b>' + f.title + '</b></div>' +
    '<div class="fm"><span><img src="' + d2dAsset('feed-unit') + '" alt="">' + f.source + '</span><span><img src="' + d2dAsset('feed-time') + '" alt="">' + f.date + '</span></div></div>' +
    '<img class="fi-chev" src="' + d2dAsset('res-feed-arrow12') + '" alt=""></div>').join('');
  const feed = '<div class="panel"><div class="phead res-subhead res-switchhead"><h3>产业资讯与校园活动</h3>' + tabs + '</div><div class="res-feedlist">' + items + '</div></div>';
  setTimeout(renderResGrid, 0);
  return head + '<div class="grid res-bottom">' + mine + feed + '</div>';
}
/* v35c：足迹行照稿 —— 40 色 tile + 16 线性 icon + 16/14 文案 + 再用一次描边钮 */
function resUseRows(n) {
  if (!S.resUse.length) return '<div class="empty">' + IC('library') + '还没有使用记录，点任意资源的「去使用」开始</div>';
  return S.resUse.slice(0, n).map(u => {
    const r = resById(u.id); if (!r) return '';
    const book = r.kind === '图书资源';
    return '<div class="use-row"><span class="ur-ic' + (book ? ' gold' : '') + '"><img src="' + d2dAsset(book ? 'res-row-book16' : 'res-row-play16') + '" alt=""></span>' +
      '<div class="ur-b"><b>' + r.name + '</b><span>' + r.provider + ' · ' + r.use + '</span></div>' +
      '<button class="btn btn-again" data-resuse="' + r.id + '"><img src="' + d2dAsset('res-again15') + '" alt="">再用一次</button></div>';
  }).join('');
}
function renderResGrid() {
  const grid = $('#resGrid'); if (!grid) return;
  const list = RESOURCES.filter(resMatch);
  const plain = S.resKind === 'all' && !(S.resQ || '').trim();
  const show = plain ? list.slice(0, 6) : list;
  grid.innerHTML = show.length ? show.map(resCard).join('') : '<div class="empty" style="grid-column:1/-1">' + IC('search') + '没有匹配的资源，换个关键词或类别试试</div>';
  const inp = $('#resSearch'); if (inp && inp.value !== S.resQ) inp.value = S.resQ;
  const x = $('#resClear'); if (x) x.style.display = S.resQ ? 'grid' : 'none';
  $$('[data-reskind]').forEach(b => b.classList.toggle('on', b.dataset.reskind === S.resKind));
}

function resDrawer(id) {
  const r = resById(id); if (!r) return;
  const fav = S.favRes.indexOf(id) >= 0;
  const kin = RESOURCES.filter(x => x.kind === r.kind && x.id !== id).slice(0, 3);
  openDrawer({ icon: r.icon, tone: r.kind === '图书资源' ? 'gold' : r.kind === 'AI工具' ? 'lake' : '', title: r.name, sub: r.provider + ' · ' + r.kind,
    body: '<div class="jd-meta"><span class="chip ' + kindChip(r.kind) + '">' + r.kind + '</span><span class="chip">' + IC('target') + r.use + '</span></div>' +
      '<h4 class="jd-h">这个入口能做什么</h4><p class="jd-duty">' + r.desc + '</p>' +
      (r.courses.length ? '<h4 class="jd-h">挂接课程</h4><div class="jd-sup">' + r.courses.map(c => '<span class="chip chip-g">' + IC('book') + c + '</span>').join('') + '</div>' : '<p class="muted" style="margin-top:12px">通用工具，不限课程。</p>') +
      '<h4 class="jd-h">官方地址</h4><p class="res-url">' + r.url + '</p>' +
      (kin.length ? '<h4 class="jd-h">同类入口</h4><div class="jd-sup">' + kin.map(x => '<button class="chip ' + kindChip(x.kind) + '" data-res="' + x.id + '">' + IC(x.icon) + x.name + '</button>').join('') + '</div>' : '') +
      '<div class="wz-note" style="margin-top:14px">' + IC('info') + '<span>「去使用」在新标签打开该平台，并把这次使用记入你的资源足迹。制度性问题（成绩、学分、认定）仍以教务与培养方案口径为准，AI 工具只帮你整理思路。</span></div>',
    foot: '<button class="btn btn-o" data-dclose>关闭</button><button class="btn btn-o" data-favres="' + id + '">' + IC('star') + (fav ? '已收藏' : '收藏') + '</button><button class="btn btn-p" data-resuse="' + id + '">' + IC('ext') + '去使用</button>' });
}
function recordUse(id) {
  const r = resById(id); if (!r) return;
  S.resUse = [{ id: id, t: '11-30' }].concat(S.resUse.filter(u => u.id !== id)).slice(0, 12);
  save(); refreshResBits();
  window.open(r.url, '_blank', 'noopener');
  toast('已打开 ' + r.name + ' · 使用记入资源足迹', 'ext');
}
function refreshResBits() {
  const uc = $('#useCount'); if (uc) uc.innerHTML = S.resUse.length + '<i>分</i>';
  const rr = $('#resRecent'); if (rr) rr.innerHTML = resUseRows(3);
  const st = $('#resUseStat'); if (st) st.textContent = S.resUse.length + '次';
  const fc = $('#resFavCount'); if (fc) fc.innerHTML = S.favRes.length + ' 收藏 · ' + S.resUse.length + ' 次使用';
}

/* ---------- 小鹭学伴 · AI 工作台 ---------- */

/* v8 · 学伴舞台技能卡（对齐 Figma 15:9893） */

/* ---------- 学校端 · 就业指导教师 ---------- */
function buildMwork() {
  const chosen = TEACHER_STUDENTS.filter(s => s.job).length;
  const pending = TEACHER_STUDENTS.filter(s => s.pending !== '—').length;
  const high = TEACHER_STUDENTS.filter(s => s.risk === '高').length;
  const kpis = '<div class="kpis"><div class="kpi"><div class="kl">' + IC('users') + '跟进学生</div><b>6</b><span>新能源 2601 试点班</span></div><div class="kpi gold"><div class="kl">' + IC('target') + '方向已选</div><b>' + chosen + '</b><span>2 人未探索</span></div><div class="kpi lake"><div class="kl">' + IC('clipboard') + '待补齐</div><b>' + pending + '</b><span>证书 / 实践 / 面谈</span></div><div class="kpi clay"><div class="kl">' + IC('shield') + '高风险</div><b>' + high + '</b><span>赵小满 · 12 周未探索</span></div></div>';
  const tasks = TEACHER_STUDENTS.filter(s => s.pending !== '—').map((s, i) =>
    '<div class="task-row"><span class="stu-ava" style="background:' + STU_COLORS[i % 6] + '">' + s.name[0] + '</span><div class="tb"><b>' + s.name + '</b><span>' + s.pending + '</span></div><span class="chip ' + riskChip(s.risk) + '">风险 ' + s.risk + '</span><div class="acts"><button class="btn btn-o btn-sm" data-student="' + s.sid + '">' + IC('eye') + '摘要</button><button class="btn btn-p btn-sm" data-fb="' + s.sid + '">' + IC('mail') + '发反馈</button></div></div>').join('');
  const taskPanel = '<div class="panel"><div class="phead"><h3>指导任务</h3><span class="rule"></span><span class="more">' + pending + ' 项待处理</span></div>' + tasks + '</div>';
  const fb = S.feedback.length ? S.feedback.map(f => '<div class="rec-item"><div class="rd"><b>30</b><span>11 月</span></div><div class="rb"><b>给 ' + f.name + ' 的反馈</b><p>' + esc(f.text) + '</p></div></div>').join('') : '<div class="empty">' + IC('mail') + '还没有发送过反馈</div>';
  const fbPanel = '<div class="panel"><div class="phead"><h3>最近反馈</h3><span class="rule"></span><span class="more">学生端学伴记忆可见</span></div>' + fb + '</div>';
  const week = [['周一', '约谈周文博 · 先聊兴趣再谈方向', 'chip-gold'], ['周三', '复核沈嘉禾 · 实践节点认定材料', 'chip-g'], ['周五', '与学院确认证书名录 · 低压电工 / 装配钳工', 'chip-lake']];
  const weekPanel = '<div class="panel"><div class="phead"><h3>本周指导节律</h3><span class="rule"></span><span class="more">试点班样例安排</span></div>' + week.map(w => '<div class="week-row"><b>' + w[0] + '</b><span>' + w[1] + '</span><span class="chip ' + w[2] + '">计划</span></div>').join('') + '<p class="muted" style="margin-top:10px">每次面谈后发一条反馈，学生端学伴记忆只读可见。</p></div>';
  return kpis + '<div class="school-grid">' + taskPanel + '<div style="display:grid;gap:16px;align-content:start">' + fbPanel + weekPanel + '</div></div>';
}
function buildMstu() {
  const rows = TEACHER_STUDENTS.map((s, i) => {
    const j = s.job ? JOBS.find(x => x.id === s.job) : null;
    return '<tr><td><div class="stu-cell"><span class="stu-ava" style="background:' + STU_COLORS[i % 6] + '">' + s.name[0] + '</span><div><b>' + s.name + '</b><span>' + s.sid + '</span></div></div></td><td>' + (j ? j.name : '<span class="chip chip-mist">未设定</span>') + '</td><td>' + s.credits + '</td><td><span class="chip ' + (s.job ? 'chip-g' : 'chip-mist') + '">' + s.state + '</span></td><td>' + s.pending + '</td><td>' + s.active + '</td><td><span class="chip ' + riskChip(s.risk) + '">' + s.risk + '</span></td><td><button class="btn btn-o btn-sm" data-student="' + s.sid + '">' + IC('eye') + '摘要</button></td></tr>';
  }).join('');
  const cat = s => /证书/.test(s.pending) ? '证书准备' : /约谈/.test(s.pending) ? '方向约谈' : /实践/.test(s.pending) ? '实践认定' : /跨行业/.test(s.pending) ? '跨行业确认' : null;
  const sums = [['证书准备', '#b07a34'], ['方向约谈', '#166349'], ['实践认定', '#3d6b75'], ['跨行业确认', '#9c3d33']].map(g => ({ name: g[0], color: g[1], n: TEACHER_STUDENTS.filter(s => cat(s) === g[0]).length }));
  const smax = Math.max.apply(null, sums.map(g => g.n));
  const sumPanel = '<div class="panel"><div class="phead"><h3>补齐项汇总</h3><span class="rule"></span><span class="more">按待办类型归集 · 5 项</span></div>' +
    sums.map(g => '<div class="dist-row"><span class="dn">' + g.name + '</span><span class="db"><i style="width:' + (g.n / smax * 100) + '%;background:' + g.color + '"></i></span><span class="dv">' + g.n + '</span></div>').join('') +
    '<p class="muted" style="margin-top:12px">口径：仅统计跟进的 6 人；「—」表示当前无待补齐项。</p></div>';
  const act = '<div class="panel"><div class="phead"><h3>风险与活跃</h3><span class="rule"></span></div><div class="engage-grid">' +
    [['1', '高风险', '赵小满 · 12 周未探索'], ['2', '中风险', '周文博 / 李慕白'], ['2', '今天活跃', '林知远 / 沈嘉禾'], ['1', '8 天未活跃', '赵小满 · 建议约谈']].map(e => '<div class="eg"><b>' + e[0] + '</b><span>' + e[1] + '</span><small>' + e[2] + '</small></div>').join('') + '</div></div>';
  return '<div class="panel"><div class="phead"><h3>我的学生</h3><span class="rule"></span><span class="more">新能源 2601 · 6 人 · 点击摘要看补齐项</span></div><table class="stu-table"><thead><tr><th>学生</th><th>目标方向</th><th>学分</th><th>状态</th><th>待办</th><th>活跃</th><th>风险</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
    '<div class="grid" style="grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);margin-top:16px">' + sumPanel + act + '</div>';
}
function studentDrawer(sid) {
  const s = TEACHER_STUDENTS.find(x => x.sid === sid);
  const j = s.job ? JOBS.find(x => x.id === s.job) : null;
  const p = s.job ? JOB_PATHS[s.job] : null;
  const fbs = S.feedback.filter(f => f.to === sid);
  openDrawer({ icon: 'idcard', title: s.name + ' · 学生摘要', sub: s.sid + ' · ' + STU.cls,
    body: '<div class="stat-row"><div class="st"><b style="font-size:16px;line-height:2">' + (j ? '已选定' : '未设定') + '</b><span>目标方向</span></div><div class="st"><b>' + s.credits.split(' ')[0] + '</b><span>已修学分</span></div><div class="st"><b style="color:' + (s.risk === '高' ? 'var(--clay)' : s.risk === '中' ? 'var(--gold2)' : 'var(--pine)') + '">' + s.risk + '</b><span>风险</span></div></div>' +
      '<p style="font-size:13px;margin:12px 0">' + (j ? '目标：<b>' + j.name + '</b>（' + p.route + '）。' : '尚未设定目标方向，建议约谈。') + '</p>' +
      (p ? '<h4 style="font-size:12.5px;color:var(--pine);margin-bottom:8px">补齐项</h4>' + p.gaps.map(g => '<div class="condrow"><b>' + g + '</b></div>').join('') : '') +
      '<h4 style="font-size:12.5px;color:var(--pine);margin:16px 0 8px">指导记录</h4>' +
      (fbs.length ? fbs.map(f => '<div class="mem-item"><p>' + esc(f.text) + '</p><time>' + f.time + '</time></div>').join('') : '<p class="muted">暂无指导记录</p>'),
    foot: '<button class="btn btn-p" data-fb="' + sid + '">' + IC('mail') + '发反馈</button>' });
}
function feedbackDrawer(sid) {
  const s = TEACHER_STUDENTS.find(x => x.sid === sid);
  openDrawer({ icon: 'mail', tone: 'gold', title: '给 ' + s.name + ' 发反馈', sub: '发送后进入学生端学伴记忆（只读）',
    body: '<div class="rec-form"><textarea id="fbText" placeholder="具体、可执行，如：期末先把电工实验报告补齐，证书清单我们下周面谈。" style="min-height:110px"></textarea></div><p class="muted">反馈会出现在学生「小鹭学伴 · 教师反馈」分组，学生只读、不可删改。请说具体卡点与下一步，不说空泛鼓励。</p>',
    foot: '<button class="btn btn-o" data-dclose>取消</button><button class="btn btn-p" data-fbsend="' + sid + '">' + IC('send') + '发送</button>' });
}

/* ---------- 学校端 · 教务管理 ---------- */
function buildAover() {
  const pending = S.reviews.filter(r => r.state === '待审核').length;
  const kpis = '<div class="kpis"><div class="kpi"><div class="kl">' + IC('users') + '年级人数</div><b>186</b><span>2026 级新能源</span></div><div class="kpi gold"><div class="kl">' + IC('target') + '已探索方向</div><b>121</b><span>65 人未设定</span></div><div class="kpi lake"><div class="kl">' + IC('route') + '方向路线</div><b>6</b><span>条培养路线</span></div><div class="kpi clay"><div class="kl">' + IC('shield') + '待审核内容</div><b>' + pending + '</b><span>岗位 / 资讯 / 活动</span></div></div>';
  const max = Math.max.apply(null, COHORT.dist.map(d => d.n));
  const dist = '<div class="panel"><div class="phead"><h3>方向分布</h3><span class="rule"></span><span class="more">已设目标的 121 人</span></div>' +
    COHORT.dist.map(d => '<div class="dist-row"><span class="dn">' + d.route + '</span><span class="db"><i style="width:' + (d.n / max * 100) + '%;background:' + d.color + '"></i></span><span class="dv">' + d.n + '</span></div>').join('') +
    '<p class="muted" style="margin-top:12px">口径：已设目标岗位的 121 人按路线归集，未设定方向的 65 人不计入。质量与检测、总装与装调两条路线合计 62 人，占已探索学生的 51%，与湖州本地产业结构一致。</p></div>';
  const risks = '<div class="panel"><div class="phead"><h3>风险预警</h3><span class="rule"></span></div>' +
    COHORT.risks.map(r => '<div class="risk-row"><span class="chip ' + riskChip(r.level) + '">' + r.level + '</span><div class="rb"><b>' + r.name + '</b><span>' + r.issue + '</span></div><button class="btn btn-o btn-sm" data-act-toast="已转给就业指导教师陈静跟进">转教师</button></div>').join('') + '</div>';
  const engage = '<div class="panel"><div class="phead"><h3>参与与转化</h3><span class="rule"></span></div><div class="engage-grid">' +
    COHORT.engage.map(e => '<div class="eg"><b>' + e.v + '</b><span>' + e.name + '</span><small>' + e.note + '</small></div>').join('') + '</div></div>';
  const struct = '<div class="panel"><div class="phead"><h3>培养方案学分结构</h3><span class="rule"></span><span class="more">148 学分 · 2632 学时</span></div><div class="cred-bar">' +
    PROGRAM.parts.map(pt => '<i style="width:' + (pt.value / PROGRAM.credits * 100) + '%;background:' + pt.color + '" title="' + pt.name + ' ' + pt.value + '"></i>').join('') + '</div><div class="cred-legend">' +
    PROGRAM.parts.map(pt => '<span><i style="background:' + pt.color + '"></i>' + pt.name + ' ' + pt.value + '</span>').join('') + '</div>' +
    '<p class="muted" style="margin-top:12px">实践学时 1638，占总学时 62%；SGAVE 模块 15 学分在第 5 学期路线分流后认定。结构口径与教务培养方案一致。</p></div>';
  return kpis + '<div class="school-grid"><div style="display:grid;gap:16px;align-content:start">' + dist + struct + '</div><div style="display:grid;gap:16px;align-content:start">' + risks + engage + '</div></div>';
}
function buildAnode() {
  const cards = NODES.map(n => {
    const st = n.state === 'done' ? '<span class="chip chip-g">已触发</span>' : n.state === 'now' ? '<span class="chip chip-gold">进行中</span>' : '<span class="chip chip-mist">未到期</span>';
    const dt = n.data === '已具备' ? '<span class="chip chip-lake">数据已具备</span>' : '<span class="chip chip-clay">数据待对接</span>';
    return '<button class="node-card' + (n.state === 'now' ? ' now' : '') + '" data-node="' + n.id + '"><div class="nm">' + IC('calendar') + n.m + '</div><b>' + n.label + '</b><div class="nw">' + n.when + '</div><div class="chips">' + st + dt + '</div></button>';
  }).join('');
  const rules = '<div class="panel"><div class="phead"><h3>频控与降级规则</h3><span class="rule"></span></div><div class="boundary"><ul><li>每日最多 1 条提醒，学生可推迟；推迟不补发、不叠加</li><li>一封信只讲一件事，落地动作直达对应页面</li><li>数据未对接的节点降级为课程提醒，不填 0、不猜测</li><li>成绩与认定类内容仅展示本人数据，不排名、不对比</li></ul></div></div>';
  const gaps = [['作业提交与正确率', '教学平台', '节律体检 / 期中补强'], ['错题知识点', '教学平台', '期中补强'], ['学期成绩', '教务系统', '成绩解读'], ['技能证书名录', '二级学院', '返乡实践'], ['第二课堂学分', '学工与团委', '毕业核对'], ['离校核对项', '教务 / 图书馆', '离校清单']];
  const dataPanel = '<div class="panel"><div class="phead"><h3>待对接数据清单</h3><span class="rule"></span><span class="more">' + gaps.length + ' 项 · 对接前节点降级呈现</span></div>' +
    gaps.map(g => '<div class="condrow"><b>' + g[0] + '</b><span class="chip chip-clay">待对接</span><span class="need">' + g[1] + ' · ' + g[2] + '</span></div>').join('') + '</div>';
  return '<div class="panel"><div class="phead"><h3>学年服务节点</h3><span class="rule"></span><span class="more">一期 12 个 · 一封信一件事 · 每日最多 1 条，可推迟</span></div><div class="node-grid">' + cards + '</div></div>' +
    '<div class="grid" style="grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);margin-top:16px">' + rules + dataPanel + '</div>';
}
function nodeDrawer(id) {
  const n = NODES.find(x => x.id === id);
  openDrawer({ icon: 'flag', tone: n.state === 'now' ? 'gold' : '', title: n.label, sub: n.m + ' · ' + n.when,
    body: '<div style="display:flex;gap:7px;margin-bottom:14px"><span class="chip ' + (n.state === 'done' ? 'chip-g' : n.state === 'now' ? 'chip-gold' : 'chip-mist') + '">' + (n.state === 'done' ? '已触发' : n.state === 'now' ? '进行中' : '未到期') + '</span><span class="chip ' + (n.data === '已具备' ? 'chip-lake' : 'chip-clay') + '">' + n.data + '</span></div>' +
      '<h4 style="font-size:12.5px;color:var(--pine);margin-bottom:6px">触发时机</h4><p style="font-size:13px;margin-bottom:14px">' + n.when + '</p>' +
      '<h4 style="font-size:12.5px;color:var(--pine);margin-bottom:6px">来信文案（学生端预览）</h4><div class="wz-note" style="margin-bottom:14px">' + IC('mail') + '<span><b>' + n.title + '</b><br>' + n.body + '</span></div>' +
      '<h4 style="font-size:12.5px;color:var(--pine);margin-bottom:6px">频控与落地</h4><p class="muted">' + n.tip + '</p><p class="muted" style="margin-top:8px">落地动作：' + n.act + ' → ' + (PAGES[n.target] ? PAGES[n.target].t : n.target) + '。每日最多 1 条提醒，学生可推迟。</p>',
    foot: '<button class="btn btn-g" data-nodepreview="' + n.id + '">' + IC('eye') + '预览来信</button>' });
}
function previewLetter(n) {
  openModal({ size: 'M', icon: 'mail', tone: 'gold', title: n.title, sub: '预览 · 学生端来信 · ' + n.label,
    body: '<p style="font-size:13.5px;line-height:1.8">' + n.body + '</p><p class="muted" style="margin-top:12px;padding-top:10px;border-top:1px dashed var(--line)">' + n.tip + '</p>',
    foot: '<button class="btn btn-o" data-mclose>关闭</button>' });
}
function buildAreview() {
  const rows = S.reviews.map((r, i) => '<tr><td><span class="chip ' + (r.type === '岗位' ? 'chip-gold' : r.type === '活动' ? 'chip-g' : 'chip-lake') + '">' + r.type + '</span></td><td><b>' + r.title + '</b></td><td>' + r.from + '</td><td><span class="chip ' + (r.state === '已发布' ? 'chip-g' : 'chip-gold') + '">' + r.state + '</span></td><td>' + (r.state === '待审核' ? '<button class="btn btn-p btn-sm" data-review="' + i + '">' + IC('check') + '发布</button>' : '<span class="muted">—</span>') + '</td></tr>').join('');
  const rules = '<div class="panel"><div class="phead"><h3>审核口径</h3><span class="rule"></span></div><div class="boundary"><ul><li>岗位：企业采集 ＋ 人工审核，薪资与规模注明口径后方可入库</li><li>资讯：注明来源与日期，不改编原文结论</li><li>活动：主办部门确认时间地点后方可发布</li><li>发布后进入学生端「资源中心 · 产业资讯与校园活动」；下架需教务复核</li></ul></div></div>';
  const cat = r => r.from === '企业采集' ? '企业采集' : /团委|学院|学工/.test(r.from) ? '校内部门' : '官方 / 媒体';
  const groups = [['企业采集', '#b07a34'], ['校内部门', '#166349'], ['官方 / 媒体', '#3d6b75']].map(g => ({ name: g[0], color: g[1], n: S.reviews.filter(r => cat(r) === g[0]).length }));
  const gmax = Math.max.apply(null, groups.map(g => g.n));
  const srcPanel = '<div class="panel"><div class="phead"><h3>来源分布</h3><span class="rule"></span><span class="more">在审 ＋ 已发布 ' + S.reviews.length + ' 条</span></div>' +
    groups.map(g => '<div class="dist-row"><span class="dn">' + g.name + '</span><span class="db"><i style="width:' + (g.n / gmax * 100) + '%;background:' + g.color + '"></i></span><span class="dv">' + g.n + '</span></div>').join('') +
    '<p class="muted" style="margin-top:12px">企业采集条目一律先审后发；官方与媒体资讯保留原文链接备查。</p></div>';
  return '<div class="panel"><div class="phead"><h3>内容审核</h3><span class="rule"></span><span class="more">' + S.reviews.filter(r => r.state === '待审核').length + ' 条待审核</span></div><table class="stu-table"><thead><tr><th>类型</th><th>标题</th><th>来源</th><th>状态</th><th>操作</th></tr></thead><tbody>' + rows + '</tbody></table><p class="muted" style="margin-top:12px">岗位入库需企业采集 ＋ 人工审核；资讯与活动注明来源后方可发布。发布后进入学生端「资源中心 · 产业资讯与校园活动」。</p></div>' +
    '<div class="grid" style="grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);margin-top:16px">' + rules + srcPanel + '</div>';
}

/* ---------- 页面级事件 ---------- */
/* v41：AI知识库二级页 —— 内容区设计稿留空（78:4946），旧层占位返回空串，实际框架由 D2D buildBody(kb) 渲染 */
function buildKb() { return ''; }
/* v35：旧版岗位地图（教师/教务视角）筛选/城市切换原地重绘，保留滚动与地图视图，不整页重建 */
window.pageClick = function (e) {
  const t = e.target; let el;
  const hit = sel => t.closest(sel);
  /* 学习工作台 · 本周方案 / 课程 / 资源 */
  if (hit('[data-gores]')) { closeDrawer(); return go('res'); }
  if (el = hit('[data-resuse]')) return recordUse(el.dataset.resuse);
  if (el = hit('[data-favres]')) {
    const id = el.dataset.favres, on = S.favRes.indexOf(id) >= 0;
    S.favRes = on ? S.favRes.filter(x => x !== id) : S.favRes.concat(id); save();
    toast(on ? '已取消收藏' : '已收藏：' + resById(id).name, 'star');
    const fb = document.querySelector('.drawer [data-favres="' + id + '"]');
    if (fb) fb.innerHTML = IC('star') + (on ? '收藏' : '已收藏');
    if (cur === 'res') { renderResGrid(); refreshResBits(); }
    return;
  }
  if (el = hit('[data-resignore]')) {
    const id = el.dataset.resignore;
    S.resIgnore = (S.resIgnore || []).concat(id); save();
    /* v35c：稿面头部无恢复槽 → 恢复入口收进 toast 动作（4.2s 可点） */
    toast('已忽略 ' + resById(id).name, 'info', { label: '恢复', attr: 'data-resrestoreone="' + id + '"' });
    return renderResGrid();
  }
  if (el = hit('[data-resrestoreone]')) { S.resIgnore = (S.resIgnore || []).filter(x => x !== el.dataset.resrestoreone); save(); toast('已恢复该资源', 'check'); return renderResGrid(); }
  if (hit('[data-resrestore]')) { S.resIgnore = []; save(); return renderResGrid(); }
  if (el = hit('[data-reskind]')) { S.resKind = el.dataset.reskind; save(); return renderResGrid(); }
  if (el = hit('[data-rescourse]')) { S.resQ = S.resQ === el.dataset.rescourse ? '' : el.dataset.rescourse; S.resKind = 'all'; save(); return renderResGrid(); }
  if (hit('[data-resclear]')) { S.resQ = ''; S.resKind = 'all'; save(); return renderResGrid(); }
  /* v8 首页 · 忽略 / 去学习（原地重绘，保留滚动位置） */
  /* 学伴 AI 工作台 · 舞台 / 技能 / 流程演示 */
  if (el = hit('[data-res]')) { if (el.classList.contains('res-card') && t.closest('button')) return; return resDrawer(el.dataset.res); }
  if (el = hit('[data-student]')) return studentDrawer(el.dataset.student);
  if (el = hit('[data-fb]')) return feedbackDrawer(el.dataset.fb);
  if (el = hit('[data-fbsend]')) {
    const txt = $('#fbText') ? $('#fbText').value.trim() : '';
    if (!txt) return toast('先写反馈内容', 'info');
    const s = TEACHER_STUDENTS.find(x => x.sid === el.dataset.fbsend);
    S.feedback.push({ to: s.sid, name: s.name, text: txt, time: '11-30' });
    S.memory.push({ id: 'm' + Date.now(), text: txt, from: '教师反馈', time: '11-30' });
    save(); closeDrawer(); toast('反馈已发送，学生端学伴记忆可见', 'mail'); return go(cur);
  }
  if (el = hit('[data-node]')) return nodeDrawer(el.dataset.node);
  if (el = hit('[data-nodepreview]')) return previewLetter(NODES.find(n => n.id === el.dataset.nodepreview));
  if (el = hit('[data-review]')) { S.reviews[+el.dataset.review].state = '已发布'; save(); toast('已发布，进入学生端资源中心', 'check'); return go('areview'); }
  if (el = hit('[data-act-toast]')) return toast(el.dataset.actToast, 'check');
  /* 成长档案 · 档案袋页签 / 维度球 / 维度详情 */
  /* 岗位地图 · 图层开关 / 重置视图 */
};

/* 资源检索：只重绘卡片栅格，保留输入焦点与滚动位置 */
document.addEventListener('input', e => {
  if (e.target.id === 'resSearch') { S.resQ = e.target.value; save(); renderResGrid(); }
});
/* 岗位地图：指针视差 + 城市悬浮卡 */
document.addEventListener('mousemove', e => {
  const cv = e.target.closest ? e.target.closest('#mapCanvas') : null;
  if (!cv) return;
  const r = cv.getBoundingClientRect();
  const nx = (e.clientX - r.left) / r.width * 2 - 1, ny = (e.clientY - r.top) / r.height * 2 - 1;
  const art = cv.querySelector('.map-art'), ov = cv.querySelector('.map-overlay');
  if (art) art.style.transform = 'scale(1.07) translate(' + (nx * -7).toFixed(1) + 'px,' + (ny * -5).toFixed(1) + 'px)';
  if (ov) ov.style.transform = 'translate(' + (nx * 4).toFixed(1) + 'px,' + (ny * 3).toFixed(1) + 'px)';
});
document.addEventListener('mouseover', e => {
  const tip = $('#mapTip'); if (!tip) return;
  const g = e.target.closest ? e.target.closest('.citynode') : null;
  if (!g) { tip.classList.remove('on'); return; }
  const c = CITIES.find(x => x.id === g.dataset.city); if (!c) return;
  const n = allJobs().filter(j => j.city === c.id).length;
  tip.innerHTML = '<b>' + c.name + '</b><span>' + n + ' 个在库岗位 · ' + c.ring + '</span><span>' + (CITY_IND[c.id] || '产业待确认') + ' · ' + CITY_COMMUTE[c.id] + '</span><i>点击筛选该城市岗位</i>';
  tip.style.left = (c.x / 760 * 100).toFixed(1) + '%';
  tip.style.top = (c.y / 620 * 100).toFixed(1) + '%';
  tip.classList.toggle('below', c.y < 150);
  tip.classList.add('on');
});

init();