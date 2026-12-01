/* ============================================================
   d2d-pages.js — Figma 1:1 还原（首页 13:6505 / 小鹭学伴 15:9893）
   全部坐标/尺寸/文案/字号/行高取自 Figma 树（_d2d/textspec.txt + sp-*.txt）
   全部 icon / 头像 / 插画使用设计师切图 assets/d2d/*.png，禁用组件库 icon
   文字双层 fills 按 Figma 覆盖掩膜公式合成单层色（见 mix2），禁两份字形叠印
   ============================================================ */
(function () {
  'use strict';
  var A = 'assets/d2d/';

  /* ---------- 文字双层预设（底 fills[0]，顶 fills[1]，opacity 已烘进 alpha） ---------- */
  var P = {
    dk: ['rgba(0,154,68,.5)', 'rgba(0,0,0,.8)'],
    sub: ['rgba(0,154,68,.2)', 'rgba(0,0,0,.5)'],
    sub4: ['rgba(0,154,68,.2)', 'rgba(0,0,0,.4)'],
    ctype: ['rgba(0,154,68,.4)', 'rgba(0,0,0,.4)'],
    more: ['rgba(0,154,68,.3)', 'rgba(0,0,0,.4)'],
    ign: ['rgba(0,154,68,.2)', 'rgba(0,0,0,.7)'],
    lab: ['rgba(0,154,68,.3)', 'rgba(0,0,0,.5)'],
    unit: ['rgba(0,154,68,.1)', 'rgba(0,0,0,.25)'],
    gold: ['rgba(255,179,0,.2)', 'rgba(0,0,0,.5)'],
    blue: ['rgba(10,190,255,.2)', 'rgba(0,0,0,.5)'],
    red: ['rgba(235,60,33,.2)', 'rgba(0,0,0,.5)'],
    tip: ['rgba(255,179,0,.5)', 'rgba(0,0,0,.5)'],
    chatname: ['linear-gradient(90deg,rgba(0,154,68,.5),rgba(245,127,24,.5))', 'rgba(0,0,0,.7)'],
    xiaolu: ['linear-gradient(60deg,#009A44 39.58%,#FFB300 120.24%)', 'rgba(0,0,0,.2)'],
    navon: ['#009A44', 'rgba(255,255,255,.96)'],
    navoff: ['#009A44', 'rgba(255,255,255,.8)']
  };

  /* ---------- fills 双层合成（Figma 同一字形覆盖掩膜内叠 fills，非两份字形叠印） ----------
     两份 antialias 字形叠印会把边缘覆盖率从 a 抬到 2a-a²，视觉加重一档字重；
     故按 A=a1+(1-a1)a0、c*=(a1·c1+(1-a1)a0·c0)/A 合成单层色，渐变逐 stop 同式合成。 */
  function pc(s) {
    s = s.trim();
    if (s[0] === '#') {
      return [parseInt(s.substr(1, 2), 16), parseInt(s.substr(3, 2), 16), parseInt(s.substr(5, 2), 16), 1];
    }
    var v = s.slice(s.indexOf('(') + 1, s.indexOf(')')).split(',').map(parseFloat);
    return [v[0], v[1], v[2], v.length > 3 ? v[3] : 1];
  }
  function mixc(c0, c1) {
    var a0 = c0[3], a1 = c1[3], A = a1 + (1 - a1) * a0;
    if (A <= 0) return 'rgba(0,0,0,0)';
    var r = [], k;
    for (k = 0; k < 3; k++) r.push(Math.round((a1 * c1[k] + (1 - a1) * a0 * c0[k]) / A));
    return 'rgba(' + r.join(',') + ',' + (Math.round(A * 1000) / 1000) + ')';
  }
  function mix2(bot, top) {
    var t = pc(top);
    if (bot.indexOf('linear-gradient') === 0) {
      var inner = bot.slice(bot.indexOf('(') + 1, bot.lastIndexOf(')'));
      var re = /(rgba?\([^)]*\)|#[0-9A-Fa-f]{6})(\s+[-\d.]+%)?/g, m, stops = [], first = -1;
      while ((m = re.exec(inner))) {
        if (first < 0) first = m.index;
        stops.push(mixc(pc(m[1]), t) + (m[2] || ''));
      }
      var deg = inner.slice(0, first).replace(/[,\s]+$/, '');
      return 'linear-gradient(' + deg + ',' + stops.join(',') + ')';
    }
    return mixc(pc(bot), t);
  }

  /* ---------- DOM 工厂 ---------- */
  function mk(tag, cls, css, par) {
    var d = document.createElement(tag);
    if (cls) d.className = cls;
    if (css) d.style.cssText = css;
    if (par) par.appendChild(d);
    return d;
  }
  function box(cls, x, y, w, h, par, extra) {
    return mk('div', cls, 'position:absolute;left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;' + (extra || ''), par);
  }
  function img(name, x, y, w, h, par, cls, extra) {
    var i = mk('img', 'di' + (cls ? ' ' + cls : ''),
      'left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;' + (h == null ? 'height:auto;' : 'height:' + h + 'px;') + (extra || ''), par);
    i.src = (window.__D2D_ASSETS && window.__D2D_ASSETS[name]) || (A + name + '.png');
    i.alt = ''; i.draggable = false;
    return i;
  }
  /* 活写文字：o={x,y,s,lh,w,f(s=Serif/p=PingFang),c(预设),col,wd,ls,al,flow,clip,k} */
  function T(txt, o, par) {
    var d = mk('div', 'dt' + (o.k ? ' ' + o.k : '') + (o.clip ? ' clip' : '') + (o.runs ? ' runs' : ''));
    var s = [];
    if (!o.flow) s.push('left:' + o.x + 'px', 'top:' + o.y + 'px');
    else s.push('position:relative');
    s.push('font:' + o.w + ' ' + o.s + 'px/' + o.lh + 'px ' +
      (o.f === 's' ? 'var(--d-serif)' : o.f === 'p' ? 'var(--d-ping)' : 'var(--d-sans)'));
    if (o.wd != null) s.push('width:' + o.wd + 'px');
    if (o.ls) s.push('letter-spacing:' + o.ls + 'px');
    if (o.al) s.push('text-align:' + o.al);
    /* 树文案含前导/尾随空格时用 pre 保留（nowrap 会吞掉行首空格致左缘偏移） */
    if (/^\s|\s$/.test(txt)) s.push('white-space:pre');
    d.style.cssText = s.join(';');
    /* 富文本 runs（树 characterStyleOverrides）：逐段单色 span，不做双层 */
    if (o.runs) {
      o.runs.forEach(function (r) {
        var sp = document.createElement('i');
        sp.textContent = r[0]; sp.style.color = r[1];
        d.appendChild(sp);
      });
      if (par) par.appendChild(d);
      return d;
    }
    var i = document.createElement('i');
    i.textContent = txt;
    var p = o.c ? P[o.c] : null;
    if (p) {
      var mixed = mix2(p[0], p[1]);
      if (mixed.indexOf('gradient') >= 0) {
        i.style.backgroundImage = mixed;
        i.style.webkitBackgroundClip = 'text'; i.style.backgroundClip = 'text';
        i.style.color = 'transparent';
      } else i.style.color = mixed;
    } else { i.style.color = o.col || '#000'; }
    d.appendChild(i);
    if (par) par.appendChild(d);
    return d;
  }

  /* ---------- Section 大标题（19:2170 组件） ---------- */
  function secHead(par, mw, title, tw) {
    img('section-icon', 24, 30, 20, 20, par);
    T(title, { x: 52, y: 26.8, s: 22, lh: 26.4, w: 900, f: 's', c: 'dk' }, par);
    var rl = 24 + 20 + 8 + tw + 16, ml = mw - 24 - 88;
    mk('div', 'd2d-sh-rule', 'left:' + rl + 'px;width:' + (ml - rl) + 'px', par);
    var more = box('d2d-sh-more', ml, 24, 88, 32, par);
    more.setAttribute('data-act', 'more');
    T('查看更多', { x: 12, y: 8.2, s: 13, lh: 15.6, w: 400, c: 'more', wd: 52, al: 'center' }, more);
    img('arrow12-more', 64, 10, 12, 12, more);
    return more;
  }
  function mod(par, x, y, w, h) { return box('dm bg-g97', x, y, w, h, par); }

  /* ---------- 通用 chip / 按钮组 ---------- */
  function chip(par, x, y, w, bg, icon, txt, tc, h) {
    var c = box('d2d-chip ' + bg, x, y, w, h || 24, par);
    if (icon) img(icon, 0, 0, 14, 14, c);
    T(txt, { flow: 1, s: 11, lh: 14.3, w: 400, c: tc }, c);
    return c;
  }
  function acts(par, x, y, h, ignPreset, ignSk) {
    var a = box('d2d-act', x, y, 146, h, par);
    var b1 = mk('div', 'd2d-btn bg-white' + (ignSk ? ' ' + ignSk : ''), 'width:52px;height:' + h + 'px', a);
    b1.setAttribute('data-act', 'ignore');
    if (ignPreset) T('忽略', { flow: 1, s: 14, lh: 19.6, w: 500, c: ignPreset }, b1);
    else T('忽略', { flow: 1, s: 14, lh: 19.6, w: 500, col: '#1C1B26' }, b1);
    var b2 = mk('div', 'd2d-btn bg-go', 'width:80px;height:' + h + 'px', a);
    b2.setAttribute('data-act', 'go');
    T('去学习', { flow: 1, s: 14, lh: 19.6, w: 500, col: '#009A44' }, b2);
    img('arrow10-green', 0, 0, 10, 10, b2);
    return a;
  }

  /* ============================================================
     壳：侧栏 19:2833 / 22:3705 + 顶栏 19:2893 / 22:5074
     ============================================================ */
  var NAVS = [
    ['home', '学习首页', 'today'], ['path', '三年路径', 'path'], ['map', '岗位地图', 'career'],
    ['res', '资源中心', 'res'], ['archive', '成长档案', 'archive'], ['chat', '小鹭学伴', 'chat']
  ];

  function buildShell(page) {
    var H = page === 'chat' ? 980 : 1811;
    var app = document.getElementById('d2dApp');
    app.innerHTML = '';
    var wrap = mk('div', 'd2d-wrap', '', app);
    var stage = mk('div', 'd2d-stage', 'height:' + H + 'px', wrap);
    stage.id = 'd2dStage';
    mk('div', 'd2d-page-tex', 'height:' + H + 'px;background-size:260px ' + (H / 3.723076820373535).toFixed(2) + 'px', stage);

    /* 侧栏 */
    var side = mk('div', 'd2d-side', 'height:' + H + 'px', stage);
    img('wordmark', 18, 20, 188, 32, side);
    var active = page === 'chat' ? 'chat' : 'home';
    NAVS.forEach(function (n, i) {
      var on = n[0] === active;
      var b = mk('div', 'd2d-nav' + (on ? ' on' : ''), 'top:' + (81 + i * 50) + 'px', side);
      b.setAttribute('data-nav', n[2]);
      img('nav-' + n[0] + (on ? '-on' : '-off'), 12, 14, 20, 20, b);
      T(n[1], { x: 44, y: 14.4, s: 16, lh: 19.2, w: on ? 900 : 500, c: on ? 'navon' : 'navoff', k: on ? '' : 'off' }, b);
      if (on) mk('div', 'd2d-navbar', 'top:11.5px', b);
    });
    mk('div', 'd2d-side-l1', '', side);
    mk('div', 'd2d-side-l2', 'top:' + (H - 96) + 'px', side);
    var term = mk('div', 'd2d-term', 'top:' + (H - 79) + 'px', side);
    img('calendar', 13, 13, 16, 16, term);
    T('2026–2027 学年 第一学期', { x: 35, y: 13.8, s: 12, lh: 14.4, w: 600, col: '#E9E4D2' }, term);
    T('第 12 教学周 · 11 月 30 日', { x: 13, y: 36.9, s: 11, lh: 13.2, w: 400, col: '#A9B8AE' }, term);

    /* 主区 scroll-content */
    var scroll = mk('div', 'd2d-scroll', 'height:' + (H - 24) + 'px', stage);
    var top = mk('div', 'd2d-top', '', scroll);
    var body = mk('div', 'd2d-body', '', scroll);
    body.id = 'd2dBody';

    /* 顶栏 */
    T(page === 'chat' ? '小鹭学伴' : '学习首页', { x: 16, y: 10, s: 20, lh: 24, w: 900, f: 's', c: 'dk' }, top);
    T(page === 'chat' ? '问答与记忆' : '学习工作台', { x: 116, y: 13.6, s: 14, lh: 16.8, w: 400, c: 'sub4' }, top);
    var msg = mk('div', 'd2d-tb-msg bg-g96', '', top);
    msg.setAttribute('data-act', 'bell');
    img('topbar-bell', 13, 13, 18, 18, msg);   // 两页实例均为「线性/铃铛」（首页 I19:2897;19:2819 / 学伴 I22:5074;19:2819）
    mk('div', 'd2d-tb-dot', '', msg);
    var usr = mk('div', 'd2d-tb-user bg-g96', '', top);
    usr.setAttribute('data-act', 'user');
    img('avatar-user', 8, 8, 26, 26, usr, '', 'border-radius:8px');
    T('林知远', { x: 42, y: 11.2, s: 14, lh: 19.6, w: 600, c: 'dk' }, usr);
    img('chev-down', 86, 15, 12, 12, usr);

    return { app: app, wrap: wrap, stage: stage, body: body, H: H };
  }

  /* ============================================================
     首页 · 左列
     ============================================================ */
  function buildHero(L) {
    var hero = box('d2d-hero', 0, 0, 1180, 109, L, 'border-radius:24px');
    img('hero-arc', -13.2, 4.1, 121.4, 108.8, hero);
    T('早上好，知远', { x: 30, y: 24.1, s: 24, lh: 28.8, w: 900, col: '#F5F1E2' }, hero);
    img('hero-assistant', 30, 67, 18, 18, hero);
    T('', { x: 53, y: 67.6, s: 14, lh: 16.8, w: 500, runs: [
      ['今天 ', '#B9C6BC'], ['3 节课', '#C19A3D'], ['、', '#B9C6BC'], ['3 件待办', '#C19A3D'],
      ['，本周方案已走 ', '#B9C6BC'], ['0/5', '#C19A3D'], [' 步。先交实验报告，再照着方案走，期末会从容很多。', '#B9C6BC']
    ] }, hero);
  }

  var TILES = [
    ['超星汇雅电子书', '一键发布作业，便捷收集批改，助力学习闭环管理'],
    ['泛雅课程平台', '一键发布作业，便捷收集批改，助力学习闭环管理'],
    ['学习通 APP / 小程序', '一键发布作业，便捷收集批改，助力学习闭环管理'],
    ['中国大学 MOOC', '一键发布作业，便捷收集批改，助力学习闭环管理'],
    ['虚拟仿真实验共享平台', '一键发布作业，便捷收集批改，助力学习闭环管理'],
    ['Kimi 智能助手', '月之暗面'],
    ['辅修申请', '学习通 · AI'],
    ['绿色素养实践地图', '学工办 · 环保协会']
  ];
  function buildRes(L) {
    var res = mod(L, 0, 125, 1180, 280);
    secHead(res, 1180, '资源与工具', 110);
    TILES.forEach(function (t, i) {
      var x = 24 + (i % 4) * 286, y = 76 + Math.floor(i / 4) * 96;
      var tl = box('d2d-tile bg-y99', x, y, 274, 84, res);
      tl.setAttribute('data-act', 'tile'); tl.setAttribute('data-name', t[0]);
      img('res-' + (i + 1), 21, 21, 42, 42, tl, 'ic');
      T(t[0], { x: 79, y: 21.4, s: 16, lh: 19.2, w: 700, c: 'dk', wd: 146, clip: 1, k: 'nm' }, tl);
      T(t[1], { x: 79, y: 46.7, s: 13, lh: 15.6, w: 400, c: 'sub', wd: 146, clip: 1, k: 'sb' }, tl);
      img('arrow12-tile', 241, 36, 12, 12, tl, 'ar');
    });
  }

  var PLANS = [
    { t: '交掉电工实验报告第 2 次', d: '按指导书模板补齐读数与单位两栏，课上交给李工。', pw: 97, pf: '泛雅课程平台' },
    { t: '看一节电池检测对照课', d: '中国大学 MOOC 动力电池检测第 3 讲，对照课堂笔记看差异。', pw: 111, pf: '中国大学 MOOC' },
    { t: '虚拟仿真预练：高压断电流程', d: '在 ilab-x 把断电与验电顺序走一遍，再进实训室动手。', pw: 141, pf: '虚拟仿真实验共享平台' }
  ];
  var PCOURSE = ['电工与电子技术', '电工与电子技术', '新能源汽车构造'];
  var PTIME = ['25 分钟', '30 分钟', '20 分钟'];
  function buildPlan(L) {
    var plan = mod(L, 0, 421, 1180, 501);
    secHead(plan, 1180, '本周学习方案', 132);
    PLANS.forEach(function (p, i) {
      var row = box('d2d-prow bg-y99', 24, 76 + i * 139, 1132, 123, plan);
      row.setAttribute('data-act', 'plan'); row.setAttribute('data-name', p.t);
      T(p.t, { x: 17, y: 17.2, s: 18, lh: 21.6, w: 700, c: 'dk' }, row);
      T(p.d, { x: 17, y: 49.1, s: 14, lh: 16.8, w: 400, c: 'sub' }, row);
      chip(row, 17, 82, 108, 'bg-chip sk-f0', 'chip-course', PCOURSE[i], 'gold');
      chip(row, 133, 82, 70, 'bg-gtag sk-c0', 'chip-time', PTIME[i], 'sub');
      chip(row, 211, 82, p.pw, 'bg-chip sk-f0', 'chip-platform', p.pf, 'gold');
      acts(row, 969, 44.5, 34, null, 'skc-eb');
    });
  }

  var COURSES = [
    { x: 24, nm: '电工与电子技术', ty: '实验课', ax: 181.7, gw: 67, first: true,
      info: [['course-time', '时间：08:00—09:35'], ['course-loc', '教室：智造楼 B108 实训室'], ['course-teacher', '教师：李工']] },
    { x: 406.7, nm: '机械基础', ty: '理论课', ax: 179.6, gw: 69, first: false,
      info: [['course-time', '时间：10:05—11:40'], ['course-loc', '教室：智造楼 A302'], ['course-teacher', '教师：王工']] },
    { x: 789.3, nm: '绿色素养讲座：电池的一生', ty: '讲座', ax: 179.7, gw: 69, first: false,
      info: [['course-time', '时间：14:00—15:35'], ['course-loc', '教室：图书馆报告厅'], ['course-teacher', '教师：学工办 · 环保协会']] }
  ];
  function buildCourses(L) {
    var co = mod(L, 0, 938, 1180, 282);
    secHead(co, 1180, '今日课程', 88);
    COURSES.forEach(function (c) {
      var card = box('d2d-cc ' + (c.first ? 'd2d-cc1' : 'bg-y99'), c.x, 76, 366.7, 182, co);
      card.setAttribute('data-act', 'course'); card.setAttribute('data-name', c.nm);
      var fs = c.first ? 12 : 11, lh = c.first ? 14.4 : 13.2;
      T(c.nm, { x: 21, y: 21.2, s: 18, lh: 21.6, w: 700, c: 'dk' }, card);
      var st = box('st bg-status', 296.7, 21.5, 49, 21, card);
      T('进行中', { flow: 1, s: 11, lh: 13.2, w: 900, col: '#FAF5E7' }, st);
      c.info.forEach(function (r, j) {
        var ir = mk('div', 'ir', 'left:21px;top:' + (59 + j * 22) + 'px;width:324.7px', card);
        img(r[0], 0, 0, 14, 14, ir);
        T(r[1], { flow: 1, s: fs, lh: lh, w: 400, col: '#5F6F66' }, ir);
      });
      var ft = mk('div', 'ft', 'left:21px;top:140px;width:52px', card);
      img('course-hash', 0, 0, 12, 12, ft);
      T(c.ty, { flow: 1, s: 12, lh: 14.4, w: 400, c: 'ctype' }, ft);
      var ac = mk('div', '', 'left:' + c.ax + 'px;top:133px;height:28px;display:flex;gap:14px', card);
      var b1 = mk('div', 'd2d-btn r6 bg-white skc-eb', 'width:83px;height:28px', ac);
      b1.setAttribute('data-act', 'res');
      img(c.first ? 'book12' : 'book12-dark', 0, 0, 12, 12, b1);
      T('课程资源', { flow: 1, s: 12, lh: 16.8, w: 500, col: '#1C1B26' }, b1);
      var b2 = mk('div', 'd2d-btn r6 skc-eb ' + (c.first ? 'bg-go8' : 'bg-white'), 'width:' + c.gw + 'px;height:28px', ac);
      b2.setAttribute('data-act', 'go');
      T('去学习', { flow: 1, s: 12, lh: 16.8, w: 500, col: c.first ? '#009A44' : '#1C1B26' }, b2);
      img(c.first ? 'arrow8-green' : 'arrow10-dark', 0, 0, c.first ? 8 : 10, c.first ? 8 : 10, b2);
      if (c.first) { var skr = mk('div', 'skr', '', card); mk('div', 'skrg', '', skr); }
    });
  }

  var TASKS = [
    ['电工实验报告第 2 次', '今天课上交'],
    ['检验记录练习第 2 步', '本周内'],
    ['技能证书清单核对', '待学院确认'],
    ['期末还有 4 周，先把最稳的分拿住', '第 12 周起 · 一封信一件事']
  ];
  function buildTasks(L) {
    var tk = mod(L, 0, 1236, 1180, 460);
    secHead(tk, 1180, '待办与提醒', 110);
    TASKS.forEach(function (t, i) {
      var row = box('d2d-prow bg-y99', 24, 76 + i * 94, 1132, 78, tk);
      row.setAttribute('data-act', 'task'); row.setAttribute('data-name', t[0]);
      T(t[0], { x: 17, y: 16.9, s: 16, lh: 19.2, w: 500, c: 'dk' }, row);
      T(t[1], { x: 17, y: 44.1, s: 14, lh: 16.8, w: 400, col: '#93A198' }, row);
      acts(row, 969, 24, 30, 'ign', i === 3 ? 'skc-cf' : 'skc-w');
    });
  }  /* ============================================================
     首页 · 右栏
     ============================================================ */
  var SQ = ['这些课学来干嘛', '挂科了怎么办', '我想换方向', '本课程有哪些未完成的任务', '第四章重点是什么'];
  var SQPOS = [[0, 0, 125], [135, 0, 111], [256, 0, 97], [0, 44, 194], [204, 44, 139]];
  function buildChatCard(R) {
    var ch = box('dm d2d-chat', 0, 0, 420, 352, R);
    img('assistant-avatar', 24, -18, 100, 153.4, ch, 'd2d-ava');
    T('小鹭学伴', { x: 140, y: 24, s: 20, lh: 24, w: 700, c: 'chatname' }, ch);
    T('AI智能体随时为你解答教学问题', { x: 140, y: 54.2, s: 13, lh: 15.6, w: 400, c: 'sub4' }, ch);
    var fs = box('bg-g96 sk-e5', 366, 24, 30, 30, ch, 'border-radius:8px;cursor:pointer');
    fs.setAttribute('data-act', 'fullscreen');
    img('fullscreen', 8, 7, 16, 16, fs);
    /* 输入框 372×136 r16 白（底栏并入同一圆角容器，参照像素证实四角均 r16） */
    var inp = box('d2d-chat-in', 24, 94, 372, 136, ch);
    inp.id = 'd2dChatIn';
    var ph = T('请输入你的问题和我聊聊～（Enter 发送）', { x: 20, y: 14.2, s: 16, lh: 25.6, w: 400, col: '#7F7E8C' }, inp);
    ph.id = 'd2dChatPh';
    img('emoji-btn', 206, 92, 28, 28, inp, 'd2d-ib');
    img('image-btn', 244, 92, 28, 28, inp, 'd2d-ib');
    img('voice-btn', 282, 92, 28, 28, inp, 'd2d-ib');
    var send = box('bg-send', 326, 90, 32, 32, inp, 'border-radius:46.22px;cursor:pointer');
    send.setAttribute('data-act', 'send');
    img('send15', 8.4, 8.4, 15.1, 15.1, send);
    /* 推荐问题 chips */
    var sq = box('d2d-sq', 24, 250, 372, 78, ch);
    SQ.forEach(function (q, i) {
      var p = SQPOS[i];
      var c = box('d2d-chip bg-chip3', p[0], p[1], p[2], 34, sq);
      c.setAttribute('data-act', 'sq'); c.setAttribute('data-q', q);
      T(q, { flow: 1, s: 14, lh: 19.6, w: 400, col: '#494759' }, c);
    });
  }

  var STUDY = [['已修学分', '6', 52, 13], ['GPA', '3.42', 62, 46], ['本周学习', '4.5', 52, 33], ['资源使用', '2', 52, 13]];
  function buildStudy(R) {
    var st = mod(R, 0, 368, 420, 513);
    secHead(st, 420, '我的学情', 88);
    var sum = box('d2d-sum bg-y99', 24, 76, 372, 129, st);
    var cols = mk('div', '', 'position:absolute;left:21px;top:19px;width:330px;height:50px;display:flex;justify-content:space-between', sum);
    STUDY.forEach(function (c) {
      var col = mk('div', '', 'width:' + c[2] + 'px;display:flex;flex-direction:column;gap:8px', cols);
      T(c[0], { flow: 1, s: 13, lh: 15.6, w: 400, c: 'lab' }, col);
      var vr = mk('div', '', 'height:26px;display:flex;align-items:flex-end;gap:4px', col);
      T(c[1], { flow: 1, s: 22, lh: 26.4, w: 700, c: 'dk' }, vr);
      T('分', { flow: 1, s: 12, lh: 20.4, w: 400, c: 'unit' }, vr);
    });
    T('毕业进度', { x: 21, y: 93.05, s: 13, lh: 16.9, w: 400, c: 'more' }, sum);
    var trk = box('d2d-trk bg-track', 81, 95.5, 236, 12, sum);
    mk('div', 'd2d-trk-in', 'width:169px', trk);
    T('74%', { x: 325, y: 93.05, s: 13, lh: 16.9, w: 400, c: 'more', wd: 26, al: 'right' }, sum);

    /* 薄弱知识点 16:10541 @(24,225) 372×264 */
    var wk = box('d2d-wk', 24, 225, 372, 264, st);
    img('warn18', 0, 0, 18, 18, wk);
    T('薄弱知识点', { x: 28, y: 0.2, s: 18, lh: 21.6, w: 700, c: 'dk' }, wk);
    var WEAK = [
      ['实验报告读数与单位规范', '电工与电子技术', '掌握 51%', 'bg-red', 'red'],
      ['检验记录的范围界定', '目标岗位 · 质量检验', '掌握 56%', 'bg-chip', 'gold']
    ];
    WEAK.forEach(function (w, i) {
      var row = box('d2d-wkrow bg-y99', 0, 38 + i * 82, 372, 70, wk);
      row.setAttribute('data-act', 'weak'); row.setAttribute('data-name', w[0]);
      T(w[0], { x: 17, y: 12.9, s: 16, lh: 19.2, w: 500, c: 'dk' }, row);
      T(w[1], { x: 17, y: 40.1, s: 14, lh: 16.8, w: 400, c: 'sub' }, row);
      chip(row, 276, 23, 79, w[3] + (w[4] === 'red' ? ' sk-ec' : ' sk-f0'), 'mastery14', w[2], w[4]);
    });
    var tip = box('d2d-tip bg-chip', 0, 202, 372, 62, wk);
    img('recommend16', 13, 14, 16, 16, tip);
    T('建议本周先补「实验报告读数与单位规范」：方案第 1 步 25 分钟可完成，完成后在档案写一条记录，我再核对下一步。',
      { x: 37, y: 13, s: 12, lh: 18, w: 400, c: 'tip', wd: 322, k: 'wrap' }, tip);
  }

  var NODES = [
    ['期末冲刺', '12月', 34, 'bg-gtag', 'sub', '第 12 周起'],
    ['成绩解读', '1月', 28, 'bg-chip', 'gold', '成绩发布当日'],
    ['返乡实践', '1–2月', 39, 'bg-chip', 'gold', '寒假第 2 周']
  ];
  function buildNodes(R) {
    var nd = mod(R, 0, 897, 420, 334);
    secHead(nd, 420, '临近节点', 88);
    NODES.forEach(function (n, i) {
      var row = box('d2d-nrow bg-y99', 24, 76 + i * 82, 372, 70, nd);
      row.setAttribute('data-act', 'node'); row.setAttribute('data-name', n[0]);
      T(n[0], { x: 17, y: 12.9, s: 16, lh: 19.2, w: 500, c: 'dk' }, row);
      var mc = box('d2d-mchip ' + n[3], 88, 13.5, n[2], 18, row);
      T(n[1], { flow: 1, s: 11, lh: 14.3, w: 400, c: n[4] }, mc);
      T(n[5], { x: 17, y: 40.1, s: 14, lh: 16.8, w: 400, c: 'sub' }, row);
      img('arrow12-node', 343, 29, 12, 12, row);
    });
  }

  var FEED = [
    { t: '充电网络继续扩大，县域覆盖提速', tw: 237, tag: '产业', tx: 268, tc: 'bg-blue', tt: 'blue',
      u: '企业：国家能源局', uw: 121, gx: 154, tm: '时间：10-22', gw: 93 },
    { t: '电池护照记录了什么？', tw: 158, tag: '产业', tx: 189, tc: 'bg-blue', tt: 'blue',
      u: '企业：宁德时代', uw: 108, gx: 141, tm: '时间：10-12', gw: 93 },
    { t: '新能源汽车技能大赛校赛报名', tw: 205, tag: '竞赛', tx: 236, tc: 'bg-gtag', tt: 'sub',
      u: '企业：智能制造学院', uw: 134, gx: 167, tm: '时间：12-10 截止', gw: 121 }
  ];
  function buildFeed(R) {
    var fd = mod(R, 0, 1247, 420, 367);
    secHead(fd, 420, '产业与校园', 110);
    FEED.forEach(function (f, i) {
      var row = box('d2d-frow bg-y99', 24, 76 + i * 93, 372, 81, fd);
      row.setAttribute('data-act', 'feed'); row.setAttribute('data-name', f.t);
      T(f.t, { x: 21, y: 16.9, s: 16, lh: 19.2, w: 500, c: 'dk', wd: f.tw, clip: 1 }, row);
      var tg = box('d2d-mchip ' + f.tc, f.tx, 17.5, 32, 18, row);
      T(f.tag, { flow: 1, s: 11, lh: 14.3, w: 400, c: f.tt }, tg);
      var m1 = mk('div', 'd2d-meta', 'left:21px;top:48px;width:' + f.uw + 'px', row);
      img('feed-unit', 0, 0, 14, 14, m1);
      T(f.u, { flow: 1, s: 13, lh: 15.6, w: 400, c: 'sub' }, m1);
      var m2 = mk('div', 'd2d-meta', 'left:' + f.gx + 'px;top:48px;width:' + f.gw + 'px', row);
      img('feed-time', 0, 0, 14, 14, m2);
      T(f.tm, { flow: 1, s: 13, lh: 15.6, w: 400, c: 'sub' }, m2);
      img('arrow12-feed', 339, 34.5, 12, 12, row);
    });
  }

  /* ============================================================
     学伴页舞台 15:10020（1616×865）
     ============================================================ */
  var CAPS_L = [
    [263, 157, 255, '帮我查电工实验报告还差几次？'],
    [189, 234, 269, '识别图片中的文字并整理成表格？'],
    [216, 311, 242, '实验二缺交会扣多少平时分？'],
    [276, 388, 242, '电工实验二有什么配套资源？']
  ];
  var CAPS_R = [
    [1098, 157, 228, '帮我排一下本周学习方案？'],
    [1158, 234, 297, '在题库中创建一个AI批阅功能文件夹？'],
    [1158, 311, 255, '把这次实验核对写进成长档案？'],
    [1098, 388, 173, '离毕业还差什么？']
  ];
  var SKILLS = [
    [320, '调停补', '给一个调整前后课程和时间，智能检测冲突并完成课程调换、停课补课'],
    [650.7, '教室借用', '给一个需要借用的教室/时间/描述你的场地要求，自动查询空闲并提交审批'],
    [981.3, '成绩录入', '直接上传图片/文本/给出班级学生成绩，Ai智能识别录入成绩并发布']
  ];
  function buildStage(body) {
    var stg = mk('div', 'd2d-stg', '', body);
    img('stage-bg', 0, -17, 1616, 900, stg, 'd2d-stg-bg');
    img('hero-image', 558, 255, 500, 252.2, stg, 'd2d-stg-hero');
    /* 中央 Welcome */
    T('Hi，我是智能学伴 ', { x: 584, y: 60.1, s: 42, lh: 58.8, w: 900, f: 's', col: '#0C1F1A', wd: 355, ls: 1 }, stg);
    T('小鹭', { x: 947, y: 60.1, s: 42, lh: 58.8, w: 900, f: 's', c: 'xiaolu', wd: 85, ls: 1 }, stg);
    T('说事实 · 说卡点 · 说一步就能做的事', { x: 664.5, y: 130.8, s: 16, lh: 22.4, w: 400, c: null, col: '#5F6F66', wd: 287, ls: 2, al: 'center' }, stg);
    /* 左右胶囊 */
    CAPS_L.concat(CAPS_R).forEach(function (c) {
      var cap = box('d2d-cap', c[0], c[1], c[2], 41, stg);
      cap.setAttribute('data-act', 'cap'); cap.setAttribute('data-q', c[3]);
      img('stage-msg16', 0, 0, 16, 16, cap);
      T(c[3], { flow: 1, s: 14, lh: 16.8, w: 500, c: 'lab' }, cap);
    });
    /* 输入区 976×160 r20（底栏并入同一圆角容器，参照像素证实四角均 r20） */
    var inp = box('d2d-stg-in bg-g99', 320, 562, 976, 160, stg);
    inp.id = 'd2dStgIn';
    var ph = T('今天需要小鹭帮你做什么？输入 / 调用更多技能', { x: 20, y: 18.2, s: 16, lh: 25.6, w: 400, col: '#7F7E8C' }, inp);
    ph.id = 'd2dStgPh';
    var TB = [[20, 130, 'deepthink14', 14, '深度思考 (R1)'], [160, 74, 'skills16', 16, '技能'], [244, 116, 'knowledge16', 16, '选择知识库']];
    TB.forEach(function (t) {
      var b = box('d2d-tbtn', t[0], 108, t[1], 32, inp);
      b.setAttribute('data-act', 'tool'); b.setAttribute('data-name', t[4]);
      img(t[2], 0, 0, t[3], t[3], b);
      T(t[4], { flow: 1, s: 14, lh: 19.6, w: 400, f: 'p', col: '#494759' }, b);
    });
    img('attach28', 836, 110, 28, 28, inp, 'd2d-ib');
    img('hotzone28', 876, 110, 28, 28, inp, 'd2d-ib');
    var send = box('', 924, 108, 32, 32, inp, 'border-radius:42px;background:#DDDCE5;cursor:pointer');
    send.setAttribute('data-act', 'send');
    img('send16', 8, 8, 16, 16, send);
    /* 技能卡 ×3 */
    SKILLS.forEach(function (s, i) {
      var sk = box('d2d-sk bg-g99', s[0], 738, 314.7, 87, stg);
      sk.setAttribute('data-act', 'skill'); sk.setAttribute('data-name', s[1]);
      img('skill-icon-' + (i + 1), 16, 25.5, 36, 36, sk, 'ic');
      T(s[1], { x: 66, y: 16, s: 15, lh: 18, w: 500, c: 'dk', wd: 206.7, k: 'nm' }, sk);
      T(s[2], { x: 66, y: 39.4, s: 12, lh: 15.6, w: 400, c: 'sub', wd: 206.7, k: 'ds wrap' }, sk);
      img('arrow12-skill', 286.7, 37.5, 12, 12, sk, 'ar');
    });
  }

  /* ============================================================
     交互 / 舞台 fit / API
     ============================================================ */
  var toastTimer = null;
  function toast(msg) {
    var t = document.getElementById('d2dToast');
    if (!t) { t = mk('div', '', '', document.body); t.id = 'd2dToast'; }
    t.textContent = msg; t.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('on'); }, 2200);
  }
  function fillInput(id, txt) {
    var ph = document.getElementById(id);
    if (!ph) return;
    ph.firstChild.textContent = txt;
    ph.style.color = '#1A2920';
    ph.firstChild.style.color = '#1A2920';
  }
  function fit() {
    var stage = document.getElementById('d2dStage');
    var wrap = stage && stage.parentNode;
    if (!stage) return;
    var s = Math.min(1, wrap.clientWidth / 1920);
    var H = stage.offsetHeight;
    stage.style.transform = 'translateX(-50%) scale(' + s + ')';
    wrap.style.height = (H * s) + 'px';
  }

  var bound = false;
  function bind(app) {
    if (bound) return; bound = true;
    app.addEventListener('click', function (e) {
      var page = curPage;
      var nav = e.target.closest('[data-nav]');
      if (nav) {
        var p = nav.getAttribute('data-nav');
        if (p === 'today' || p === 'chat') { render(p); }
        else { hide(); if (window.go) window.go(p); }
        return;
      }
      var t = e.target.closest('[data-act]');
      if (!t) return;
      var a = t.getAttribute('data-act'), nm = t.getAttribute('data-name') || '';
      if (a === 'sq' || a === 'cap') {
        var q = t.getAttribute('data-q');
        fillInput(page === 'chat' ? 'd2dStgPh' : 'd2dChatPh', q);
        toast('已填入问题：' + q);
      } else if (a === 'send') {
        toast('小鹭正在思考…（演示）');
      } else if (a === 'fullscreen') {
        render('chat');
      } else if (a === 'ignore') {
        toast('已忽略：' + (t.closest('[data-name]') ? t.closest('[data-name]').getAttribute('data-name') : '该事项'));
      } else if (a === 'go') {
        toast('前往学习：' + (t.closest('[data-name]') ? t.closest('[data-name]').getAttribute('data-name') : '课程资源'));
      } else if (a === 'bell') {
        toast('暂无新通知（演示）');
      } else if (a === 'user') {
        toast('林知远 · 新能源汽车技术 2026 级');
      } else if (a === 'more') {
        toast('查看更多（演示）');
      } else if (a === 'tool') {
        toast('已切换：' + nm);
      } else {
        toast(nm || '演示交互');
      }
    });
  }

  var curPage = null;
  function render(page) {
    var app = document.getElementById('d2dApp');
    if (!app) return;
    var S = buildShell(page);
    if (page === 'chat') {
      buildStage(S.body);
    } else {
      var L = mk('div', '', 'position:absolute;left:0;top:0;width:1180px', S.body);
      var R = mk('div', '', 'position:absolute;left:1196px;top:0;width:420px', S.body);
      buildHero(L); buildRes(L); buildPlan(L); buildCourses(L); buildTasks(L);
      buildChatCard(R); buildStudy(R); buildNodes(R); buildFeed(R);
    }
    if (location.search.indexOf('static=1') >= 0) app.classList.add('static');
    if (location.search.indexOf('capture=1') >= 0) {
      app.classList.add('cap');
      document.documentElement.classList.add('cap');
      document.body.style.height = S.H + 'px';
    }
    app.classList.add('on');
    document.body.classList.add('d2d-on');
    app.scrollTop = 0;
    curPage = page;
    bind(app);
    fit();
  }
  function hide() {
    var app = document.getElementById('d2dApp');
    if (app) { app.classList.remove('on', 'cap'); app.innerHTML = ''; }
    document.documentElement.classList.remove('cap');
    document.body.style.height = '';
    document.body.classList.remove('d2d-on');
    curPage = null;
  }

  window.addEventListener('resize', fit);
  window.D2D = { render: render, hide: hide, fit: fit, get page() { return curPage; } };
})();