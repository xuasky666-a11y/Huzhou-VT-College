/* 湖职·一鹭同行 PC 汇报优化版 v2 — 页面：岗位 / 档案 / 学伴 / 学校端 */
'use strict';
const STU_COLORS = ['#c6dbe2', '#cfe0c6', '#efe0c2', '#e6cfc6', '#bcd6cf', '#d8c9b8'];
const riskChip = r => r === '高' ? 'chip-clay' : r === '中' ? 'chip-gold' : 'chip-g';

/* ---------- 岗位地图 ---------- */
function allJobs() { return JOBS.concat(JOB_LIB_EXTRA, typeof JOB_LIB_V25 !== 'undefined' ? JOB_LIB_V25 : []); }
function filteredJobs() {
  return allJobs().filter(j => (S.filter === 'all' || j.tag === S.filter) && (!S.city || j.city === S.city));
}
function buildCityMap() {
  const counts = {};
  allJobs().forEach(j => { counts[j.city] = (counts[j.city] || 0) + 1; });
  const hub = CITIES.find(c => c.id === 'huzhou');
  const L = S.mapLayers;
  const cls = ['map-canvas', L.jobs ? '' : 'hide-jobs', L.ind ? '' : 'hide-ind', L.route ? '' : 'hide-route', L.label ? '' : 'hide-label'].filter(Boolean).join(' ');
  let svg = '<svg class="map-overlay" viewBox="0 0 760 620" xmlns="http://www.w3.org/2000/svg">';
  svg += '<defs><filter id="mBlur" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="14"/></filter>' +
    '<radialGradient id="pinG" cx="50%" cy="42%" r="60%"><stop offset="0" stop-color="#fffdf6" stop-opacity=".9"/><stop offset="1" stop-color="#fffdf6" stop-opacity="0"/></radialGradient></defs>';
  /* 漂移雾带：给插画加一层空气感 */
  svg += '<g class="ly-mist" filter="url(#mBlur)" fill="#fffdf6"><ellipse cx="200" cy="120" rx="150" ry="34" opacity=".30"><animateTransform attributeName="transform" type="translate" values="0 0; 60 10; 0 0" dur="26s" repeatCount="indefinite"/></ellipse>' +
    '<ellipse cx="560" cy="470" rx="180" ry="30" opacity=".22"><animateTransform attributeName="transform" type="translate" values="0 0; -70 -8; 0 0" dur="32s" repeatCount="indefinite"/></ellipse></g>';
  /* 水面波光 */
  svg += '<g class="ly-mist" fill="none" stroke="#fffdf6" stroke-width="1.6" stroke-linecap="round"><path d="M430 180c14-7 28-7 42 0s28 7 42 0" opacity=".5"><animate attributeName="opacity" values=".5;.15;.5" dur="5s" repeatCount="indefinite"/></path>' +
    '<path d="M500 250c14-7 28-7 42 0s28 7 42 0" opacity=".35"><animate attributeName="opacity" values=".35;.1;.35" dur="7s" repeatCount="indefinite"/></path>' +
    '<path d="M380 230c12-6 24-6 36 0s24 6 36 0" opacity=".3"><animate attributeName="opacity" values=".3;.08;.3" dur="6s" repeatCount="indefinite"/></path></g>';
  /* 省界（示意）与区域名 */
  svg += '<g class="ly-label"><path d="M760 340C680 380 640 430 560 500S440 580 400 620" fill="none" stroke="#8a7d5f" stroke-width="1.4" stroke-dasharray="7 5" opacity=".55"/>' +
    '<text x="716" y="366" font-size="12" fill="#6b6046" font-family="Songti SC,serif" letter-spacing="3" opacity=".8">江 苏</text>' +
    '<text x="40" y="566" font-size="12" fill="#6b6046" font-family="Songti SC,serif" letter-spacing="3" opacity=".8">浙 江</text>' +
    '<text x="470" y="208" text-anchor="middle" font-size="19" fill="#1f5b68" opacity=".72" font-family="Songti SC,serif" letter-spacing="6">太 湖</text>' +
    '<text x="52" y="300" font-size="10" fill="#4c6b52" font-family="Songti SC,serif" letter-spacing="1" opacity=".85">天目山余脉</text>' +
    '<text x="56" y="478" font-size="10" fill="#4c6b52" font-family="Songti SC,serif" letter-spacing="1" opacity=".85">安吉竹海</text>' +
    '<path d="M118 316C180 330 230 290 285 262" fill="none" stroke="#3d6b75" stroke-width="1.8" stroke-opacity=".45"/><text x="176" y="300" font-size="9.5" fill="#3d6b75" opacity=".8">西苕溪</text></g>';
  /* 本校辐射通勤线 */
  svg += '<g class="ly-route" fill="none">';
  CITIES.forEach(c => {
    if (c.id === 'huzhou') return;
    const sel = S.city === c.id;
    svg += '<path d="M' + hub.x + ' ' + hub.y + ' L' + c.x + ' ' + c.y + '" stroke="#c19a3d" stroke-opacity="' + (sel ? '.85' : '.34') + '" stroke-width="' + (sel ? 2.2 : 1.3) + '" stroke-dasharray="5 6"><animate attributeName="stroke-dashoffset" values="0;-22" dur="' + (sel ? '1.2s' : '3.4s') + '" repeatCount="indefinite"/></path>';
  });
  svg += '</g>';
  /* 城市岗位点 */
  svg += '<g class="ly-jobs">';
  CITIES.forEach(c => {
    const n = counts[c.id] || 0, r = 6 + n * 2.2, sel = S.city === c.id, isHub = c.id === 'huzhou', empty = n === 0;
    svg += '<g data-city="' + c.id + '" class="citynode" style="cursor:pointer">';
    svg += '<circle cx="' + c.x + '" cy="' + c.y + '" r="' + (r + 12) + '" fill="url(#pinG)" opacity="' + (sel ? '.9' : isHub ? '.7' : '.45') + '"/>';
    svg += '<circle cx="' + c.x + '" cy="' + c.y + '" r="' + (r + 8) + '" fill="' + (sel || isHub ? '#c19a3d' : '#166349') + '" opacity="' + (sel ? '.30' : isHub ? '.20' : empty ? '.06' : '.13') + '"/>';
    if (sel) svg += '<circle cx="' + c.x + '" cy="' + c.y + '" r="' + (r + 4) + '" fill="none" stroke="#c19a3d" stroke-width="1.6" opacity=".7"><animate attributeName="r" values="' + (r + 2) + ';' + (r + 12) + ';' + (r + 2) + '" dur="2s" repeatCount="indefinite"/><animate attributeName="opacity" values=".7;.1;.7" dur="2s" repeatCount="indefinite"/></circle>';
    if (isHub) svg += '<circle cx="' + c.x + '" cy="' + c.y + '" r="' + (r + 5) + '" fill="none" stroke="#c19a3d" stroke-width="1.6" stroke-dasharray="3 3"><animateTransform attributeName="transform" type="rotate" values="0 ' + c.x + ' ' + c.y + ';360 ' + c.x + ' ' + c.y + '" dur="24s" repeatCount="indefinite"/></circle>';
    svg += '<circle class="core" cx="' + c.x + '" cy="' + c.y + '" r="' + r + '" fill="' + (empty ? '#fffdf6' : sel || isHub ? '#c19a3d' : '#166349') + '" stroke="#fffdf6" stroke-width="2.2"/>';
    svg += '<text x="' + c.x + '" y="' + (c.y + 4) + '" text-anchor="middle" font-size="10" font-weight="700" fill="' + (empty ? '#7d8f80' : '#fffdf6') + '" style="pointer-events:none">' + n + '</text>';
    svg += '</g>';
  });
  svg += '</g>';
  /* 地名与产业带 */
  svg += '<g class="ly-label" style="pointer-events:none">';
  CITIES.forEach(c => {
    const n = counts[c.id] || 0, r = 6 + n * 2.2, isHub = c.id === 'huzhou', empty = n === 0;
    svg += '<text x="' + c.x + '" y="' + (c.y + r + 16) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#22312b" stroke="#fffdf6" stroke-width="3" paint-order="stroke" font-family="Songti SC,serif">' + c.name + (isHub ? ' · 本校' : '') + '</text>';
    svg += '<text x="' + c.x + '" y="' + (c.y + r + 29) + '" text-anchor="middle" font-size="9.5" fill="#5f6f66" stroke="#fffdf6" stroke-width="2.5" paint-order="stroke">' + (empty ? '待入库' : c.ring) + '</text>';
  });
  svg += '</g><g class="ly-ind" style="pointer-events:none">';
  CITIES.forEach(c => {
    const ind = CITY_IND[c.id]; if (!ind) return;
    const n = counts[c.id] || 0, r = 6 + n * 2.2, w = ind.length * 9.4 + 16, iy = c.y + r + 36;
    svg += '<rect x="' + (c.x - w / 2) + '" y="' + iy + '" width="' + w + '" height="17" rx="8.5" fill="#fffdf6" fill-opacity=".92" stroke="#c9c0a6"/>' +
      '<text x="' + c.x + '" y="' + (iy + 12) + '" text-anchor="middle" font-size="9" fill="#4c6b52">' + ind + '</text>';
  });
  svg += '</g>';
  /* 指北针与比例尺 */
  svg += '<g transform="translate(40,236)"><circle r="17" fill="#fffdf6" fill-opacity=".92" stroke="#c9c0a6"/><path d="M0 -11L4.5 4 0 1 -4.5 4z" fill="#a8402f"/><path d="M0 11L4.5 -4 0 -1 -4.5 -4z" fill="#9dc0a4" opacity=".7"/><text y="30" text-anchor="middle" font-size="9" fill="#5f6f66">N</text></g>';
  svg += '<g transform="translate(36,592)"><path d="M0 0h96" stroke="#5f6f66" stroke-width="2"/><path d="M0 -4v8M96 -4v8" stroke="#5f6f66" stroke-width="2"/><text x="48" y="-8" text-anchor="middle" font-size="9" fill="#5f6f66">示意比例 · 非精确地理</text></g>';
  svg += '</svg>';
  const layerBtn = (k, t) => '<button data-maplayer="' + k + '" class="' + (L[k] ? 'on' : '') + '">' + t + '</button>';
  /* v21：缩放控件（地图区内滚轮 = 缩放，区外滚轮 = 岗位列表滚动） */
  const zoombar = '<div class="map-zoom"><button data-mapzoom="in" title="放大">＋</button><button data-mapzoom="out" title="缩小">－</button><button data-mapzoom="reset" title="重置视图">⤾</button><span id="mapZoomPct">100%</span></div>';
  const cards =
    '<div class="map-commute"><b>' + IC('clock') + '本校出发 · 通勤示意</b>' +
    ['changxing', 'deqing', 'suzhou'].map(id => '<div><span>' + CITIES.find(c => c.id === id).name + '</span><em>' + CITY_COMMUTE[id] + '</em></div>').join('') +
    '<i>演示口径 · 接通后以实时通勤为准</i></div>' +
    '<div class="map-layers"><span>图层</span>' + layerBtn('jobs', '岗位点') + layerBtn('ind', '产业带') + layerBtn('route', '通勤线') + layerBtn('label', '地名') + '<button data-mapreset class="rst">' + IC('swap') + '重置</button></div>' +
    '<div class="map-legend"><b>图例</b>' +
    '<div><i class="lg-dot" style="background:#166349"></i>在库岗位 · 点越大越多</div>' +
    '<div><i class="lg-dot" style="background:#c19a3d"></i><i class="lg-ring"></i>本校所在 · 湖州</div>' +
    '<div><i class="lg-dot" style="background:#fffdf6;border:1.6px solid #9dc0a4"></i>待入库城市</div>' +
    '<div><i class="lg-line"></i>本校辐射 · 点击城市筛选</div></div>' +
    '<div class="map-tip" id="mapTip"></div>';
  return '<div class="' + cls + '" id="mapCanvas"><div class="map-pan" id="mapPan"><img class="map-art" src="assets/taihu.jpg" alt="环太湖实景插画"><div class="map-scrim"></div>' + svg + '</div>' + cards + zoombar + '</div>';
}
/* v21：地图拖拽平移 + 滚轮缩放（指针捕获 / 点击与拖拽区分 / 边界钳制 / 视图状态跨重绘保留） */
function bindMapPan() {
  const cv = document.getElementById('mapCanvas'), pan = document.getElementById('mapPan');
  if (!cv || !pan || cv.__pan) return; cv.__pan = true;
  const VW = 760, VH = 620;
  const vt = window.__mapVT || (window.__mapVT = { x: 0, y: 0, k: 1 });
  const base = () => { const r = cv.getBoundingClientRect(); return { w: r.width, h: r.height, s: Math.max(r.width / VW, r.height / VH) }; };
  function apply() {
    const b = base(), s = b.s * vt.k;
    vt.x = Math.max(Math.min(0, b.w - VW * s), Math.min(0, vt.x));
    vt.y = Math.max(Math.min(0, b.h - VH * s), Math.min(0, vt.y));
    pan.style.width = VW + 'px'; pan.style.height = VH + 'px';
    pan.style.transform = 'translate(' + vt.x + 'px,' + vt.y + 'px) scale(' + s + ')';
    const p = document.getElementById('mapZoomPct'); if (p) p.textContent = Math.round(vt.k * 100) + '%';
  }
  function zoomAt(px, py, k1) {
    const b = base(), s0 = b.s * vt.k, s1 = b.s * k1;
    vt.x = px - (px - vt.x) * (s1 / s0); vt.y = py - (py - vt.y) * (s1 / s0); vt.k = k1; apply();
  }
  cv.__zoom = f => { const b = base(); zoomAt(b.w / 2, b.h / 2, Math.max(1, Math.min(4, vt.k * f))); };
  cv.__reset = () => { vt.x = 0; vt.y = 0; vt.k = 1; apply(); };
  let drag = null;
  cv.addEventListener('pointerdown', e => {
    if (e.target.closest('button')) return;
    drag = { x: e.clientX, y: e.clientY, vx: vt.x, vy: vt.y, moved: false, id: e.pointerId };
    cv.classList.add('grabbing');
  });
  cv.addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.moved && Math.abs(dx) + Math.abs(dy) > 4) {
      drag.moved = true;
      /* 超过阈值才捕获指针：普通点击不被 retarget，城市节点仍可点选 */
      try { cv.setPointerCapture(drag.id); } catch (err) {}
    }
    if (drag.moved) { vt.x = drag.vx + dx; vt.y = drag.vy + dy; apply(); }
  });
  cv.addEventListener('pointerup', () => {
    cv.classList.remove('grabbing');
    if (drag && drag.moved) { cv.__suppress = true; setTimeout(() => { cv.__suppress = false; }, 0); }
    drag = null;
  });
  cv.addEventListener('wheel', e => {
    e.preventDefault();
    const r = cv.getBoundingClientRect();
    zoomAt(e.clientX - r.left, e.clientY - r.top, Math.max(1, Math.min(4, vt.k * Math.exp(-e.deltaY * 0.0016))));
  }, { passive: false });
  window.addEventListener('resize', apply);
  apply();
}
function buildCareer() {
  const list = filteredJobs();
  const filters = [['all', '全部'], ['专业相关', '专业相关'], ['环太湖', '环太湖'], ['跨行业', '跨行业']].map(f =>
    '<button data-filter="' + f[0] + '" class="' + (S.filter === f[0] ? 'on' : '') + '">' + f[1] + '</button>').join('');
  const cityChip = S.city ? '<button data-cityclear class="on" style="background:var(--gold);border-color:var(--gold)">' + IC('pin') + CITIES.find(c => c.id === S.city).name + ' ' + IC('x') + '</button>' : '';
  const proN = allJobs().filter(j => j.tag === '专业相关').length;
  const stats = '<div class="map-stats"><div><b>' + allJobs().length + '</b><span>在库岗位</span></div><div><b>' + CITIES.length + '</b><span>覆盖城市</span></div><div><b>' + proN + '</b><span>专业相关</span></div><div><b>' + (S.city ? CITIES.find(c => c.id === S.city).name : '全部') + '</b><span>当前范围</span></div></div>';
  const map = '<div class="panel city-map"><div class="phead map-head"><h3>环太湖岗位地图</h3><span class="rule"></span><div class="filters">' + filters + cityChip + '</div></div>' + buildCityMap() + stats + '</div>';
  const cards = list.length ? list.map(j => {
    const isCur = j.id === S.job, canSet = JOBS.some(x => x.id === j.id);
    return '<div class="jobcard' + (isCur ? ' cur' : '') + '" data-jobdetail="' + j.id + '"><div class="jc-top"><b>' + j.name + '</b><span class="sal">' + j.salary + '</span></div><div class="co">' + j.company + '</div>' +
      '<div class="jm"><span>' + IC('pin') + j.area + '</span><span>' + IC('users') + j.size + '</span><span class="chip ' + (j.tag === '专业相关' ? 'chip-g' : j.tag === '环太湖' ? 'chip-lake' : 'chip-gold') + '">' + j.tag + '</span></div>' +
      '<div class="jc-foot"><span class="score">推荐度 <b>' + score(j) + '</b></span>' + (isCur ? '<span class="chip chip-gold" style="margin-left:auto">' + IC('check') + '当前目标</span>' : canSet ? '<button class="btn btn-o btn-sm" data-setjob="' + j.id + '">' + IC('target') + '设为目标</button>' : '<span class="chip chip-mist" style="margin-left:auto">仅浏览</span>') + '</div></div>';
  }).join('') : '<div class="empty">' + IC('pin') + '该筛选下暂无岗位，换个条件试试</div>';
  const joblist = '<div class="panel sticky"><div class="phead"><h3>岗位列表</h3><span class="rule"></span><span class="more">' + list.length + ' 个</span></div><div class="joblist">' + cards + '</div><p class="muted" style="margin-top:10px">点击卡片看详情 · 推荐度权重未定稿</p></div>';
  setTimeout(bindMapPan, 0);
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

/* ---------- 成长档案 · 学生档案袋（参考教师档案袋：身份栏 + 维度球 + 维度卡） ---------- */
function archDims() {
  const plan = JOB_PLANS[S.job] || JOB_PLANS.j1;
  const certStarted = plan.cert.filter(c => c.state !== '未开始' && c.state !== '待对接').length;
  const certPending = plan.cert.filter(c => c.state === '待对接').length;
  const practActive = plan.practice.filter(c => c.state === '进行中').length;
  const greenActive = GREEN.acts.filter(g => g.state === '进行中').length;
  const greenRec = S.records.filter(r => r.type === '绿色观察').length;
  const pracRec = S.records.filter(r => r.type === '实习' || r.type === '竞赛').length;
  const cl = v => Math.max(0, Math.min(100, Math.round(v)));
  const rk = v => Math.max(1, Math.min(42, Math.round(v)));
  const raw = { study: 30 + STU.gpa * 10 + STU.creditsEarned * 1.2, cert: 24 + certStarted * 24 + certPending * 8, prac: 25 + practActive * 20 + pracRec * 6, green: 45 + greenActive * 20 + greenRec * 6, res: 25 + S.resUse.length * 7, rec: 20 + S.records.length * 12 };
  const ev = {
    study: 'GPA ' + STU.gpa + ' · 已修 ' + STU.creditsEarned + ' 学分 · 在修 11 学分',
    cert: '证书 ' + plan.cert.length + ' 项 · 已启动 ' + certStarted + ' 项 · 待对接 ' + certPending + ' 项',
    prac: '实践 ' + plan.practice.length + ' 项 · 进行中 ' + practActive + ' 项',
    green: '绿色行动 ' + GREEN.acts.length + ' 项 · 进行中 ' + greenActive + ' 项 · 观察记录 ' + greenRec + ' 条',
    res: '资源足迹 ' + S.resUse.length + ' 次 · 自己点开的入口',
    rec: '成长记录 ' + S.records.length + ' 条 · 写下来才算数'
  };
  const adv = { study: ['课堂出勤稳', '制图预习在做'], cert: ['证书意识已建立'], prac: ['检验记录进行中'], green: ['用电与回收观察'], res: ['泛雅与图书馆已用'], rec: ['记录习惯养成中'] };
  const gap = {
    study: [WEAK[0].name], cert: plan.cert.filter(c => c.state === '未开始').slice(0, 2).map(c => c.name),
    prac: plan.practice.filter(c => c.state === '未开始').slice(0, 1).map(c => c.name),
    green: GREEN.acts.filter(g => g.state === '可报名').map(g => g.name),
    res: S.resUse.length < 4 ? ['AI 工具使用偏少'] : [], rec: S.records.length < 3 ? ['记录条数偏少'] : []
  };
  const note = {
    study: 'GPA 高于班级均值，但「' + WEAK[0].name + '」正确率只有 ' + WEAK[0].rate + '%，先把这一项补上最划算。',
    cert: certStarted ? '已有证书在推进，按培训记录补齐编号即可认定。' : '证书都还没启动。低压电工操作证的报名通常在年初，先把时间问清楚，别等通知。',
    prac: practActive ? '有一次进行中的实践，把它做完并留下记录，比再报一个新活动更有用。' : '实践还没开始。认识实习要等学院安排，但一次完整检验记录现在就能做。',
    green: '绿色素养是湖职的育人特色，也是你现在的长板；把回收志愿行动报上，证据链就齐了。',
    res: S.resUse.length < 4 ? '资源点开得偏少。学伴推荐的补强包与图书都在资源中心，点一次就会记一次足迹。' : '资源使用已经形成习惯，保持就好。',
    rec: S.records.length < 3 ? '记录还少。写下来才算数——一条具体的记录比十句「我学了」有用。' : '记录习惯已经养成，继续把卡住的地方写清楚。'
  };
  return ARCH_DIMS.map((d, i) => {
    const s = cl(raw[d.id]);
    return Object.assign({}, d, { i: i, score: s, clsRank: rk(21 - (s - d.cls) * 1.6), ev: ev[d.id], adv: adv[d.id], gap: gap[d.id], note: note[d.id] });
  });
}
function benchRow(score, avg, label) {
  const d = score - avg, up = d >= 0;
  return '<div class="bn ' + (up ? 'up' : 'dn') + '">' + IC(up ? 'trend' : 'info') + '<span>' + (up ? '优于' : '低于') + label + ' ' + avg + '</span><em>' + (up ? '+' : '') + d + '</em></div>';
}
function archRadar(dims) {
  const cx = 132, cy = 118, R = 84;
  const pt = (i, v) => { const a = (-90 + i * 60) * Math.PI / 180; return (cx + Math.cos(a) * R * v / 100).toFixed(1) + ' ' + (cy + Math.sin(a) * R * v / 100).toFixed(1); };
  let svg = '<svg viewBox="0 0 264 236" xmlns="http://www.w3.org/2000/svg">';
  [25, 50, 75, 100].forEach(v => { svg += '<polygon points="' + dims.map((d, i) => pt(i, v)).join(' ') + '" fill="none" stroke="#d3ccb6" stroke-width="1" opacity="' + (v === 100 ? '.9' : '.5') + '"/>'; });
  dims.forEach((d, i) => { const a = (-90 + i * 60) * Math.PI / 180; svg += '<path d="M' + cx + ' ' + cy + 'L' + (cx + Math.cos(a) * R).toFixed(1) + ' ' + (cy + Math.sin(a) * R).toFixed(1) + '" stroke="#d3ccb6" stroke-width="1" opacity=".6"/>'; });
  const series = [[dims.map(d => d.maj), '#c19a3d', '.14'], [dims.map(d => d.cls), '#3d6b75', '.16'], [dims.map(d => d.score), '#166349', '.30']];
  series.forEach(s => { svg += '<polygon points="' + s[0].map((v, i) => pt(i, v)).join(' ') + '" fill="' + s[1] + '" fill-opacity="' + s[2] + '" stroke="' + s[1] + '" stroke-width="1.8" stroke-linejoin="round"/>'; });
  dims.forEach((d, i) => { svg += '<circle cx="' + pt(i, d.score).split(' ')[0] + '" cy="' + pt(i, d.score).split(' ')[1] + '" r="3" fill="#166349" stroke="#fffdf6" stroke-width="1.4"/>'; });
  dims.forEach((d, i) => {
    const a = (-90 + i * 60) * Math.PI / 180, lx = cx + Math.cos(a) * (R + 20), ly = cy + Math.sin(a) * (R + 16);
    svg += '<text x="' + lx.toFixed(1) + '" y="' + (ly + 3).toFixed(1) + '" text-anchor="middle" font-size="10" fill="#5f6f66">' + d.name + '</text>';
  });
  return svg + '</svg>';
}
function archOrbit(dims) {
  let html = '<div class="orb"><svg class="orb-ring" viewBox="0 0 100 100" preserveAspectRatio="none"><ellipse cx="50" cy="46" rx="44" ry="38" fill="none" stroke="#9dc0a4" stroke-width=".5" stroke-dasharray="2 2.4" opacity=".8"/><ellipse cx="50" cy="46" rx="30" ry="26" fill="none" stroke="#c19a3d" stroke-width=".4" stroke-dasharray="1.4 2.6" opacity=".55"/></svg>';
  html += '<div class="orb-core"><i class="halo"></i><img src="assets/egret.png" alt="小鹭"><b>' + esc(S.nick) + '</b><span>2026 级 · 成长维度球</span></div>';
  dims.forEach((d, i) => {
    const a = (-90 + i * 60) * Math.PI / 180, x = 50 + 44 * Math.cos(a), y = 46 + 38 * Math.sin(a);
    html += '<button class="orb-b' + (S.archDim === i ? ' on' : '') + '" data-dim="' + i + '" style="left:' + x.toFixed(1) + '%;top:' + y.toFixed(1) + '%;animation-delay:' + (i * .7) + 's"><small>维度' + (i + 1) + '</small><b>' + d.name + '</b><em>' + d.score + '分</em></button>';
  });
  html += '</div><div class="orb-nav"><button data-dimprev>' + IC('arrowl') + '上一维</button><button data-dimnext class="p">下一维' + IC('arrow') + '</button></div>';
  return html;
}
function dimCard(d) {
  const chips = (arr, cls) => arr.length ? arr.map(t => '<span class="chip ' + cls + '">' + t + '</span>').join('') : '<span class="muted">暂无</span>';
  return '<div class="dimcard' + (S.archDim === d.i ? ' on' : '') + '" id="dimcard-' + d.id + '">' +
    '<div class="dc-tab">' + IC(d.icon) + '<b>维度' + (d.i + 1) + ' · ' + d.name + '</b><span class="w">权重 ' + d.w + '</span><button data-dimdetail="' + d.id + '">详情' + IC('arrow') + '</button></div>' +
    '<div class="dc-body"><div class="dc-line"><div class="dc-score"><b>' + d.score + '</b><span>分</span><i>百分制得分</i></div>' +
    '<div class="dc-bench">' + benchRow(d.score, d.cls, '班级平均') + benchRow(d.score, d.maj, '专业平均') + '<div class="rk">班级排名 ' + d.clsRank + ' / 42 · 演示</div></div></div>' +
    '<div class="dc-ind"><div><h6>' + IC('trend') + '优势指标</h6><div class="chips">' + chips(d.adv, 'chip-g') + '</div></div>' +
    '<div><h6>' + IC('info') + '待提升指标</h6><div class="chips">' + chips(d.gap, 'chip-gold') + '</div></div></div>' +
    '<div class="dc-ai"><span>小鹭分析</span><p>' + d.note + '</p></div>' +
    '<div class="dc-src">' + IC('lock') + d.ev + '</div></div></div>';
}
function dimDrawer(id) {
  const d = archDims().find(x => x.id === id);
  openDrawer({ icon: d.icon, tone: S.archDim === d.i ? 'gold' : '', title: '维度' + (d.i + 1) + ' · ' + d.name, sub: '权重 ' + d.w + ' / 100 · 演示口径',
    body: '<div class="jd-sal"><b>' + d.score + '</b><span>百分制得分 · 班级平均 ' + d.cls + ' · 专业平均 ' + d.maj + '</span></div>' +
      '<h4 class="jd-h">分数怎么算</h4><p class="jd-duty">' + d.ev + '。得分由上述可核实证据加权换算，班级 / 专业均分与排名为演示口径，接通教务与学习平台后以实时数据替换。</p>' +
      '<h4 class="jd-h">优势指标</h4><div class="jd-sup">' + d.adv.map(t => '<span class="chip chip-g">' + IC('check') + t + '</span>').join('') + '</div>' +
      '<h4 class="jd-h">待提升指标</h4><div class="jd-sup">' + (d.gap.length ? d.gap.map(t => '<span class="chip chip-gold">' + IC('info') + t + '</span>').join('') : '<span class="muted">暂无</span>') + '</div>' +
      '<h4 class="jd-h">小鹭分析</h4><p class="jd-duty">' + d.note + '</p>',
    foot: '<button class="btn btn-o" data-dclose>关闭</button><button class="btn btn-p" data-archtab="' + ({ study: 'credits', cert: 'certs', prac: 'certs', green: 'green', res: 'footprint', rec: 'records' })[d.id] + '">' + IC('arrow') + '去看证据</button>' });
}
function buildArchive() {
  const a = avatar(), j = job(), plan = JOB_PLANS[S.job] || JOB_PLANS.j1;
  const dims = archDims();
  const comp = Math.round(dims.reduce((s, d) => s + d.score * d.w, 0) / 100);
  const clsComp = Math.round(dims.reduce((s, d) => s + d.cls * d.w, 0) / 100);
  const majComp = Math.round(dims.reduce((s, d) => s + d.maj * d.w, 0) / 100);
  const compRank = Math.max(1, Math.min(42, Math.round(21 - (comp - clsComp) * 1.6)));
  const sorted = dims.slice().sort((x, y) => (y.score - y.maj) - (x.score - x.maj));
  const advD = sorted.slice(0, 2).map(d => d.name), gapD = sorted.slice(-2).map(d => d.name);
  const future = S.archTerm !== '2026-2027-1';
  /* 左：身份 + 档案袋页签 */
  const tabN = { profile: '6 维', records: S.records.length, credits: 148, green: GREEN.acts.length, certs: plan.cert.length + plan.practice.length, footprint: S.resUse.length };
  const tabs = ARCH_TABS.map(t => '<button data-archtab="' + t.id + '" class="' + (S.archTab === t.id ? 'on' : '') + '">' + IC(t.icon) + '<span>' + t.t + '</span><em>' + tabN[t.id] + '</em></button>').join('');
  const left = '<div class="arch-id"><div class="ai-top"><div class="ai-ava" style="background:' + a.color + ';box-shadow:0 0 0 3px #fffdf6,0 0 0 5px ' + a.ring + '">知</div><b>' + esc(S.nick) + '</b><span>' + STU.college + ' · ' + STU.cls + '</span></div>' +
    '<div class="ai-meta"><span>学号 ' + STU.sid + '</span><span>' + STU.major + '（' + STU.track + '）</span><span>入学 2026-09</span><span>目标 ' + j.name + '</span><span>导师 ' + STU.advisor + '</span></div>' +
    '<div class="ai-tabs">' + tabs + '</div>' +
    '<div class="ai-foot"><button class="ai-help" data-page="chat">' + IC('spark') + '小鹭助手</button><button class="ai-exp" data-act-toast="档案导出 PDF 待与教务对接，演示版可先截图留存">' + IC('eye') + '</button></div></div>';
  /* 中：学期 + 维度球 + 综合分 + 雷达 */
  const term = '<div class="arch-term"><select id="archTerm"><option value="2026-2027-1"' + (future ? '' : ' selected') + '>2026-2027 学年第一学期</option><option value="2026-2027-2"' + (future ? ' selected' : '') + '>2026-2027 学年第二学期</option></select><span>' + (future ? '该学期尚未开课' : '数据截至 11-30 · 演示口径') + '</span></div>';
  let middle;
  if (future) {
    middle = '<div class="panel arch-empty">' + IC('calendar') + '<b>第二学期尚未开课</b><p>成长档案会在开课后按同一套六维口径自动生成；现在可以先回第一学期看看已有的记录与证据。</p><button class="btn btn-o btn-sm" data-archterm="2026-2027-1">' + IC('arrowl') + '回第一学期</button></div>';
  } else {
    const summary = '综合成长分 ' + comp + '，' + (comp >= clsComp ? '高于' : '低于') + '班级平均 ' + clsComp + '、' + (comp >= majComp ? '高于' : '低于') + '专业平均 ' + majComp + '（演示口径）。' + advD[0] + '与' + advD[1] + '是你现在的长板；' + gapD[0] + '和' + gapD[1] + '还没起来。先补「' + gapD[0] + '」里最具体的一件事，分数会动得最快。';
    const tags = '<span class="chip chip-g">' + IC('leaf') + advD[0] + '突出</span><span class="chip chip-gold">' + IC('edit') + '记录习惯养成中</span><span class="chip chip-lake">' + IC('award') + gapD[0] + '待启动</span><span class="chip chip-mist">' + IC('calendar') + '新生第一学期</span>';
    middle = term + archOrbit(dims) +
      '<div class="panel arch-sum"><div class="phead"><h3>综合成长分</h3><span class="rule"></span><span class="more">六维加权 · 权重合计 100</span></div>' +
      '<div class="as-top"><div class="dc-score big"><b>' + comp + '</b><span>分</span><i>百分制得分</i></div><div class="dc-bench">' + benchRow(comp, clsComp, '班级平均') + benchRow(comp, majComp, '专业平均') + '<div class="rk">班级排名 ' + compRank + ' / 42 · 演示口径</div></div></div>' +
      '<div class="dc-ind"><div><h6>' + IC('trend') + '优势指标</h6><div class="chips">' + advD.map(t => '<span class="chip chip-g">' + t + '</span>').join('') + '</div></div><div><h6>' + IC('info') + '待提升指标</h6><div class="chips">' + gapD.map(t => '<span class="chip chip-gold">' + t + '</span>').join('') + '</div></div></div>' +
      '<div class="dc-ai"><span>小鹭总结</span><p>' + summary + '</p></div><div class="as-tags">' + tags + '</div></div>' +
      '<div class="panel arch-radar"><div class="phead"><h3>六维画像</h3><span class="rule"></span><span class="more">本人 / 班级 / 专业</span></div>' + archRadar(dims) +
      '<div class="rd-legend"><span><i style="background:#166349"></i>本人</span><span><i style="background:#3d6b75"></i>班级平均</span><span><i style="background:#c19a3d"></i>专业平均</span><em>均分为演示口径</em></div></div>';
  }
  /* 右：页签内容 */
  let right;
  if (future) right = '';
  else if (S.archTab === 'profile') right = dims.map(dimCard).join('');
  else if (S.archTab === 'records') {
    const recs = S.records.map(r => '<div class="rec-item"><div class="rd"><b>' + r.date.split('-')[1] + '</b><span>' + r.date.split('-')[0] + ' 月</span></div><div class="rb"><b>' + esc(r.title) + ' <span class="chip ' + (r.type === '绿色观察' ? 'chip-g' : 'chip-gold') + '">' + r.type + '</span></b><p>' + esc(r.text) + '</p></div><button class="del" data-delrec="' + r.id + '">' + IC('trash') + '</button></div>').join('');
    right = '<div class="panel"><div class="phead"><h3>成长记录</h3><span class="rule"></span><span class="more">' + S.records.length + ' 条 · 写下来才算数</span></div>' +
      '<div class="rec-form"><div class="row"><input id="recTitle" placeholder="标题，如：做了一份检验记录"><select id="recType" style="width:130px;flex:none"><option>练习</option><option>绿色观察</option><option>实习</option><option>竞赛</option><option>证书</option></select></div><textarea id="recText" placeholder="具体做了什么、卡在哪、下次怎么改"></textarea><div><button class="btn btn-p btn-sm" data-addrec>' + IC('plus') + '写进档案</button></div></div>' +
      (recs || '<div class="empty">' + IC('edit') + '还没有记录，写下第一条</div>') + '</div>';
  } else if (S.archTab === 'credits') {
    right = '<div class="panel"><div class="phead"><h3>我的学分</h3><span class="rule"></span><span class="more">毕业要求 148</span></div><div class="stat-row"><div class="st"><b style="color:var(--pine)">6</b><span>已修</span></div><div class="st"><b style="color:var(--gold2)">11</b><span>在修</span></div><div class="st"><b>131</b><span>还差</span></div></div><div class="prog-cap"><span>毕业进度</span><b>' + Math.round(6 / 148 * 100) + '%</b></div><div class="progress"><i style="width:' + (6 / 148 * 100) + '%"></i></div><p class="muted" style="margin-top:8px">新生第一学期正常进度，不用焦虑。</p>' +
      '<h4 class="jd-h">除了学分，你还需要</h4>' + PROGRAM.extra.map(e => '<div class="condrow"><b>' + e.name + '</b><span class="chip ' + (e.state === '进行中' ? 'chip-g' : e.state === '待对接' ? 'chip-lake' : 'chip-mist') + '">' + e.state + '</span><span class="need">' + e.now + '</span></div>').join('') +
      '<button class="btn btn-o btn-sm" data-cond style="margin-top:12px">' + IC('eye') + '查看完整核对清单</button></div>';
  } else if (S.archTab === 'green') {
    right = '<div class="panel"><div class="phead"><h3>我的绿色素养</h3><span class="rule"></span><span class="more">湖职育人特色</span></div><div class="green-box"><p>' + GREEN.intro + '</p><div class="tags" style="display:flex;gap:6px;flex-wrap:wrap">' + GREEN.courses.map(c => '<span class="chip chip-g">' + IC('book') + c + '</span>').join('') + '</div><div class="acts">' + GREEN.acts.map(g => '<div class="gact">' + IC('leaf') + '<b class="gn">' + g.name + '</b><span class="chip ' + (g.state === '进行中' ? 'chip-g' : 'chip-lake') + '">' + g.state + '</span><span class="ev">' + g.evidence + '</span></div>').join('') + '</div></div></div>';
  } else if (S.archTab === 'certs') {
    const row = (c, kind) => '<div class="condrow"><b>' + c.name + '</b><span class="chip ' + (c.state === '进行中' ? 'chip-g' : c.state === '待对接' ? 'chip-lake' : 'chip-mist') + '">' + c.state + '</span><span class="need">' + c.evidence + '</span></div>';
    right = '<div class="panel"><div class="phead"><h3>证书支线</h3><span class="rule"></span><span class="more">' + plan.cert.length + ' 项 · 目标 ' + j.name + '</span></div>' + plan.cert.map(c => row(c)).join('') + '<p class="muted" style="margin-top:10px">证书名录由二级学院维护；待对接项不承诺报名时间。</p></div>' +
      '<div class="panel"><div class="phead"><h3>实践与竞赛</h3><span class="rule"></span><span class="more">' + (plan.practice.length + plan.race.length) + ' 项</span></div>' + plan.practice.map(c => row(c)).join('') + plan.race.map(c => row(c)).join('') + '<p class="muted" style="margin-top:10px">实践与获奖以单位鉴定 / 学院认定为准，记录写进档案后才计入维度分。</p></div>';
  } else {
    right = '<div class="panel"><div class="phead"><h3>我的资源足迹</h3><span class="rule"></span><span class="more">' + S.resUse.length + ' 次 · 自己点开的入口</span></div><div id="archRecent">' + useRows(6, false) + '</div><button class="btn btn-o btn-sm" data-gores style="margin-top:12px">' + IC('library') + '去资源中心找工具</button><p class="muted" style="margin-top:10px">足迹只记录你打开过哪个资源、什么时候；学习时长与完成率待与超星平台对接后补充，不填 0。</p></div>';
  }
  return '<div class="arch-port"><div class="ap-l">' + left + '</div><div class="ap-m">' + middle + '</div><div class="ap-r">' + right + '</div></div>';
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
  if ((S.resIgnore || []).indexOf(r.id) >= 0) return false;
  if (S.resKind !== 'all' && r.kind !== S.resKind) return false;
  const q = (S.resQ || '').trim();
  if (!q) return true;
  return (r.name + r.provider + r.desc + r.use).indexOf(q) >= 0 || r.courses.some(c => c.indexOf(q) >= 0);
}
function recentChips() {
  return '<span>最近使用</span>' + (S.resUse.length ? S.resUse.slice(0, 4).map(u => { const r = resById(u.id); return r ? '<button class="chip" data-res="' + r.id + '">' + r.name + '</button>' : ''; }).join('') : '<span class="muted">还没有记录，点「去使用」开始</span>');
}
function favChips() {
  return S.favRes.length ? S.favRes.map(id => { const r = resById(id); return r ? '<button class="chip chip-gold" data-res="' + id + '">' + r.name + '</button>' : ''; }).join('') : '<span class="muted">点卡片右上角星标，收藏常用资源</span>';
}
function useRows(n, withGo) {
  if (!S.resUse.length) return '<div class="empty">' + IC('library') + '还没有使用记录，点任意资源的「去使用」开始</div>';
  return S.resUse.slice(0, n).map(u => {
    const r = resById(u.id); if (!r) return '';
    return '<div class="use-row"><img class="ur-cover" src="' + resCover(r.id) + '" alt=""><div class="ur-b"><b>' + r.name + '</b><span>' + r.provider + ' · ' + r.use + '</span></div>' +
      (withGo ? '<button class="btn btn-o btn-sm" data-resuse="' + r.id + '">再用一次</button>' : '<time>' + u.t + '</time>') + '</div>';
  }).join('');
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
  /* v35c：头部照 Figma 58:19092 —— 胶囊类别切换（平台口径计数）+ 220×36 搜索胶囊 + 右侧 520 宽四统计卡；宫格收进头卡、默认两行 6 卡 */
  const pills = [['all', '全部', '1249'], ['图书资源', '图书资源', '123'], ['课程资源', '课程资源', '231'], ['AI工具', 'AI工具', '123'], ['小程序', '小程序', '5']];
  const filters = pills.map(k => '<button data-reskind="' + k[0] + '" class="' + (S.resKind === k[0] ? 'on' : '') + '">' + k[1] + ' ' + k[2] + '</button>').join('');
  const stats = '<div class="res-stats"><div><b>' + RESOURCES.length + '</b><span>资源入口</span></div><div><b>' + RES_KINDS.length + '</b><span>资源类别</span></div><div><b>128 万</b><span>汇雅电子书</span></div><div><b id="resUseStat">' + S.resUse.length + '次</b><span>我的使用记录</span></div></div>';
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
/* v35c：足迹行照稿 —— 40 色 tile + 16 线性 icon + 16/14 文案 + 再用一次描边钮（档案页仍走 useRows 旧口径） */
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
  const rc = $('#recentRow'); if (rc) rc.innerHTML = recentChips();
  const uc = $('#useCount'); if (uc) uc.innerHTML = S.resUse.length + '<i>分</i>';
  const rr = $('#resRecent'); if (rr) rr.innerHTML = resUseRows(3);
  const fr = $('#favRow'); if (fr) fr.innerHTML = favChips();
  const ar = $('#archRecent'); if (ar) ar.innerHTML = useRows(6, false);
  const st = $('#resUseStat'); if (st) st.textContent = S.resUse.length + '次';
  const fc = $('#resFavCount'); if (fc) fc.innerHTML = S.favRes.length + ' 收藏 · ' + S.resUse.length + ' 次使用';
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
/* v8 · 学伴舞台技能卡（对齐 Figma 15:9893） */
const XL_SKILL_CARDS = [
  { img: 'assets/ic-skill-1.png', t: '调停补', d: '给一个调整前后课程和时间，智能检测冲突并完成课程调换、停课补课' },
  { img: 'assets/ic-skill-2.png', t: '教室借用', d: '给一个需要借用的教室/时间/描述你的场地要求，自动查询空闲并提交审批' },
  { img: 'assets/ic-skill-3.png', t: '成绩录入', d: '直接上传图片/文本/给出班级学生成绩，Ai智能识别录入成绩并发布' }
];
function stageComposerHtml() {
  return '<div class="v8-composer">' +
    '<input id="xlInput" placeholder="今天需要小鹭帮你做什么？输入 / 调用更多技能">' +
    '<div class="v8c-foot"><div class="v8c-tools">' +
    '<button data-deepthink>' + IC('spark') + '深度思考（R1）</button>' +
    '<button data-skillmenu>' + IC('grid') + '技能</button>' +
    '<button data-kb>' + IC('bars') + '选择知识库</button></div>' +
    '<div class="v8c-acts"><button class="v8c-ic" data-act-toast="演示环境 · 图片上传未接入">' + IC('image') + '</button><button class="v8c-ic" data-act-toast="演示环境 · 附件上传未接入">' + IC('attach') + '</button><button class="xs-send" id="xlSendBtn" data-xlsend>' + IC('send') + '</button></div></div>' +
    skillPopHtml() + '</div>';
}
function buildChat() {
  if (!S.chatStarted && !demo.on) {
    const pill = s => '<button class="xs-pill" data-xlpill="' + s + '">' + IC('chat') + '<span>' + s + '</span></button>';
    const L = ['帮我查电工实验报告还差几次', '识别图片中的文字并整理成表格？', '实验二缺交会扣多少平时分', '电工实验二有什么配套资源'];
    const R = ['帮我排一下本周学习方案', '在题库中创建一个AI批阅功能文件夹？', '把这次实验核对写进成长档案', '离毕业还差什么'];
    return '<div class="xl-stage v8"><i class="xa a1"></i><i class="xa a2"></i><i class="xa a3"></i>' +
      '<div class="xs-hi v8">Hi，我是智能学伴 <em>小鹭</em></div>' +
      '<div class="xs-tag v8">说事实 · 说卡点 · 说一步就能做的事</div>' +
      '<div class="xl-mid"><div class="xs-pills left">' + L.map(pill).join('') + '</div>' +
      '<img class="xl-egret" src="assets/egret-3d.png" alt="小鹭">' +
      '<div class="xs-pills right">' + R.map(pill).join('') + '</div></div>' +
      stageComposerHtml() +
      '<div class="xl-skills">' + XL_SKILL_CARDS.map((s, i) => '<button class="xl-skill" data-skillinfo="' + i + '"><img src="' + s.img + '" alt=""><span class="xl-skill-b"><b>' + s.t + '</b><p>' + s.d + '</p></span>' + IC('arrow') + '</button>').join('') + '</div></div>';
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
  const skills = '<div class="panel"><div class="phead"><h3>小鹭的技能</h3><span class="rule"></span><span class="more">输入 / 调用</span></div>' +
    XUEBAN_SKILLS.map(s => '<button class="sk-row" data-skillpick="' + s.prompt + '"><span class="at-ic k-ai">' + IC(s.icon) + '</span><span class="sk-b"><b>' + s.name + '</b><small>' + s.desc + '</small></span>' + IC('arrow') + '</button>').join('') + '</div>';
  const data = '<div class="panel"><div class="phead"><h3>对话依据 · 我的数据</h3><span class="rule"></span><span class="more">演示口径</span></div>' +
    cardHtml('lab') + cardHtml('grade') + cardHtml('lib') +
    '<p class="muted" style="margin-top:10px">提交记录、考核构成与借阅为演示样例；接通学习通 / 教务 / 图书馆后以平台实时数据为准，缺数标「待对接」。</p></div>';
  const memory = '<div class="panel"><div class="phead"><h3>小鹭记得</h3><span class="rule"></span><span class="more">按来源分组</span></div>' + mem + '<p class="muted">学校记录与教师反馈只读；本人自述与 AI 建议可删除。</p></div>';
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
function rerenderToday() { const p = $('#page'); const sc = p.scrollTop; p.innerHTML = buildToday(); p.scrollTop = sc; }
/* v35：旧版岗位地图（教师/教务视角）筛选/城市切换原地重绘，保留滚动与地图视图，不整页重建 */
function rerenderCareer() { const p = $('#page'); const sc = p.scrollTop; p.innerHTML = buildCareer(); hydrateIcons(); p.scrollTop = sc; }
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
  if (hit('[data-wbsend]')) { const inp = $('#wbChatInput'); if (!inp) return; const v = inp.value.trim(); inp.value = ''; return xlSend(v); }
  if (el = hit('[data-wbchip]')) return xlSend(el.dataset.wbchip);
  /* v8 首页 · 忽略 / 去学习（原地重绘，保留滚动位置） */
  if (el = hit('[data-planskip]')) {
    const id = el.dataset.planskip, w = WEEK_PLAN.find(x => x.id === id);
    S.planDone[id] = !S.planDone[id]; save();
    toast(S.planDone[id] ? '已忽略：' + w.t : '已恢复：' + w.t, 'check');
    return rerenderToday();
  }
  if (el = hit('[data-plango]')) { const w = WEEK_PLAN.find(x => x.id === el.dataset.plango); return resDrawer(w.res[0]); }
  if (el = hit('[data-todoskip]')) {
    const id = el.dataset.todoskip;
    S.done[id] = !S.done[id]; save();
    toast(S.done[id] ? '已忽略，今天不再提醒' : '已恢复待办', 'check');
    return rerenderToday();
  }
  if (hit('[data-todogo]')) { const tgt = $('#planPanel'); if (tgt) tgt.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
  if (el = hit('[data-skillinfo]')) {
    const s = XL_SKILL_CARDS[+el.dataset.skillinfo];
    return openModal({ size: 'S', icon: 'spark', tone: 'gold', title: s.t, sub: '小鹭技能 · 演示说明',
      body: '<p style="font-size:13.5px;line-height:1.8">' + s.d + '</p><div class="wz-note" style="margin-top:12px">' + IC('info') + '<span>该技能面向教务与教师场景，演示环境暂未接入真实流程；接通后按学校审批与发布规范执行。</span></div>',
      foot: '<button class="btn btn-o" data-mclose>知道了</button>' });
  }
  if (el = hit('[data-deepthink]')) { el.classList.toggle('on'); return toast(el.classList.contains('on') ? '已开启深度思考（演示）' : '已关闭深度思考', 'spark'); }
  if (hit('[data-kb]')) return toast('演示环境 · 知识库选择未接入', 'info');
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
  if (el = hit('[data-filter]')) { S.filter = el.dataset.filter; save(); return rerenderCareer(); }
  if (el = hit('[data-city]')) { const cv = document.getElementById('mapCanvas'); if (cv && cv.__suppress) return; S.city = S.city === el.dataset.city ? null : el.dataset.city; save(); return rerenderCareer(); }
  if (hit('[data-cityclear]')) { S.city = null; save(); return rerenderCareer(); }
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
  /* 成长档案 · 档案袋页签 / 维度球 / 维度详情 */
  if (el = hit('[data-archtab]')) { S.archTab = el.dataset.archtab; save(); closeDrawer(); return go('archive'); }
  if (el = hit('[data-archterm]')) { S.archTerm = el.dataset.archterm; save(); return go('archive'); }
  if (el = hit('[data-dim]')) {
    S.archDim = +el.dataset.dim; S.archTab = 'profile'; save(); go('archive');
    const card = $('#dimcard-' + ARCH_DIMS[S.archDim].id);
    if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }
  if (hit('[data-dimprev]')) { S.archDim = (S.archDim + ARCH_DIMS.length - 1) % ARCH_DIMS.length; save(); return go('archive'); }
  if (hit('[data-dimnext]')) { S.archDim = (S.archDim + 1) % ARCH_DIMS.length; save(); return go('archive'); }
  if (el = hit('[data-dimdetail]')) return dimDrawer(el.dataset.dimdetail);
  /* 岗位地图 · 图层开关 / 重置视图 */
  if (el = hit('[data-maplayer]')) {
    const k = el.dataset.maplayer; S.mapLayers[k] = !S.mapLayers[k]; save();
    const cv = $('#mapCanvas');
    if (cv) { cv.classList.toggle('hide-' + k, !S.mapLayers[k]); el.classList.toggle('on', S.mapLayers[k]); }
    return;
  }
  if (hit('[data-mapreset]')) { S.mapLayers = { jobs: true, ind: true, route: true, label: true }; S.city = null; save(); return go('career'); }
  if (el = hit('[data-mapzoom]')) {
    const cv = document.getElementById('mapCanvas'); if (!cv) return;
    const a = el.dataset.mapzoom;
    if (a === 'reset') { if (cv.__reset) cv.__reset(); } else if (cv.__zoom) cv.__zoom(a === 'in' ? 1.25 : 0.8);
    return;
  }
};

/* 资源检索：只重绘卡片栅格，保留输入焦点与滚动位置 */
document.addEventListener('input', e => {
  if (e.target.id === 'resSearch') { S.resQ = e.target.value; save(); renderResGrid(); }
  if (e.target.id === 'chatInput' || e.target.id === 'xlInput') {
    const sp = $('#skillPop'); if (sp) sp.classList.toggle('on', /\/$/.test(e.target.value));
    const sb = $('#xlSendBtn'); if (sb) sb.classList.toggle('on', !!e.target.value.trim());
  }
});
/* 档案学期切换 */
document.addEventListener('change', e => {
  if (e.target.id === 'archTerm') { S.archTerm = e.target.value; save(); go('archive'); }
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