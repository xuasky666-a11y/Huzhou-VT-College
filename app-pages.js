/* 湖职·一鹭同行 PC 汇报优化版 v2 — 页面：岗位 / 档案 / 学伴 / 学校端 */
'use strict';
const STU_COLORS = ['#c6dbe2', '#cfe0c6', '#efe0c2', '#e6cfc6', '#bcd6cf', '#d8c9b8'];
const riskChip = r => r === '高' ? 'chip-clay' : r === '中' ? 'chip-gold' : 'chip-g';

/* ---------- 岗位地图 ---------- */
function allJobs() { return JOBS.concat(JOB_LIB_EXTRA); }
function filteredJobs() {
  return allJobs().filter(j => (S.filter === 'all' || j.tag === S.filter) && (!S.city || j.city === S.city));
}
function buildCityMap() {
  const counts = {};
  allJobs().forEach(j => { counts[j.city] = (counts[j.city] || 0) + 1; });
  let svg = '<svg viewBox="0 0 760 600" xmlns="http://www.w3.org/2000/svg">';
  svg += '<ellipse cx="540" cy="210" rx="175" ry="120" fill="#e3edee" stroke="#2f6f7e" stroke-opacity=".3"/>';
  svg += '<ellipse cx="540" cy="210" rx="130" ry="86" fill="none" stroke="#2f6f7e" stroke-opacity=".2"/><ellipse cx="540" cy="210" rx="86" ry="54" fill="none" stroke="#2f6f7e" stroke-opacity=".16"/>';
  svg += '<path d="M470 200c10-6 20-6 30 0s20 6 30 0M540 230c10-6 20-6 30 0s20 6 30 0" stroke="#2f6f7e" stroke-opacity=".4" fill="none"/>';
  svg += '<text x="540" y="215" text-anchor="middle" font-size="15" fill="#2f6f7e" opacity=".65" font-family="Songti SC,serif">太 湖</text>';
  svg += '<g fill="none" stroke="#9dc0a4" stroke-width="1.3" opacity=".5"><path d="M120 120c30-34 70-34 100 0"/><path d="M140 120c20-22 50-22 70 0"/><path d="M150 470c30-34 70-34 100 0"/></g>';
  CITIES.forEach(c => {
    const n = counts[c.id] || 0, r = 6 + n * 2.4, sel = S.city === c.id;
    svg += '<g data-city="' + c.id + '" style="cursor:pointer"><circle cx="' + c.x + '" cy="' + c.y + '" r="' + (r + 7) + '" fill="' + (sel ? '#c19a3d' : '#166349') + '" opacity="' + (sel ? '.22' : '.10') + '"/>' +
      '<circle cx="' + c.x + '" cy="' + c.y + '" r="' + r + '" fill="' + (sel ? '#c19a3d' : '#166349') + '" stroke="#fffdf6" stroke-width="2"/>' +
      '<text x="' + c.x + '" y="' + (c.y + r + 16) + '" text-anchor="middle" font-size="12" font-weight="600" fill="#22312b">' + c.name + '</text>' +
      '<text x="' + c.x + '" y="' + (c.y + r + 30) + '" text-anchor="middle" font-size="10" fill="#93a198">' + n + ' 个岗位</text></g>';
  });
  svg += '<text x="20" y="580" font-size="11" fill="#93a198">圆点大小＝在库岗位数 · 点击城市可筛选 · 风格化太湖区域，非精确地理</text></svg>';
  return svg;
}
function buildCareer() {
  const list = filteredJobs();
  const filters = [['all', '全部'], ['专业相关', '专业相关'], ['环太湖', '环太湖'], ['跨行业', '跨行业']].map(f =>
    '<button data-filter="' + f[0] + '" class="' + (S.filter === f[0] ? 'on' : '') + '">' + f[1] + '</button>').join('');
  const cityChip = S.city ? '<button data-cityclear class="on" style="background:var(--gold);border-color:var(--gold)">' + IC('pin') + CITIES.find(c => c.id === S.city).name + ' ' + IC('x') + '</button>' : '';
  const banner = '<div class="panel"><div class="phead">' + IC('pin') + '<h3>环太湖岗位库</h3><span class="rule"></span><span class="more">' + allJobs().length + ' 个岗位样例 · 薪资为演示口径</span></div><div class="filters">' + filters + cityChip + '</div></div>';
  const map = '<div class="panel city-map"><div class="phead">' + IC('map') + '<h3>区域分布</h3><span class="rule"></span></div>' + buildCityMap() + '</div>';
  const cards = list.length ? list.map(j => {
    const isCur = j.id === S.job, canSet = JOBS.some(x => x.id === j.id);
    return '<div class="jobcard' + (isCur ? ' cur' : '') + '"><div class="jc-top"><b>' + j.name + '</b><span class="sal">' + j.salary + '</span></div><div class="co">' + j.company + '</div>' +
      '<div class="jm"><span>' + IC('pin') + j.area + '</span><span>' + IC('users') + j.size + '</span><span>' + IC('clock') + j.exp + '</span><span class="chip ' + (j.tag === '专业相关' ? 'chip-g' : j.tag === '环太湖' ? 'chip-lake' : 'chip-gold') + '">' + j.tag + '</span></div>' +
      '<div class="sup">' + j.support.map(s => '<span class="chip">' + IC('book') + s + '</span>').join('') + '</div>' +
      '<div class="jc-foot"><span class="score">推荐度 <b>' + score(j) + '</b></span>' + (isCur ? '<span class="chip chip-gold" style="margin-left:auto">' + IC('check') + '当前目标</span>' : canSet ? '<button class="btn btn-o btn-sm" data-setjob="' + j.id + '">' + IC('target') + '设为目标</button>' : '<span class="chip chip-mist" style="margin-left:auto">仅浏览</span>') + '</div></div>';
  }).join('') : '<div class="empty">' + IC('pin') + '该筛选下暂无岗位，换个条件试试</div>';
  const joblist = '<div class="panel sticky"><div class="phead">' + IC('briefcase') + '<h3>岗位列表</h3><span class="rule"></span><span class="more">' + list.length + ' 个 · 推荐度权重未定稿</span></div><div class="joblist">' + cards + '</div></div>';
  return banner + '<div class="career-grid">' + map + joblist + '</div>';
}

/* ---------- 成长档案 ---------- */
function buildArchive() {
  const a = avatar(), j = job(), p = jp(), plan = JOB_PLANS[S.job];
  const group = (icon, title, tags) => '<div class="pp-group"><h5>' + IC(icon) + title + '</h5><div class="tags">' + tags + '</div></div>';
  const tag = (t, cls) => '<span class="tag ' + (cls || '') + '"><i></i>' + t + '</span>';
  const passport = '<div class="passport"><div class="pp-head"><div class="pp-ava" style="background:' + a.color + '">知</div><div><b>' + esc(S.nick) + '</b><span>' + STU.major + ' · ' + STU.cls + '</span><span>学号 ' + STU.sid + '</span></div><div class="no">能力护照<b>NO.2026</b></div></div>' +
    group('target', '方向', tag(j.name, 'ok') + tag(p.route, 'warn')) +
    group('book', '课程', tag('已修 2 门', 'ok') + tag('在修 4 门', 'warn') + tag('GPA ' + STU.gpa, 'info')) +
    group('award', '证书', plan.cert.map(c => tag(c.name, c.state === '待对接' ? 'info' : '')).join('')) +
    group('briefcase', '实践', plan.practice.map(c => tag(c.name, c.state === '进行中' ? 'ok' : '')).join('')) +
    group('leaf', '绿色素养', GREEN.acts.map(g => tag(g.name, g.state === '进行中' ? 'ok' : 'info')).join('')) + '</div>';
  const credits = '<div class="panel"><div class="phead">' + IC('award') + '<h3>学分进度</h3><span class="rule"></span></div><div class="stat-row"><div class="st"><b style="color:var(--pine)">6</b><span>已修</span></div><div class="st"><b style="color:var(--gold2)">11</b><span>在修</span></div><div class="st"><b>131</b><span>还差</span></div></div><div class="progress"><i style="width:' + (6 / 148 * 100) + '%"></i></div><p class="muted" style="margin-top:8px">毕业要求 148 学分 · 新生第一学期正常进度</p></div>';
  const cond = '<div class="panel"><div class="phead">' + IC('clipboard') + '<h3>毕业核对</h3><span class="rule"></span><span class="more">只核对，不认定</span></div>' +
    PROGRAM.parts.map(pt => '<div class="condrow"><i style="width:9px;height:9px;border-radius:3px;background:' + pt.color + ';flex:none"></i><b>' + pt.name + '</b><span class="need">' + pt.value + ' 学分</span></div>').join('') +
    PROGRAM.extra.map(e => '<div class="condrow"><b>' + e.name + '</b><span class="chip ' + (e.state === '进行中' ? 'chip-g' : e.state === '待对接' ? 'chip-lake' : 'chip-mist') + '">' + e.state + '</span><span class="need">' + e.now + '</span></div>').join('') +
    '<button class="btn btn-o btn-sm" data-cond style="margin-top:12px">' + IC('eye') + '查看完整清单</button></div>';
  const green = '<div class="panel"><div class="phead">' + IC('leaf') + '<h3>绿色素养</h3><span class="rule"></span><span class="more">湖职育人特色</span></div><div class="green-box"><p>' + GREEN.intro + '</p><div class="tags" style="display:flex;gap:6px;flex-wrap:wrap">' + GREEN.courses.map(c => '<span class="chip chip-g">' + IC('book') + c + '</span>').join('') + '</div><div class="acts">' + GREEN.acts.map(g => '<div class="gact">' + IC('leaf') + g.name + '<span class="chip ' + (g.state === '进行中' ? 'chip-g' : 'chip-lake') + '">' + g.state + '</span><span>' + g.evidence + '</span></div>').join('') + '</div></div></div>';
  const recs = S.records.map(r => '<div class="rec-item"><div class="rd"><b>' + r.date.split('-')[1] + '</b><span>' + r.date.split('-')[0] + ' 月</span></div><div class="rb"><b>' + esc(r.title) + ' <span class="chip ' + (r.type === '绿色观察' ? 'chip-g' : 'chip-gold') + '">' + r.type + '</span></b><p>' + esc(r.text) + '</p></div><button class="del" data-delrec="' + r.id + '">' + IC('trash') + '</button></div>').join('');
  const records = '<div class="panel"><div class="phead">' + IC('edit') + '<h3>成长记录</h3><span class="rule"></span><span class="more">' + S.records.length + ' 条 · 写下来才算数</span></div>' +
    '<div class="rec-form"><div class="row"><input id="recTitle" placeholder="标题，如：做了一份检验记录"><select id="recType" style="width:130px;flex:none"><option>练习</option><option>绿色观察</option><option>实习</option><option>竞赛</option><option>证书</option></select></div><textarea id="recText" placeholder="具体做了什么、卡在哪、下次怎么改"></textarea><div><button class="btn btn-p btn-sm" data-addrec>' + IC('plus') + '写进档案</button></div></div>' +
    (recs || '<div class="empty">' + IC('edit') + '还没有记录，写下第一条</div>') + '</div>';
  const imprints = '<div class="panel"><div class="phead">' + IC('spark') + '<h3>成长印记</h3><span class="rule"></span></div><div class="imprints">' + tag('方向已选', 'ok') + tag('检验记录 1 份', 'ok') + tag('绿色观察 1 条', 'ok') + tag('证书 0 / 2', 'warn') + tag('竞赛未开始', '') + tag('实习未开始', '') + '</div></div>';
  return '<div class="arch-grid"><div>' + passport + records + '</div><div>' + credits + cond + green + imprints + '</div></div>';
}
function condDrawer() {
  openDrawer({ icon: 'clipboard', title: '毕业核对清单', sub: '2026 级新能源汽车技术（SGAVE）· 只核对，不认定',
    body: '<p class="muted" style="margin-bottom:13px">毕业要求 148 学分，分六个模块。以下按培养方案条款列出，认定以教务与学院为准。</p>' +
      PROGRAM.parts.map(pt => '<div class="condrow"><i style="width:9px;height:9px;border-radius:3px;background:' + pt.color + ';flex:none"></i><b>' + pt.name + '</b><span class="need">' + pt.value + ' 学分</span></div>').join('') +
      '<h4 style="font-size:12.5px;margin:16px 0 8px;color:var(--pine)">附加毕业条件</h4>' +
      PROGRAM.extra.map(e => '<div class="condrow"><b>' + e.name + '</b><span class="chip ' + (e.state === '进行中' ? 'chip-g' : e.state === '待对接' ? 'chip-lake' : 'chip-mist') + '">' + e.state + '</span><span class="need">' + e.need + ' · ' + e.owner + '</span></div>').join('') +
      '<p class="muted" style="margin-top:14px">「待对接」表示数据源尚未接通，不填 0、不猜测。接通后逐项与教务、学工、体育部门实时核对。</p>' });
}
function semDetail(id) {
  const s = SEMESTERS.find(x => x.id === id), p = jp();
  openDrawer({ icon: 'book', title: '第' + id + '学期 · ' + s.title, sub: s.summary,
    body: (s.fork ? '<div class="wz-note" style="margin-bottom:14px">' + IC('swap') + s.fork + '。按当前方向建议：' + (id === 3 ? p.fork3.join(' ＋ ') : p.route) + '。</div>' : '') +
      '<table class="sem-table"><thead><tr><th>课程</th><th>类别</th><th>学分 / 学时</th><th>状态</th></tr></thead><tbody>' +
      s.courses.map(c => '<tr><td><b>' + c.name + '</b></td><td>' + c.cat + '</td><td>' + c.credits + ' / ' + c.hours + '</td><td><span class="chip ' + (c.state === '在修' ? 'chip-g' : 'chip-mist') + '">' + c.state + '</span></td></tr>').join('') + '</tbody></table>' +
      '<div class="wz-note" style="margin-top:14px">' + IC('target') + '本学期重点（' + p.route + '）：' + p.focus[id] + '</div>' });
}

/* ---------- 小鹭学伴 ---------- */
function renderMsgs() {
  const box = $('#msgs'); if (!box) return;
  let html = '';
  if (!S.chat.length) {
    html = '<div class="msg"><div class="mava">' + IC('spark') + '</div><div class="bub">你好，我是小鹭。我现在还没接真实模型，回答以培养方案和你的档案为限。我会<b>说正在发生的事、说具体卡点、说 15 分钟能做的步骤</b>；不说空泛鼓励、不说模糊承诺、不说无法核实的事。<span class="src">示意对话 · 未接真实模型 · 试试下面的问题</span></div></div>';
  } else {
    html = S.chat.map(m => {
      if (m.who === 'me') return '<div class="msg me"><div class="mava">' + IC('book') + '</div><div class="bub">' + esc(m.t) + '</div></div>';
      return '<div class="msg"><div class="mava">' + IC('spark') + '</div><div class="bub">' + esc(m.t) + (m.src ? '<span class="src">' + m.src + '</span>' : '') + (m.act ? '<button class="btn btn-o btn-sm" data-page="' + m.act.page + '">' + m.act.label + IC('arrow') + '</button>' : '') + '</div></div>';
    }).join('');
  }
  box.innerHTML = html; box.scrollTop = box.scrollHeight;
}
function chatSend(text) {
  if (!text) return;
  S.chat.push({ who: 'me', t: text }); save(); renderMsgs();
  const box = $('#msgs');
  box.insertAdjacentHTML('beforeend', '<div class="msg" id="typing"><div class="mava">' + IC('spark') + '</div><div class="bub"><span class="typing"><i></i><i></i><i></i></span></div></div>');
  box.scrollTop = box.scrollHeight;
  setTimeout(() => {
    const intent = CHAT_INTENTS.find(it => it.kw.some(k => text.includes(k)));
    if (intent) intent.reply.forEach(r => S.chat.push({ who: 'ai', t: r.t, src: r.src, act: r.act }));
    else S.chat.push({ who: 'ai', t: CHAT_FALLBACK.t, src: CHAT_FALLBACK.src });
    save(); renderMsgs();
  }, 480);
}
function buildChat() {
  const groups = [['本人自述', 'edit', false], ['学校记录', 'lock', true], ['AI 建议', 'spark', false], ['教师反馈', 'mail', true]];
  const mem = groups.map(g => {
    const items = S.memory.filter(m => m.from === g[0]);
    if (!items.length) return '';
    return '<div class="mem-group"><h5>' + IC(g[1]) + g[0] + (g[2] ? '<span class="lock">' + IC('lock') + '只读</span>' : '') + '</h5>' +
      items.map(m => '<div class="mem-item"><p>' + esc(m.text) + '</p><time>' + m.time + '</time>' + (g[2] ? '' : '<button class="del" data-delmem="' + m.id + '">' + IC('trash') + '</button>') + '</div>').join('') + '</div>';
  }).join('');
  const chat = '<div class="panel chat-panel"><div class="chat-head"><div class="mi">' + IC('spark') + '</div><div><b>小鹭学伴</b><span>你的问答与记忆</span></div><span class="chip chip-gold">' + IC('info') + '示意对话 · 未接真实模型</span></div>' +
    '<div class="msgs" id="msgs"></div>' +
    '<div class="chips-row">' + CHAT_INTENTS.map(it => '<button data-chip="' + it.chip + '">' + it.chip + '</button>').join('') + '</div>' +
    '<div class="chat-input"><div class="box"><input id="chatInput" placeholder="问点什么…（Enter 发送）"></div><button class="send-btn" data-send>' + IC('send') + '</button></div></div>';
  const memory = '<div class="panel"><div class="phead">' + IC('idcard') + '<h3>小鹭记得</h3><span class="rule"></span><span class="more">按来源分组</span></div>' + mem + '<p class="muted">学校记录与教师反馈只读；本人自述与 AI 建议可删除。</p></div>';
  const boundary = '<div class="panel"><div class="boundary"><h4>' + IC('shield') + '三说三不说 · 数据边界</h4><ul><li>说正在发生的事、说具体卡点、说 15 分钟能做的步骤</li><li>不说空泛鼓励、不说模糊承诺、不说无法核实的事</li><li>成绩与认定以教务 / 学院为准；缺数显示「待对接」，不填 0</li><li>教师反馈进入记忆后学生只读，不可删改</li></ul></div></div>';
  setTimeout(renderMsgs, 0);
  return '<div class="chat-grid">' + chat + '<div>' + memory + boundary + '</div></div>';
}

/* ---------- 学校端 · 就业指导教师 ---------- */
function buildMwork() {
  const chosen = TEACHER_STUDENTS.filter(s => s.job).length;
  const pending = TEACHER_STUDENTS.filter(s => s.pending !== '—').length;
  const high = TEACHER_STUDENTS.filter(s => s.risk === '高').length;
  const kpis = '<div class="kpis"><div class="kpi"><div class="kl">' + IC('users') + '跟进学生</div><b>6</b><span>新能源 2601 试点班</span></div><div class="kpi gold"><div class="kl">' + IC('target') + '方向已选</div><b>' + chosen + '</b><span>2 人未探索</span></div><div class="kpi lake"><div class="kl">' + IC('clipboard') + '待补齐</div><b>' + pending + '</b><span>证书 / 实践 / 面谈</span></div><div class="kpi clay"><div class="kl">' + IC('shield') + '高风险</div><b>' + high + '</b><span>赵小满 · 12 周未探索</span></div></div>';
  const tasks = TEACHER_STUDENTS.filter(s => s.pending !== '—').map((s, i) =>
    '<div class="task-row"><span class="stu-ava" style="background:' + STU_COLORS[i % 6] + '">' + s.name[0] + '</span><div class="tb"><b>' + s.name + '</b><span>' + s.pending + '</span></div><span class="chip ' + riskChip(s.risk) + '">风险 ' + s.risk + '</span><div class="acts"><button class="btn btn-o btn-sm" data-student="' + s.sid + '">' + IC('eye') + '摘要</button><button class="btn btn-p btn-sm" data-fb="' + s.sid + '">' + IC('mail') + '发反馈</button></div></div>').join('');
  const taskPanel = '<div class="panel"><div class="phead">' + IC('clipboard') + '<h3>指导任务</h3><span class="rule"></span><span class="more">' + pending + ' 项待处理</span></div>' + tasks + '</div>';
  const fb = S.feedback.length ? S.feedback.map(f => '<div class="rec-item"><div class="rd"><b>30</b><span>11 月</span></div><div class="rb"><b>给 ' + f.name + ' 的反馈</b><p>' + esc(f.text) + '</p></div></div>').join('') : '<div class="empty">' + IC('mail') + '还没有发送过反馈</div>';
  const fbPanel = '<div class="panel"><div class="phead">' + IC('mail') + '<h3>最近反馈</h3><span class="rule"></span><span class="more">学生端学伴记忆可见</span></div>' + fb + '</div>';
  return kpis + '<div class="school-grid">' + taskPanel + fbPanel + '</div>';
}
function buildMstu() {
  const rows = TEACHER_STUDENTS.map((s, i) => {
    const j = s.job ? JOBS.find(x => x.id === s.job) : null;
    return '<tr><td><div class="stu-cell"><span class="stu-ava" style="background:' + STU_COLORS[i % 6] + '">' + s.name[0] + '</span><div><b>' + s.name + '</b><span>' + s.sid + '</span></div></div></td><td>' + (j ? j.name : '<span class="chip chip-mist">未设定</span>') + '</td><td>' + s.credits + '</td><td><span class="chip ' + (s.job ? 'chip-g' : 'chip-mist') + '">' + s.state + '</span></td><td>' + s.pending + '</td><td>' + s.active + '</td><td><span class="chip ' + riskChip(s.risk) + '">' + s.risk + '</span></td><td><button class="btn btn-o btn-sm" data-student="' + s.sid + '">' + IC('eye') + '摘要</button></td></tr>';
  }).join('');
  return '<div class="panel"><div class="phead">' + IC('users') + '<h3>我的学生</h3><span class="rule"></span><span class="more">新能源 2601 · 6 人 · 点击摘要看补齐项</span></div><table class="stu-table"><thead><tr><th>学生</th><th>目标方向</th><th>学分</th><th>状态</th><th>待办</th><th>活跃</th><th>风险</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></div>';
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
  const dist = '<div class="panel"><div class="phead">' + IC('trend') + '<h3>方向分布</h3><span class="rule"></span><span class="more">已设目标的 121 人</span></div>' +
    COHORT.dist.map(d => '<div class="dist-row"><span class="dn">' + d.route + '</span><span class="db"><i style="width:' + (d.n / max * 100) + '%;background:' + d.color + '"></i></span><span class="dv">' + d.n + '</span></div>').join('') +
    '<p class="muted" style="margin-top:12px">口径：已设目标岗位的 121 人按路线归集，未设定方向的 65 人不计入。质量与检测、总装与装调两条路线合计 62 人，占已探索学生的 51%，与湖州本地产业结构一致。</p></div>';
  const risks = '<div class="panel"><div class="phead">' + IC('shield') + '<h3>风险预警</h3><span class="rule"></span></div>' +
    COHORT.risks.map(r => '<div class="risk-row"><span class="chip ' + riskChip(r.level) + '">' + r.level + '</span><div class="rb"><b>' + r.name + '</b><span>' + r.issue + '</span></div><button class="btn btn-o btn-sm" data-act-toast="已转给就业指导教师陈静跟进">转教师</button></div>').join('') + '</div>';
  const engage = '<div class="panel"><div class="phead">' + IC('wave') + '<h3>参与与转化</h3><span class="rule"></span></div><div class="engage-grid">' +
    COHORT.engage.map(e => '<div class="eg"><b>' + e.v + '</b><span>' + e.name + '</span><small>' + e.note + '</small></div>').join('') + '</div></div>';
  return kpis + '<div class="school-grid">' + dist + '<div>' + risks + engage + '</div></div>';
}
function buildAnode() {
  const cards = NODES.map(n => {
    const st = n.state === 'done' ? '<span class="chip chip-g">已触发</span>' : n.state === 'now' ? '<span class="chip chip-gold">进行中</span>' : '<span class="chip chip-mist">未到期</span>';
    const dt = n.data === '已具备' ? '<span class="chip chip-lake">数据已具备</span>' : '<span class="chip chip-clay">数据待对接</span>';
    return '<button class="node-card' + (n.state === 'now' ? ' now' : '') + '" data-node="' + n.id + '"><div class="nm">' + IC('calendar') + n.m + '</div><b>' + n.label + '</b><div class="nw">' + n.when + '</div><div class="chips">' + st + dt + '</div></button>';
  }).join('');
  return '<div class="panel"><div class="phead">' + IC('flag') + '<h3>学年服务节点</h3><span class="rule"></span><span class="more">一期 12 个 · 一封信一件事 · 每日最多 1 条，可推迟</span></div><div class="node-grid">' + cards + '</div></div>';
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
  return '<div class="panel"><div class="phead">' + IC('shield') + '<h3>内容审核</h3><span class="rule"></span><span class="more">' + S.reviews.filter(r => r.state === '待审核').length + ' 条待审核</span></div><table class="stu-table"><thead><tr><th>类型</th><th>标题</th><th>来源</th><th>状态</th><th>操作</th></tr></thead><tbody>' + rows + '</tbody></table><p class="muted" style="margin-top:12px">岗位入库需企业采集 ＋ 人工审核；资讯与活动注明来源后方可发布。发布后进入学生端「推荐」。</p></div>';
}

/* ---------- 页面级事件 ---------- */
window.pageClick = function (e) {
  const t = e.target; let el;
  const hit = sel => t.closest(sel);
  if (el = hit('[data-filter]')) { S.filter = el.dataset.filter; save(); return go('career'); }
  if (el = hit('[data-city]')) { S.city = S.city === el.dataset.city ? null : el.dataset.city; save(); return go('career'); }
  if (hit('[data-cityclear]')) { S.city = null; save(); return go('career'); }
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
  if (el = hit('[data-review]')) { S.reviews[+el.dataset.review].state = '已发布'; save(); toast('已发布，进入学生端推荐', 'check'); return go('areview'); }
  if (el = hit('[data-act-toast]')) return toast(el.dataset.actToast, 'check');
  if (el = hit('[data-chip]')) return chatSend(el.dataset.chip);
  if (hit('[data-send]')) { const inp = $('#chatInput'); const v = inp.value.trim(); inp.value = ''; return chatSend(v); }
  if (el = hit('[data-delmem]')) { S.memory = S.memory.filter(m => m.id !== el.dataset.delmem); save(); return go('chat'); }
  if (el = hit('[data-delrec]')) { S.records = S.records.filter(r => r.id !== el.dataset.delrec); save(); return go('archive'); }
  if (hit('[data-addrec]')) {
    const title = $('#recTitle').value.trim(), type = $('#recType').value, text = $('#recText').value.trim();
    if (!title) return toast('先写一个标题', 'info');
    S.records.unshift({ id: 'r' + Date.now(), title: title, date: '11-30', type: type, text: text || '（未填写详情）' });
    save(); toast('已写进成长档案', 'edit'); return go('archive');
  }
};

init();