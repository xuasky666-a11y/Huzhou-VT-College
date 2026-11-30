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
  const hub = CITIES.find(c => c.id === 'huzhou');
  let svg = '<svg viewBox="0 0 760 620" xmlns="http://www.w3.org/2000/svg">';
  svg += '<defs><radialGradient id="lakeG" cx="50%" cy="42%" r="70%"><stop offset="0" stop-color="#eef4f4"/><stop offset="1" stop-color="#cfe0e2"/></radialGradient>' +
    '<linearGradient id="landG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7f5ec"/><stop offset="1" stop-color="#eef0e4"/></linearGradient></defs>';
  svg += '<rect x="0" y="0" width="760" height="620" fill="url(#landG)"/>';
  svg += '<g fill="none" stroke="#9dc0a4" stroke-opacity=".28" stroke-width="1.2"><path d="M-20 90c80-40 160 40 240 0s160-30 240 10 160-20 240 10"/><path d="M-20 150c80-40 160 40 240 0s160-30 240 10 160-20 240 10"/><path d="M-20 470c80-40 160 40 240 0s160-30 240 10 160-20 240 10"/><path d="M-20 530c80-40 160 40 240 0s160-30 240 10 160-20 240 10"/></g>';
  svg += '<ellipse cx="540" cy="210" rx="185" ry="130" fill="url(#lakeG)" stroke="#2f6f7e" stroke-opacity=".35"/>';
  svg += '<ellipse cx="540" cy="210" rx="140" ry="94" fill="none" stroke="#2f6f7e" stroke-opacity=".22"/><ellipse cx="540" cy="210" rx="96" ry="60" fill="none" stroke="#2f6f7e" stroke-opacity=".18"/><ellipse cx="540" cy="210" rx="54" ry="32" fill="none" stroke="#2f6f7e" stroke-opacity=".14"/>';
  svg += '<path d="M470 190c10-6 20-6 30 0s20 6 30 0M540 232c10-6 20-6 30 0s20 6 30 0M500 262c10-6 20-6 30 0s20 6 30 0" stroke="#2f6f7e" stroke-opacity=".4" fill="none"/>';
  svg += '<g opacity=".8"><path d="M560 150l14 0-3 6-8 0z" fill="#2f6f7e"/><path d="M567 150v-10l8 8z" fill="#c19a3d"/><animateTransform attributeName="transform" type="translate" values="0 0; 26 6; 0 0" dur="9s" repeatCount="indefinite"/></g>';
  svg += '<g fill="none" stroke="#5f6f66" stroke-width="1.4" opacity=".6"><path d="M430 120c4-4 8-4 12 0M448 112c4-4 8-4 12 0"/></g>';
  svg += '<text x="540" y="215" text-anchor="middle" font-size="16" fill="#2f6f7e" opacity=".65" font-family="Songti SC,serif">太 湖</text>';
  svg += '<g fill="none" stroke="#9dc0a4" stroke-width="1.3" opacity=".5"><path d="M120 120c30-34 70-34 100 0"/><path d="M140 120c20-22 50-22 70 0"/><path d="M150 470c30-34 70-34 100 0"/><path d="M640 470c30-34 70-34 100 0"/></g>';
  /* 西部山地与水系：天目山余脉 / 安吉竹海 / 西苕溪 */
  svg += '<g opacity=".85"><path d="M28 336L84 262l34 44 40-58 46 88z" fill="#e2e9d8"/><path d="M28 336L84 262l34 44 40-58 46 88" fill="none" stroke="#9dc0a4" stroke-width="1.3"/><path d="M60 336l30-40 22 28 26-36 30 48z" fill="#d3e0c8"/><path d="M84 262l10 14-8 0z" fill="#fffdf6" opacity=".8"/><path d="M158 248l10 14-8 0z" fill="#fffdf6" opacity=".8"/></g>';
  svg += '<text x="60" y="356" font-size="10" fill="#7d8f80" font-family="Songti SC,serif" letter-spacing="1">天目山余脉</text>';
  svg += '<g stroke="#6aa07f" stroke-width="1.4" opacity=".55" fill="none"><path d="M150 412v-34M162 414v-40M174 412v-32M186 414v-38M198 412v-30"/><path d="M150 386l-7-5M162 382l7-5M174 388l-7-5M186 384l7-5M198 390l-7-5"/></g>';
  svg += '<text x="150" y="430" font-size="10" fill="#7d8f80" font-family="Songti SC,serif" letter-spacing="1">安吉竹海</text>';
  svg += '<path d="M118 316C190 336 250 268 352 240" fill="none" stroke="#7fa8b4" stroke-width="2" stroke-opacity=".5"/><text x="196" y="276" font-size="9.5" fill="#7fa8b4" opacity=".8">西苕溪</text>';
  /* 省界（示意）与区域名 */
  svg += '<path d="M760 268C660 300 600 360 520 430S420 560 372 620" fill="none" stroke="#b9ae93" stroke-width="1.4" stroke-dasharray="7 5" opacity=".65"/>';
  svg += '<text x="704" y="308" font-size="12" fill="#a99c82" font-family="Songti SC,serif" letter-spacing="3">江 苏</text>';
  svg += '<text x="52" y="446" font-size="12" fill="#a99c82" font-family="Songti SC,serif" letter-spacing="3">浙 江</text>';
  /* 图例 */
  svg += '<g transform="translate(24,462)"><rect width="196" height="106" rx="10" fill="#fffdf6" fill-opacity=".93" stroke="#d3ccb6"/>' +
    '<circle cx="18" cy="22" r="6" fill="#166349"/><text x="34" y="26" font-size="10" fill="#5f6f66">在库岗位 · 点越大越多</text>' +
    '<circle cx="18" cy="46" r="6" fill="#c19a3d"/><circle cx="18" cy="46" r="9" fill="none" stroke="#c19a3d" stroke-dasharray="3 3"/><text x="34" y="50" font-size="10" fill="#5f6f66">本校所在 · 湖州</text>' +
    '<circle cx="18" cy="70" r="6" fill="#fffdf6" stroke="#9dc0a4" stroke-width="1.6"/><text x="34" y="74" font-size="10" fill="#5f6f66">待入库城市</text>' +
    '<path d="M10 92h16" stroke="#c19a3d" stroke-width="1.6" stroke-dasharray="4 4"/><text x="34" y="96" font-size="10" fill="#5f6f66">本校辐射 · 点击城市筛选</text></g>';
  /* 通勤示意卡：填补西北空域，强化「环太湖就业圈」卖点 */
  svg += '<g transform="translate(150,36)"><rect width="192" height="98" rx="10" fill="#fffdf6" fill-opacity=".93" stroke="#d3ccb6"/>' +
    '<text x="14" y="22" font-size="10.5" font-weight="600" fill="#2c4a33">本校出发 · 通勤示意</text>' +
    '<path d="M14 30h164" stroke="#e4ddc8"/>' +
    '<text x="14" y="48" font-size="10" fill="#5f6f66">长兴</text><text x="178" y="48" text-anchor="end" font-size="10" fill="#6b7d70">约 40 分钟</text>' +
    '<text x="14" y="66" font-size="10" fill="#5f6f66">德清</text><text x="178" y="66" text-anchor="end" font-size="10" fill="#6b7d70">约 30 分钟</text>' +
    '<text x="14" y="84" font-size="10" fill="#5f6f66">苏州</text><text x="178" y="84" text-anchor="end" font-size="10" fill="#6b7d70">约 1 小时 · 高铁</text></g>';
  CITIES.forEach(c => {
    if (c.id === 'huzhou') return;
    const sel = S.city === c.id;
    svg += '<path d="M' + hub.x + ' ' + hub.y + ' L' + c.x + ' ' + c.y + '" stroke="' + (sel ? '#c19a3d' : '#c19a3d') + '" stroke-opacity="' + (sel ? '.7' : '.28') + '" stroke-width="' + (sel ? 2 : 1.2) + '" stroke-dasharray="4 5" fill="none"/>';
  });
  CITIES.forEach(c => {
    const n = counts[c.id] || 0, r = 6 + n * 2.4, sel = S.city === c.id, isHub = c.id === 'huzhou', empty = n === 0;
    svg += '<g data-city="' + c.id + '" class="citynode" style="cursor:pointer">';
    svg += '<circle cx="' + c.x + '" cy="' + c.y + '" r="' + (r + 9) + '" fill="' + (sel || isHub ? '#c19a3d' : '#166349') + '" opacity="' + (sel ? '.26' : isHub ? '.16' : empty ? '.05' : '.10') + '"/>';
    if (sel) svg += '<circle cx="' + c.x + '" cy="' + c.y + '" r="' + (r + 4) + '" fill="none" stroke="#c19a3d" stroke-width="1.5" opacity=".6"><animate attributeName="r" values="' + (r + 2) + ';' + (r + 10) + ';' + (r + 2) + '" dur="2s" repeatCount="indefinite"/><animate attributeName="opacity" values=".6;.1;.6" dur="2s" repeatCount="indefinite"/></circle>';
    if (isHub) svg += '<circle cx="' + c.x + '" cy="' + c.y + '" r="' + (r + 4) + '" fill="none" stroke="#c19a3d" stroke-width="1.6" stroke-dasharray="3 3"/>';
    svg += '<circle class="core" cx="' + c.x + '" cy="' + c.y + '" r="' + r + '" fill="' + (empty ? '#fffdf6' : sel || isHub ? '#c19a3d' : '#166349') + '" stroke="' + (empty ? '#9dc0a4' : '#fffdf6') + '" stroke-width="2"/>';
    svg += '<text x="' + c.x + '" y="' + (c.y + 4) + '" text-anchor="middle" font-size="10" font-weight="700" fill="' + (empty ? '#93a198' : '#fffdf6') + '">' + n + '</text>';
    svg += '<text x="' + c.x + '" y="' + (c.y + r + 16) + '" text-anchor="middle" font-size="12" font-weight="600" fill="' + (empty ? '#93a198' : '#22312b') + '">' + c.name + (isHub ? ' · 本校' : '') + '</text>';
    svg += '<text x="' + c.x + '" y="' + (c.y + r + 30) + '" text-anchor="middle" font-size="9.5" fill="#93a198">' + (empty ? '待入库' : c.ring) + '</text>';
    const ind = CITY_IND[c.id];
    if (ind) {
      const w = ind.length * 9.4 + 14, iy = c.y + r + 38;
      svg += '<g opacity=".92"><rect x="' + (c.x - w / 2) + '" y="' + iy + '" width="' + w + '" height="16" rx="8" fill="#fffdf6" fill-opacity=".9" stroke="#d3ccb6"/>' +
        '<text x="' + c.x + '" y="' + (iy + 11.5) + '" text-anchor="middle" font-size="9" fill="#6b7d70">' + ind + '</text></g>';
    }
    svg += '</g>';
  });
  svg += '<g transform="translate(36,42)"><circle r="16" fill="#fffdf6" stroke="#d3ccb6"/><path d="M0 -10L4 4 0 1 -4 4z" fill="#a8402f"/><text y="26" text-anchor="middle" font-size="9" fill="#93a198">N</text></g>';
  svg += '<text x="36" y="92" font-size="13" fill="#5f6f66" font-family="Songti SC,serif" letter-spacing="2">环太湖产业带</text>';
  svg += '<g transform="translate(600,586)"><path d="M0 0h100" stroke="#5f6f66" stroke-width="2"/><path d="M0 -4v8M100 -4v8" stroke="#5f6f66" stroke-width="2"/><text x="50" y="-8" text-anchor="middle" font-size="9" fill="#93a198">示意比例 · 非精确地理</text></g>';
  svg += '<text x="430" y="606" font-size="10.5" fill="#93a198">岗位与薪资为演示样例口径</text></svg>';
  return svg;
}
function buildCareer() {
  const list = filteredJobs();
  const filters = [['all', '全部'], ['专业相关', '专业相关'], ['环太湖', '环太湖'], ['跨行业', '跨行业']].map(f =>
    '<button data-filter="' + f[0] + '" class="' + (S.filter === f[0] ? 'on' : '') + '">' + f[1] + '</button>').join('');
  const cityChip = S.city ? '<button data-cityclear class="on" style="background:var(--gold);border-color:var(--gold)">' + IC('pin') + CITIES.find(c => c.id === S.city).name + ' ' + IC('x') + '</button>' : '';
  const proN = allJobs().filter(j => j.tag === '专业相关').length;
  const stats = '<div class="map-stats"><div><b>' + allJobs().length + '</b><span>在库岗位</span></div><div><b>' + CITIES.length + '</b><span>覆盖城市</span></div><div><b>' + proN + '</b><span>专业相关</span></div><div><b>' + (S.city ? CITIES.find(c => c.id === S.city).name : '全部') + '</b><span>当前范围</span></div></div>';
  const map = '<div class="panel city-map"><div class="phead map-head">' + IC('map') + '<h3>环太湖岗位地图</h3><span class="rule"></span><div class="filters">' + filters + cityChip + '</div></div>' + buildCityMap() + stats + '</div>';
  const cards = list.length ? list.map(j => {
    const isCur = j.id === S.job, canSet = JOBS.some(x => x.id === j.id);
    return '<div class="jobcard' + (isCur ? ' cur' : '') + '" data-jobdetail="' + j.id + '"><div class="jc-top"><b>' + j.name + '</b><span class="sal">' + j.salary + '</span></div><div class="co">' + j.company + '</div>' +
      '<div class="jm"><span>' + IC('pin') + j.area + '</span><span>' + IC('users') + j.size + '</span><span class="chip ' + (j.tag === '专业相关' ? 'chip-g' : j.tag === '环太湖' ? 'chip-lake' : 'chip-gold') + '">' + j.tag + '</span></div>' +
      '<div class="jc-foot"><span class="score">推荐度 <b>' + score(j) + '</b></span>' + (isCur ? '<span class="chip chip-gold" style="margin-left:auto">' + IC('check') + '当前目标</span>' : canSet ? '<button class="btn btn-o btn-sm" data-setjob="' + j.id + '">' + IC('target') + '设为目标</button>' : '<span class="chip chip-mist" style="margin-left:auto">仅浏览</span>') + '</div></div>';
  }).join('') : '<div class="empty">' + IC('pin') + '该筛选下暂无岗位，换个条件试试</div>';
  const joblist = '<div class="panel sticky"><div class="phead">' + IC('briefcase') + '<h3>岗位列表</h3><span class="rule"></span><span class="more">' + list.length + ' 个</span></div><div class="joblist">' + cards + '</div><p class="muted" style="margin-top:10px">点击卡片看详情 · 推荐度权重未定稿</p></div>';
  return '<div class="career-grid">' + map + joblist + '</div>';
}
function jobDrawer(id) {
  const j = allJobs().find(x => x.id === id);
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
  const credits = '<div class="panel"><div class="phead">' + IC('award') + '<h3>我的学分</h3><span class="rule"></span><span class="more">毕业要求 148</span></div><div class="stat-row"><div class="st"><b style="color:var(--pine)">6</b><span>已修</span></div><div class="st"><b style="color:var(--gold2)">11</b><span>在修</span></div><div class="st"><b>131</b><span>还差</span></div></div><div class="prog-cap"><span>毕业进度</span><b>' + Math.round(6 / 148 * 100) + '%</b></div><div class="progress"><i style="width:' + (6 / 148 * 100) + '%"></i></div><p class="muted" style="margin-top:8px">新生第一学期正常进度，不用焦虑。</p>' +
    '<h4 class="jd-h">除了学分，你还需要</h4>' +
    PROGRAM.extra.map(e => '<div class="condrow"><b>' + e.name + '</b><span class="chip ' + (e.state === '进行中' ? 'chip-g' : e.state === '待对接' ? 'chip-lake' : 'chip-mist') + '">' + e.state + '</span><span class="need">' + e.now + '</span></div>').join('') +
    '<button class="btn btn-o btn-sm" data-cond style="margin-top:12px">' + IC('eye') + '查看完整核对清单</button></div>';
  const green = '<div class="panel"><div class="phead">' + IC('leaf') + '<h3>我的绿色素养</h3><span class="rule"></span><span class="more">湖职育人特色</span></div><div class="green-box"><p>' + GREEN.intro + '</p><div class="tags" style="display:flex;gap:6px;flex-wrap:wrap">' + GREEN.courses.map(c => '<span class="chip chip-g">' + IC('book') + c + '</span>').join('') + '</div><div class="acts">' + GREEN.acts.map(g => '<div class="gact">' + IC('leaf') + '<b class="gn">' + g.name + '</b><span class="chip ' + (g.state === '进行中' ? 'chip-g' : 'chip-lake') + '">' + g.state + '</span><span class="ev">' + g.evidence + '</span></div>').join('') + '</div></div></div>';
  const recs = S.records.map(r => '<div class="rec-item"><div class="rd"><b>' + r.date.split('-')[1] + '</b><span>' + r.date.split('-')[0] + ' 月</span></div><div class="rb"><b>' + esc(r.title) + ' <span class="chip ' + (r.type === '绿色观察' ? 'chip-g' : 'chip-gold') + '">' + r.type + '</span></b><p>' + esc(r.text) + '</p></div><button class="del" data-delrec="' + r.id + '">' + IC('trash') + '</button></div>').join('');
  const records = '<div class="panel"><div class="phead">' + IC('edit') + '<h3>成长记录</h3><span class="rule"></span><span class="more">' + S.records.length + ' 条 · 写下来才算数</span></div>' +
    '<div class="rec-form"><div class="row"><input id="recTitle" placeholder="标题，如：做了一份检验记录"><select id="recType" style="width:130px;flex:none"><option>练习</option><option>绿色观察</option><option>实习</option><option>竞赛</option><option>证书</option></select></div><textarea id="recText" placeholder="具体做了什么、卡在哪、下次怎么改"></textarea><div><button class="btn btn-p btn-sm" data-addrec>' + IC('plus') + '写进档案</button></div></div>' +
    (recs || '<div class="empty">' + IC('edit') + '还没有记录，写下第一条</div>') + '</div>';
  const footprint = '<div class="panel"><div class="phead">' + IC('library') + '<h3>我的资源足迹</h3><span class="rule"></span><span class="more">' + S.resUse.length + ' 次 · 自己点开的入口</span></div>' +
    '<div id="archRecent">' + useRows(6, false) + '</div>' +
    '<button class="btn btn-o btn-sm" data-gores style="margin-top:12px">' + IC('library') + '去资源中心找工具</button>' +
    '<p class="muted" style="margin-top:10px">足迹只记录你打开过哪个资源、什么时候；学习时长与完成率待与超星平台对接后补充，不填 0。</p></div>';
  return '<div class="arch-grid"><div>' + passport + records + '</div><div>' + credits + green + footprint + '</div></div>';
}
function condDrawer() {
  openDrawer({ icon: 'clipboard', title: '毕业核对清单', sub: '2026 级新能源汽车技术（SGAVE）· 系统核对 · 教务复核',
    body: '<p class="muted" style="margin-bottom:13px">毕业要求 148 学分，分六个模块。以下按培养方案条款列出，认定以教务与学院为准。</p>' +
      PROGRAM.parts.map(pt => '<div class="condrow"><i style="width:9px;height:9px;border-radius:3px;background:' + pt.color + ';flex:none"></i><b>' + pt.name + '</b><span class="need">' + pt.value + ' 学分</span></div>').join('') +
      '<h4 style="font-size:12.5px;margin:16px 0 8px;color:var(--pine)">附加毕业条件</h4>' +
      PROGRAM.extra.map(e => '<div class="condrow"><b>' + e.name + '</b><span class="chip ' + (e.state === '进行中' ? 'chip-g' : e.state === '待对接' ? 'chip-lake' : 'chip-mist') + '">' + e.state + '</span><span class="need">' + e.need + '</span></div>').join('') +
      '<p class="muted" style="margin-top:14px">「待对接」表示数据源尚未接通，不填 0、不猜测。接通后逐项与教务、学工、体育部门实时核对。</p>' });
}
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
  if (S.resKind !== 'all' && r.kind !== S.resKind) return false;
  const q = (S.resQ || '').trim();
  if (!q) return true;
  return (r.name + r.provider + r.desc + r.use).indexOf(q) >= 0 || r.courses.some(c => c.indexOf(q) >= 0);
}
function recentChips() {
  return '<span>' + IC('clock') + '最近使用</span>' + (S.resUse.length ? S.resUse.slice(0, 4).map(u => { const r = resById(u.id); return r ? '<button class="chip" data-res="' + r.id + '">' + IC(r.icon) + r.name + '</button>' : ''; }).join('') : '<span class="muted">还没有记录，点「去使用」开始</span>');
}
function favChips() {
  return S.favRes.length ? S.favRes.map(id => { const r = resById(id); return r ? '<button class="chip chip-gold" data-res="' + id + '">' + IC('star') + r.name + '</button>' : ''; }).join('') : '<span class="muted">点卡片右上角星标，收藏常用资源</span>';
}
function useRows(n, withGo) {
  if (!S.resUse.length) return '<div class="empty">' + IC('library') + '还没有使用记录，点任意资源的「去使用」开始</div>';
  return S.resUse.slice(0, n).map(u => {
    const r = resById(u.id); if (!r) return '';
    return '<div class="use-row"><span class="at-ic ' + kindCls(r.kind) + '">' + IC(r.icon) + '</span><div class="ur-b"><b>' + r.name + '</b><span>' + r.provider + ' · ' + r.use + '</span></div>' +
      (withGo ? '<button class="btn btn-o btn-sm" data-resuse="' + r.id + '">' + IC('ext') + '再用一次</button>' : '<time>' + u.t + '</time>') + '</div>';
  }).join('');
}
function resCard(r) {
  const fav = S.favRes.indexOf(r.id) >= 0;
  return '<div class="res-card" data-res="' + r.id + '"><div class="rc-top"><span class="at-ic ' + kindCls(r.kind) + '">' + IC(r.icon) + '</span>' +
    '<div class="rc-t"><b>' + r.name + '</b><span>' + r.provider + '</span></div>' +
    '<button class="fav' + (fav ? ' on' : '') + '" data-favres="' + r.id + '" title="' + (fav ? '取消收藏' : '收藏') + '">' + IC('star') + '</button></div>' +
    '<p>' + r.desc + '</p>' +
    '<div class="rc-m"><span class="chip ' + kindChip(r.kind) + '">' + r.kind + '</span><span class="chip">' + IC('target') + r.use + '</span></div>' +
    (r.courses.length ? '<div class="rc-c">' + r.courses.map(c => '<span class="chip chip-mist">' + IC('book') + c + '</span>').join('') + '</div>' : '') +
    '<div class="rc-f"><span class="url">' + r.url.replace('https://', '') + '</span><button class="btn btn-p btn-sm" data-resuse="' + r.id + '">' + IC('ext') + '去使用</button></div></div>';
}
function buildRes() {
  const counts = {}; RESOURCES.forEach(r => { counts[r.kind] = (counts[r.kind] || 0) + 1; });
  const kinds = [['all', '全部', RESOURCES.length]].concat(RES_KINDS.map(k => [k, k, counts[k] || 0]));
  const filters = kinds.map(k => '<button data-reskind="' + k[0] + '" class="' + (S.resKind === k[0] ? 'on' : '') + '">' + k[1] + '<i>' + k[2] + '</i></button>').join('');
  const curSem = SEMESTERS.find(s => s.cur) || SEMESTERS[0];
  const courseChips = curSem.courses.map(c => '<button class="chip chip-g' + (S.resQ === c.name ? ' on' : '') + '" data-rescourse="' + c.name + '">' + IC('book') + c.name + '</button>').join('');
  const stats = '<div class="map-stats"><div><b>' + RESOURCES.length + '</b><span>资源入口</span></div><div><b>' + RES_KINDS.length + '</b><span>资源类别</span></div><div><b>128 万</b><span>汇雅电子书 · 种</span></div><div><b id="resUseStat">' + S.resUse.length + '</b><span>我的使用记录</span></div></div>';
  const head = '<div class="panel res-head"><div class="phead">' + IC('library') + '<h3>超星资源与学习工具</h3><span class="rule"></span><span class="more" id="resCount"></span></div>' +
    '<p class="res-lead">学校已购的图书与课程资源、能直接上手的 AI 工具、学习通小程序与校园服务，都收在这一页。点「去使用」直达对应平台，使用记录写进成长档案的「资源足迹」——在这里学，也在这里看自己学得怎么样。</p>' + stats +
    '<div class="res-tools"><div class="res-search">' + IC('search') + '<input id="resSearch" placeholder="搜资源、课程或用途，如：电工 / 报告 / 实验" value="' + esc(S.resQ) + '"><button class="rc-x" id="resClear" data-resclear title="清空筛选">' + IC('x') + '</button></div><div class="filters res-kinds">' + filters + '</div></div>' +
    '<div class="res-courses"><span>按本学期课程找：</span>' + courseChips + '</div>' +
    '<p class="muted" style="margin-top:10px">入口为各平台公网地址，账号与权限以学校统一身份认证为准；馆藏量与使用次数为演示口径，平台内学习行为数据待对接。</p></div>';
  const mine = '<div class="panel"><div class="phead">' + IC('star') + '<h3>我的收藏与足迹</h3><span class="rule"></span><span class="more">' + S.favRes.length + ' 收藏 · ' + S.resUse.length + ' 次使用</span></div>' +
    '<div class="fav-row" id="favRow">' + favChips() + '</div><h4 class="jd-h">最近使用</h4><div id="resRecent">' + useRows(5, true) + '</div>' +
    '<p class="muted" style="margin-top:10px">只记录你自己点开的入口，不采集平台内的学习行为；行为数据接通后再补学习时长与完成率。</p></div>';
  const tabs = '<div class="tabs"><button data-feed="news" class="' + (S.feed === 'news' ? 'on' : '') + '">产业资讯</button><button data-feed="acts" class="' + (S.feed === 'acts' ? 'on' : '') + '">校园活动</button></div>';
  const items = (S.feed === 'news' ? NEWS : ACTIVITIES).map(f =>
    '<div class="feed-item"><b>' + f.title + '</b><div class="fm"><span class="chip ' + (S.feed === 'news' ? 'chip-lake' : 'chip-g') + '">' + f.tag + '</span><span>' + IC('info') + f.source + '</span><span>' + IC('clock') + f.date + '</span>' + (f.place ? '<span>' + IC('pin') + f.place + '</span>' : '') + '</div></div>').join('');
  const feed = '<div class="panel"><div class="phead">' + IC('bell') + '<h3>产业资讯与校园活动</h3><span class="rule"></span><span class="more">教务审核后发布</span></div>' + tabs + items +
    '<p class="muted" style="margin-top:10px">资讯注明来源与日期，活动经主办部门确认；岗位与薪资类内容一律先审后发。</p></div>';
  setTimeout(renderResGrid, 0);
  return head + '<div class="res-grid" id="resGrid"></div><div class="grid res-bottom">' + mine + feed + '</div>';
}
function renderResGrid() {
  const grid = $('#resGrid'); if (!grid) return;
  const list = RESOURCES.filter(resMatch);
  grid.innerHTML = list.length ? list.map(resCard).join('') : '<div class="empty" style="grid-column:1/-1">' + IC('search') + '没有匹配的资源，换个关键词或类别试试</div>';
  const c = $('#resCount'); if (c) c.textContent = list.length + ' / ' + RESOURCES.length + ' 个入口';
  const inp = $('#resSearch'); if (inp && inp.value !== S.resQ) inp.value = S.resQ;
  const x = $('#resClear'); if (x) x.style.display = S.resQ ? 'grid' : 'none';
  $$('[data-reskind]').forEach(b => b.classList.toggle('on', b.dataset.reskind === S.resKind));
  $$('[data-rescourse]').forEach(b => b.classList.toggle('on', b.dataset.rescourse === S.resQ));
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
  const rc = $('#recentRow'); if (rc) rc.innerHTML = recentChips();
  const uc = $('#useCount'); if (uc) uc.textContent = S.resUse.length;
  const rr = $('#resRecent'); if (rr) rr.innerHTML = useRows(5, true);
  const fr = $('#favRow'); if (fr) fr.innerHTML = favChips();
  const ar = $('#archRecent'); if (ar) ar.innerHTML = useRows(6, false);
  const st = $('#resUseStat'); if (st) st.textContent = S.resUse.length;
}

/* ---------- 小鹭学伴 · AI 工作台 ---------- */
const ALL_INTENTS = () => CHAT_INTENTS.concat(CHAT_INTENTS_EXTRA);
let demo = { on: false, step: 0, auto: false, timer: null, applied: {}, snap: null };

function cardHtml(kind) {
  if (kind === 'lab') return '<div class="dc"><div class="dc-h">' + IC('check') + '学习通 · 实验提交记录<span>2026-2027-1</span></div>' +
    LAB_RECORDS.map(r => '<div class="dc-row"><b>' + r.no + '</b><span class="dc-n">' + r.name + '</span><span class="chip ' + (r.state === '已交' ? 'chip-g' : r.state === '缺交' ? 'chip-clay' : 'chip-mist') + '">' + r.state + '</span><span class="dc-v">' + (r.score === null ? '—' : r.score + ' 分') + '</span><small>' + r.at + '</small></div>').join('') + '</div>';
  if (kind === 'grade') return '<div class="dc"><div class="dc-h">' + IC('trend') + '平时分构成 · 电工与电子技术<span>2026-2027-1</span></div>' +
    '<div class="dc-w">实验 30 · 作业 20 · 考勤 10 · 期末 40</div>' +
    GRADE_PARTS.map(g => '<div class="dc-g"><span class="dc-k">' + g.k + '</span><span class="dc-bar"><i style="width:' + g.w + '%"></i></span><b>' + g.w + '%</b><small>' + g.v + '</small></div>').join('') +
    '<div class="dc-f">' + IC('spark') + '补交实验二后按两次均分 83.5 计，平时分可回补约 <b>12.8 分</b>。</div></div>';
  if (kind === 'lib') return '<div class="dc"><div class="dc-h">' + IC('book') + '图书馆 · 借阅与馆藏<span>11-30 查询</span></div>' +
    LIB_LOANS.map(l => '<div class="dc-row"><b>' + IC('book') + '</b><span class="dc-n">' + l.t + '<small>' + l.call + '</small></span><span class="chip ' + (l.state === '在借' ? 'chip-gold' : 'chip-g') + '">' + l.state + '</span><small>' + l.at + '</small></div>').join('') + '</div>';
  if (kind === 'res') return '<div class="dc"><div class="dc-h">' + IC('library') + '这节课能用的入口<span>资源中心挂接</span></div>' +
    ['r-fanya', 'r-lib'].map(id => { const r = resById(id); return '<div class="use-row"><span class="at-ic ' + kindCls(r.kind) + '">' + IC(r.icon) + '</span><div class="ur-b"><b>' + r.name + '</b><span>' + r.provider + ' · ' + r.use + '</span></div><button class="btn btn-p btn-sm" data-resuse="' + r.id + '">' + IC('ext') + '去使用</button></div>'; }).join('') + '</div>';
  if (kind === 'done') {
    const planN = WEEK_PLAN.filter(w => S.planDone[w.id]).length;
    return '<div class="dc"><div class="dc-h">' + IC('check') + '本次闭环写入<span>真实状态，可去对应页核对</span></div>' +
      '<div class="dc-stats"><div><b>' + planN + '/5</b><span>本周方案</span></div><div><b>' + S.records.length + '</b><span>成长档案条数</span></div><div><b>12-04</b><span>实验二截止</span></div></div>' +
      '<div class="dc-f">' + IC('info') + '记录只写事实与证据；成绩认定仍以教务 / 学院为准。</div></div>';
  }
  return '';
}
function msgHtml(m, i, compact) {
  if (m.who === 'me') return '<div class="msg me"><div class="mava">' + esc(S.nick[0]) + '</div><div class="bub">' + esc(m.t) + '</div></div>';
  let act = '';
  if (m.act && typeof m.act === 'object') act = '<button class="btn btn-o btn-sm" data-page="' + m.act.page + '">' + m.act.label + IC('arrow') + '</button>';
  else if (m.act === 'plan') act = '<button class="btn btn-g btn-sm" data-demo-act="plan"' + (demo.applied.plan ? ' disabled' : '') + '>' + IC('check') + (demo.applied.plan ? '已勾进本周方案' : '把第 1 步勾进本周方案') + '</button>';
  else if (m.act === 'record') act = '<button class="btn btn-g btn-sm" data-demo-act="record"' + (demo.applied.record || !demo.applied.plan ? ' disabled' : '') + '>' + IC('idcard') + (demo.applied.record ? '已写入成长档案' : '写一条成长记录') + '</button>';
  else if (m.act === 'archive') act = '<button class="btn btn-o btn-sm" data-page="archive">' + IC('idcard') + '去档案核对' + IC('arrow') + '</button>';
  return '<div class="msg"><div class="mava">' + IC('spark') + '</div><div class="bub">' + esc(m.t) + (m.card && !compact ? cardHtml(m.card) : '') + (m.src ? '<span class="src">' + m.src + '</span>' : '') + act + '</div></div>';
}
function renderMsgs(sel, limit) {
  const box = $(sel || '#msgs'); if (!box) return;
  const compact = !!limit;
  let html = compact ? '' : '<div class="msg"><div class="mava">' + IC('spark') + '</div><div class="bub">你好，我是小鹭。我现在还没接真实模型，回答以培养方案和你的档案为限。我会<b>说正在发生的事、说具体卡点、说 15 分钟能做的步骤</b>；不说空泛鼓励、不说模糊承诺、不说无法核实的事。<span class="src">示意对话 · 未接真实模型 · 输入 / 调用技能</span></div></div>';
  let list = S.chat;
  if (compact) {
    const rev = S.chat.slice().reverse();
    const me = rev.find(m => m.who === 'me'), ai = rev.find(m => m.who === 'ai');
    list = [me, ai].filter(Boolean);
  }
  html += list.map(m => msgHtml(m, 0, compact)).join('');
  box.innerHTML = html; box.scrollTop = box.scrollHeight;
}
function renderDemo() {
  const box = $('#msgs'); if (!box) return;
  box.innerHTML = DEMO_FLOW.slice(0, demo.step + 1).map((m, i) => msgHtml(m, i)).join('');
  box.scrollTop = box.scrollHeight;
}
function paintChat() {
  if (cur !== 'chat') return;
  $('#page').innerHTML = buildChat();
  setTimeout(() => { demo.on ? renderDemo() : renderMsgs(); }, 0);
}
function chatSend(text, sel, limit) {
  if (!text) return;
  const box = $(sel || '#msgs'); if (!box) return;
  if (!limit) { const sp = $('#skillPop'); if (sp) sp.classList.remove('on'); }
  S.chatStarted = true;
  S.chat.push({ who: 'me', t: text }); save(); renderMsgs(sel, limit);
  box.insertAdjacentHTML('beforeend', '<div class="msg" id="typing"><div class="mava">' + IC('spark') + '</div><div class="bub"><span class="typing"><i></i><i></i><i></i></span></div></div>');
  box.scrollTop = box.scrollHeight;
  setTimeout(() => {
    let intent = null, best = 0;
    ALL_INTENTS().forEach(it => it.kw.forEach(k => { if (text.includes(k) && k.length > best) { best = k.length; intent = it; } }));
    if (intent) intent.reply.forEach(r => S.chat.push({ who: 'ai', t: r.t, src: r.src, act: r.act, card: r.card }));
    else S.chat.push({ who: 'ai', t: CHAT_FALLBACK.t, src: CHAT_FALLBACK.src });
    save(); renderMsgs(sel, limit);
  }, 480);
}
function xlSend(v) {
  if (!v) return;
  S.chatStarted = true; save(); go('chat');
  setTimeout(() => chatSend(v), 0);
}
function demoStart() {
  demo.snap = { plan: !!S.planDone.w1 };
  demo.on = true; demo.step = 0; demo.applied = {}; demo.auto = false; clearInterval(demo.timer);
  S.chatStarted = true; save(); go('chat');
  toast('流程演示开始：实验报告补交闭环', 'route');
}
function demoExit() { demo.on = false; demo.auto = false; clearInterval(demo.timer); go('chat'); }
function demoReset() {
  if (demo.snap) { S.planDone.w1 = demo.snap.plan; S.records = S.records.filter(r => r.id !== 'demo-lab'); save(); }
  demo.step = 0; demo.applied = {}; demo.auto = false; clearInterval(demo.timer); paintChat();
  toast('演示已重置，写入的状态已还原', 'swap');
}
function demoStep(d) { demo.step = Math.max(0, Math.min(DEMO_FLOW.length - 1, demo.step + d)); paintChat(); }
function demoTick() {
  if (!demo.on || cur !== 'chat') { clearInterval(demo.timer); demo.auto = false; return; }
  if (demo.step < DEMO_FLOW.length - 1) { demo.step++; paintChat(); }
  else { demo.auto = false; clearInterval(demo.timer); paintChat(); }
}
function demoAuto() { demo.auto = !demo.auto; clearInterval(demo.timer); if (demo.auto) demo.timer = setInterval(demoTick, 2600); paintChat(); }
function demoAct(kind) {
  if (kind === 'plan') { S.planDone.w1 = true; demo.applied.plan = true; save(); toast('已勾进本周方案：交掉电工实验报告第 2 次', 'check'); }
  if (kind === 'record') {
    if (!S.records.some(r => r.id === 'demo-lab')) S.records = [{ id: 'demo-lab', title: '核对电工实验提交记录', date: '11-30', type: '练习', text: '学习通显示实验二缺交（截止 12-04 17:00），实验一 82 分。按模板补齐读数与单位两栏后，今天课上交李工。' }].concat(S.records);
    demo.applied.record = true; save(); toast('已写入成长档案 · 证据：学习通提交记录 11-30', 'idcard');
  }
  paintChat();
}
function skillPopHtml() {
  return '<div class="skill-pop" id="skillPop">' + XUEBAN_SKILLS.map(s => '<button data-skillpick="' + s.prompt + '"><span class="sp-ic">' + IC(s.icon) + '</span><span class="sp-b"><b>' + s.name + '</b><small>' + s.desc + '</small></span><span class="sp-go">' + IC('arrow') + '</span></button>').join('') + '</div>';
}
function composerHtml(stage) {
  const id = stage ? 'xlInput' : 'chatInput';
  const send = stage ? 'data-xlsend' : 'data-send';
  return '<div class="xl-composer' + (stage ? ' big' : '') + '"><div class="xc-box">' +
    '<button class="xc-skill" data-skillmenu title="输入 / 也可调用技能">' + IC('spark') + '<span>/ 技能</span></button>' +
    '<input id="' + id + '" placeholder="今天需要小鹭帮你做什么？输入 / 调用更多技能">' +
    '<button class="send-btn" ' + send + '>' + IC('send') + '</button></div>' +
    '<div class="xc-foot"><span>' + IC('shield') + '示意对话 · 未接真实模型 · 数据为演示口径</span>' +
    (stage ? '<button class="btn btn-g btn-sm" data-demostart>' + IC('route') + '流程演示 · 实验报告补交闭环</button>' : '<button class="btn btn-o btn-sm" data-demostart>' + IC('route') + '流程演示</button>') +
    '</div>' + skillPopHtml() + '</div>';
}
function buildChat() {
  if (!S.chatStarted && !demo.on) {
    const pill = s => '<button class="xs-pill" data-xlpill="' + s.prompt + '">' + IC(s.icon) + '<span>' + s.prompt + '</span></button>';
    return '<div class="xl-stage"><i class="xa a1"></i><i class="xa a2"></i><i class="xa a3"></i>' +
      '<div class="xs-hi">Hi，我是 <em>小鹭</em></div>' +
      '<div class="xs-tag">说事实 · 说卡点 · 说一步就能做的事</div>' +
      '<div class="xs-ip"><i class="ring r1"></i><i class="ring r2"></i><img src="assets/egret.png" alt="小鹭"></div>' +
      '<div class="xs-data">' +
      '<button class="xd-clay" data-xlpill="' + XUEBAN_SKILLS[0].prompt + '"><span class="xd-ic">' + IC('check') + '</span><span class="xd-b"><small>学习通 · 电工与电子技术</small><b>实验二 缺交</b></span><span class="xd-v">截止 12-04</span></button>' +
      '<button class="xd-gold" data-xlpill="' + XUEBAN_SKILLS[1].prompt + '"><span class="xd-ic">' + IC('trend') + '</span><span class="xd-b"><small>课程考核构成 · 实验 30%</small><b>补交可回补平时分</b></span><span class="xd-v">+12.8 分</span></button>' +
      '<button class="xd-lake" data-xlpill="我借的《电路分析基础》什么时候应还"><span class="xd-ic">' + IC('book') + '</span><span class="xd-b"><small>图书馆 · 我的借阅 · 第 2 版</small><b>电路分析基础</b></span><span class="xd-v">12-12 应还</span></button>' +
      '</div>' +
      '<div class="xs-src"><span>对话依据</span>' +
      ['学习通 · 提交记录', '教务 · 考核构成', '图书馆 · 借阅馆藏', '资源中心 · 课程挂接'].map(s => '<span class="chip chip-mist">' + IC('lock') + s + '</span>').join('') +
      '<em>演示口径 · 接通后以平台实时数据为准</em></div>' +
      '<div class="xs-pills left">' + XUEBAN_SKILLS.slice(0, 3).map(pill).join('') + '</div>' +
      '<div class="xs-pills right">' + XUEBAN_SKILLS.slice(3).map(pill).join('') + '</div>' +
      '<div class="xs-mid">' + composerHtml(true) + '</div></div>';
  }
  const groups = [['本人自述', 'edit', false], ['学校记录', 'lock', true], ['AI 建议', 'spark', false], ['教师反馈', 'mail', true]];
  const mem = groups.map(g => {
    const items = S.memory.filter(m => m.from === g[0]);
    if (!items.length) return '';
    return '<div class="mem-group"><h5>' + IC(g[1]) + g[0] + (g[2] ? '<span class="lock">' + IC('lock') + '只读</span>' : '') + '</h5>' +
      items.map(m => '<div class="mem-item"><p>' + esc(m.text) + '</p><time>' + m.time + '</time>' + (g[2] ? '' : '<button class="del" data-delmem="' + m.id + '">' + IC('trash') + '</button>') + '</div>').join('') + '</div>';
  }).join('');
  const rail = demo.on ? '<div class="demo-rail"><div class="dr-l">' + IC('route') + '<b>流程演示 · 实验报告补交闭环</b><span class="dr-step">' + (demo.step + 1) + ' / ' + DEMO_FLOW.length + '</span><span class="dr-bar"><i style="width:' + ((demo.step + 1) / DEMO_FLOW.length * 100) + '%"></i></span></div>' +
    '<div class="dr-r"><button class="btn btn-o btn-sm" data-demoprev' + (demo.step === 0 ? ' disabled' : '') + '>' + IC('arrowl') + '上一步</button><button class="btn btn-p btn-sm" data-demonext' + (demo.step === DEMO_FLOW.length - 1 ? ' disabled' : '') + '>下一步' + IC('arrow') + '</button><button class="btn btn-o btn-sm" data-demoauto>' + IC(demo.auto ? 'pause' : 'play') + (demo.auto ? '暂停' : '自动播放') + '</button><button class="btn btn-o btn-sm" data-demoreset>' + IC('swap') + '重置</button><button class="btn btn-o btn-sm" data-demoexit>' + IC('x') + '退出演示</button></div></div>' : '';
  const chat = '<div class="panel chat-panel"><div class="chat-head"><div class="mi">' + IC('spark') + '</div><div><b>小鹭学伴 · AI 工作台</b><span>问答 · 技能 · 流程演示</span></div><span class="chip chip-gold">' + IC('info') + '示意对话</span><button class="btn btn-o btn-sm" data-xlback>' + IC('home') + '回到工作台</button></div>' +
    rail + '<div class="msgs" id="msgs"></div>' +
    '<div class="chips-row">' + XUEBAN_SKILLS.map(s => '<button data-skillpick="' + s.prompt + '">' + s.name + '</button>').join('') + '</div>' +
    composerHtml(false) + '</div>';
  const skills = '<div class="panel"><div class="phead">' + IC('spark') + '<h3>小鹭的技能</h3><span class="rule"></span><span class="more">输入 / 调用</span></div>' +
    XUEBAN_SKILLS.map(s => '<button class="sk-row" data-skillpick="' + s.prompt + '"><span class="at-ic k-ai">' + IC(s.icon) + '</span><span class="sk-b"><b>' + s.name + '</b><small>' + s.desc + '</small></span>' + IC('arrow') + '</button>').join('') + '</div>';
  const data = '<div class="panel"><div class="phead">' + IC('trend') + '<h3>对话依据 · 我的数据</h3><span class="rule"></span><span class="more">演示口径</span></div>' +
    cardHtml('lab') + cardHtml('grade') + cardHtml('lib') +
    '<p class="muted" style="margin-top:10px">提交记录、考核构成与借阅为演示样例；接通学习通 / 教务 / 图书馆后以平台实时数据为准，缺数标「待对接」。</p></div>';
  const memory = '<div class="panel"><div class="phead">' + IC('idcard') + '<h3>小鹭记得</h3><span class="rule"></span><span class="more">按来源分组</span></div>' + mem + '<p class="muted">学校记录与教师反馈只读；本人自述与 AI 建议可删除。</p></div>';
  const boundary = '<div class="panel"><div class="boundary"><h4>' + IC('shield') + '三说三不说 · 数据边界</h4><ul><li>说正在发生的事、说具体卡点、说 15 分钟能做的步骤</li><li>不说空泛鼓励、不说模糊承诺、不说无法核实的事</li><li>成绩与认定以教务 / 学院为准；缺数显示「待对接」，不填 0</li><li>教师反馈进入记忆后学生只读，不可删改</li></ul></div></div>';
  setTimeout(() => { demo.on ? renderDemo() : renderMsgs(); }, 0);
  return '<div class="chat-grid xl-room">' + chat + '<div class="xl-side">' + skills + data + memory + boundary + '</div></div>';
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
  const week = [['周一', '约谈周文博 · 先聊兴趣再谈方向', 'chip-gold'], ['周三', '复核沈嘉禾 · 实践节点认定材料', 'chip-g'], ['周五', '与学院确认证书名录 · 低压电工 / 装配钳工', 'chip-lake']];
  const weekPanel = '<div class="panel"><div class="phead">' + IC('clock') + '<h3>本周指导节律</h3><span class="rule"></span><span class="more">试点班样例安排</span></div>' + week.map(w => '<div class="week-row"><b>' + w[0] + '</b><span>' + w[1] + '</span><span class="chip ' + w[2] + '">计划</span></div>').join('') + '<p class="muted" style="margin-top:10px">每次面谈后发一条反馈，学生端学伴记忆只读可见。</p></div>';
  return kpis + '<div class="school-grid">' + taskPanel + '<div style="display:grid;gap:18px;align-content:start">' + fbPanel + weekPanel + '</div></div>';
}
function buildMstu() {
  const rows = TEACHER_STUDENTS.map((s, i) => {
    const j = s.job ? JOBS.find(x => x.id === s.job) : null;
    return '<tr><td><div class="stu-cell"><span class="stu-ava" style="background:' + STU_COLORS[i % 6] + '">' + s.name[0] + '</span><div><b>' + s.name + '</b><span>' + s.sid + '</span></div></div></td><td>' + (j ? j.name : '<span class="chip chip-mist">未设定</span>') + '</td><td>' + s.credits + '</td><td><span class="chip ' + (s.job ? 'chip-g' : 'chip-mist') + '">' + s.state + '</span></td><td>' + s.pending + '</td><td>' + s.active + '</td><td><span class="chip ' + riskChip(s.risk) + '">' + s.risk + '</span></td><td><button class="btn btn-o btn-sm" data-student="' + s.sid + '">' + IC('eye') + '摘要</button></td></tr>';
  }).join('');
  const cat = s => /证书/.test(s.pending) ? '证书准备' : /约谈/.test(s.pending) ? '方向约谈' : /实践/.test(s.pending) ? '实践认定' : /跨行业/.test(s.pending) ? '跨行业确认' : null;
  const sums = [['证书准备', '#b07a34'], ['方向约谈', '#166349'], ['实践认定', '#3d6b75'], ['跨行业确认', '#9c3d33']].map(g => ({ name: g[0], color: g[1], n: TEACHER_STUDENTS.filter(s => cat(s) === g[0]).length }));
  const smax = Math.max.apply(null, sums.map(g => g.n));
  const sumPanel = '<div class="panel"><div class="phead">' + IC('clipboard') + '<h3>补齐项汇总</h3><span class="rule"></span><span class="more">按待办类型归集 · 5 项</span></div>' +
    sums.map(g => '<div class="dist-row"><span class="dn">' + g.name + '</span><span class="db"><i style="width:' + (g.n / smax * 100) + '%;background:' + g.color + '"></i></span><span class="dv">' + g.n + '</span></div>').join('') +
    '<p class="muted" style="margin-top:12px">口径：仅统计跟进的 6 人；「—」表示当前无待补齐项。</p></div>';
  const act = '<div class="panel"><div class="phead">' + IC('wave') + '<h3>风险与活跃</h3><span class="rule"></span></div><div class="engage-grid">' +
    [['1', '高风险', '赵小满 · 12 周未探索'], ['2', '中风险', '周文博 / 李慕白'], ['2', '今天活跃', '林知远 / 沈嘉禾'], ['1', '8 天未活跃', '赵小满 · 建议约谈']].map(e => '<div class="eg"><b>' + e[0] + '</b><span>' + e[1] + '</span><small>' + e[2] + '</small></div>').join('') + '</div></div>';
  return '<div class="panel"><div class="phead">' + IC('users') + '<h3>我的学生</h3><span class="rule"></span><span class="more">新能源 2601 · 6 人 · 点击摘要看补齐项</span></div><table class="stu-table"><thead><tr><th>学生</th><th>目标方向</th><th>学分</th><th>状态</th><th>待办</th><th>活跃</th><th>风险</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
    '<div class="grid" style="grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);margin-top:18px">' + sumPanel + act + '</div>';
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
  const struct = '<div class="panel"><div class="phead">' + IC('award') + '<h3>培养方案学分结构</h3><span class="rule"></span><span class="more">148 学分 · 2632 学时</span></div><div class="cred-bar">' +
    PROGRAM.parts.map(pt => '<i style="width:' + (pt.value / PROGRAM.credits * 100) + '%;background:' + pt.color + '" title="' + pt.name + ' ' + pt.value + '"></i>').join('') + '</div><div class="cred-legend">' +
    PROGRAM.parts.map(pt => '<span><i style="background:' + pt.color + '"></i>' + pt.name + ' ' + pt.value + '</span>').join('') + '</div>' +
    '<p class="muted" style="margin-top:12px">实践学时 1638，占总学时 62%；SGAVE 模块 15 学分在第 5 学期路线分流后认定。结构口径与教务培养方案一致。</p></div>';
  return kpis + '<div class="school-grid"><div style="display:grid;gap:18px;align-content:start">' + dist + struct + '</div><div style="display:grid;gap:18px;align-content:start">' + risks + engage + '</div></div>';
}
function buildAnode() {
  const cards = NODES.map(n => {
    const st = n.state === 'done' ? '<span class="chip chip-g">已触发</span>' : n.state === 'now' ? '<span class="chip chip-gold">进行中</span>' : '<span class="chip chip-mist">未到期</span>';
    const dt = n.data === '已具备' ? '<span class="chip chip-lake">数据已具备</span>' : '<span class="chip chip-clay">数据待对接</span>';
    return '<button class="node-card' + (n.state === 'now' ? ' now' : '') + '" data-node="' + n.id + '"><div class="nm">' + IC('calendar') + n.m + '</div><b>' + n.label + '</b><div class="nw">' + n.when + '</div><div class="chips">' + st + dt + '</div></button>';
  }).join('');
  const rules = '<div class="panel"><div class="phead">' + IC('shield') + '<h3>频控与降级规则</h3><span class="rule"></span></div><div class="boundary"><ul><li>每日最多 1 条提醒，学生可推迟；推迟不补发、不叠加</li><li>一封信只讲一件事，落地动作直达对应页面</li><li>数据未对接的节点降级为课程提醒，不填 0、不猜测</li><li>成绩与认定类内容仅展示本人数据，不排名、不对比</li></ul></div></div>';
  const gaps = [['作业提交与正确率', '教学平台', '节律体检 / 期中补强'], ['错题知识点', '教学平台', '期中补强'], ['学期成绩', '教务系统', '成绩解读'], ['技能证书名录', '二级学院', '返乡实践'], ['第二课堂学分', '学工与团委', '毕业核对'], ['离校核对项', '教务 / 图书馆', '离校清单']];
  const dataPanel = '<div class="panel"><div class="phead">' + IC('swap') + '<h3>待对接数据清单</h3><span class="rule"></span><span class="more">' + gaps.length + ' 项 · 对接前节点降级呈现</span></div>' +
    gaps.map(g => '<div class="condrow"><b>' + g[0] + '</b><span class="chip chip-clay">待对接</span><span class="need">' + g[1] + ' · ' + g[2] + '</span></div>').join('') + '</div>';
  return '<div class="panel"><div class="phead">' + IC('flag') + '<h3>学年服务节点</h3><span class="rule"></span><span class="more">一期 12 个 · 一封信一件事 · 每日最多 1 条，可推迟</span></div><div class="node-grid">' + cards + '</div></div>' +
    '<div class="grid" style="grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);margin-top:18px">' + rules + dataPanel + '</div>';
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
  const rules = '<div class="panel"><div class="phead">' + IC('shield') + '<h3>审核口径</h3><span class="rule"></span></div><div class="boundary"><ul><li>岗位：企业采集 ＋ 人工审核，薪资与规模注明口径后方可入库</li><li>资讯：注明来源与日期，不改编原文结论</li><li>活动：主办部门确认时间地点后方可发布</li><li>发布后进入学生端「资源中心 · 产业资讯与校园活动」；下架需教务复核</li></ul></div></div>';
  const cat = r => r.from === '企业采集' ? '企业采集' : /团委|学院|学工/.test(r.from) ? '校内部门' : '官方 / 媒体';
  const groups = [['企业采集', '#b07a34'], ['校内部门', '#166349'], ['官方 / 媒体', '#3d6b75']].map(g => ({ name: g[0], color: g[1], n: S.reviews.filter(r => cat(r) === g[0]).length }));
  const gmax = Math.max.apply(null, groups.map(g => g.n));
  const srcPanel = '<div class="panel"><div class="phead">' + IC('grid') + '<h3>来源分布</h3><span class="rule"></span><span class="more">在审 ＋ 已发布 ' + S.reviews.length + ' 条</span></div>' +
    groups.map(g => '<div class="dist-row"><span class="dn">' + g.name + '</span><span class="db"><i style="width:' + (g.n / gmax * 100) + '%;background:' + g.color + '"></i></span><span class="dv">' + g.n + '</span></div>').join('') +
    '<p class="muted" style="margin-top:12px">企业采集条目一律先审后发；官方与媒体资讯保留原文链接备查。</p></div>';
  return '<div class="panel"><div class="phead">' + IC('shield') + '<h3>内容审核</h3><span class="rule"></span><span class="more">' + S.reviews.filter(r => r.state === '待审核').length + ' 条待审核</span></div><table class="stu-table"><thead><tr><th>类型</th><th>标题</th><th>来源</th><th>状态</th><th>操作</th></tr></thead><tbody>' + rows + '</tbody></table><p class="muted" style="margin-top:12px">岗位入库需企业采集 ＋ 人工审核；资讯与活动注明来源后方可发布。发布后进入学生端「资源中心 · 产业资讯与校园活动」。</p></div>' +
    '<div class="grid" style="grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);margin-top:18px">' + rules + srcPanel + '</div>';
}

/* ---------- 页面级事件 ---------- */
window.pageClick = function (e) {
  const t = e.target; let el;
  const hit = sel => t.closest(sel);
  /* 学习工作台 · 本周方案 / 课程 / 资源 */
  if (el = hit('[data-plan]')) {
    const id = el.dataset.plan, w = WEEK_PLAN.find(x => x.id === id);
    S.planDone[id] = !S.planDone[id]; save();
    if (S.planDone[id]) toast('方案已完成：' + w.t, 'check');
    return go('today');
  }
  if (el = hit('[data-course]')) return courseDrawer(+el.dataset.course);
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
  if (el = hit('[data-reskind]')) { S.resKind = el.dataset.reskind; save(); return renderResGrid(); }
  if (el = hit('[data-rescourse]')) { S.resQ = S.resQ === el.dataset.rescourse ? '' : el.dataset.rescourse; S.resKind = 'all'; save(); return renderResGrid(); }
  if (hit('[data-resclear]')) { S.resQ = ''; S.resKind = 'all'; save(); return renderResGrid(); }
  if (hit('[data-wbsend]')) { const inp = $('#wbChatInput'); if (!inp) return; const v = inp.value.trim(); inp.value = ''; return chatSend(v, '#wbMsgs', 6); }
  if (el = hit('[data-wbchip]')) return chatSend(el.dataset.wbchip, '#wbMsgs', 6);
  /* 学伴 AI 工作台 · 舞台 / 技能 / 流程演示 */
  if (hit('[data-xlsend]')) { const inp = $('#xlInput'); if (!inp) return; const v = inp.value.trim(); inp.value = ''; return xlSend(v); }
  if (el = hit('[data-xlpill]')) return xlSend(el.dataset.xlpill);
  if (el = hit('[data-skillpick]')) {
    const p = el.dataset.skillpick;
    if (cur === 'chat' && !demo.on) { const sp = $('#skillPop'); if (sp) sp.classList.remove('on'); return chatSend(p); }
    return xlSend(p);
  }
  if (hit('[data-skillmenu]')) { const sp = $('#skillPop'); if (sp) sp.classList.toggle('on'); return; }
  if (hit('[data-xlback]')) { S.chatStarted = false; demo.on = false; demo.auto = false; clearInterval(demo.timer); save(); return go('chat'); }
  if (hit('[data-demostart]')) return demoStart();
  if (hit('[data-demonext]')) return demoStep(1);
  if (hit('[data-demoprev]')) return demoStep(-1);
  if (hit('[data-demoauto]')) return demoAuto();
  if (hit('[data-demoreset]')) return demoReset();
  if (hit('[data-demoexit]')) return demoExit();
  if (el = hit('[data-demo-act]')) return demoAct(el.dataset.demoAct);
  if (el = hit('[data-res]')) { if (el.classList.contains('res-card') && t.closest('button')) return; return resDrawer(el.dataset.res); }
  if (el = hit('[data-jobdetail]')) { if (!t.closest('button')) return jobDrawer(el.dataset.jobdetail); }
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
  if (el = hit('[data-review]')) { S.reviews[+el.dataset.review].state = '已发布'; save(); toast('已发布，进入学生端资源中心', 'check'); return go('areview'); }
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

/* 资源检索：只重绘卡片栅格，保留输入焦点与滚动位置 */
document.addEventListener('input', e => {
  if (e.target.id === 'resSearch') { S.resQ = e.target.value; save(); renderResGrid(); }
  if (e.target.id === 'chatInput' || e.target.id === 'xlInput') {
    const sp = $('#skillPop'); if (sp) sp.classList.toggle('on', /\/$/.test(e.target.value));
  }
});

init();