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
    /* 学习黄历 52:7997 文字双层真值（_d2d/v15-almanac-spec.txt） */
    ghead: ['rgba(255,179,0,.7)', 'rgba(0,0,0,.7)'],
    gbody: ['rgba(255,179,0,.2)', 'rgba(0,0,0,.7)'],
    blue: ['rgba(10,190,255,.2)', 'rgba(0,0,0,.5)'],
    red: ['rgba(235,60,33,.2)', 'rgba(0,0,0,.5)'],
    tip: ['rgba(255,179,0,.5)', 'rgba(0,0,0,.5)'],
    chatname: ['linear-gradient(90deg,rgba(0,154,68,.5),rgba(245,127,24,.5))', 'rgba(0,0,0,.7)'],
    xiaolu: ['linear-gradient(60deg,#009A44 39.58%,#FFB300 120.24%)', 'rgba(0,0,0,.2)'],
    navon: ['#009A44', 'rgba(255,255,255,.96)'],
    navoff: ['#009A44', 'rgba(255,255,255,.8)'],
    /* 成长档案 34:3602 文字双层真值（_d2d/arch-textfills-1/2.txt，渐变层 opacity 已烘进 alpha） */
    anav: ['rgba(0,154,68,.5)', 'rgba(0,0,0,.7)'],
    abody: ['rgba(0,154,68,.5)', 'rgba(0,0,0,.5)'],
    abadge: ['rgba(0,154,68,.2)', 'rgba(0,0,0,.3)'],
    abadgeon: ['rgba(0,154,68,.2)', 'rgba(255,255,255,1)']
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
  /* 活写文字：o={x,y,s,lh,w,f(s=Serif/p=PingFang),c(预设),col,wd,ls,al,flow,clip,k,nx,ny}
     nx/ny：墨迹校准位移（CSS px）。Figma 行盒基线与浏览器 half-leading 有 0.5~1px 差，
     逐块互相关实测后补偿；flow 块走 relative 偏移（不参与 flex 布局），绝对块直接并入 x/y。
     实测 Chrome 字形墨迹按 1 CSS px 量化（0.25/0.5/0.75 与整数同像素），故取整步长，
     参照稿落在两档之间时保留 ±0.5px 残差，按零位移差值择优。 */
  function T(txt, o, par) {
    var d = mk('div', 'dt' + (o.k ? ' ' + o.k : '') + (o.clip ? ' clip' : '') + (o.runs ? ' runs' : ''));
    var s = [];
    if (!o.flow) s.push('left:' + (o.x + (o.nx || 0)) + 'px', 'top:' + (o.y + (o.ny || 0)) + 'px');
    else {
      s.push('position:relative');
      if (o.nx) s.push('left:' + o.nx + 'px');
      if (o.ny) s.push('top:' + o.ny + 'px');
    }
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

  /* ---------- Section 大标题（19:2170 组件，v15 标题 20px） ---------- */
  function secHead(par, mw, title, tw) {
    img('section-icon', 24, 29, 20, 20, par);
    T(title, { x: 52, y: 26.5, s: 20, lh: 24, w: 900, f: 's', c: 'dk' }, par);
    var rl = 24 + 20 + 8 + tw + 16, ml = mw - 24 - 88;
    mk('div', 'd2d-sh-rule', 'left:' + rl + 'px;width:' + (ml - rl) + 'px', par);
    var more = box('d2d-sh-more', ml, 24, 88, 30, par);
    more.setAttribute('data-act', 'more');
    T('查看更多', { x: 12, y: 8.2, s: 13, lh: 15.6, w: 400, c: 'more', wd: 52, al: 'center' }, more);
    img('arrow12-more', 64, 9, 12, 12, more);
    return more;
  }
  function mod(par, x, y, w, h) { return box('dm bg-g97', x, y, w, h, par); }

  /* ---------- 通用 chip / 按钮组（仅首页使用；nx/ny 为墨迹校准微位移） ---------- */
  function chip(par, x, y, w, bg, icon, txt, tc, h, nx) {
    var c = box('d2d-chip ' + bg, x, y, w, h || 24, par);
    if (icon) img(icon, 0, 0, 14, 14, c);
    T(txt, { flow: 1, s: 11, lh: 14.3, w: 400, c: tc, nx: nx }, c);
    return c;
  }
  function acts(par, x, y, h, ignPreset, ignSk, ny) {
    var a = box('d2d-act', x, y, 146, h, par);
    var b1 = mk('div', 'd2d-btn bg-white' + (ignSk ? ' ' + ignSk : ''), 'width:52px;height:' + h + 'px', a);
    b1.setAttribute('data-act', 'ignore');
    if (ignPreset) T('忽略', { flow: 1, s: 14, lh: 19.6, w: 500, c: ignPreset, ny: ny }, b1);
    else T('忽略', { flow: 1, s: 14, lh: 19.6, w: 500, col: '#1C1B26', ny: ny }, b1);
    var b2 = mk('div', 'd2d-btn bg-go', 'width:80px;height:' + h + 'px', a);
    b2.setAttribute('data-act', 'go');
    T('去学习', { flow: 1, s: 14, lh: 19.6, w: 500, col: '#009A44', ny: ny }, b2);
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

  /* 页面元信息：顶栏大标题 / 副标 / 设计稿高（capture 截图用设计高，运行时用视口高） */
  var META = {
    today: { t: '学习首页', c: '学习工作台', H: 1732 },
    path: { t: '三年路径', c: '课程地图与目标岗位', H: 980 },
    career: { t: '岗位地图', c: '环太湖机会与匹配度', H: 980 },
    res: { t: '资源中心', c: '超星资源与学习工具', H: 980 },
    archive: { t: '成长档案', c: '六维档案袋与毕业核对', H: 980 },
    chat: { t: '小鹭学伴', c: '问答与记忆', H: 980 }
  };
  var CAP = location.search.indexOf('capture=1') >= 0;
  var SH = null;

  /* ============================================================
     动效编排（v13）：入场错峰 + 滚动揭示 + 三年路径描线
     只写 opacity / transform，全部 finite + backwards 填充 → 归位后与静帧逐像素一致。
     capture（整页截图）/ static（静帧对稿）/ reduced-motion / 无 IO 四档一律不启动。
     ============================================================ */
  var MO = !CAP && location.search.indexOf('static=1') < 0 && !!window.IntersectionObserver &&
    !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var rvIO = null, rvT = [];
  /* v14：无限 idle 一律 WAAPI 并登记 → 可冻结（moFreeze 取消回基准态）可取消（换页）；
     一次性特效登记 moFx，finish 自摘。装饰叠层统一挂 .d2d-mofx，基准 opacity=0，
     冻结 / capture / static / reduced-motion 下不可见 → 静帧零回归。 */
  var moIdle = [], moFx = [];
  function moReg(a) { moIdle.push(a); return a; }
  function moOne(el, kf, opt) {
    if (!el || !el.animate) return null;
    var a = el.animate(kf, opt);
    moFx.push(a);
    a.onfinish = function () { var i = moFx.indexOf(a); if (i >= 0) moFx.splice(i, 1); };
    return a;
  }
  /* 正弦漂浮：additive 位移/微旋，围绕基准位 → 与 hover 抬升可叠加，归零即稿面坐标 */
  function moFloat(el, ax, ay, dur, ph, rot) {
    if (!el || !el.animate) return null;
    var r = rot || 0;
    return moReg(el.animate([
      { transform: 'translate(0px,0px) rotate(0deg)' },
      { transform: 'translate(' + ax + 'px,' + (-ay) + 'px) rotate(' + r + 'deg)', offset: .25 },
      { transform: 'translate(0px,0px) rotate(0deg)', offset: .5 },
      { transform: 'translate(' + (-ax) + 'px,' + ay + 'px) rotate(' + (-r) + 'deg)', offset: .75 },
      { transform: 'translate(0px,0px) rotate(0deg)' }
    ], { duration: dur, iterations: Infinity, easing: 'ease-in-out', composite: 'add', delay: -(ph || 0) }));
  }
  /* 呼吸/掠光：replace 合成，首帧值必须等于元素基准 opacity（环=1、叠层=0） */
  function moPulse(el, vals, dur, ph) {
    if (!el || !el.animate) return null;
    var kf = vals.map(function (v, i) { return { opacity: v, offset: i / (vals.length - 1) }; });
    return moReg(el.animate(kf, { duration: dur, iterations: Infinity, easing: 'ease-in-out', delay: -(ph || 0) }));
  }
  /* 冻结 = 彻底取消 idle（不是 pause 归零）：pause 会留下 matrix(1,0,0,1,0,0) 计算值，
     元素仍被提升为合成层，文字/描边抗锯齿路径与稿面不同 → 静帧对稿出现边缘伪差异。
     cancel 后 computed transform 回到 none，光栅化路径与改动前完全一致。 */
  function moFreeze() {
    moIdle.forEach(function (a) { try { a.cancel(); } catch (e) {} }); moIdle = [];
    moFx.forEach(function (a) { try { a.cancel(); } catch (e) {} }); moFx = [];
    [].forEach.call(document.querySelectorAll('.d2d-mofx'), function (e) { e.remove(); });
  }
  function moClean() {
    if (rvIO) { rvIO.disconnect(); rvIO = null; }
    rvT.forEach(clearTimeout); rvT = [];
    moIdle.forEach(function (a) { try { a.cancel(); } catch (e) {} }); moIdle = [];
    moFx.forEach(function (a) { try { a.cancel(); } catch (e) {} }); moFx = [];
    [].forEach.call(document.querySelectorAll('.d2d-mofx'), function (e) { e.remove(); });
    /* 旧原型 #page 是物理搬迁（节点复用），残留的动效类必须摘干净再换页 */
    [].forEach.call(document.querySelectorAll('.d2d-in,.d2d-rv,.d2d-cas'), function (e) {
      e.classList.remove('d2d-in', 'd2d-rv', 'd2d-rv-in', 'd2d-cas');
      e.style.removeProperty('--i'); e.style.removeProperty('--d');
    });
    [].forEach.call(document.querySelectorAll('.d2d-ringin,.d2d-orbin,.d2d-abubin,.d2d-capin,.d2d-heroin'), function (e) {
      e.classList.remove('d2d-ringin', 'd2d-orbin', 'd2d-abubin', 'd2d-capin', 'd2d-heroin');
      e.style.removeProperty('--i'); e.style.removeProperty('--sx'); e.style.animationDelay = '';
    });
  }
  /* 级联叶卡选择器：旧原型列表卡 + 舞台内的 tile / row / 课程卡 / 技能卡 / 胶囊 / 档案气泡 */
  var CAS = '.jobcard,.res-card,.trail2-card,.d2d-tile,.d2d-prow,.d2d-cc,.d2d-nrow,.d2d-frow,.d2d-wkrow,.d2d-sk,.d2d-cap,.d2d-abub';
  function outermost(list) {
    return list.filter(function (e) { return !list.some(function (o) { return o !== e && o.contains(e); }); });
  }
  function moCas(el, base, sel) {
    var kids = outermost([].slice.call(el.querySelectorAll(sel || CAS))).slice(0, 6);
    kids.forEach(function (k, j) {
      k.style.setProperty('--i', j);
      k.style.setProperty('--d', base + 'ms');
      k.classList.add('d2d-cas');
    });
  }
  /* 归位后摘掉动效类与内联变量：合成层销毁、hover 抬升恢复、像素回到基础态 */
  function moSettle(el, ms) {
    rvT.push(setTimeout(function () {
      el.classList.remove('d2d-in', 'd2d-rv', 'd2d-rv-in');
      el.style.removeProperty('--i');
      [].forEach.call(el.querySelectorAll('.d2d-cas'), function (k) {
        k.classList.remove('d2d-cas'); k.style.removeProperty('--i'); k.style.removeProperty('--d');
      });
    }, ms));
  }
  function enterMotion(S, page) {
    /* 弱动效偏好下连 SMIL（路径 now 节点脉冲）也一并暂停，CSS 媒体查询管不到它 */
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) {
      [].forEach.call(S.app.querySelectorAll('svg'), function (s) { if (s.pauseAnimations) try { s.pauseAnimations(); } catch (e) {} });
    }
    if (!MO) return;
    moClean();
    S.app.classList.add('mo');
    [].forEach.call(S.side.querySelectorAll('.d2d-nav'), function (n, i) { n.style.setProperty('--i', i); });
    var b = S.body, units = [];
    if (page === 'today') units = [].slice.call(b.querySelectorAll(':scope > div > *'));
    else if (page === 'chat') units = [].slice.call(b.querySelectorAll('.d2d-stg > *')).filter(function (e) { return !e.classList.contains('d2d-stg-bg'); });
    else if (page === 'archive') units = [].slice.call(b.children);
    else {
      var lg = b.querySelector('.d2d-legacy #page');
      if (lg) units = [].slice.call(lg.querySelectorAll('.panel,.career-grid>*,.res-grid>*,.grid>*,.trail2-card,.jobcard,.res-card'));
    }
    units = outermost(units);
    /* 档案气泡 / 学伴胶囊改用 v14 专属入场（环上 pop / 侧向滑入），不再走通用级联 */
    var casSel = page === 'archive' ? CAS.replace(',.d2d-abub', '')
      : page === 'chat' ? CAS.replace(',.d2d-cap', '') : CAS;
    /* 首屏判定：只要有一像素落在视口内就走入场，绝不把「已可见的卡」藏起来等滚动 */
    var sr = S.scr.getBoundingClientRect(), fold = sr.top + sr.height - 1, n = 0;
    rvIO = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        rvIO.unobserve(el);
        el.classList.add('d2d-rv-in');
        moCas(el, 60, casSel);
        moSettle(el, 760);
      });
    }, { root: S.scr, rootMargin: '0px 0px -6% 0px', threshold: 0.01 });
    units.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (!r.width && !r.height) return;
      if (r.top < fold) {
        var i = Math.min(n++, 6);
        el.style.setProperty('--i', i);
        el.classList.add('d2d-in');
        moCas(el, 100 + i * 22 + 80, casSel);
        moSettle(el, 900);
      } else {
        el.classList.add('d2d-rv');
        rvIO.observe(el);
      }
    });
    if (page === 'path') moWalk(S);
    if (page === 'archive' || page === 'chat') moStage(S, page);
  }
  /* 三年路径：已走脊线按真实路径长描线，金色流光待描完再淡入；
     时长按线长自适应（已走段仅 107px 时 380ms，走满三年时封顶 900ms），
     结束后清掉内联 dash 参数，恢复稿面的连续实线 */
  function moWalk(S) {
    var w = S.body.querySelector('#t2Walk');
    if (!w || !w.getTotalLength || !w.animate) return;
    var len = 0; try { len = w.getTotalLength(); } catch (e) { return; }
    if (!len) return;
    var dur = Math.max(380, Math.min(900, Math.round(len * 1.1))), delay = 160;
    var f = S.body.querySelector('#t2Flow');
    w.style.strokeDasharray = len + 'px ' + len + 'px';
    w.style.strokeDashoffset = '0px';
    var an = w.animate([{ strokeDashoffset: len + 'px' }, { strokeDashoffset: '0px' }],
      { duration: dur, delay: delay, easing: 'cubic-bezier(.33,.7,.3,1)', fill: 'backwards' });
    function done() { w.style.strokeDasharray = ''; w.style.strokeDashoffset = ''; }
    an.onfinish = done;
    rvT.push(setTimeout(done, delay + dur + 400));
    if (f) {
      f.style.opacity = '0';
      rvT.push(setTimeout(function () { f.style.transition = 'opacity .3s ease'; f.style.opacity = '1'; }, delay + dur + 40));
      rvT.push(setTimeout(function () { f.style.transition = ''; f.style.opacity = ''; }, delay + dur + 440));
    }
  }

  /* ============================================================
     动效层（v14）：档案星环 / 学伴 IP / 漂浮胶囊
     入场 = CSS backwards 一次性；idle = WAAPI 登记（可冻结归零）；
     交互特效 = 一次性 WAAPI / 自摘叠层。全部围绕基准位，静帧零回归。
     ============================================================ */
  function moStage(S, page) {
    var b = S.body;
    if (page === 'archive') {
      var rad = b.querySelector('.d2d-arad'); if (!rad) return;
      var ro = rad.querySelector('.d2d-ring-o'), ri = rad.querySelector('.d2d-ring-i'), ob = rad.querySelector('.d2d-aorb');
      if (ro) ro.classList.add('d2d-ringin');
      if (ri) { ri.classList.add('d2d-ringin'); ri.style.animationDelay = '.08s'; }
      if (ob) ob.classList.add('d2d-orbin');
      [].forEach.call(rad.querySelectorAll('.d2d-abub'), function (e, i) {
        e.style.setProperty('--i', i); e.classList.add('d2d-abubin');
      });
    } else {
      var stg = b.querySelector('.d2d-stg'); if (!stg) return;
      var hero = stg.querySelector('.d2d-stg-hero'); if (hero) hero.classList.add('d2d-heroin');
      [].forEach.call(stg.querySelectorAll('.d2d-cap'), function (e, i) {
        e.style.setProperty('--i', i % 4);
        e.style.setProperty('--sx', (i < 4 ? -16 : 16) + 'px');
        e.classList.add('d2d-capin');
      });
    }
    /* 入场收口后摘类（hover 抬升恢复），再启动 idle —— 此时 DOM 仍须是本页 */
    rvT.push(setTimeout(function () {
      [].forEach.call(b.querySelectorAll('.d2d-ringin,.d2d-orbin,.d2d-abubin,.d2d-capin,.d2d-heroin'), function (e) {
        e.classList.remove('d2d-ringin', 'd2d-orbin', 'd2d-abubin', 'd2d-capin', 'd2d-heroin');
        e.style.removeProperty('--i'); e.style.removeProperty('--sx'); e.style.animationDelay = '';
      });
      moStartIdle(S, page);
    }, 1000));
  }
  function moStartIdle(S, page) {
    if (!MO || curPage !== page) return;
    var b = S.body;
    if (page === 'archive') {
      var rad = b.querySelector('.d2d-arad'); if (!rad) return;
      var ob = rad.querySelector('.d2d-aorb');
      if (ob) {
        ob.style.transformOrigin = '50% 100%';
        moReg(ob.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.008)', offset: .5 }, { transform: 'scale(1)' }],
          { duration: 4200, iterations: Infinity, easing: 'ease-in-out', composite: 'add' }));
      }
      moPulse(rad.querySelector('.d2d-ring-o'), [1, .82, 1], 5200, 0);
      moPulse(rad.querySelector('.d2d-ring-i'), [1, .78, 1], 4300, 900);
      /* 地面软投影：与人物呼吸反相，基准 opacity=0 → 冻结即隐形 */
      var sh = mk('div', 'd2d-mofx', 'position:absolute;left:392px;top:286px;width:136px;height:24px;border-radius:50%;' +
        'background:radial-gradient(50% 50% at 50% 50%,rgba(12,31,26,.20),rgba(12,31,26,0) 70%);opacity:0;pointer-events:none', rad);
      moPulse(sh, [0, .8, 0], 4200, 2100);
      [].forEach.call(rad.querySelectorAll('.d2d-abub'), function (e, i) {
        moFloat(e, 4 + (i % 3), 2.5, 6200 + i * 380, i * 640, 0);
      });
    } else {
      var stg = b.querySelector('.d2d-stg'); if (!stg) return;
      var hero = stg.querySelector('.d2d-stg-hero');
      if (hero) moFloat(hero, 0, 4, 3600, 0, 0);
      /* 书后光晕呼吸（叠层，基准 0） */
      var aura = mk('div', 'd2d-mofx', 'position:absolute;left:508px;top:205px;width:600px;height:330px;border-radius:50%;' +
        'background:radial-gradient(50% 50% at 50% 55%,rgba(122,196,140,.34),rgba(193,154,61,.16) 55%,rgba(193,154,61,0) 75%);opacity:0;pointer-events:none', stg);
      if (hero) stg.insertBefore(aura, hero);
      moPulse(aura, [0, .75, 0], 4800, 600);
      /* 书本冒出的知识光点 ×7 */
      [[640, 470], [700, 486], [760, 470], [820, 492], [880, 472], [940, 486], [990, 468]].forEach(function (p, i) {
        var sz = 5 + (i % 3) * 2;
        var d = mk('div', 'd2d-mofx', 'position:absolute;left:' + p[0] + 'px;top:' + p[1] + 'px;width:' + sz + 'px;height:' + sz + 'px;' +
          'border-radius:50%;background:' + (i % 2 ? '#C19A3D' : '#39B27F') + ';opacity:0;pointer-events:none;filter:blur(.4px)', stg);
        var h = 62 + (i % 4) * 14;
        moReg(d.animate([
          { opacity: 0, transform: 'translateY(0px) scale(.6)' },
          { opacity: .85, offset: .3 },
          { opacity: 0, transform: 'translateY(-' + h + 'px) scale(1)' }
        ], { duration: 3200 + i * 420, iterations: Infinity, easing: 'ease-out', delay: -(i * 300) }));
      });
      [].forEach.call(stg.querySelectorAll('.d2d-cap'), function (e, i) {
        moFloat(e, 2, 3, 4600 + i * 310, i * 530, .6);
      });
    }
  }
  /* 维度高光交接：旧球收 / 新球 pop + 金色涟漪 + 光点沿轨道弧线递过去 */
  function moGoldHandoff(oldEl, newEl, rad, dOld, dNew) {
    if (!MO || !newEl || !newEl.animate) return;
    moOne(newEl, [{ transform: 'scale(.92)' }, { transform: 'scale(1.07)', offset: .6 }, { transform: 'scale(1)' }],
      { duration: 340, easing: 'cubic-bezier(.34,1.56,.64,1)', composite: 'add' });
    if (oldEl) moOne(oldEl, [{ transform: 'scale(1.05)' }, { transform: 'scale(1)' }],
      { duration: 260, easing: 'ease-out', composite: 'add' });
    var cx = dNew[0] + 43, cy = dNew[1] - 50 + 43;
    var rip = mk('div', 'd2d-mofx', 'position:absolute;left:' + (cx - 33) + 'px;top:' + (cy - 33) + 'px;width:66px;height:66px;' +
      'border-radius:50%;border:2px solid rgba(193,154,61,.75);opacity:0;pointer-events:none', rad);
    var ra = rip.animate([{ opacity: .6, transform: 'scale(.55)' }, { opacity: 0, transform: 'scale(1.55)' }],
      { duration: 620, easing: 'cubic-bezier(.22,.61,.36,1)' });
    moFx.push(ra);
    ra.onfinish = function () { rip.remove(); };
    rvT.push(setTimeout(function () { rip.remove(); }, 1100));
    if (!oldEl || !dOld) return;
    var ox = dOld[0] + 43, oy = dOld[1] - 50 + 43;
    var comet = mk('div', 'd2d-mofx', 'position:absolute;left:-5px;top:-5px;width:10px;height:10px;border-radius:50%;' +
      'background:radial-gradient(circle,#F4D68A,#C19A3D 60%,rgba(193,154,61,0) 78%);opacity:0;pointer-events:none', rad);
    var mx = (ox + cx) / 2, my = (oy + cy) / 2, nx = -(cy - oy), ny = cx - ox, nl = Math.hypot(nx, ny) || 1;
    var px = mx + nx / nl * 46, py = my + ny / nl * 46, kf = [];
    for (var i = 0; i <= 8; i++) {
      var t = i / 8, u = 1 - t;
      kf.push({
        transform: 'translate(' + (u * u * ox + 2 * u * t * px + t * t * cx) + 'px,' + (u * u * oy + 2 * u * t * py + t * t * cy) + 'px)',
        opacity: (i === 0 || i === 8) ? 0 : .95, offset: t
      });
    }
    var ca = comet.animate(kf, { duration: 520, easing: 'ease-in-out' });
    moFx.push(ca);
    ca.onfinish = function () { comet.remove(); };
    rvT.push(setTimeout(function () { comet.remove(); }, 1000));
  }
  /* 小鹭「听到了」：点头 + 书光闪一下（挂在发送 / 点胶囊 / 点 IP 上） */
  function moHeroGreet() {
    if (!MO) return;
    var hero = document.querySelector('.d2d-stg-hero');
    if (hero) moOne(hero, [
      { transform: 'rotate(0deg)' },
      { transform: 'rotate(3deg) translateY(2px)', offset: .4 },
      { transform: 'rotate(-1.2deg)', offset: .75 },
      { transform: 'rotate(0deg)' }
    ], { duration: 420, easing: 'ease-in-out', composite: 'add' });
    var stg = document.querySelector('.d2d-stg');
    if (!stg) return;
    var fl = mk('div', 'd2d-mofx', 'position:absolute;left:558px;top:330px;width:500px;height:180px;border-radius:50%;' +
      'background:radial-gradient(50% 50% at 50% 60%,rgba(122,196,140,.4),rgba(122,196,140,0) 72%);opacity:0;pointer-events:none', stg);
    var fa = fl.animate([{ opacity: 0 }, { opacity: .8, offset: .35 }, { opacity: 0 }], { duration: 520, easing: 'ease-out' });
    moFx.push(fa);
    fa.onfinish = function () { fl.remove(); };
    rvT.push(setTimeout(function () { fl.remove(); }, 900));
  }
  /* 胶囊「飞入输入框」：缩飞过去 → 原位 pop 回来；只加视觉，填充/提示逻辑不动 */
  function moCapFly(cap) {
    if (!MO || !cap || !cap.animate) return;
    var inp = document.getElementById('d2dStgIn'); if (!inp) return;
    var s = Math.min(1, (SH && SH.wrap ? SH.wrap.clientWidth : 1920) / 1920) || 1;
    var a = cap.getBoundingClientRect(), b = inp.getBoundingClientRect();
    var dx = ((b.left + b.width / 2) - (a.left + a.width / 2)) / s;
    var dy = ((b.top + 24) - (a.top + a.height / 2)) / s;
    var fly = cap.animate([
      { transform: 'translate(0px,0px) scale(1)', opacity: 1 },
      { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.75)', opacity: 0 }
    ], { duration: 260, easing: 'cubic-bezier(.5,0,.75,.4)', fill: 'forwards' });
    moFx.push(fly);
    fly.onfinish = function () {
      fly.cancel();
      var back = cap.animate([
        { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.75)', opacity: 0 },
        { transform: 'translate(0px,0px) scale(1.05)', opacity: 1, offset: .7 },
        { transform: 'translate(0px,0px) scale(1)', opacity: 1 }
      ], { duration: 320, easing: 'cubic-bezier(.34,1.56,.64,1)' });
      moFx.push(back);
      back.onfinish = function () { var i = moFx.indexOf(back); if (i >= 0) moFx.splice(i, 1); };
    };
  }

  /* 旧原型页物理搬迁：#page 内容宽 = 1664 − 24×2 = 1616 = .d2d-body 宽 → 零布局损伤。
     restorePage 必须在 app.innerHTML='' 之前，否则 #page 随旧壳一起被销毁。 */
  function restorePage() {
    var p = document.getElementById('page');
    if (!p) return;
    var mw = document.querySelector('#app .mainwrap');
    if (mw && p.parentNode !== mw) mw.appendChild(p);
  }
  function mountLegacy(body) {
    var p = document.getElementById('page');
    if (!p) return null;
    var host = mk('div', 'd2d-legacy', '', body);
    host.appendChild(p);
    /* 旧原型里按 100vh 算高的块改用舞台高：舞台是等比缩放画布，视口高 ≠ 舞台高 */
    SH.lg = host;
    host.style.setProperty('--d2dH', SH.H + 'px');
    return host;
  }

  /* capture 整页截图：旧原型的内滚列表按「与左列底对齐 + 整卡边界」收口。
     既不会截断半张卡，也不会因为放开滚动而在左列下方留出大片空白。
     运行时（非 capture）不动，仍是原型自己的内部滚动。 */
  function capFitLists(host) {
    var ls = host.querySelectorAll('.joblist');
    Array.prototype.forEach.call(ls, function (jl) {
      var panel = jl.parentElement, grid = panel && panel.parentElement;
      if (!grid || grid.children.length < 2) return;
      var other = grid.children[0] === panel ? grid.children[1] : grid.children[0];
      var pr = panel.getBoundingClientRect(), jr = jl.getBoundingClientRect();
      var avail = other.getBoundingClientRect().bottom - jr.top - (pr.bottom - jr.bottom);
      if (avail <= 0) return;
      var h = 0;
      Array.prototype.forEach.call(jl.children, function (c) {
        var b = c.getBoundingClientRect().bottom - jr.top;
        if (b <= avail + 1) h = b;
      });
      if (h > 0) {
        jl.style.setProperty('max-height', Math.ceil(h) + 'px', 'important');
        jl.style.setProperty('overflow', 'hidden', 'important');
      }
    });
  }

  /* 旧原型里有图片 / 字体异步撑高的块（资源中心的封面卡最明显）：
     首帧量到的自然高会偏小，整页截图就会截断。这里在帧后 / 字体就绪 / 图片 load 时各补量一次。 */
  function capRefit(S, host) {
    function once() {
      if (!SH || SH !== S) return;
      capFitLists(host);
      var h = Math.ceil(host.getBoundingClientRect().height) + 103;
      if (h !== S.H) { setH(h); document.body.style.height = S.H + 'px'; fit(); }
    }
    requestAnimationFrame(function () { requestAnimationFrame(once); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(once);
    if (document.readyState !== 'complete') window.addEventListener('load', once);
    Array.prototype.forEach.call(host.querySelectorAll('img'), function (im) {
      if (!im.complete) { im.addEventListener('load', once); im.addEventListener('error', once); }
    });
  }

  /* 自制滚动条（舞台语言：墨绿轨 + 苔绿拇指）。原生条隐藏以免占位挤掉 1616 内容宽。 */
  function sbar(scroller, host, x, y, h) {
    var tr = mk('div', 'd2d-sbar', 'left:' + x + 'px;top:' + y + 'px;height:' + h + 'px', host);
    var th = mk('div', 'd2d-sbar-t', '', tr);
    var st = { h: h, tr: tr, sync: sync, setH: setH };
    function setH(nh) { st.h = nh; tr.style.height = nh + 'px'; sync(); }
    function sync() {
      var sh = scroller.scrollHeight, ch = scroller.clientHeight, hh = st.h;
      if (sh <= ch + 1 || hh <= 0) { tr.style.opacity = '0'; return; }
      tr.style.opacity = '1';
      var tH = Math.max(28, Math.round(hh * ch / sh));
      th.style.height = tH + 'px';
      th.style.top = Math.round((hh - tH) * scroller.scrollTop / (sh - ch)) + 'px';
    }
    scroller.addEventListener('scroll', sync);
    tr.addEventListener('pointerdown', function (e) {
      var sh = scroller.scrollHeight, ch = scroller.clientHeight;
      if (sh <= ch + 1) return;
      e.preventDefault();
      var r = tr.getBoundingClientRect(), k = r.height / st.h || 1;
      var tH = th.offsetHeight, usable = st.h - tH;
      function move(ev) {
        var pos = (ev.clientY - r.top) / k - tH / 2;
        scroller.scrollTop = Math.max(0, Math.min(1, usable > 0 ? pos / usable : 0)) * (sh - ch);
      }
      function up() { tr.removeEventListener('pointermove', move); tr.removeEventListener('pointerup', up); }
      move(e);
      try { tr.setPointerCapture(e.pointerId); } catch (err) {}
      tr.addEventListener('pointermove', move);
      tr.addEventListener('pointerup', up);
    });
    sync();
    return st;
  }

  function setH(H) {
    if (!SH) return;
    SH.H = H;
    SH.stage.style.height = H + 'px';
    SH.tex.style.height = H + 'px';
    SH.tex.style.backgroundSize = '260px ' + (H / 3.723076820373535).toFixed(2) + 'px';
    /* 侧栏为视口锚定（新稿 52:6989 实例高 1080）：capture 整页高于视口时侧栏仍止于 1080，
       其下为画板底，与 Figma 整页导出一致；运行时 H 即视口高，行为不变 */
    var sH = CAP ? Math.min(H, 1080) : H;
    SH.side.style.height = sH + 'px';
    SH.l2.style.top = (sH - 96) + 'px';
    SH.term.style.top = (sH - 79) + 'px';
    SH.scroll.style.height = (H - 24) + 'px';
    SH.scr.style.height = CAP ? '' : (H - 24) + 'px';
    if (SH.lg) SH.lg.style.setProperty('--d2dH', H + 'px');
    if (SH.bar) SH.bar.setH(H - 117);
    if (SH.onH) SH.onH(H);
  }

  function buildShell(page) {
    var M = META[page] || META.today;
    var app = document.getElementById('d2dApp');
    restorePage();
    app.innerHTML = '';
    var wrap = mk('div', 'd2d-wrap', '', app);
    var s = Math.min(1, wrap.clientWidth / 1920);
    var H = CAP ? M.H : Math.max(680, Math.round(window.innerHeight / s));
    var stage = mk('div', 'd2d-stage', '', wrap);
    stage.id = 'd2dStage';
    var tex = mk('div', 'd2d-page-tex', '', stage);

    /* 侧栏：满高固定，不随内容滚动（贯穿全部二级页，参数与首页完全一致） */
    var side = mk('div', 'd2d-side', '', stage);
    img('wordmark', 18, 20, 188, 32, side);
    NAVS.forEach(function (n, i) {
      var on = n[2] === page;
      var b = mk('div', 'd2d-nav' + (on ? ' on' : ''), 'top:' + (81 + i * 50) + 'px', side);
      b.setAttribute('data-nav', n[2]);
      img('nav-' + n[0] + (on ? '-on' : '-off'), 12, 14, 20, 20, b);
      T(n[1], { x: 44, y: 14.4, s: 16, lh: 19.2, w: on ? 900 : 500, c: on ? 'navon' : 'navoff', k: on ? '' : 'off' }, b);
      if (on) mk('div', 'd2d-navbar', 'top:11.5px', b);
    });
    mk('div', 'd2d-side-l1', '', side);
    var l2 = mk('div', 'd2d-side-l2', '', side);
    var term = mk('div', 'd2d-term', '', side);
    img('calendar', 13, 13, 16, 16, term);
    T('2026–2027 学年 第一学期', { x: 35, y: 13.8, s: 12, lh: 14.4, w: 600, col: '#E9E4D2' }, term);
    T('第 12 教学周 · 11 月 30 日', { x: 13, y: 36.9, s: 11, lh: 13.2, w: 400, col: '#A9B8AE' }, term);

    /* 主区：顶栏固定，body 为唯一滚动容器（铺满奶油卡，内容可滚到顶栏带下方） */
    var scroll = mk('div', 'd2d-scroll', '', stage);
    var scr = mk('div', 'd2d-body', '', scroll);
    var body = mk('div', 'd2d-bodyin', '', scr);
    body.id = 'd2dBody';
    var band = mk('div', 'd2d-topband', '', scroll);
    var top = mk('div', 'd2d-top', '', scroll);

    /* 顶栏（34:5063 与首页 19:2893 逐像素同位：title 16/10、crumb 116/13.6、bell 1454、user 1510/1） */
    T(M.t, { x: 16, y: 10, s: 20, lh: 24, w: 900, f: 's', c: 'dk' }, top);
    T(M.c, { x: 116, y: 13.6, s: 14, lh: 16.8, w: 400, c: 'sub4' }, top);
    var msg = mk('div', 'd2d-tb-msg bg-g96', '', top);
    msg.setAttribute('data-act', 'bell');
    img('topbar-bell', 13, 13, 18, 18, msg);   // 两页实例均为「线性/铃铛」（首页 I19:2897;19:2819 / 学伴 I22:5074;19:2819）
    mk('div', 'd2d-tb-dot', '', msg);
    var usr = mk('div', 'd2d-tb-user bg-g96', '', top);
    usr.setAttribute('data-act', 'user');
    img('avatar-user', 8, 8, 26, 26, usr, '', 'border-radius:8px');
    T('林知远', { x: 42, y: 11.2, s: 14, lh: 19.6, w: 600, c: 'dk' }, usr);
    img('chev-down', 86, 15, 12, 12, usr);

    SH = { app: app, wrap: wrap, stage: stage, tex: tex, side: side, l2: l2, term: term,
      scroll: scroll, scr: scr, band: band, top: top, body: body, page: page, M: M, H: H, bar: null, onH: null };
    setH(H);
    if (!CAP) SH.bar = sbar(scr, scroll, 1646, 77, H - 117);
    /* 下滑状态：一旦滚动，顶栏带淡入磨砂，滚上来的内容在带下淡出；侧栏/顶栏本身不动 */
    scr.addEventListener('scroll', function () {
      scroll.classList.toggle('scrolled', scr.scrollTop > 0);
    });
    return SH;
  }

  /* ============================================================
     首页 · 左列
     ============================================================ */
  /* 学习黄历 52:7997（440×278）：左 240 名画 + 底部渐变压白字，右 200 宜忌栏。
     三层描边合成 #E5D8B8；Figma 描边画在图片子元素之上，.dm 的 inset 阴影会被图盖住，
     故另挂 ::after 叠层补描边（见 d2d.css .d2d-alm）。 */
  function buildAlmanac(L) {
    var al = box('dm bg-g97 d2d-alm', 0, 0, 440, 278, L);
    var pic = mk('div', 'd2d-alm-pic', '', al);
    var gd = mk('div', 'd2d-alm-gd', '', pic);
    T('12/03', { x: 30, y: 39.9, s: 26, lh: 31.2, w: 900, f: 's', col: '#FFFFFF', ls: 1.04, k: 'alm-w' }, gd);
    T('星期四', { x: 30, y: 80.1, s: 24, lh: 28.8, w: 900, f: 's', col: '#FFFFFF', ls: 0.96, k: 'alm-w' }, gd);
    T('今日学习运势', { x: 260, y: 23.1, s: 19, lh: 22.8, w: 900, f: 's', c: 'ghead' }, al);
    var yi = box('d2d-alm-badge', 260, 65, 20, 20, al, 'background:var(--d-gold)');
    T('宜', { x: 4, y: 2.8, s: 12, lh: 14.4, w: 900, f: 's', c: 'ghead', wd: 12, al: 'center' }, yi);
    T('下课路上背五个词', { x: 260, y: 94.2, s: 14, lh: 19.6, w: 300, c: 'gbody', wd: 160 }, al);
    var ji = box('d2d-alm-badge', 260, 125, 20, 20, al, 'background:var(--d-yellow)');
    T('忌', { x: 4, y: 2.8, s: 12, lh: 14.4, w: 900, f: 's', c: 'ghead', wd: 12, al: 'center' }, ji);
    T('边背边刷短视频，最后只记得短视频。', { x: 260, y: 154.4, s: 14, lh: 19.6, w: 300, c: 'gbody', wd: 160, k: 'wrap' }, al);
    mk('div', 'd2d-alm-rule', '', al);
    T('《秋日夕阳》，梵高，1888', { x: 260, y: 236, s: 12, lh: 18, w: 300, c: 'gold', wd: 160 }, al);
  }

  /* 资源与工具 52:7003（724×278）：3×2 六格，顺序按稿面行优先 */
  var TILES = [
    ['超星汇雅电子书', '一键发布作业，便捷收集批改，助力学习闭环管理', 1],
    ['泛雅课程平台', '一键发布作业，便捷收集批改，助力学习闭环管理', 2],
    ['中国大学 MOOC', '一键发布作业，便捷收集批改，助力学习闭环管理', 4],
    ['虚拟仿真实验共享平台', '一键发布作业，便捷收集批改，助力学习闭环管理', 5],
    ['Kimi 智能助手', '月之暗面', 6],
    ['绿色素养实践地图', '学工办 · 环保协会', 8]
  ];
  function buildRes(L) {
    var res = mod(L, 456, 0, 724, 278);
    secHead(res, 724, '资源与工具', 100);
    TILES.forEach(function (t, i) {
      var x = [24, 253.3, 482.7][i % 3], y = 74 + Math.floor(i / 3) * 96;
      var tl = box('d2d-tile bg-y99', x, y, 217.3, 84, res);
      tl.setAttribute('data-act', 'tile'); tl.setAttribute('data-name', t[0]);
      img('res-' + t[2], 17, 21, 42, 42, tl, 'ic');
      T(t[0], { x: 71, y: 22, s: 15, lh: 18, w: 700, c: 'dk', wd: 109.3, clip: 1, k: 'nm' }, tl);
      T(t[1], { x: 71, y: 47.8, s: 12, lh: 14.4, w: 400, c: 'sub', wd: 109.3, clip: 1, k: 'sb' }, tl);
      img('arrow12-tile', 192.3, 36, 12, 12, tl, 'ar');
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
    var plan = mod(L, 0, 294, 1180, 493);
    secHead(plan, 1180, '本周学习方案', 120);
    PLANS.forEach(function (p, i) {
      var row = box('d2d-prow bg-y99', 24, 74 + i * 137, 1132, 121, plan);
      row.setAttribute('data-act', 'plan'); row.setAttribute('data-name', p.t);
      T(p.t, { x: 21, y: 17.2, s: 18, lh: 21.6, w: 700, c: 'dk' }, row);
      T(p.d, { x: 21, y: 48.1, s: 14, lh: 16.8, w: 400, c: 'sub' }, row);
      chip(row, 21, 80, 108, 'bg-chip sk-f0', 'chip-course', PCOURSE[i], 'gold');
      chip(row, 137, 80, 70, 'bg-gtag sk-c0', 'chip-time', PTIME[i], 'sub', 24, 0.5);
      chip(row, 215, 80, p.pw, 'bg-chip sk-f0', 'chip-platform', p.pf, 'gold', 24, i ? 0.5 : 0);
      acts(row, 969, 43.5, 34, null, 'skc-eb', 1);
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
    var co = mod(L, 0, 803, 1180, 280);
    secHead(co, 1180, '今日课程', 80);
    COURSES.forEach(function (c) {
      var card = box('d2d-cc ' + (c.first ? 'd2d-cc1' : 'bg-y99'), c.x, 74, 366.7, 182, co);
      card.setAttribute('data-act', 'course'); card.setAttribute('data-name', c.nm);
      var fs = c.first ? 12 : 11, lh = c.first ? 14.4 : 13.2;
      T(c.nm, { x: 21, y: 21.2, s: 18, lh: 21.6, w: 700, c: 'dk' }, card);
      var st = box('st bg-status', 296.7, 21.5, 49, 21, card);
      T('进行中', { flow: 1, s: 11, lh: 13.2, w: 900, col: '#FAF5E7', ny: 0.5 }, st);
      c.info.forEach(function (r, j) {
        var ir = mk('div', 'ir', 'left:21px;top:' + (59 + j * 22) + 'px;width:324.7px', card);
        img(r[0], 0, 0, 14, 14, ir);
        T(r[1], { flow: 1, s: fs, lh: lh, w: 400, col: '#5F6F66', ny: c.first ? 0 : 0.5 }, ir);
      });
      var ft = mk('div', 'ft', 'left:21px;top:140px;width:52px', card);
      img('course-hash', 0, 0, 12, 12, ft);
      T(c.ty, { flow: 1, s: 12, lh: 14.4, w: 400, c: 'ctype' }, ft);
      var ac = mk('div', '', 'left:' + c.ax + 'px;top:133px;height:28px;display:flex;gap:14px', card);
      var b1 = mk('div', 'd2d-btn r6 bg-white skc-eb', 'width:83px;height:28px', ac);
      b1.setAttribute('data-act', 'res');
      img(c.first ? 'book12' : 'book12-dark', 0, 0, 12, 12, b1);
      T('课程资源', { flow: 1, s: 12, lh: 16.8, w: 500, col: '#1C1B26', ny: 1 }, b1);
      var b2 = mk('div', 'd2d-btn r6 skc-eb ' + (c.first ? 'bg-go8' : 'bg-white'), 'width:' + c.gw + 'px;height:28px', ac);
      b2.setAttribute('data-act', 'go');
      T('去学习', { flow: 1, s: 12, lh: 16.8, w: 500, col: c.first ? '#009A44' : '#1C1B26', ny: 1 }, b2);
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
    var tk = mod(L, 0, 1099, 1180, 458);
    secHead(tk, 1180, '待办与提醒', 100);
    TASKS.forEach(function (t, i) {
      var row = box('d2d-prow bg-y99', 24, 74 + i * 94, 1132, 78, tk);
      row.setAttribute('data-act', 'task'); row.setAttribute('data-name', t[0]);
      T(t[0], { x: 17, y: 16.9, s: 16, lh: 19.2, w: 500, c: 'dk' }, row);
      T(t[1], { x: 17, y: 45.1, s: 14, lh: 16.8, w: 400, col: '#93A198' }, row);
      acts(row, 969, 24, 30, 'ign', i === 3 ? 'skc-cf' : 'skc-w', 1);
    });
  }  /* ============================================================
     首页 · 右栏
     ============================================================ */
  var SQ = ['这些课学来干嘛', '挂科了怎么办', '我想换方向', '本课程有哪些未完成的任务', '第四章重点是什么'];
  /* [x, y, w, 墨迹校准 nx] */
  var SQPOS = [[0, 0, 125, 0.5], [135, 0, 111, 0], [256, 0, 97, 0], [0, 44, 194, 0.5], [204, 44, 139, 0.5]];
  function buildChatCard(R) {
    var ch = box('dm d2d-chat', 0, 0, 420, 352, R);
    img('assistant-avatar', 24, -18, 100, 153.4, ch, 'd2d-ava');
    T('小鹭学伴', { x: 140, y: 24, s: 20, lh: 24, w: 700, c: 'chatname' }, ch);
    T('AI智能体随时为你解答教学问题', { x: 140, y: 55.2, s: 13, lh: 15.6, w: 400, c: 'sub4' }, ch);
    var fs = box('bg-g96 sk-e5', 366, 24, 30, 30, ch, 'border-radius:8px;cursor:pointer');
    fs.setAttribute('data-act', 'fullscreen');
    img('fullscreen', 8, 7, 16, 16, fs);
    /* 输入框 372×136 r16 白（底栏并入同一圆角容器，参照像素证实四角均 r16） */
    var inp = box('d2d-chat-in', 24, 94, 372, 136, ch);
    inp.id = 'd2dChatIn';
    var ph = T('请输入你的问题和我聊聊～（Enter 发送）', { x: 20, y: 15.2, s: 16, lh: 25.6, w: 400, col: '#7F7E8C' }, inp);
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
      T(q, { flow: 1, s: 14, lh: 19.6, w: 400, col: '#494759', nx: p[3], ny: 1 }, c);
    });
  }

  var STUDY = [['已修学分', '6', 52, 13], ['GPA', '3.42', 62, 46], ['本周学习', '4.5', 52, 33], ['资源使用', '2', 52, 13]];
  function buildStudy(R) {
    var st = mod(R, 0, 368, 420, 511);
    secHead(st, 420, '我的学情', 80);
    var sum = box('d2d-sum bg-y99', 24, 74, 372, 129, st);
    var cols = mk('div', '', 'position:absolute;left:21px;top:19px;width:330px;height:50px;display:flex;justify-content:space-between', sum);
    STUDY.forEach(function (c) {
      var col = mk('div', '', 'width:' + c[2] + 'px;display:flex;flex-direction:column;gap:8px', cols);
      T(c[0], { flow: 1, s: 13, lh: 15.6, w: 400, c: 'lab', ny: 1 }, col);
      var vr = mk('div', '', 'height:26px;display:flex;align-items:flex-end;gap:4px', col);
      T(c[1], { flow: 1, s: 22, lh: 26.4, w: 700, c: 'dk', ny: 1 }, vr);
      T('分', { flow: 1, s: 12, lh: 20.4, w: 400, c: 'unit', ny: 1 }, vr);
    });
    T('毕业进度', { x: 21, y: 93.05, s: 13, lh: 16.9, w: 400, c: 'more' }, sum);
    var trk = box('d2d-trk bg-track', 81, 95.5, 236, 12, sum);
    mk('div', 'd2d-trk-in', 'width:169px', trk);
    T('74%', { x: 325, y: 93.05, s: 13, lh: 16.9, w: 400, c: 'more', wd: 26, al: 'right' }, sum);

    /* 薄弱知识点 52:7264 @(24,223) 372×264 */
    var wk = box('d2d-wk', 24, 223, 372, 264, st);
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
      T(w[1], { x: 17, y: 41.1, s: 14, lh: 16.8, w: 400, c: 'sub' }, row);
      chip(row, 276, 23, 79, w[3] + (w[4] === 'red' ? ' sk-ec' : ' sk-f0'), 'mastery14', w[2], w[4], 24, 0.5);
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
    var nd = mod(R, 0, 895, 420, 332);
    secHead(nd, 420, '临近节点', 80);
    NODES.forEach(function (n, i) {
      var row = box('d2d-nrow bg-y99', 24, 74 + i * 82, 372, 70, nd);
      row.setAttribute('data-act', 'node'); row.setAttribute('data-name', n[0]);
      T(n[0], { x: 17, y: 12.9, s: 16, lh: 19.2, w: 500, c: 'dk' }, row);
      var mc = box('d2d-mchip ' + n[3], 88, 13.5, n[2], 18, row);
      T(n[1], { flow: 1, s: 11, lh: 14.3, w: 400, c: n[4], ny: 0.5 }, mc);
      T(n[5], { x: 17, y: 41.1, s: 14, lh: 16.8, w: 400, c: 'sub' }, row);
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
    var fd = mod(R, 0, 1243, 420, 365);
    secHead(fd, 420, '产业与校园', 100);
    FEED.forEach(function (f, i) {
      var row = box('d2d-frow bg-y99', 24, 74 + i * 93, 372, 81, fd);
      row.setAttribute('data-act', 'feed'); row.setAttribute('data-name', f.t);
      T(f.t, { x: 21, y: 16.9, s: 16, lh: 19.2, w: 500, c: 'dk', wd: f.tw, clip: 1 }, row);
      var tg = box('d2d-mchip ' + f.tc, f.tx, 17.5, 32, 18, row);
      T(f.tag, { flow: 1, s: 11, lh: 14.3, w: 400, c: f.tt, ny: 0.5 }, tg);
      var m1 = mk('div', 'd2d-meta', 'left:21px;top:48px;width:' + f.uw + 'px', row);
      img('feed-unit', 0, 0, 14, 14, m1);
      T(f.u, { flow: 1, s: 13, lh: 15.6, w: 400, c: 'sub', ny: 1 }, m1);
      var m2 = mk('div', 'd2d-meta', 'left:' + f.gx + 'px;top:48px;width:' + f.gw + 'px', row);
      img('feed-time', 0, 0, 14, 14, m2);
      T(f.tm, { flow: 1, s: 13, lh: 15.6, w: 400, c: 'sub', ny: 1 }, m2);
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
    var hero = img('hero-image', 558, 255, 500, 252.2, stg, 'd2d-stg-hero');
    hero.setAttribute('data-act', 'hero');   /* v14：点 IP = 打招呼点头（纯视觉） */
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
    /* 发送键：空态灰（稿面 #DDDCE5），填入问题后由 fillInput 点亮成主题绿 */
    var send = box('d2d-send', 924, 108, 32, 32, inp, 'border-radius:42px');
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
     成长档案 34:3602 — 左卡 34:3713 / 中列 34:3817 / 右列 34:4068
     全部坐标取自 _d2d/full-arch-left|col1|col2.txt，渐变取自 fills_css.py 现算
     ============================================================ */
  var ANAV = [
    ['能力画像', '6 维', 32, 0], ['成长记录', '2', 19, 1763.3], ['学分毕业', '148', 31, 0],
    ['绿色素养', '3', 19, 1085.1], ['证书实践', '5', 19, 679], ['资源足迹', '2', 19, 1417.2]
  ];
  /* 图标白/暗切换：只有 arch-nav1-on 是白色切图，arch-nav2..6 是暗绿切图。
     缺的那一态用同一张切图做 mask + 目标色填充，几何与描边宽度零损伤。
     暗绿 = strokes[渐变绿 → 黑.5] 合成：#009A44→#004D22 / #1D7A5B→#0F3D2E */
  function aNavIcon(el, i, on) {
    var white = i === 0, src = (window.__D2D_ASSETS && window.__D2D_ASSETS[white ? 'arch-nav1-on' : 'arch-nav' + (i + 1)]) ||
      (A + (white ? 'arch-nav1-on' : 'arch-nav' + (i + 1)) + '.png');
    if (white === on) { img(white ? 'arch-nav1-on' : 'arch-nav' + (i + 1), 12, 13, 18, 18, el); return; }
    mk('div', 'di d2d-anav-ic', 'left:12px;top:13px;width:18px;height:18px;' +
      '-webkit-mask-image:url("' + src + '");mask-image:url("' + src + '");' +
      (on ? 'background:#FFFFFF' : 'background-image:linear-gradient(90deg,#004D22,#0F3D2E)'), el);
  }
  function paintAnav(el, i, on) {
    el.innerHTML = '';
    el.className = 'd2d-anav' + (on ? ' on' : '');
    aNavIcon(el, i, on);
    T(ANAV[i][0], { x: 39, y: 12, s: 14, lh: 19.6, w: on ? 900 : 400, c: on ? null : 'anav', col: on ? '#FFFFFF' : null }, el);
    var bw = ANAV[i][2], bh = on ? 15 : 17;
    var bd = box('', 188 - bw, on ? 14.5 : 13.5, bw, bh, el,
      'border-radius:' + (on ? 60 : 8) + 'px;background:' + (on ? 'rgba(255,253,246,.2)' : '#F5F3EA'));
    T(ANAV[i][1], { x: 6, y: on ? 1 : 2, s: 11, lh: 13.2, w: 400, c: on ? 'abadgeon' : 'abadge', wd: bw - 12, al: 'right' }, bd);
  }

  /* 9 气泡（34:3828 内）：n=维度序号，g=金色高亮 */
  var ABUB = [
    [549.5, 72.9, 1, '课程学习', 71], [715.9, 114.1, 2, '证书技能', 32], [775.7, 220.9, 3, '实践经历', 45],
    [608, 271, 4, '绿色素养', 71], [417, 294, 5, '资源使用', 39], [226, 271, 6, '资源使用', 39],
    [58.3, 220.9, 7, '资源使用', 39], [118.1, 114.1, 8, '成长记录', 44], [284.5, 72.9, 9, '成长记录', 44]
  ];
  function paintBub(el, d, gold) {
    /* 重绘会整体覆盖 className：入场未收口时点了球，须保住 v14 入场类 */
    var keep = el.classList.contains('d2d-abubin') ? ' d2d-abubin' : '';
    el.innerHTML = '';
    el.className = 'd2d-abub' + (gold ? ' on' : '') + keep;
    if (gold) {
      T('维度' + d[2], { x: 31.5, y: 18, s: 8, lh: 11.2, w: 400, ls: .96, col: '#7D948A', wd: 23, al: 'center' }, el);
      T(d[3], { x: 19, y: 30, s: 12, lh: 16.8, w: 700, col: '#0C1F1A', wd: 48, al: 'center' }, el);
      T(d[4] + '分', { x: 28, y: 48, s: 14, lh: 20.118, w: 400, f: 's', col: '#A8842E', wd: 30, al: 'center' }, el);
    } else {
      T('维度' + d[2], { x: 31.5, y: 19, s: 8, lh: 11.2, w: 400, ls: .96, col: '#7D948A', wd: 23, al: 'center' }, el);
      T(d[3], { x: 21, y: 31, s: 11, lh: 15.4, w: 700, col: '#0C1F1A', wd: 44, al: 'center' }, el);
      T(d[4] + '分', { x: 28, y: 47, s: 14, lh: 20.118, w: 400, f: 's', col: '#2F6F7E', wd: 30, al: 'center' }, el);
    }
  }

  /* 指标 chip：g=优势(#E6EFE4/#C8DCC6/#166349) y=待提升(#F6EEDA/#E4D3A8/#A8842E)
     big=true → h25 r8 pad(4,10) 11/15.4；false → h26 r7 pad(3,9) 11/17.6 */
  var ATONE = { g: ['#E6EFE4', '#C8DCC6', '#166349'], y: ['#F6EEDA', '#E4D3A8', '#A8842E'] };
  function aChip(par, x, y, w, h, r, tone, txt, big) {
    var t = ATONE[tone];
    var c = box('', x, y, w, h, par, 'border-radius:' + r + 'px;background:' + t[0] + ';box-shadow:inset 0 0 0 1px ' + t[1]);
    T(txt, { x: big ? 11 : 10, y: big ? 5 : 4, s: 11, lh: big ? 15.4 : 17.6, w: 400, col: t[2] }, c);
    return c;
  }
  /* 指标小标题：small=true → 11px icon + 10/16 700 ls1 #93A198；false → 14px icon + 12/14.4 lab */
  function aHead(par, x, y, icon, isz, label, lx, small) {
    img(icon, x, y + (small ? 2.5 : 0), isz, isz, par);
    T(label, small
      ? { x: lx, y: y, s: 10, lh: 16, w: 700, ls: 1, col: '#93A198' }
      : { x: lx, y: y, s: 12, lh: 14.4, w: 400, c: 'lab' }, par);
  }
  function aGridSmall(par, x, y, A, B) {
    aHead(par, x, y, 'arch-stats11', 11, '优势指标', x + 16, true);
    aHead(par, x + 191, y, 'arch-info11', 11, '待提升指标', x + 207, true);
    var cx = x;
    A.forEach(function (c) { aChip(par, cx, y + 22, c[0], 26, 7, 'g', c[1], false); cx += c[0] + 8; });
    cx = x + 191;
    B.forEach(function (c) { aChip(par, cx, y + 22, c[0], 26, 7, 'y', c[1], false); cx += c[0] + 8; });
  }
  /* 浅色 AI 块（34:4311 / 4400 / 4489 / 4595）：--a 为该节点实测填充角向 */
  function aAIB(par, x, y, w, h, ang, txt, tw, capY) {
    var b = box('d2d-aib', x, y, w, h, par, '--a:' + ang + 'deg');
    var cp = box('d2d-aibc', 13.1, capY, 55, 19, b);
    T('小鹭分析', { x: 6.9, y: 1.9, s: 9.5, lh: 15.2, w: 400, ls: .95, col: '#2F6F7E' }, cp);
    T(txt, { x: 13, y: 39.1, s: 11.5, lh: 19.55, w: 400, col: '#22312B', wd: tw, k: 'wrap' }, b);
    return b;
  }
  function aFoot(par, x, iy, txt, tw) {
    img('arch-foot11', x, iy, 11, 11, par);
    T(txt, { x: x + 17, y: iy - 2.5, s: 9.5, lh: 15.2, w: 400, col: '#93A198', wd: tw }, par);
  }
  /* A 家族卡头（34:4145）：金条 + 标题 + 权重胶囊 + 右上详情凹角 */
  function aHeadA(par, title, weight, grad) {
    box('', 24, 21.5, 4, 16, par, 'border-radius:20px;' + (grad
      ? 'background-color:#FFB300;background-image:linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,.1))'
      : 'background:#EBA500'));
    T(title, { x: 38, y: 18, s: 18, lh: 23.4, w: 700, c: 'dk', wd: 133 }, par);
    var wc = box('bg-chip', 183, 19, 58, 21, par, 'border-radius:16px');
    img('arch-weight10', 6, 5.5, 10, 10, wc);
    T('权重 ' + weight, { x: 18, y: 4, s: 10, lh: 13, w: 400, c: 'gold', wd: 34, al: 'center' }, wc);
    img('arch-corner-a', 263, 0, 50, 20, par);
    var det = box('d2d-adet', 313, 0, 87, 41, par);
    det.setAttribute('data-act', 'adet'); det.setAttribute('data-name', title);
    T('详情', { x: 24, y: 12, s: 13, lh: 16.9, w: 400, ls: .26, c: 'more', wd: 26, al: 'center' }, det);
    img('arch-arrow11', 52, 15, 11, 11, det);
    img('arch-corner-b', 378, 41, 22, 22, par);
  }
  function aScoreA(par, num, rows) {
    T(num, { x: 38, y: 70.5, s: 30, lh: 36, w: 700, f: 's', col: '#0C1F1A' }, par);
    T('分', { x: 78, y: 87.5, s: 12, lh: 19.2, w: 400, col: '#93A198' }, par);
    T('百分制得分', { x: 38, y: 116.5, s: 12, lh: 14.4, w: 400, c: 'lab' }, par);
    rows.forEach(function (r, i) {
      var y = 67 + i * 25;
      img(r[0], 178, y + r[1], 16, 16, par);
      T(r[2], { x: 200, y: y, s: 12, lh: 16.8, w: 400, col: r[5] }, par);
      T(r[3], { x: 362 - r[4], y: y, s: 12, lh: 16.8, w: 700, col: r[5], wd: r[4], al: 'right' }, par);
    });
  }
  /* B 家族卡（34:4342 / 4431 / 4522）：ox=1 时内容整体右移/下移 1px（卡6 内卡 x=0 而 body x=1） */
  function aCardB(par, y, o) {
    var ox = o.ox || 0, dy = 1.2 - ox * .2;
    var k = box(o.cls, 0, y, 400, o.h, par, 'border-radius:' + o.r + 'px;overflow:hidden;' + (o.extra || ''));
    box('d2d-ahead', 1, dy, 398, 39, k);
    box('', 1, dy, 4, 38, k, 'background:#2F6F7E');
    img(o.icon, 15, dy + 12, 14, 14, k);
    T(o.title, { x: 37, y: dy + 9, s: 12.5, lh: 20, w: 700, col: '#22312B' }, k);
    var wc = box('', 138, dy + 9, 51, 20, k, 'border-radius:99px;background:#FFFDF6;box-shadow:inset 0 0 0 1px #E3DDCB');
    T('权重 ' + o.weight, { x: 9, y: 2, s: 9.5, lh: 15.2, w: 400, col: '#93A198', wd: 33 }, wc);
    var det = box('d2d-adet2', 349, dy + 11.5, 36, 15, k);
    det.setAttribute('data-act', 'adet'); det.setAttribute('data-name', o.title);
    T('详情', { x: 0, y: 0, s: 10.5, lh: 14.7, w: 400, col: '#2F6F7E', wd: 21, al: 'center' }, det);
    img('arch-arrow11t', 25, 2, 11, 11, det);
    T(o.num, { x: 14 + ox, y: 57.2 + ox, s: 34, lh: 34, w: 700, f: 's', col: '#0C1F1A' }, k);
    T('分', { x: 57.7 + ox, y: 75.3 + ox, s: 12, lh: 19.2, w: 400, col: '#5F6F66' }, k);
    T('百分制得分', { x: 14 + ox, y: 101.6 + ox, s: 9, lh: 14.4, w: 400, col: '#93A198' }, k);
    o.rows.forEach(function (r, i) {
      var ry = 58.5 + ox + i * 25;
      img(r[0], 134 + ox, ry, 12, 12, k);
      T(r[1], { x: 152 + ox, y: ry - 2.5, s: 10.5, lh: 16.8, w: 400, col: r[4] }, k);
      T(r[2], { x: r[3], y: ry - 4, s: 12, lh: 19.2, w: 400, f: 's', col: r[4] }, k);
    });
    T(o.rank, { x: 134 + ox, y: 105 + ox, s: 9.5, lh: 15.2, w: 400, col: '#93A198', wd: o.rankW }, k);
    aGridSmall(k, 15 + ox, 131 + ox, o.A, o.B);
    aAIB(k, 14 + ox, 189 + ox, o.aiW, o.aiH, o.ang, o.aiTxt, o.aiTw, 14 + ox * .2);
    aFoot(k, 14 + ox, 189 + ox + o.aiH + 11, o.foot, o.footW);
    return k;
  }

  function buildArchive(S) {
    var LH = S.H - 115;
    S.scr.classList.add('nofx');
    /* ---- 左卡 34:3713（220 宽，固定于视口区域内，不随内容滚动） ---- */
    var LC = box('bg-g99 sk-e5', 0, 0, 220, LH, S.body, 'border-radius:24px;overflow:hidden');
    box('d2d-altop', 0, 0, 220, 296, LC);
    var av = box('sk-e5', 78, 30, 64, 64, LC, 'border-radius:60px;overflow:hidden;background:#A2BC94');
    img('arch-avatar', 0, 0, 64, 64, av);
    T('林知远', { x: 81.5, y: 110, s: 19, lh: 26.6, w: 700, f: 's', col: '#22312B', wd: 57, al: 'center' }, LC);
    T('智能制造学院 · 新能源 2601', { x: 42, y: 143, s: 11, lh: 15.4, w: 400, col: '#5F6F66', wd: 136, al: 'center' }, LC);
    T('学号 2026010231', { x: 66, y: 164, s: 11, lh: 15.4, w: 400, col: '#5F6F66', wd: 88, al: 'center' }, LC);
    [['新能源汽车技术（SGAVE）', 45.5, 195, 129], ['目标 汽车零部件质量检验员', 44.5, 226, 131],
     ['导师 陈静（就业指导教师）', 44.5, 257, 131]].forEach(function (c) {
      var b = box('', c[1], c[2], c[3], 23, LC, 'border-radius:6px;background:#F5F3EA;box-shadow:inset 0 0 0 1px #E3DDCB');
      T(c[0], { x: 8, y: 4, s: 9.5, lh: 15.2, w: 400, col: '#5F6F66' }, b);
    });
    var navs = [];
    ANAV.forEach(function (n, i) {
      var b = mk('div', 'd2d-anav', 'top:' + (302 + i * 46) + 'px', LC);
      b.setAttribute('data-act', 'anav'); b.setAttribute('data-i', i);
      paintAnav(b, i, i === 0);
      navs.push(b);
    });
    var bot = mk('div', '', 'position:absolute;left:0;top:' + (LH - 62) + 'px;width:220px;height:62px', LC);
    var as = box('d2d-aassist', 16, 16, 145, 30, bot);
    as.setAttribute('data-act', 'aassist');
    img('arch-rec16', 39.7, 7, 16, 16, as);
    T('小鹭助手', { x: 59.3, y: 7, s: 11.5, lh: 16.1, w: 900, col: '#FFFFFF', wd: 46, al: 'center' }, as);
    var st = box('d2d-aset bg-g96 sk-e5', 173, 16, 31, 30, bot);
    st.setAttribute('data-act', 'aset');
    img('arch-set14', 8.5, 8, 14, 14, st);

    /* ---- 内卡 38:6777（1380 宽 pad20 gap20） ---- */
    var R = box('bg-g97 sk-e5', 236, 0, 1380, LH, S.body, 'border-radius:24px;overflow:hidden');
    var C1 = mk('div', 'd2d-asub', 'left:20px;top:20px;width:920px;height:' + (LH - 40) + 'px', R);
    var W1 = mk('div', '', 'position:relative;width:920px;height:825px', C1);

    /* 学年下拉 34:3819 */
    var dd = box('d2d-add', 0, 0, 219, 38, W1);
    dd.setAttribute('data-act', 'aterm');
    var ddt = T('2026-2027 学年第一学期', { x: 21, y: 9, s: 14, lh: 19.6, w: 400, c: 'dk' }, dd);
    img('arch-chev14', 184, 12, 14, 14, dd);

    /* 雷达区 34:3828（不裁切：orbit 上溢由内卡 clips 收边）
       树 dump 的 bbox 以查询根 col1 为原点归零，不是父相对 → 本区子元素统一减容器 y=50 */
    var rad = mk('div', 'd2d-arad', 'position:absolute;left:0;top:50px;width:920px;height:330px', W1);
    img('arch-orbit', 238, -158, 444, 467, rad, 'd2d-aorb');
    img('arch-ring-o', 53.78, 67.48, 812.5, 211.5, rad, 'd2d-ring-o');
    img('arch-ring-i', 183, 108.7, 554, 113.5, rad, 'd2d-ring-i');
    var bubs = [], gold = 0;
    ABUB.forEach(function (d, i) {
      var b = mk('div', 'd2d-abub', 'left:' + d[0] + 'px;top:' + (d[1] - 50) + 'px', rad);
      b.setAttribute('data-act', 'abub'); b.setAttribute('data-i', i);
      paintBub(b, d, i === 0);
      bubs.push(b);
    });
    function setGold(n) {
      var old = gold;
      gold = (n + 9) % 9;
      bubs.forEach(function (b, i) { paintBub(b, ABUB[i], i === gold); });
      if (old !== gold) moGoldHandoff(bubs[old], bubs[gold], rad, ABUB[old], ABUB[gold]);
    }

    /* 上一维 / 下一维 34:3888 */
    var pv = box('d2d-apn', 756, 392, 76, 27, W1);
    pv.setAttribute('data-act', 'aprev');
    img('arch-prev12', 12, 7.5, 12, 12, pv);
    T('上一维', { x: 28, y: 5, s: 12, lh: 16.8, w: 400, col: '#5F6F66', wd: 36, al: 'center' }, pv);
    var nx = box('d2d-apn on', 844, 392, 76, 27, W1);
    nx.setAttribute('data-act', 'anext');
    T('下一维', { x: 12, y: 5, s: 12, lh: 16.8, w: 400, col: '#F5F1E2', wd: 36, al: 'center' }, nx);
    img('arch-next12', 52, 7.5, 12, 12, nx);

    /* 综合成长分卡 34:3900 */
    var sc = box('bg-g99 sk-e5', 0, 431, 920, 394, W1, 'border-radius:20px;overflow:hidden');
    img('arch-sec18', 20, 22.5, 18, 18, sc);
    T('综合成长分', { x: 46, y: 20, s: 18, lh: 23.4, w: 700, f: 's', c: 'dk' }, sc);
    T('64', { x: 40, y: 71, s: 40, lh: 48, w: 700, f: 's', col: '#0C1F1A' }, sc);
    T('分', { x: 97, y: 97, s: 14, lh: 22.4, w: 400, col: '#93A198' }, sc);
    T('百分制得分', { x: 40, y: 129, s: 12, lh: 14.4, w: 400, c: 'lab' }, sc);
    [[165, '53', '分', 14, '优于班级平均 '], [290, '59', '分', 14, '低于专业平均'],
     [415, '19', '/42', 24, '班级排名']].forEach(function (c) {
      T(c[1], { x: c[0], y: 88, s: 24, lh: 28.8, w: 700, f: 's', col: 'rgba(12,31,26,.7)' }, sc);
      T(c[2], { x: c[0] + 39, y: 96, s: 14, lh: 21, w: 400, col: '#93A198' }, sc);
      T(c[4], { x: c[0], y: 129, s: 12, lh: 14.4, w: 400, c: 'lab', wd: 95 }, sc);
    });
    aHead(sc, 30, 181, 'arch-stats14', 14, '优势指标', 48, false);
    aChip(sc, 30, 207, 64, 26, 7, 'g', '绿色素养', false);
    aChip(sc, 102, 207, 64, 26, 7, 'g', '成长记录', false);
    aHead(sc, 285, 181, 'arch-info14', 14, '待提升指标', 303, false);
    aChip(sc, 285, 207, 64, 26, 7, 'y', '资源使用', false);
    aChip(sc, 357, 207, 64, 26, 7, 'y', '证书技能', false);
    img('arch-radar', 540, 63, 360, 159, sc);
    [[614.5, '#229971', 631.5, '本人', 24], [675.5, '#4FADC4', 692.5, '班级平均', 48],
     [760.5, '#C19A3D', 777.5, '专业平均', 48]].forEach(function (l) {
      box('', l[0], 242, 9, 9, sc, 'border-radius:3px;background:' + l[1]);
      T(l[3], { x: l[2], y: 238, s: 12, lh: 16.8, w: 400, col: '#5F6F66', wd: l[4], al: 'center' }, sc);
    });
    var ab = box('d2d-ai', 20, 275, 880, 99, sc, 'border-radius:16px;--fa:177.8003deg;--sa:173.5812deg');
    var acp = box('bg-status', 13, 13, 88, 25, ab, 'border-radius:15px');
    img('arch-rec12', 10, 6.5, 12, 12, acp);
    T('小鹭 AI 分析', { x: 23, y: 6, s: 10, lh: 13, w: 700, col: '#FAF5E7', wd: 55, al: 'center' }, acp);
    T('特征标签：', { x: 527, y: 17.5, s: 12, lh: 15.6, w: 700, c: 'lab', wd: 60, al: 'center' }, ab);
    [[595, 72, '科研能力突出'], [675, 72, '受到师生欢迎'], [755, 52, '成长可观'], [815, 52, '竞赛达人']].forEach(function (t) {
      var tg = box('d2d-atag', t[0], 15, t[1], 21, ab);
      T(t[2], { x: 6, y: 4, s: 10, lh: 13, w: 400, c: 'lab', wd: t[1] - 12, al: 'center' }, tg);
    });
    T('综合成长分 54，高于班级平均 53、低于专业平均 59（演示口径）。绿色素养与成长记录是你现在的长板；资源使用和证书技能还没起来。先补「资源使用」里最具体的一件事，分数会动得最快。',
      { x: 13, y: 50, s: 12, lh: 18, w: 400, c: 'abody', wd: 854, k: 'wrap' }, ab);

    /* ---- 右列 34:4068（400 宽，内容 2072.3，列内独立滚动） ---- */
    var C2 = mk('div', 'd2d-acol2', 'left:960px;top:20px;width:400px;height:' + (LH - 40) + 'px', R);
    var W2 = mk('div', '', 'position:relative;width:400px;height:2072.3px', C2);
    var k1 = box('bg-g99 sk-e5', 0, 0, 400, 329, W2, 'border-radius:20px;overflow:hidden');
    aHeadA(k1, '维度1 · 课程学习', 30, true);
    aScoreA(k1, '71', [
      ['arch-list16', .5, '班级排名', '16 / 42', 41, '#166349'],
      ['arch-rise16', .5, '优于班级平均 68', '+3', 14, '#166349'],
      ['arch-warn16', .5, '低于专业平均 74', '-3', 13, '#A8402F']]);
    aHead(k1, 28, 158, 'arch-stats14', 14, '优势指标', 46, false);
    aChip(k1, 28, 180, 77, 25, 8, 'g', '课堂出勤稳', true);
    aChip(k1, 113, 180, 87, 25, 8, 'g', '制图预习在做', true);
    aHead(k1, 220, 158, 'arch-info14', 14, '待提升指标', 238, false);
    aChip(k1, 220, 180, 142, 25, 8, 'y', '实验报告读数与单位规范', true);
    var a1 = box('d2d-ai', 18, 221, 364, 90, k1, 'border-radius:12px;--fa:175.1745deg;--sa:166.1120deg');
    var cp1 = box('bg-status', 13, 13, 63, 20, a1, 'border-radius:5px');
    img('arch-rec12', 5, 4, 12, 12, cp1);
    T('小鹭分析', { x: 18, y: 4, s: 10, lh: 12, w: 700, col: '#FAF5E7', wd: 40, al: 'center' }, cp1);
    img('arch-lock12', 167, 17, 12, 12, a1);
    T('GPA 3.42 · 已修 6 学分 · 在修 11 学分', { x: 185, y: 17, s: 10, lh: 12, w: 400, c: 'lab' }, a1);
    T('GPA 高于班级均值，但「实验报告读数与单位规范」正确率只有 51%，先把这一项补上最划算。',
      { x: 13, y: 41, s: 12, lh: 18, w: 400, c: 'tip', wd: 338, k: 'wrap' }, a1);

    var k2 = box('bg-g99 sk-e5', 0, 345, 400, 318, W2, 'border-radius:20px;overflow:hidden');
    aHeadA(k2, '维度2 · 证书技能', 15, false);
    aScoreA(k2, '32', [
      ['arch-warn16', .5, '低于班级平均 45', '-13', 20, '#A8402F'],
      ['arch-warn16', .5, '低于专业平均 50', '-18', 20, '#A8402F'],
      ['arch-list16', 0, '班级排名', '42 / 42', 41, '#166349']]);
    aHead(k2, 28, 158, 'arch-stats14', 14, '优势指标', 46, false);
    aChip(k2, 28, 180, 96, 26, 7, 'g', '证书意识已建立', false);
    aHead(k2, 144, 158, 'arch-info14', 14, '待提升指标', 162, false);
    aChip(k2, 144, 180, 96, 26, 7, 'y', '低压电工操作证', false);
    aChip(k2, 248, 180, 107, 26, 7, 'y', '新能源汽车维修工', false);
    var a2 = box('d2d-ai', 18, 222, 364, 78, k2, 'border-radius:12px;--fa:175.8154deg;--sa:167.9052deg');
    var cp2 = box('bg-status', 1, 1, 28, 76, a2);
    T('小\n鹭\n分\n析', { x: 8, y: 10, s: 12, lh: 14.4, w: 700, col: '#FAF5E7', wd: 12, al: 'center', k: 'pre' }, cp2);
    T('证书都还没启动。低压电工操作证的报名通常在年初，先把时间问清楚，别等通知。',
      { x: 41, y: 21, s: 12, lh: 18, w: 400, c: 'abody', wd: 310, k: 'wrap' }, a2);

    var k3 = box('bg-g99 sk-e5', 0, 679, 400, 390.1, W2, 'border-radius:20px;overflow:hidden');
    aHeadA(k3, '维度3 · 实践经历', 20, false);
    aScoreA(k3, '45', [
      ['arch-rise16', .5, '优于班级平均 40', '+5', 14, '#166349'],
      ['arch-warn16', .5, '低于专业平均 48', '-3', 13, '#A8402F'],
      ['arch-list16', 0, '班级排名', '42 / 42', 41, '#166349']]);
    aGridSmall(k3, 15, 168, [[96, '检验记录进行中']], [[107, '检验岗位认识实习']]);
    aAIB(k3, 18, 242, 364, 90.1, 156.7943, '有一次进行中的实践，把它做完并留下记录，比再报一个新活动更有用。', 344, 14);
    aFoot(k3, 18, 359.1, '实践 2 项 · 进行中 1 项', 95);

    aCardB(W2, 1085.1, {
      cls: 'bg-g97 sk-e5', r: 24, h: 316.1, ox: 0, icon: 'arch-h4', title: '维度4 · 绿色素养', weight: 15, num: '71',
      rows: [['arch-rise12', '优于班级平均 62', '+9', 370, '#166349'], ['arch-rise12', '优于专业平均 66', '+5', 370, '#166349']],
      rank: '班级排名 7 / 42 · 演示', rankW: 93,
      A: [[96, '用电与回收观察']], B: [[129, '废旧电池回收志愿行动']],
      aiW: 372, aiH: 90.1, ang: 157.2420, aiTw: 344,
      aiTxt: '绿色素养是湖职的育人特色，也是你现在的长板；把回收志愿行动报上，证据链就齐了。',
      foot: '绿色行动 3 项 · 进行中 1 项 · 观察记录 1 条', footW: 179
    });
    aCardB(W2, 1417.2, {
      cls: 'bg-g97 sk-e5', r: 24, h: 316.1, ox: 0, icon: 'arch-h5', title: '维度5 · 资源使用', weight: 10, num: '39',
      rows: [['arch-warn12', '低于班级平均 50', '-11', 367, '#A8402F'], ['arch-warn12', '低于专业平均 55', '-16', 367, '#A8402F']],
      rank: '班级排名 39 / 42 · 演示', rankW: 99,
      A: [[107, '泛雅与图书馆已用']], B: [[99, 'AI 工具使用偏少']],
      aiW: 372, aiH: 90.1, ang: 157.2420, aiTw: 344,
      aiTxt: '资源点开得偏少。学伴推荐的补强包与图书都在资源中心，点一次就会记一次足迹。',
      foot: '资源足迹 2 次 · 自己点开的入口', footW: 131
    });
    aCardB(W2, 1763.3, {
      cls: '', r: 14, h: 295, ox: 1, icon: 'arch-h6', title: '维度6 · 成长记录', weight: 10, num: '44',
      extra: 'background:#FFFDF6;box-shadow:inset 0 0 0 1px #E3DDCB,0 8px 24px rgba(12,31,26,.14),0 1px 2px rgba(12,31,26,.05);',
      rows: [['arch-rise12', '优于班级平均 40', '+4', 371, '#166349'], ['arch-warn12', '低于专业平均 46', '-2', 374, '#A8402F']],
      rank: '班级排名 15 / 42 · 演示', rankW: 99,
      A: [[96, '记录习惯养成中']], B: [[85, '记录条数偏少']],
      aiW: 370, aiH: 70.1, ang: 161.8331, aiTw: 345,
      aiTxt: '记录还少。写下来才算数——一条具体的记录比十句「我学了」有用。',
      foot: '成长记录 2 条 · 写下来才算数', footW: 122
    });

    /* 列内滚动条（舞台语言）+ 视口自适应：左卡与内卡始终等于可视高，菜单永不滚动 */
    S.bars = [];
    if (!CAP) S.bars.push(sbar(C2, R, 1366, 20, LH - 40));
    S.onH = function (H) {
      var lh = H - 115;
      LC.style.height = lh + 'px'; R.style.height = lh + 'px';
      bot.style.top = Math.max(582, lh - 62) + 'px';
      C1.style.height = (lh - 40) + 'px'; C2.style.height = (lh - 40) + 'px';
      C1.style.overflowY = (lh - 40 < 825) ? 'auto' : 'visible';
      if (S.bars[0]) S.bars[0].setH(lh - 40);
    };
    S.onH(S.H);

    /* 交互：菜单高亮 + 右列定位 / 学年切换 / 维度循环 */
    var TERMS = ['2026-2027 学年第一学期', '2026-2027 学年第二学期', '2025-2026 学年第二学期'], ti = 0, ni = 0;
    S.act = function (a, t) {
      if (a === 'anav') {
        ni = +t.getAttribute('data-i');
        navs.forEach(function (b, i) { paintAnav(b, i, i === ni); });
        C2.scrollTop = ANAV[ni][3];
        toast('已切换：' + ANAV[ni][0]);
      } else if (a === 'aterm') {
        ti = (ti + 1) % TERMS.length;
        ddt.firstChild.textContent = TERMS[ti];
        toast('学年已切换：' + TERMS[ti]);
      } else if (a === 'aprev') { setGold(gold - 1); toast('当前维度：' + ABUB[gold][3]); }
      else if (a === 'anext') { setGold(gold + 1); toast('当前维度：' + ABUB[gold][3]); }
      else if (a === 'abub') { setGold(+t.getAttribute('data-i')); toast('当前维度：' + ABUB[gold][3]); }
      else if (a === 'adet') { toast('查看详情：' + t.getAttribute('data-name')); }
      else if (a === 'aassist') { if (window.go) window.go('chat'); else render('chat'); }
      else if (a === 'aset') { toast('档案设置（演示）'); }
      else return false;
      return true;
    };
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
    /* 有内容 = 可发送：灰禁用态点亮成主题绿，并弹一下告知状态变了 */
    var sb = document.querySelector('.d2d-send');
    if (sb && !sb.classList.contains('on')) {
      sb.classList.add('on');
      if (MO) moOne(sb, [{ transform: 'scale(1)' }, { transform: 'scale(1.14)', offset: .45 }, { transform: 'scale(1)' }],
        { duration: 340, easing: 'cubic-bezier(.34,1.56,.64,1)' });
    }
  }
  function fit() {
    if (!SH || !SH.stage.parentNode) return;
    var s = Math.min(1, SH.wrap.clientWidth / 1920);
    if (!CAP) {
      var H = Math.max(680, Math.round(window.innerHeight / s));
      if (H !== SH.H) setH(H);
    }
    SH.stage.style.transform = 'translateX(-50%) scale(' + s + ')';
    SH.wrap.style.height = (SH.H * s) + 'px';
    if (SH.bar) SH.bar.sync();
    if (SH.bars) SH.bars.forEach(function (b) { b.sync(); });
  }

  var bound = false;
  function bind(app) {
    if (bound) return; bound = true;
    app.addEventListener('click', function (e) {
      var page = curPage;
      var nav = e.target.closest('[data-nav]');
      if (nav) {
        var p = nav.getAttribute('data-nav');
        if (window.go) window.go(p); else render(p);
        return;
      }
      /* 旧原型页内容由 app.js / app-pages.js 的 document 级委托接管，此处不重复响应 */
      if (e.target.closest('.d2d-legacy')) return;
      var t = e.target.closest('[data-act]');
      if (!t) return;
      var a = t.getAttribute('data-act'), nm = t.getAttribute('data-name') || '';
      /* 页面自有交互（成长档案 a* 系列）优先，未接管再走通用演示分支 */
      if (SH && SH.act && SH.act(a, t)) return;
      if (a === 'sq' || a === 'cap') {
        var q = t.getAttribute('data-q');
        if (a === 'cap') { moCapFly(t); moHeroGreet(); }
        fillInput(page === 'chat' ? 'd2dStgPh' : 'd2dChatPh', q);
        toast('已填入问题：' + q);
      } else if (a === 'send') {
        /* 空态是禁用观感：点了给一句引导，不假装在思考 */
        if (t.classList.contains('d2d-send') && !t.classList.contains('on')) {
          toast('先输入问题，或点一条快捷问题');
          return;
        }
        moHeroGreet();
        toast('小鹭正在思考…（演示）');
      } else if (a === 'hero') {
        moHeroGreet();
      } else if (a === 'fullscreen') {
        render('chat');
      } else if (a === 'ignore') {
        toast('已忽略：' + (t.closest('[data-name]') ? t.closest('[data-name]').getAttribute('data-name') : '该事项'));
      } else if (a === 'go') {
        toast('前往学习：' + (t.closest('[data-name]') ? t.closest('[data-name]').getAttribute('data-name') : '课程资源'));
      } else if (a === 'res') {
        toast('打开课程资源：' + (t.closest('[data-name]') ? t.closest('[data-name]').getAttribute('data-name') : '本课程'));
      } else if (a === 'bell') {
        toast('暂无新通知（演示）');
      } else if (a === 'user') {
        return;   // 交给 app.js 的身份下拉（toggleDrop 锚点已适配 .d2d-tb-user）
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
    moClean();   /* 换页先断 IO / 清计时器，避免旧舞台的揭示回调落到新节点上 */
    /* cap 类必须先挂：旧原型内滚区的放开规则依赖它，否则舞台高会按未放开的内容算 */
    if (CAP) { app.classList.add('cap'); document.documentElement.classList.add('cap'); }
    var S = buildShell(page);
    if (page === 'chat') {
      buildStage(S.body);
    } else if (page === 'archive') {
      buildArchive(S);
    } else if (page === 'today') {
      var L = mk('div', '', 'position:absolute;left:0;top:0;width:1180px', S.body);
      var R = mk('div', '', 'position:absolute;left:1196px;top:0;width:420px', S.body);
      /* v15 首页内容原点 y=88（顶栏带 76 高），容器底留 24 → 76+1608+24=1708=稿面 scroll 高 */
      S.body.style.margin = '76px 24px 24px';
      buildAlmanac(L); buildRes(L); buildPlan(L); buildCourses(L); buildTasks(L);
      buildChatCard(R); buildStudy(R); buildNodes(R); buildFeed(R);
    } else {
      /* 三年路径 / 岗位地图 / 资源中心：旧原型内容搬进统一壳，顶栏与侧栏共用首页参数 */
      var host = mountLegacy(S.body);
      /* capture 整页截图：先按整卡边界收口内滚列表，再按旧内容自然高反推舞台高
         （legacy 顶补偿 -12 → H = h - 12 + 115） */
      if (CAP && host) {
        capFitLists(host);
        setH(Math.ceil(host.getBoundingClientRect().height) + 103);
        capRefit(S, host);
      }
    }
    if (location.search.indexOf('static=1') >= 0) app.classList.add('static');
    if (CAP) {
      document.body.style.height = S.H + 'px';
    }
    app.classList.add('on');
    document.body.classList.add('d2d-on');
    app.scrollTop = 0;
    S.scr.scrollTop = 0;
    S.scroll.classList.remove('scrolled');
    curPage = page;
    bind(app);
    fit();
    if (S.bar) S.bar.sync();
    if (S.bars) S.bars.forEach(function (b) { b.sync(); });
    enterMotion(S, page);   /* 量测须在 fit() 之后：舞台缩放已落定，首屏判定才准 */
  }
  function hide() {
    var app = document.getElementById('d2dApp');
    moClean();
    restorePage();
    if (app) { app.classList.remove('on', 'cap', 'mo'); app.innerHTML = ''; }
    document.documentElement.classList.remove('cap');
    document.body.style.height = '';
    document.body.classList.remove('d2d-on');
    SH = null;
    curPage = null;
  }

  window.addEventListener('resize', fit);
  window.D2D = { render: render, hide: hide, fit: fit, moFreeze: moFreeze, get page() { return curPage; } };
})();