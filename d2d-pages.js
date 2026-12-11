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
    /* v16 查看更多弱化：金 .2 + 黑 .3（more 仍供学情「毕业进度/74%」使用，不可改） */
    more2: ['rgba(255,179,0,.2)', 'rgba(0,0,0,.3)'],
    ign: ['rgba(0,154,68,.2)', 'rgba(0,0,0,.7)'],
    lab: ['rgba(0,154,68,.3)', 'rgba(0,0,0,.5)'],
    unit: ['rgba(0,154,68,.1)', 'rgba(0,0,0,.25)'],
    gold: ['rgba(255,179,0,.2)', 'rgba(0,0,0,.5)'],
    /* 学习黄历 52:7997 文字双层真值（_d2d/v15-almanac-spec.txt） */
    ghead: ['rgba(255,179,0,.7)', 'rgba(0,0,0,.7)'],
    gbody: ['rgba(255,179,0,.2)', 'rgba(0,0,0,.7)'],
    blue: ['rgba(10,190,255,.2)', 'rgba(0,0,0,.5)'],
    red: ['rgba(235,60,33,.2)', 'rgba(0,0,0,.5)'],
    /* v18 薄弱知识点「掌握 xx%」chip 文字：红 .7 + 黑 .2（52:7330） */
    red2: ['rgba(235,60,33,.7)', 'rgba(0,0,0,.2)'],
    tip: ['rgba(255,179,0,.5)', 'rgba(0,0,0,.5)'],
    chatname: ['linear-gradient(90deg,rgba(0,154,68,.5),rgba(245,127,24,.5))', 'rgba(0,0,0,.7)'],
    xiaolu: ['linear-gradient(60deg,#009A44 39.58%,#FFB300 120.24%)', 'rgba(0,0,0,.2)'],
    navon: ['#009A44', 'rgba(255,255,255,.96)'],
    navoff: ['#009A44', 'rgba(255,255,255,.8)'],
    /* 成长档案 34:3602 文字双层真值（_d2d/arch-textfills-1/2.txt，渐变层 opacity 已烘进 alpha） */
    anav: ['rgba(0,154,68,.5)', 'rgba(0,0,0,.7)'],
    abody: ['rgba(0,154,68,.5)', 'rgba(0,0,0,.5)'],
    abadge: ['rgba(0,154,68,.2)', 'rgba(0,0,0,.3)'],
    abadgeon: ['rgba(0,154,68,.2)', 'rgba(255,255,255,1)'],
    /* v68 新稿文字双层真值（126:7051 / 118:3485 spec） */
    labgold: ['rgba(255,179,0,.3)', 'rgba(0,0,0,.5)'],
    sub7: ['rgba(0,154,68,.2)', 'rgba(0,0,0,.7)'],
    labg: ['rgba(0,154,68,.3)', 'rgba(0,0,0,.5)'],
    go7: ['rgba(255,179,0,.5)', 'rgba(0,0,0,.7)'],
    half: ['rgba(0,154,68,.5)', 'rgba(0,0,0,.5)'],
    half6: ['rgba(0,154,68,.5)', 'rgba(0,0,0,.6)'],
    ins7: ['rgba(0,154,68,.5)', 'rgba(0,0,0,.7)'],
    desc8: ['rgba(255,179,0,.1)', 'rgba(0,0,0,.8)']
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
  var ASSET_EXT = { 'career-map': '.webp', 'path-map': '.webp', 'path-gate': '.webp', 'path-main': '.webp', 'path-side': '.webp' };
  function st() { return S; }
  function img(name, x, y, w, h, par, cls, extra) {
    var i = mk('img', 'di' + (cls ? ' ' + cls : ''),
      'left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;' + (h == null ? 'height:auto;' : 'height:' + h + 'px;') + (extra || ''), par);
    i.src = (window.__D2D_ASSETS && window.__D2D_ASSETS[name]) || (A + name + (ASSET_EXT[name] || '.png'));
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
    /* fl：flex 子项声明（v17 统一维度卡走自动布局，文字需参与 flex 伸缩） */
    if (o.fl) s.push(o.fl);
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

  /* ---------- Section 大标题（19:2170 组件，v16：h24 / 无分隔线 / 查看更多 80×24 透明弱化） ----------
     v18：首页六个分区（含我的学情 / 待办与提醒）Title 墨迹同相位，统一 y21.5 */
  function secHead(par, mw, title) {
    img('section-icon', 24, 24, 20, 20, par);
    T(title, { x: 52, y: 21.5, s: 20, lh: 24, w: 900, f: 's', c: 'dk' }, par);
    var more = box('d2d-sh-more', mw - 24 - 80, 22, 80, 24, par);
    more.setAttribute('data-act', 'more');
    T('查看更多', { x: 8, y: 5.2, s: 13, lh: 15.6, w: 400, c: 'more2', wd: 52, al: 'center' }, more);
    img('arrow12-more', 60, 6, 12, 12, more);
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
  /* gap/ih：v16 方案行 14/30（忽略键矮 4px 居中）、待办行 8/30；goTxt 待办为「去处理」 */
  function acts(par, x, y, h, ignPreset, ignSk, ny, gap, ih, goTxt) {
    gap = gap == null ? 14 : gap; ih = ih == null ? h : ih;
    var a = box('d2d-act', x, y, 52 + gap + 80, h, par, 'gap:' + gap + 'px');
    var b1 = mk('div', 'd2d-btn bg-white' + (ignSk ? ' ' + ignSk : ''), 'width:52px;height:' + ih + 'px', a);
    b1.setAttribute('data-act', 'ignore');
    if (ignPreset) T('忽略', { flow: 1, s: 14, lh: 19.6, w: 500, c: ignPreset, ny: ny }, b1);
    else T('忽略', { flow: 1, s: 14, lh: 19.6, w: 500, col: '#1C1B26', ny: ny }, b1);
    var b2 = mk('div', 'd2d-btn bg-go', 'width:80px;height:' + h + 'px', a);
    b2.setAttribute('data-act', 'go');
    T(goTxt || '去学习', { flow: 1, s: 14, lh: 19.6, w: 500, col: '#009A44', ny: ny }, b2);
    img('arrow10-green', 0, 0, 10, 10, b2);
    return a;
  }

  /* ============================================================
     壳：侧栏 19:2833 / 22:3705 + 顶栏 19:2893 / 22:5074
     ============================================================ */
  var NAVS = [
    ['home', '学习首页', 'today'], ['path', '学业探索', 'path'], ['map', '岗位探索', 'career'],
    ['res', '资源中心', 'res'], ['archive', '成长档案', 'archive'], ['chat', '小鹭学伴', 'chat'],
    ['kb', 'AI知识库', 'kb']   /* v41：78:4941 新菜单文案 + 第 7 项 AI知识库 */
  ];
  /* v40：教师/教务共用同一壳规范 —— 导航集合按角色分离，图标为设计稿线性组件补切（nav-msg/people/org/time/search） */
  var ROLE_NAVS = {
    mentor: [['msg', '指导工作台', 'mwork'], ['people', '我的学生', 'mstu']],
    admin: [['org', '年级概览', 'aover'], ['time', '服务节点', 'anode'], ['search', '内容审核', 'areview']]
  };
  function roleNow() { try { return (typeof S !== 'undefined' && S.role) || 'student'; } catch (e) { return 'student'; } }
  function navSet() { return ROLE_NAVS[roleNow()] || NAVS; }

  /* 页面元信息：顶栏大标题 / 副标 / 设计稿高（capture 截图用设计高，运行时用视口高） */
  var META = {
    today: { t: '学习首页', c: '学习工作台', H: 1322 },
    path: { t: '学业探索', c: '课程地图与目标岗位', H: 1465 },
    career: { t: '岗位探索', c: '环太湖机会与匹配度', H: 968 },
    res: { t: '资源中心', c: '超星资源与学习工具', H: 980 },
    archive: { t: '成长档案', c: '六维档案袋与毕业核对', H: 980 },
    chat: { t: '小鹭学伴', c: '问答与记忆', H: 980 },
    /* v41：AI知识库 78:4941 —— 内容区设计稿留空，仅壳 + 空奶油卡 */
    kb: { t: 'AI知识库', c: '学生端 · AI 知识库', H: 980 },
    /* 问题已发送对话态 55:5697：整页 1920×1653（容器 1538 + 顶 75 + 底 16 + scroll 24） */
    conv: { t: '小鹭学伴', c: '问答与记忆', H: 1653 },
    /* v40：学校端五页走同一壳（旧内容物理搬迁），capture 高由 legacy 自然高反推 */
    mwork: { t: '指导工作台', c: '学校端 · 就业指导教师', H: 980 },
    mstu: { t: '我的学生', c: '学校端 · 就业指导教师', H: 980 },
    aover: { t: '年级概览', c: '学校端 · 教务管理', H: 980 },
    anode: { t: '服务节点', c: '学校端 · 教务管理', H: 980 },
    areview: { t: '内容审核', c: '学校端 · 教务管理', H: 980 }
  };
  var CAP = location.search.indexOf('capture=1') >= 0;
  var SH = null;
  var cmSyncFn = null;   /* v35：career 页内局部刷新句柄（buildCareer 装配） */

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
  /* v20：IP 常驻律动（alpha 动画 WebP）与静态 PNG 的双源切换；离屏/冻结回 PNG */
  var heroIO = null, heroFrozen = false, HERO_PNG = '', HERO_WEBP = '';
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
  /* v29：声纳环 / 掠光 / 入场穿梭（finite 登记 moFx，idle 登记 moIdle） */
  function moSonar(el, dur, ph) {
    if (!el || !el.animate) return null;
    return moReg(el.animate([
      { transform: 'scale(.55)', opacity: .7 },
      { transform: 'scale(2.05)', opacity: 0 }
    ], { duration: dur, iterations: Infinity, easing: 'ease-out', delay: -(ph || 0) }));
  }
  function moSweep(el, dur, ph) {
    if (!el || !el.animate) return null;
    return moReg(el.animate([
      { maskPosition: '-60% -60%', webkitMaskPosition: '-60% -60%', opacity: 0 },
      { maskPosition: '50% 50%', webkitMaskPosition: '50% 50%', opacity: .9, offset: .5 },
      { maskPosition: '160% 160%', webkitMaskPosition: '160% 160%', opacity: 0 }
    ], { duration: dur, iterations: Infinity, easing: 'linear', delay: -(ph || 0) }));
  }
  function moEnter(el, kf, dur, delay, ease) {
    return moOne(el, kf, { duration: dur, delay: delay || 0, easing: ease || 'cubic-bezier(.22,.9,.24,1)', fill: 'backwards' });
  }
  /* 冻结 = 彻底取消 idle（不是 pause 归零）：pause 会留下 matrix(1,0,0,1,0,0) 计算值，
     元素仍被提升为合成层，文字/描边抗锯齿路径与稿面不同 → 静帧对稿出现边缘伪差异。
     cancel 后 computed transform 回到 none，光栅化路径与改动前完全一致。 */
  function moFreeze() {
    cvStop();
    studyRollStop(true);
    heroFrozen = true; heroSet(false);
    moIdle.forEach(function (a) { try { a.cancel(); } catch (e) {} }); moIdle = [];
    moFx.forEach(function (a) { try { a.cancel(); } catch (e) {} }); moFx = [];
    [].forEach.call(document.querySelectorAll('.d2d-mofx'), function (e) { e.remove(); });
  }
  function moClean(keepCv) {
    if (!keepCv) cvStop();
    studyRollStop(false);
    if (heroIO) { heroIO.disconnect(); heroIO = null; }
    heroFrozen = false;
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
    /* v80：打字机中断兜底——摘 arm 即全显，caret 移除 */
    [].forEach.call(document.querySelectorAll('.rm-tw-arm'), function (e) { e.classList.remove('rm-tw-arm'); });
    [].forEach.call(document.querySelectorAll('.rm-tw-caret'), function (e) { e.remove(); });
  }
  /* 级联叶卡选择器：旧原型列表卡 + 舞台内的 tile / row / 课程卡 / 技能卡 / 胶囊 / 档案气泡 */
  var CAS = '.jobcard,.res-card,.trail2-card,.d2d-tile,.d2d-prow,.d2d-cc,.d2d-frow,.d2d-wkcard,.d2d-sk,.d2d-cap,.d2d-abub,.d2d-cv-hist,.d2d-cv-q,.d2d-cv-cover,.d2d-cv-kp,.cm-job,.cp-task,.cp-ask,.cp-fil';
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
  /* v29：双地图律动编排 —— 必须在 enterMotion 的 moClean 之后登记，否则被清掉 */
  function pathMotion(mp, view) {
    if (view === 'gate') {
      [].forEach.call(mp.querySelectorAll('.tp-node'), function (g, i) {
        var pill = g.querySelector('.tp-pill'), dot = g.querySelector('.tp-dot'), ar = g.querySelector('.tp-arrow');
        moPulse(mk('i', 'tp-halo d2d-mofx', '', pill), [0, .6, 0], 2800, i * 1400);
        moSonar(mk('i', 'tp-sonar d2d-mofx', '', dot), 2400, i * 1200);
        if (ar) moFloat(ar, 3, 0, 2800, i * 1400);
      });
      var gl = mp.querySelector('.tp-glow-gate'); if (gl) moPulse(gl, [1, .72, 1], 3600, 0);
      var ip = mp.querySelector('.tp-ipfly'); if (ip) moFloat(ip, 5, 7, 5600, 0, 1.2);
    } else if (view === 'main') {
      var lv = mp.querySelector('.tp-lv.on'); if (lv) moPulse(lv, [1, .85, 1], 3000, 0);
    } else {
      /* v40：删除自造环境光晕——tp-goodglow 因 .tp-good 未定位而锚到整个矩阵容器，
         形成画面中央橙色光团；tp-sideglow 亦为稿面不存在的叠层。支线只保留入场动效。 */
    }
    moEnter(mp.querySelector('.tp-art'), [
      { transform: 'scale(1.16)', opacity: 0, filter: 'blur(8px)' },
      { transform: 'scale(1)', opacity: 1, filter: 'blur(0px)' }
    ], 640, 0);
    var ov = mp.querySelectorAll(view === 'gate' ? '.tp-node' : view === 'main' ? '.tp-col' : '.tp-scol');
    [].forEach.call(ov, function (el, i) {
      moEnter(el, [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], 420, 140 + i * 70);
    });
  }
  function careerMotion(pan) {
    [].forEach.call(pan.querySelectorAll('.cm-route-fly'), function (f, i) { moSweep(f, 3400, i * 450); });
    /* v35：徽章脉冲环/声纳环为设计稿不存在的自造装饰，已删（含静态 cm-halo 残留） */
    var lk = pan.querySelector('.cm-lake'); if (lk) moPulse(lk, [1, .82, 1], 4000, 0);
    moEnter(pan.querySelector('.cm-art'), [
      { transform: 'scale(1.06)', opacity: 0, filter: 'blur(4px)' },
      { transform: 'scale(1)', opacity: 1, filter: 'blur(0px)' }
    ], 520, 0);
    [].forEach.call(pan.querySelectorAll('.cm-node'), function (el, i) {
      moEnter(el, [{ opacity: 0, transform: 'scale(.5)' }, { opacity: 1, transform: 'scale(1)' }], 460, 150 + i * 45, 'cubic-bezier(.34,1.56,.64,1)');
    });
    [].forEach.call(pan.querySelectorAll('.cm-route'), function (el, i) {
      if (!el.classList.contains('cm-route-fly')) moEnter(el, [{ opacity: 0 }, { opacity: 1 }], 380, 300 + i * 60);
    });
  }
  /* v80：roam 大标题打字机——run 拆逐字 <i>（继承 run 内联色），arm 后 60ms/字揭示 + 绿色 caret 跟随，
     播完摘 arm/ caret 塌回全显；计时挂 rvT 由 moClean 统一清；静帧/capture 不 arm 不拆字恒全显 */
  function rmTypewriter(ht) {
    ht.classList.remove('rm-tw-arm');
    [].forEach.call(ht.querySelectorAll('.rm-tw-caret'), function (c) { c.remove(); });
    var dt = ht.querySelector('.dt'); if (!dt) return;
    var chars = [];
    [].forEach.call([].slice.call(dt.children), function (run) {
      var frag = document.createDocumentFragment();
      Array.from(run.textContent).forEach(function (ch) {
        var s = document.createElement('i');
        s.className = 'rm-tw-ch'; s.style.cssText = run.style.cssText; s.textContent = ch;
        frag.appendChild(s); chars.push(s);
      });
      dt.replaceChild(frag, run);
    });
    var caret = mk('i', 'rm-tw-caret', '', dt);
    ht.classList.add('rm-tw-arm');
    chars.forEach(function (s, i) {
      rvT.push(setTimeout(function () {
        s.classList.add('on');
        /* v81：caret 脱流后跟随末个已揭示字右缘，避免行盒/宽度随 caret 变化 */
        caret.style.left = (s.offsetLeft + s.offsetWidth) + 'px';
      }, 260 + i * 60));
    });
    rvT.push(setTimeout(function () {
      ht.classList.remove('rm-tw-arm'); caret.remove();
    }, 260 + chars.length * 60 + 420));
  }
  function enterMotion(S, page) {
    /* 弱动效偏好下连 SMIL（路径 now 节点脉冲）也一并暂停，CSS 媒体查询管不到它 */
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) {
      [].forEach.call(S.app.querySelectorAll('svg'), function (s) { if (s.pauseAnimations) try { s.pauseAnimations(); } catch (e) {} });
    }
    if (!MO) return;
    moClean(true);   /* 入场编排不清流式回答计时器（conv 的打字机刚在 buildConv 启动） */
    S.app.classList.add('mo');
    /* v45：学情 Count-Up 须在 moClean 之后登记；遮罩存在时延迟到引导关闭再播；v78：kb 三统计同复用 */
    if (page === 'today' || page === 'kb') studyRollSetup(S); else studyRollStop(true);
    if (page === 'path') { var mp = S.body.querySelector('.tp-map'); if (mp) pathMotion(mp, st().ptView || 'gate'); }
    else if (page === 'career') {
      var pn = S.body.querySelector('.cm-pan'); if (pn) careerMotion(pn);
      /* v80：roam 背景整层缓慢律动（Icon 磁片随层漂移，裁切层兜边）+ 大标题打字机 */
      if (cvTab() === 'roam') {
        var ill = S.body.querySelector('.rm-ill-bg'); if (ill) moFloat(ill, 5, 4, 9000, 0, 0);
        var htw = S.body.querySelector('.rm-htitle'); if (htw) rmTypewriter(htw);
      }
    }
    [].forEach.call(S.side.querySelectorAll('.d2d-nav'), function (n, i) { n.style.setProperty('--i', i); });
    var b = S.body, units = [];
    if (page === 'today') units = [].slice.call(b.querySelectorAll(':scope > div > *'));
    else if (page === 'chat') units = [].slice.call(b.querySelectorAll('.d2d-stg > *')).filter(function (e) { return !e.classList.contains('d2d-stg-bg'); });
    else if (page === 'conv') units = [].slice.call(b.querySelectorAll('.d2d-cv-menu,.d2d-cv-col>*,.d2d-cv-in'))
      .filter(function (e) { return !/d2dCvSrc|d2dCvCard|d2dCvFq|d2dCvAns/.test(e.id) && !e.classList.contains('d2d-cv-bub'); });
    else if (page === 'path') units = [].slice.call(b.querySelectorAll('.tp-head,.tp-pill,.tp-semcard,.tp-col,.tp-scol,.tp-row')).slice(0, 12);
    else if (page === 'career') units = [].slice.call(b.querySelectorAll('.rm-htitle,.rm-sbar,.rm-form,.rm-assist,.rm-head,.cm-head,.cm-stat,.cm-glass,.cm-job,.cd-card,.cr-card,.cd-job,.cd-bcard,.cd-mcard,.rm-art,.cp-card,.cp-board,.cp-conv,.cp-toolbig,.cp-toolsmall,.cp-case')).slice(0, 12);
    else if (page === 'kb') units = [].slice.call(b.querySelectorAll('.kb-search,.kb-graphcard,.kb-stat,.kb-table'));
    else if (page === 'archive') units = [].slice.call(b.children);
    else {
      var lg = b.querySelector('.d2d-legacy #page');
      if (lg) units = [].slice.call(lg.querySelectorAll('.panel,.career-grid>*,.res-grid>*,.grid>*,.trail2-card,.jobcard,.res-card,.kpis>*,.node-grid>*,.engage-grid>*'));
    }
    units = outermost(units);
    /* v47：kb 圆环自转须在入场清理之后登记，否则被 moClean 取消 */
    if (page === 'kb' && MO) {
      var RD = [[312.2, 199.6, 60], [312.2, 199.6, 46], [312.25, 207.45, 34], [312.25, 199.55, 24]];
      [].forEach.call(b.querySelectorAll('.kb-rings circle'), function (c, i) {
        var r = RD[i] || RD[0];
        c.style.transformOrigin = r[0] + 'px ' + r[1] + 'px';
        moReg(c.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(' + (i % 2 ? -360 : 360) + 'deg)' }], { duration: r[2] * 1000, iterations: Infinity }));
      });
    }
    /* 档案气泡 / 学伴胶囊改用 v14 专属入场（环上 pop / 侧向滑入），不再走通用级联 */
    var casSel = page === 'archive' ? CAS.replace(',.d2d-abub', '')
      : page === 'chat' ? CAS.replace(',.d2d-cap', '')
      : page === 'kb' ? '.kb-row,.kb-chip,.kb-pill'
      : page === 'career' ? CAS + ',.rm-chip,.rm-cchip,.rm-select' : CAS;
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
      /* v20：律动 WebP 自带呼吸与书光脉动 → 不再叠 WAAPI 浮动/光晕/光点，避免双重律动 */
      var loopOn = hero && hero.getAttribute('data-loop') === '1';
      if (hero && !loopOn) moFloat(hero, 0, 4, 3600, 0, 0);
      /* 书后光晕呼吸（叠层，基准 0） */
      var aura = mk('div', 'd2d-mofx', 'position:absolute;left:508px;top:205px;width:600px;height:330px;border-radius:50%;' +
        'background:radial-gradient(50% 50% at 50% 55%,rgba(122,196,140,.34),rgba(193,154,61,.16) 55%,rgba(193,154,61,0) 75%);opacity:0;pointer-events:none', stg);
      if (hero) stg.insertBefore(aura, hero);
      if (!loopOn) moPulse(aura, [0, .75, 0], 4800, 600);
      /* 书本冒出的知识光点 ×7 */
      [[640, 470], [700, 486], [760, 470], [820, 492], [880, 472], [940, 486], [990, 468]].forEach(function (p, i) {
        if (loopOn) return;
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
    /* 侧栏实例高 = 画板高（v16 52:6989 实例 232×1269）：capture 整页与运行时均铺满舞台高 */
    var sH = H;
    SH.side.style.height = sH + 'px';
    SH.l2.style.top = (sH - 96) + 'px';
    SH.term.style.top = (sH - 79) + 'px';
    SH.scroll.style.height = (H - 24) + 'px';
    SH.scr.style.height = CAP ? '' : (H - 24) + 'px';
    if (SH.lg) SH.lg.style.setProperty('--d2dH', H + 'px');
    if (SH.bar) SH.bar.setH(H - 124);
    if (SH.onH) SH.onH(H);
  }

  function buildShell(page) {
    var M = META[page] || META.today;
    var role = roleNow();
    var navs = ROLE_NAVS[role] || NAVS;
    var app = document.getElementById('d2dApp');
    if (SH && SH.ro) { try { SH.ro.disconnect(); } catch (e) {} }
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
    navs.forEach(function (n, i) {
      var on = n[2] === page || (page === 'conv' && n[2] === 'chat');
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

    /* 顶栏（34:5063 与首页 19:2893 逐像素同位：title 16/10、crumb 随题宽 +20、bell 1454、user 1510/1） */
    T(M.t, { x: 16, y: 9.5, s: 20, lh: 24, w: 900, f: 's', c: 'dk' }, top);
    T(M.c, { x: 36 + M.t.length * 20, y: 14.6, s: 14, lh: 16.8, w: 400, c: 'sub4' }, top);
    if (page === 'career' && cvTab() !== 'map') top.querySelectorAll('.dt')[1].style.display = 'none';
    var msg = mk('div', 'd2d-tb-msg bg-g96', '', top);
    msg.setAttribute('data-act', 'bell');
    img('topbar-bell', 13, 13, 18, 18, msg);   // 两页实例均为「线性/铃铛」（首页 I19:2897;19:2819 / 学伴 I22:5074;19:2819）
    mk('div', 'd2d-tb-dot', '', msg);
    var usr = mk('div', 'd2d-tb-user bg-g96', '', top);
    usr.setAttribute('data-act', 'user');
    /* v40：头像组件同规范 —— 学生用稿面照片切图；教师/教务用同尺寸圆角色牌 + 宋体姓（稿面未出角色照片） */
    if (role === 'student') {
      img('avatar-user', 8, 8, 28, 28, usr, '', 'border-radius:8px');
      T('林知远', { x: 44, y: 12, s: 14, lh: 19.6, w: 600, c: 'dk' }, usr);
    } else {
      var av = mk('div', 'd2d-tb-ava ' + role, 'left:8px;top:8px', usr);
      T(role === 'mentor' ? '陈' : '教', { x: 0, y: 0, wd: 26, al: 'center', s: 12, lh: 26, w: 900, f: 's', col: role === 'mentor' ? '#166349' : '#8C6200' }, av);
      T((typeof ROLES !== 'undefined' && ROLES[role] ? ROLES[role].name : ''), { x: 42, y: 11.2, s: 14, lh: 19.6, w: 600, c: 'dk' }, usr);
    }
    img('chev-down', 88, 16, 12, 12, usr);

    SH = { app: app, wrap: wrap, stage: stage, tex: tex, side: side, l2: l2, term: term,
      scroll: scroll, scr: scr, band: band, top: top, body: body, page: page, M: M, H: H, bar: null, onH: null, role: role };
    setH(H);
    if (!CAP) SH.bar = sbar(scr, scroll, 1652, 88, H - 124);
    /* v22.3：内容异步长高（资源封面图/字体）后自绘条须立即显形，
       不能等首次滚动才 sync —— 否则「可滚却看不到条」= 又一类滚动条缺陷 */
    if (SH.ro) { try { SH.ro.disconnect(); } catch (e) {} }
    if (!CAP && window.ResizeObserver) {
      var shellRef = SH;
      SH.ro = new ResizeObserver(function () { if (SH === shellRef && shellRef.bar) shellRef.bar.sync(); });
      SH.ro.observe(body);
    }
    /* 下滑状态：一旦滚动，顶栏带淡入磨砂，滚上来的内容在带下淡出；侧栏/顶栏本身不动 */
    scr.addEventListener('scroll', function () {
      scroll.classList.toggle('scrolled', scr.scrollTop > 0);
    });
    return SH;
  }

  /* ============================================================
     首页 · 左列
     ============================================================ */
  /* 学习黄历 52:7997（440×268）：左 240 名画 + 底部渐变压白字，右 200 宜忌栏。
     三层描边合成 #E5D8B8；Figma 描边画在图片子元素之上，.dm 的 inset 阴影会被图盖住，
     故另挂 ::after 叠层补描边（见 d2d.css .d2d-alm）。 */
  function buildAlmanac(L) {
    var al = box('dm bg-g97 d2d-alm', 0, 0, 440, 268, L);
    var clip = mk('div', 'd2d-alm-clip', '', al);
    var pic = mk('div', 'd2d-alm-pic', '', clip);
    var gd = mk('div', 'd2d-alm-gd', '', al);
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
    T('《秋日夕阳》，梵高，1888', { x: 260, y: 226, s: 12, lh: 18, w: 300, c: 'gold', wd: 160 }, al);
  }

  /* 资源与工具 52:7003（724×268）：3×2 六格，顺序按稿面行优先 */
  /* v69：资源与工具按用户 14:13 设计截图替换（棱镜AI/AI 绘画/AI陪练/超星翻译/AI 课件/AIGC检测）；
     课件 Icon 自该版 Figma 渲染裁切（节点已被后续编辑移除），其余五枚直连切图 */
  var TILES = [
    ['AIGC检测', 'AI 内容检测', 'ai-jiance'],
    ['棱镜AI', '多模型智能问答', 'ai-lengjing'],
    ['AI 绘画', '文生图海报生成', 'ai-huihua'],
    ['AI陪练', '情景对话陪练', 'ai-peilian'],
    ['视频理解', '视频要点智能提取', 'ai-shipin'],
    ['超星翻译', '文档级保格式翻译', 'ai-fanyi']
  ];
  function buildRes(L) {
    var res = mod(L, 456, 0, 724, 260);
    secHead(res, 724, '资源与工具');
    TILES.forEach(function (t, i) {
      var x = [24, 253.3, 482.7][i % 3], y = 62 + Math.floor(i / 3) * 94;
      var tl = box('d2d-tile', x, y, 217.3, 82, res);
      tl.setAttribute('data-act', 'tile'); tl.setAttribute('data-name', t[0]);
      img(t[2], 13, 21, 40, 40, tl, 'ic');
      T(t[0], { x: 63, y: 21, s: 15, lh: 18, w: 700, c: 'dk', wd: 119.3, clip: 1, k: 'nm' }, tl);
      T(t[1], { x: 63, y: 47, s: 12, lh: 14, w: 400, c: 'sub', wd: 119.3, clip: 1, k: 'sb' }, tl);
      img('arrow12-tile', 192.4, 35, 12, 12, tl, 'ar');
    });
  }

  var PLANS = [
    { cov: 'course', t: '课堂案例：助眠经济背后的决策路径', d: '在 ilab-x 把断电与验电顺序走一遍，再进实训室动手。', tag: '电工与电子技术' },
    { cov: 'video', t: '消费者决策过程（五阶段）', d: '按指导书模板补齐读数与单位两栏，课上交给李工。', tag: '电工与电子技术' },
    { cov: 'test', t: '课前预习小测', d: '中国大学 MOOC 动力电池检测第 3 讲，对照课堂笔记看差异。', tag: '新能源汽车构造' },
    { cov: 'word', t: '第三章预习提纲与思考题', d: '按指导书模板补齐读数与单位两栏，课上交给李工。', tag: '电工与电子技术' }
  ];
  function buildPlan(L) {
    var plan = mod(L, 0, 284, 1180, 536);
    secHead(plan, 1180, '本周学习方案');
    PLANS.forEach(function (p, i) {
      var row = box('d2d-prow bg-y99', 24, 62 + i * 116, 1132, 104, plan, 'border-radius:20px');
      row.setAttribute('data-act', 'plan'); row.setAttribute('data-name', p.t);
      img('plan-cov-' + p.cov, 21, 17, 70, 70, row, 'cov');
      T(p.t, { x: 107, y: 26.5, s: 18, lh: 22, w: 700, c: 'dk' }, row);
      var tg = box('d2d-ptag', 107 + p.t.length * 18 + 12, 26.5, 112, 22, row);
      img('chip-course', 9, 4, 14, 14, tg);
      T(p.tag, { x: 27, y: 4, s: 11, lh: 14, w: 400, c: 'gold' }, tg);
      T(p.d, { x: 107, y: 60.5, s: 14, lh: 17, w: 400, c: 'sub', wd: 846, clip: 1 }, row);
      var ig = box('d2d-btn bg-white skc-cf', 969, 35, 52, 34, row);
      ig.setAttribute('data-act', 'ignore'); ig.setAttribute('data-name', p.t);
      T('忽略', { flow: 1, s: 14, lh: 20, w: 500, col: '#1C1B26' }, ig);
      var go = box('d2d-btn bg-go', 1035, 35, 80, 34, row);
      go.setAttribute('data-act', 'go');
      T('去学习', { flow: 1, s: 14, lh: 20, w: 500, col: '#009A44' }, go);
      img('arrow10-green', 0, 0, 10, 10, go);
    });
  }

  /* 今日课程 52:7129（796×362）：三卡 238.67×274 = 照片 123 + 白面板 171（gap −20 叠压），
     课名超宽走 ellipsis（稿面卡 3 即「绿色素养讲座：电池的…」） */
  var COURSES = [
    { x: 24, pic: 1, nm: '电工与电子技术', ty: '理论课',
      info: [['course-time', '时间：10:05—11:40'], ['course-loc', '教室：智造楼 A302'], ['course-teacher', '教师：李工']] },
    { x: 278.67, pic: 2, nm: '机械基础', ty: '理论课',
      info: [['course-time', '时间：10:05—11:40'], ['course-loc', '教室：智造楼 A302'], ['course-teacher', '教师：王工']] },
    { x: 533.33, pic: 3, nm: '绿色素养讲座：电池的一生', ty: '讲座',
      info: [['course-time', '时间：14:00—15:35'], ['course-loc', '教室：图书馆报告厅'], ['course-teacher', '教师：学工办 · 环保协会']] }
  ];
  function buildCourses(L) {
    var co = mod(L, 0, 836, 796, 362);
    secHead(co, 796, '今日课程');
    COURSES.forEach(function (c) {
      var card = box('d2d-cc bg-y99', c.x, 66, 238.67, 274, co);
      card.setAttribute('data-act', 'course'); card.setAttribute('data-name', c.nm);
      img('course-pic' + c.pic, 0, 0, 238.67, 123, card, 'pic');
      var st = box('st bg-status', 170.33, 20, 49, 21, card);
      T('进行中', { flow: 1, s: 11, lh: 13.2, w: 900, col: '#FAF5E7', ny: 0.5 }, st);
      var pn = mk('div', 'pn', '', card);
      T(c.nm, { x: 20, y: 20.2, s: 18, lh: 21.6, w: 700, c: 'dk', wd: 198.67, clip: 1 }, pn);
      c.info.forEach(function (r, j) {
        var ir = mk('div', 'ir', 'left:20px;top:' + (54 + j * 22) + 'px;width:198.67px', pn);
        img(r[0], 0, 0, 14, 14, ir);
        T(r[1], { flow: 1, s: 11, lh: 13.2, w: 400, col: '#5F6F66', ny: 0.5 }, ir);
      });
      var ft = mk('div', 'ft', 'left:20px;top:130.5px;width:52px', pn);
      img('course-hash', 0, 0, 12, 12, ft);
      T(c.ty, { flow: 1, s: 12, lh: 14.4, w: 400, c: 'ctype' }, ft);
      var b2 = mk('div', 'd2d-btn bg-white skc-cf', 'left:144.67px;top:124px;width:74px;height:27px', pn);
      b2.setAttribute('data-act', 'go');
      T('去学习', { flow: 1, s: 12, lh: 16.8, w: 500, col: '#1C1B26', ny: 1 }, b2);
      img('arrow10-dark', 0, 0, 10, 10, b2);
    });
  }

  /* 待办与提醒 52:7205（420×323，右列第三块 @822）：v18 三行 372×68 @66/146/226（gap12），
     行内 pad 14/12 + 描边 INSIDE 1 → 文案起 (15,13)，只保留「去处理」80×30（去掉「忽略」） */
  var TASKS = [
    ['电工实验报告第 2 次', '今天课上交'],
    ['检验记录练习第 2 步', '本周内'],
    ['技能证书清单核对', '待学院确认']
  ];
  function buildTasks(R) {
    var tk = mod(R, 0, 822, 420, 323);
    secHead(tk, 420, '待办与提醒');
    TASKS.forEach(function (t, i) {
      var row = box('d2d-prow bg-y99', 24, 66 + i * 80, 372, 68, tk, 'border-radius:16px');
      row.setAttribute('data-act', 'task'); row.setAttribute('data-name', t[0]);
      T(t[0], { x: 15, y: 13, s: 16, lh: 19, w: 500, c: 'dk', wd: 250 }, row);
      T(t[1], { x: 15, y: 38, s: 14, lh: 17, w: 400, c: 'sub', wd: 250 }, row);
      var b2 = box('d2d-btn bg-go', 277, 19, 80, 30, row);
      b2.setAttribute('data-act', 'go');
      T('去处理', { flow: 1, s: 14, lh: 20, w: 500, col: '#009A44' }, b2);
      img('arrow10-green', 0, 0, 10, 10, b2);
    });
  }  /* ============================================================
     首页 · 右栏
     ============================================================ */
  var SQ = ['这些课学来干嘛', '挂科了怎么办', '我想换方向', '本课程有哪些未完成的任务', '第四章重点是什么'];
  /* [x, y, w, 墨迹校准 nx]（v16：h30 / pad12 / 行距 40） */
  var SQPOS = [[0, 0, 121, 0.5], [131, 0, 107, 0], [248, 0, 93, 0], [0, 40, 190, 0.5], [200, 40, 135, 0.5]];
  function buildChatCard(R) {
    var ch = box('dm d2d-chat', 0, 0, 420, 328, R);
    img('assistant-avatar', 24, -18, 100, 153.4, ch, 'd2d-ava');
    T('小鹭学伴', { x: 140, y: 24, s: 20, lh: 24, w: 700, c: 'chatname' }, ch);
    T('AI智能体随时为你解答教学问题', { x: 140, y: 55.2, s: 13, lh: 15.6, w: 400, c: 'sub4' }, ch);
    var fs = box('bg-g96 sk-e5', 366, 24, 30, 30, ch, 'border-radius:8px;cursor:pointer');
    fs.setAttribute('data-act', 'fullscreen');
    img('fullscreen', 8, 7, 16, 16, fs);
    /* 输入框 372×120 r16 白（底栏并入同一圆角容器，参照像素证实四角均 r16） */
    var inp = box('d2d-chat-in', 24, 94, 372, 120, ch);
    inp.id = 'd2dChatIn';
    /* v42：真输入 —— 原生 textarea 可打字、Enter 发送（Shift+Enter 换行），发送后联动小鹭学伴二级页 */
    var ta = document.createElement('textarea');
    ta.id = 'd2dChatInput'; ta.className = 'd2d-chat-input';
    ta.rows = 2; ta.setAttribute('placeholder', '请输入你的问题和我聊聊～（Enter 发送）');
    ta.setAttribute('aria-label', '和小鹭学伴聊聊');
    inp.appendChild(ta);
    ta.addEventListener('focus', function () { inp.classList.add('is-focus'); });
    ta.addEventListener('blur', function () { inp.classList.remove('is-focus'); });
    ta.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); var sb = inp.querySelector('[data-act="send"]'); if (sb) sb.click(); }
    });
    img('emoji-btn', 206, 76, 28, 28, inp, 'd2d-ib');
    img('image-btn', 244, 76, 28, 28, inp, 'd2d-ib');
    img('voice-btn', 282, 76, 28, 28, inp, 'd2d-ib');
    var send = box('bg-send', 326, 74, 32, 32, inp, 'border-radius:46.22px;cursor:pointer');
    send.setAttribute('data-act', 'send');
    img('send15', 8.4, 8.4, 15.1, 15.1, send);
    /* 推荐问题 chips */
    var sq = box('d2d-sq', 24, 234, 372, 70, ch);
    SQ.forEach(function (q, i) {
      var p = SQPOS[i];
      var c = box('d2d-chip bg-chip3', p[0], p[1], p[2], 30, sq);
      c.setAttribute('data-act', 'sq'); c.setAttribute('data-q', q);
      T(q, { flow: 1, s: 14, lh: 19.6, w: 400, col: '#494759', nx: p[3], ny: 1 }, c);
    });
  }

  /* 我的学情 52:7290（420×462，右列第二块 @344）：v18 内部 gap18 —— 汇总 123 / 薄弱 235 */
  /* v42：四项单位按真实口径——学分/GPA(无单位)/小时/次，不再统一挂「分」；本周学习列宽 64 容纳「4.5 小时」 */
  var STUDY = [['已修学分', '6', 52, 13, '学分'], ['GPA', '3.42', 62, 46, ''], ['本周学习', '4.5', 64, 33, '小时'], ['资源使用', '2', 52, 13, '次']];
  /* 薄弱三行：[标题, 标题宽, 掌握文案, chip 宽, 来源, 序号底色]（宽度取 Figma 文本盒，保 chip/来源落点） */
  var WEAK = [
    ['实验报告读数与单位规范', 152, '掌握 51%', 54, '电工与电子技术', '#F26C6A'],
    ['检验记录的范围界定', 125, '掌握 53%', 54, '目标岗位 · 质量检验', '#F89B5E'],
    ['UML类图与系统建模', 126, '掌握率 56%', 64, '《软件需求工程》', '#F9CA65']
  ];
  /* v45：我的学情数字滚动复用 CXWebDesign-UIkit「Count-Up」(interactions/count-up.md / useRollNumber.ts)：
     进入视口触发 1.4s easeOutCubic 递增、每 6s 重滚、离开视口暂停；按指标小数位格式化、项间 120ms 错峰。
     触发须等引导/加载遮罩消失（否则滚轮被挡看不见）；capture/static/reduced 不启动，静帧即纯文本终值。 */
  var studyCtl = null;
  function studyRollStop(settleFinal) {
    if (!studyCtl) return;
    cancelAnimationFrame(studyCtl.raf);
    if (studyCtl.timer) clearInterval(studyCtl.timer);
    if (studyCtl.io) studyCtl.io.disconnect();
    if (settleFinal) studyCtl.items.forEach(function (it) { it.node.textContent = it.target.toFixed(it.dec); });
    studyCtl = null;
  }
  function studyRollSetup(S) {
    studyRollStop(false);
    /* v78：锚点泛化——首页学情容器或任一 data-odo 值节点（kb 统计卡） */
    var sum = S.body.querySelector('.d2d-sum') || S.body.querySelector('[data-odo]'); if (!sum) return;
    var items = [].slice.call(S.body.querySelectorAll('[data-odo]')).map(function (vr) {
      var raw = vr.getAttribute('data-odo');
      var vt = vr.firstElementChild;
      return { target: parseFloat(raw), dec: (raw.split('.')[1] || '').length, si: +vr.getAttribute('data-si'), node: vt ? vt.firstChild : null };
    }).filter(function (x) { return x.node; });
    if (!items.length) return;
    var ctl = { raf: 0, timer: 0, io: null, inView: false, items: items };
    studyCtl = ctl;
    function overlay() { return document.querySelector('.wz2-mask') || document.querySelector('.pload'); }
    function roll() {
      cancelAnimationFrame(ctl.raf);
      var t0 = performance.now();
      (function step(t) {
        var done = true;
        items.forEach(function (it) {
          var p = Math.min(1, Math.max(0, (t - t0 - it.si * 120) / 1400));
          if (p < 1) done = false;
          var e = 1 - Math.pow(1 - p, 3);   /* easeOutCubic，同 UI Kit */
          it.node.textContent = (it.target * e).toFixed(it.dec);
        });
        if (!done) ctl.raf = requestAnimationFrame(step);
      })(t0);
    }
    function stopTimer() { if (ctl.timer) { clearInterval(ctl.timer); ctl.timer = 0; } }
    function start() { stopTimer(); roll(); ctl.timer = setInterval(function () { if (!overlay()) roll(); }, 6000); }
    ctl.maybe = function () {
      if (ctl.inView && !overlay()) start();
      else { stopTimer(); cancelAnimationFrame(ctl.raf); }
    };
    ctl.io = new IntersectionObserver(function (es) {
      ctl.inView = es.some(function (x) { return x.isIntersecting; });
      ctl.maybe();
    }, { threshold: 0.3 });
    ctl.io.observe(sum);
    ctl.maybe();
  }
  function studyRollRefresh() { if (studyCtl && studyCtl.maybe) studyCtl.maybe(); }
  function buildStudy(R) {
    var st = mod(R, 0, 344, 420, 462);
    secHead(st, 420, '我的学情');
    var sum = box('d2d-sum bg-y99', 24, 64, 372, 123, st);
    var cols = mk('div', '', 'position:absolute;left:21px;top:19px;width:330px;height:48px;display:flex;justify-content:space-between', sum);
    STUDY.forEach(function (c, si) {
      var col = mk('div', '', 'width:' + c[2] + 'px;display:flex;flex-direction:column;gap:6px', cols);
      T(c[0], { flow: 1, s: 13, lh: 15.6, w: 400, c: 'lab', ny: 1 }, col);
      var vr = mk('div', '', 'height:26px;display:flex;align-items:flex-end;gap:4px', col);
      var unit = c[4] ? T(c[4], { flow: 1, s: 12, lh: 20.4, w: 400, c: 'unit', ny: 1 }, vr) : null;
      /* v45：值节点恒装配（静帧=终值）；MO 档打标记交由 Count-Up 覆写递增 */
      var vt = T(c[1], { flow: 1, s: 22, lh: 26.4, w: 700, c: 'dk', ny: 1 }, vr);
      if (unit) vr.insertBefore(vt, unit);
      if (MO) { vr.setAttribute('data-odo', c[1]); vr.setAttribute('data-si', si); }
    });
    T('毕业进度', { x: 21, y: 87.05, s: 13, lh: 16.9, w: 400, c: 'more' }, sum);
    var trk = box('d2d-trk bg-track', 81, 89.5, 236, 12, sum);
    mk('div', 'd2d-trk-in', 'width:169px', trk);
    T('74%', { x: 325, y: 87.05, s: 13, lh: 16.9, w: 400, c: 'more', wd: 26, al: 'right' }, sum);

    /* 薄弱知识点 52:7319 @(24,205) 372×235：标题 22 + gap16 + 列表 197（白卡 127 + gap12 + 建议 58） */
    var wk = box('d2d-wk', 24, 205, 372, 235, st);
    img('warn18', 0, 0, 18, 18, wk);
    T('薄弱知识点', { x: 28, y: 0.2, s: 18, lh: 21.6, w: 700, c: 'dk' }, wk);
    var wc = box('d2d-wkcard bg-y99', 0, 38, 372, 127, wk);
    WEAK.forEach(function (w, i) {
      var row = mk('div', 'd2d-wkrow', 'top:' + (13 + i * 37) + 'px', wc);
      row.setAttribute('data-act', 'weak'); row.setAttribute('data-name', w[0]);
      var num = mk('div', 'd2d-wknum', 'background:' + w[5], row);
      T(String(i + 1), { flow: 1, s: 10, lh: 18, w: 700, col: '#FFFFFF' }, num);
      T(w[0], { flow: 1, s: 14, lh: 18, w: 500, c: 'dk', wd: w[1], fl: 'flex:0 0 auto' }, row);
      var cp = mk('div', 'd2d-wkchip bg-red', 'width:' + w[3] + 'px', row);
      T(w[2], { flow: 1, s: 10, lh: 13, w: 400, c: 'red2', wd: w[3] - 12, al: 'center' }, cp);
      T(w[4], { flow: 1, s: 12, lh: 14, w: 400, c: 'gold', al: 'right', fl: 'flex:1 1 0;min-width:0' }, row);
    });
    var tip = box('d2d-tip bg-chip', 0, 177, 372, 58, wk);
    img('recommend16', 13, 12, 16, 16, tip);
    T('建议本周先补「实验报告读数与单位规范」：方案第 1 步 25 分钟可完成，完成后在档案写一条记录，我再核对下一步。',
      { x: 37, y: 11, s: 12, lh: 18, w: 400, c: 'tip', wd: 322, k: 'wrap' }, tip);
  }

  /* 产业与校园 52:7376（368×358）：v16 整合进左列第三行右侧，与今日课程同排。
     三行 320×82 @66/160/254，标签前置（tag 32 + gap8 → 标题左缘 57），
     标题超宽走 ellipsis（稿面首条即「充电网络继续扩大，县域覆盖…」） */
  var FEED = [
    { t: '充电网络继续扩大，县域覆盖提速', tag: '产业', tc: 'bg-blue', tt: 'blue',
      u: '国家能源局', uw: 87, gx: 107, tm: '10-22', gw: 57 },
    { t: '电池护照记录了什么？', tag: '产业', tc: 'bg-blue', tt: 'blue',
      u: '宁德时代', uw: 74, gx: 94, tm: '10-12', gw: 57 },
    { t: '新能源汽车技能大赛校赛报名', tag: '竞赛', tc: 'bg-gtag', tt: 'sub',
      u: '智能制造学院', uw: 101, gx: 121, tm: '12-10 截止', gw: 88 }
  ];
  function buildFeed(L) {
    var fd = mod(L, 812, 836, 368, 358);
    secHead(fd, 368, '产业与校园');
    FEED.forEach(function (f, i) {
      var row = box('d2d-frow bg-y99', 24, 66 + i * 94, 320, 82, fd);
      row.setAttribute('data-act', 'feed'); row.setAttribute('data-name', f.t);
      var tg = box('d2d-mchip ' + f.tc, 17, 17.5, 32, 18, row);
      T(f.tag, { flow: 1, s: 11, lh: 14.3, w: 500, c: f.tt, ny: 0.5 }, tg);
      /* 稿面文本框 222；浏览器的省略号比 Figma 宽 2px，给到 224 才能截在同一字（「县域覆盖…」） */
      T(f.t, { x: 57, y: 16.9, s: 16, lh: 19.2, w: 500, c: 'dk', wd: 224, clip: 1 }, row);
      var m1 = mk('div', 'd2d-meta', 'left:17px;top:48px;width:' + f.uw + 'px', row);
      img('feed-unit', 0, 0, 14, 14, m1);
      T(f.u, { flow: 1, s: 14, lh: 16.8, w: 400, c: 'sub', ny: 1 }, m1);
      var m2 = mk('div', 'd2d-meta', 'left:' + (17 + f.gx) + 'px;top:48px;width:' + f.gw + 'px', row);
      img('feed-time', 0, 0, 14, 14, m2);
      T(f.tm, { flow: 1, s: 14, lh: 16.8, w: 400, c: 'sub', ny: 1 }, m2);
      img('arrow12-feed', 291, 35, 12, 12, row);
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
    /* v19：右二胶囊文案与稿面演示问（CV_CANON）逐字一致；宽 0 = 运行时按文本实测 hug */
    [1059, 234, 0, '变频调速实训中，电机的转速是怎么根据频率算出来的？'],
    [1158, 311, 255, '把这次实验核对写进成长档案？'],
    [1098, 388, 173, '离毕业还差什么？']
  ];
  var SKILLS = [
    [320, '调停补', '给一个调整前后课程和时间，智能检测冲突并完成课程调换、停课补课'],
    [650.7, '教室借用', '给一个需要借用的教室/时间/描述你的场地要求，自动查询空闲并提交审批'],
    [981.3, '成绩录入', '直接上传图片/文本/给出班级学生成绩，Ai智能识别录入成绩并发布']
  ];
  /* v20：律动 WebP ↔ 静态 PNG 切换（几何同步对齐/回稿面） */
  /* v46：IP 视觉中心与八胶囊带中心(293)同一水平中线；HERO_D 为舞台增高余量分配，
     heroSet 与 stageFit 共用 heroTop()，避免 IO 回调/resize 互相覆盖顶坐标 */
  var HERO_D = 0, HERO_LIVE = false;
  function heroTop() {
    var s = 500 / 634;
    return (HERO_LIVE ? (293 - 213 * s) : 255) + HERO_D;
  }
  function heroSet(live) {
    var h = document.getElementById('d2dHero');
    if (!h || h.getAttribute('data-loop') !== '1' || !HERO_WEBP) return;
    var s = 500 / 634;
    HERO_LIVE = !!live;
    if (live) {
      h.src = HERO_WEBP;
      h.style.left = (558 - 48 * s) + 'px'; h.style.top = heroTop() + 'px';
      h.style.width = (768 * s) + 'px'; h.style.height = (432 * s) + 'px';
    } else {
      h.src = HERO_PNG;
      h.style.left = '558px'; h.style.top = heroTop() + 'px';
      h.style.width = '500px'; h.style.height = '252.2px';
    }
  }
  function buildStage(body) {
    var stg = mk('div', 'd2d-stg', '', body);
    var bg = img('stage-bg', 0, -17, 1616, 900, stg, 'd2d-stg-bg');
    var hero = img('hero-image', 558, 255, 500, 252.2, stg, 'd2d-stg-hero');
    hero.setAttribute('data-act', 'hero');   /* v14：点 IP = 打招呼点头（纯视觉） */
    hero.id = 'd2dHero';
    HERO_PNG = hero.src;
    /* v20 常驻律动：运行态换 alpha 动画 WebP（呼吸/眨眼/书光脉动，2.88s 循环）。
       几何按内容 bbox 对齐静态稿：GIF 内容 (48,44)-(681,382)，宽对齐 500 → s=500/634；
       capture / static / reduced-motion 仍用静态 PNG 与稿面坐标，像素对稿口径不变。 */
    if (MO) {
      HERO_WEBP = (window.__D2D_ASSETS && window.__D2D_ASSETS['hero-loop']) || (A + 'hero-loop.webp');
      hero.setAttribute('data-loop', '1');
      heroSet(true);
      if (window.IntersectionObserver) {
        heroIO = new IntersectionObserver(function (es) {
          es.forEach(function (en) { heroSet(en.isIntersecting && !heroFrozen); });
        }, { root: SH && SH.scr, threshold: .05 });
        heroIO.observe(hero);
      }
    }
    /* 中央 Welcome */
    T('Hi，我是智能学伴 ', { x: 584, y: 60.1, s: 42, lh: 58.8, w: 900, f: 's', col: '#0C1F1A', wd: 355, ls: 1 }, stg);
    T('小鹭', { x: 947, y: 60.1, s: 42, lh: 58.8, w: 900, f: 's', c: 'xiaolu', wd: 85, ls: 1 }, stg);
    T('说事实 · 说卡点 · 说一步就能做的事', { x: 664.5, y: 130.8, s: 16, lh: 22.4, w: 400, c: null, col: '#5F6F66', wd: 287, ls: 2, al: 'center' }, stg);
    /* 左右胶囊 */
    var capEls = [];
    CAPS_L.concat(CAPS_R).forEach(function (c) {
      /* 稿面 hug = pad12×2 + icon16 + gap6 + 文本宽；宽 0 的条目按实测文本补同一常量 */
      var cw = c[2] || Math.ceil(cvM(c[3], 14, 500, false, null).w) + 46;
      var cap = box('d2d-cap', c[0], c[1], cw, 41, stg);
      cap._y = c[1]; capEls.push(cap);
      cap.setAttribute('data-act', 'cap'); cap.setAttribute('data-q', c[3]);
      img('stage-msg16', 0, 0, 16, 16, cap);
      T(c[3], { flow: 1, s: 14, lh: 16.8, w: 500, c: 'lab' }, cap);
    });
    /* 输入区 976×160 r20（底栏并入同一圆角容器，参照像素证实四角均 r20） */
    var inp = box('d2d-stg-in bg-g99', 320, 562, 976, 160, stg);
    inp.id = 'd2dStgIn';
    var ph = T('今天需要小鹭帮你做什么？输入 / 调用更多技能', { x: 20, y: 18.2, s: 16, lh: 25.6, w: 400, col: '#7F7E8C' }, inp);
    ph.id = 'd2dStgPh';
    ph.setAttribute('data-ph', ph.textContent);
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
    var skEls = [];
    SKILLS.forEach(function (s, i) {
      var sk = box('d2d-sk bg-g99', s[0], 738, 314.7, 87, stg);
      skEls.push(sk);
      sk.setAttribute('data-act', 'skill'); sk.setAttribute('data-name', s[1]);
      img('skill-icon-' + (i + 1), 16, 25.5, 36, 36, sk, 'ic');
      T(s[1], { x: 66, y: 16, s: 15, lh: 18, w: 500, c: 'dk', wd: 206.7, k: 'nm' }, sk);
      T(s[2], { x: 66, y: 39.4, s: 12, lh: 15.6, w: 400, c: 'sub', wd: 206.7, k: 'ds wrap' }, sk);
      img('arrow12-skill', 286.7, 37.5, 12, 12, sk, 'ar');
    });
    /* v43：学伴舞台是「占满一屏」构图 —— 运行态高度跟随可视高（窄屏等比后 H 变大也铺满），
       底部输入区/技能卡锚底、背景拉伸；capture 仍 865 稿面高保证逐像素对稿口径 */
    function stageFit(h) {
      stg.style.height = h + 'px';
      bg.style.height = (CAP ? 900 : h + 17) + 'px';
      inp.style.top = (h - 303) + 'px';
      skEls.forEach(function (sk) { sk.style.top = (h - 127) + 'px'; });
      /* 增高时 IP + 两侧胶囊在「welcome 与输入区之间」居中，避免单侧大空洞 */
      var d = Math.round((h - 865) * 0.5);
      HERO_D = d;
      hero.style.top = heroTop() + 'px';
      capEls.forEach(function (cp) { cp.style.top = (cp._y + d) + 'px'; });
    }
    stageFit(CAP ? 865 : Math.max(865, SH.scr.clientHeight - 100));
    SH.onH = function (H) { if (!CAP) stageFit(Math.max(865, H - 124)); };
  }

  /* ============================================================
     小鹭学伴 · 问题已发送对话态 55:5697
     容器 55:5702（1616×1538 @body(0,0)，r24 / #FFFDF7 / inset 1px #E6D8B8）
     左菜单 58:6948 280 宽 · 对话区 55:5912 876×1242 @(510,48) · 输入框 57:6280 876×160 @(510,1330)
     坐标逐项取自 _d2d/v18-chat-menu|conv|input.txt（已换算到 rel 容器原点）
     ============================================================ */
  /* 历史分组 58:7101 / 7106 / 7114：[标签, 标签 y, [[项 y, 完整文案]]]，项宽 224 单行省略号 */
  var CV_HIST = [
    ['当前对话', 175, [[199, '变频调速实训中，电机的转速是怎么根据频率算出来的？']]],
    ['7天内', 257, [[281, '大学物理资源推荐清单'], [323, '高等数学测试题系列问题有哪些？'],
      [365, '患者胸部CT显示“双肺弥漫性磨玻璃影”，可能的病因有哪些？'], [407, '化学平衡概念及特征？']]],
    ['30天内', 465, [[489, '动量守恒与角动量守恒的条件有哪些？'], [531, '有机化学课程有哪些常见问题'],
      [573, '明远学术搜索含义？']]]
  ];
  /* 回答正文 55:5918（10 段 / 14 行）：characterStyleOverrides 26→20/600、25→18/600、24→16/400。
     Figma 行盒按整像素推进（16→26 / 18→29 / 20→32），段间 paragraphSpacing 8。y = 段首行盒顶（rel 回答块原点） */
  var CV_ANS = [
    [0, 20, 600, '一、 变频调速的基本原理 (Variable Frequency Drive)'],
    [40, 18, 600, '1. 核心公式：'],
    [77, 16, 400, '三相异步电动机的转速由电源频率决定。'],
    [111, 16, 400, '即：n = 60f (1 − s) / p'],
    [145, 16, 400, '什么是 f？ 就是变频器实际输出的电源频率（单位 Hz），它是实训中改变电机转速最直接的调节参数。'],
    [179, 16, 400, '什么是 p 和 s？ p 是电机的极对数（4 极电机 p = 2）；s 是转差率，反映转子转速落后于旋转磁场的程度，额定负载时约为 0.02～0.05。'],
    [239, 18, 600, '2. 详细说明与特例：'],
    [276, 16, 400, '基频以下（恒转矩调速）： 降低频率时必须同时按比例降低电压，保持 V/f 恒定，否则磁路饱和、电机发热。这是实训中最常用的调速区间。'],
    [336, 16, 400, '基频以上（恒功率调速）： 电压已达额定值无法再升高，只能继续升高频率，电机进入“弱磁”状态，转速升高但输出转矩下降。'],
    [396, 16, 400, '例子： 实训台使用的 4 极电机（p = 2），在 50 Hz、转差率 s = 0.04 时转速约 1440 r/min；把变频器输出调到 30 Hz，转速约降为 864 r/min——这就是“调频即调速”的由来。']
  ];
  var CV_ACTS = [
    ['cv-copy16', 'cvcopy', '复制回答'], ['cv-like16', 'cvlike', '点赞'], ['cv-dislike16', 'cvdislike', '点踩'],
    ['cv-share16', 'cvshare', '分享'], ['cv-refresh16', 'cvrefresh', '重新生成'], ['cv-dots16', 'cvmore', '更多操作']
  ];
  /* 白卡内：学习资源四封面（rel 卡原点）/ 知识点五 chip / 引申问题三条 */
  var CV_RES = [[20, 'cv-cover1', '过程控制与自动化仪表'], [232, 'cv-cover2', 'PLC技术应用.mp4'],
    [444, 'cv-cover3', '工业机器人现场编程'], [656, 'cv-cover4', '变频器调速实训']];
  var CV_KP = [[20, 137, 'bg-kp-g', '转速与转差率'], [169, 134, 'bg-kp-y', 'V/f 恒定控制'],
    [315, 179, 'bg-kp-o', '恒转矩与恒功率调速'], [506, 110, 'bg-kp-b', '弱磁调速 '],
    [628, 161.6, 'bg-kp-g', '加减速时间设定']];
  var CV_Q = [[0, 325, 289, '为什么变频调速时要保持 V/f 恒定？'],
    [60, 309, 273, '矢量控制与 V/f 控制有什么区别？'],
    [120, 322, 286, '变频器的加减速时间应该如何设定？']];
  var CV_TB = [[20, 130, 'deepthink14', 14, '深度思考 (R1)'], [160, 74, 'skills16', 16, '技能'],
    [244, 116, 'knowledge16', 16, '选择知识库']];

  /* 稿面这一问一答是定值（像素级对稿）；从首页 / 学伴舞台发送其它问题时，
     沿用同一版式（20/600 段题 + 18/600 小节 + 16/400 正文 + 知识点 chip + 三条引申问题），
     文案按本专业培养方案与首页学情数据撰写，落点由文本实测宽高推算。 */
  var CV_CANON = '变频调速实训中，电机的转速是怎么根据频率算出来的？';
  var CV_GREET = 'Hi～ 我是湖州职业技术学院工业过程自动化技术专业（浙江省高水平专业群）的课程答疑与实训报告批改助手。我可以解答变频调速、PLC 编程、过程控制仪表等专业问题，也可以为你批改实训报告，请上传需要批改的报告或直接提问。';
  var CV_QA = {
    '这些课学来干嘛': {
      a: [[20, 600, '一、 这门课在专业里的位置'],
        [16, 400, '工业过程自动化技术专业的课程不是孤立的：电工与电子技术解决“信号怎么测、电路怎么读”，机械基础解决“执行机构怎么动”，过程控制与自动化仪表解决“怎么把温度、压力、流量稳定在设定值”。三门课串起来，就是一条完整的控制回路。'],
        [18, 600, '1. 对应到岗位'],
        [16, 400, '环太湖的仪表运维、PLC 编程、设备点检岗位，日常做的正是“读图—接线—调参—记录”。课堂上每一次读数与单位规范练习，都是岗位工作票的直接预演。'],
        [16, 400, '建议：把本周《电工与电子技术》的实验报告当成一次岗位交付来写，读数、单位、结论三栏齐全，李工课上即可验收。']],
      k: [['bg-kp-g', '控制回路组成'], ['bg-kp-y', '仪表读数规范'], ['bg-kp-o', '岗位能力对应'], ['bg-kp-b', '课程地图']],
      f: ['本专业毕业后主要去哪些岗位？', '电工与电子技术这门课怎么考核？', '课程和 1+X 证书怎么对应？']
    },
    '挂科了怎么办': {
      a: [[20, 600, '一、 先确认补考与重修的时间窗'],
        [16, 400, '按学院学籍管理细则，不及格课程在下学期开学前两周安排一次补考；补考仍不及格进入重修，重修随下一年级开课班级跟班学习并参加期末考核。'],
        [18, 600, '1. 你现在要做的三步'],
        [16, 400, '第一步，在教务系统核对不及格课程与学分，确认是否影响本学期选课；第二步，找任课教师拿到卷面失分点，把薄弱章节列成清单；第三步，在成长档案里写一条“补考准备”记录，把清单挂上去，便于教师核对。'],
        [16, 400, '提醒：毕业核对按培养方案总学分 148 计算，当前毕业进度 74%。挂科课程若属专业核心课，会同时卡住后续课程的先修关系，建议优先补。']],
      k: [['bg-kp-g', '补考时间窗'], ['bg-kp-y', '重修跟班'], ['bg-kp-o', '先修关系'], ['bg-kp-b', '学分核对']],
      f: ['重修会不会影响毕业时间？', '补考复习应该先补哪一章？', '怎么在档案里记录补考准备？']
    },
    '我想换方向': {
      a: [[20, 600, '一、 转方向前先做一次能力对照'],
        [16, 400, '本专业群内相近方向有：工业过程自动化（仪表与过程控制）、电气自动化（供配电与拖动）、工业机器人技术（现场编程与集成）。三者的公共基础课重叠约六成，差异集中在专业核心课与实训周。'],
        [18, 600, '1. 可执行的判断办法'],
        [16, 400, '把已修课程成绩、实训作品、证书清单导出成一份对照表，逐项标出“目标方向要求 / 我已具备 / 还差什么”。差项若能在两学期内补齐，转方向的代价可控；若差项集中在先修链上游，建议先在本专业内选修相关模块试读一学期。'],
        [16, 400, '下一步：带着这份对照表找专业负责人谈一次，学院转方向申请一般在每学期第 4 周前受理。']],
      k: [['bg-kp-g', '方向能力对照'], ['bg-kp-y', '基础课重叠'], ['bg-kp-o', '先修链'], ['bg-kp-b', '申请时间窗']],
      f: ['三个方向的岗位差别在哪里？', '转方向后已修学分怎么认定？', '本学期有哪些跨方向选修模块？']
    },
    '本课程有哪些未完成的任务': {
      a: [[20, 600, '一、 《电工与电子技术》未完成清单'],
        [16, 400, '截至第 12 教学周，本课程还有三项未交付：实验报告第 2 次（今天课上交）、检验记录练习第 2 步（本周内）、章节测验第 4 章（泛雅课程平台，本周日 24:00 截止）。'],
        [18, 600, '1. 按截止时间排序'],
        [16, 400, '今天课上交的实验报告优先级最高：按指导书模板补齐“读数”与“单位”两栏即可交付，预计 25 分钟；检验记录练习第 2 步需对照课堂笔记界定记录范围，预计 30 分钟；章节测验可放在周日晚集中完成。'],
        [16, 400, '这三项都已同步到首页「待办与提醒」，完成后在成长档案写一条记录，我会据此核对下一步。']],
      k: [['bg-kp-g', '实验报告模板'], ['bg-kp-y', '读数与单位'], ['bg-kp-o', '记录范围界定'], ['bg-kp-b', '截止时间排序']],
      f: ['实验报告第 2 次的评分标准是什么？', '检验记录练习第 2 步怎么做？', '第 4 章测验的重点有哪些？']
    },
    '第四章重点是什么': {
      a: [[20, 600, '一、 第 4 章：三相异步电动机与变频调速'],
        [16, 400, '本章考核集中在三处：转速公式 n = 60f (1 − s) / p 的量纲与代入、V/f 恒定控制的物理意义、基频上下两段调速的转矩与功率特性。'],
        [18, 600, '1. 必须会算的两类题'],
        [16, 400, '第一类，给定极对数、频率与转差率求转速，注意 p 是极对数而不是极数（4 极电机 p = 2）；第二类，判断调速区间：基频以下保持 V/f 恒定属恒转矩调速，基频以上电压已达额定、只升频率属恒功率（弱磁）调速。'],
        [16, 400, '实训台配套题目已整理在资源中心的「变频器调速实训」单元，建议先做计算题再进实训室验证。']],
      k: [['bg-kp-g', '转速公式'], ['bg-kp-y', '极对数与极数'], ['bg-kp-o', 'V/f 恒定'], ['bg-kp-b', '弱磁调速']],
      f: ['转差率 s 应该怎么测？', '基频以上为什么转矩会下降？', '本章有哪些配套实训资源？']
    },
    '帮我查电工实验报告还差几次？': {
      a: [[20, 600, '一、 实验报告交付进度核对'],
        [16, 400, '本学期《电工与电子技术》实验共 6 次，已提交并批阅 3 次（第 1、3、4 次），第 2 次待交（今天课上交），第 5、6 次尚未到实训周。也就是说：还差 3 次，其中 1 次已到期。'],
        [18, 600, '1. 第 2 次报告的卡点'],
        [16, 400, '上次批阅意见集中在“读数缺单位”和“有效数字位数不统一”。这也是你当前薄弱知识点「实验报告读数与单位规范」（掌握 51%）的直接来源，补齐这两栏即可同时消掉待办和薄弱项。'],
        [16, 400, '建议：交报告前用指导书模板自查一遍量纲，再在成长档案写一条记录，我会核对是否闭环。']],
      k: [['bg-kp-g', '交付进度'], ['bg-kp-y', '读数与单位'], ['bg-kp-o', '有效数字'], ['bg-kp-b', '批阅意见闭环']],
      f: ['第 5、6 次实验分别在哪一周？', '报告模板在哪里下载？', '怎么把批阅意见写进档案？']
    },
    '环太湖有哪些适合我的岗位？': {
      a: [[20, 600, '一、 环太湖当前可投的岗位清单'],
        [16, 400, '按你的过程控制与自动化技术专业匹配，环太湖在招的高职起点岗位有 13 个：仪表运维、PLC 编程调试、设备点检、SMT 设备工程、3C 设备工程等，其中 9 个标注“环太湖”，薪资集中在 5—8K 与 8—12K 两档。'],
        [18, 600, '1. 你现在的卡点'],
        [16, 400, '匹配度最高的“自动化”岗要求 95 项能力证据，你已具备 61 项；缺口集中在“实验报告读数与单位规范”和“低压电工操作证”两处，其余都可由已有课程经历覆盖。'],
        [16, 400, '建议：今天先用 15 分钟把第 2 次实验报告的量纲栏补齐，再在岗位匹配页点“查看岗位对照”核对剩余缺口，我会把闭环记进成长档案。']],
      k: [['bg-kp-g', '环太湖岗位'], ['bg-kp-y', '能力缺口'], ['bg-kp-o', '薪资档位'], ['bg-kp-b', '证据闭环']],
      f: ['自动化岗的 95 项要求具体是什么？', '低压电工操作证什么时候报名？', '帮我把缺口写进本周方案？']
    },
    '识别图片中的文字并整理成表格？': {
      a: [[20, 600, '一、 可以，按“识别—校对—成表”三步走'],
        [16, 400, '点击输入框右侧的图片按钮上传实训记录照片（支持 JPG / PNG，单张不超过 10 MB）。我会先做文字识别，再按仪表位号、量程、读数、单位四列整理成表格，最后标出识别置信度低的单元格供你人工校对。'],
        [18, 600, '1. 拍摄建议'],
        [16, 400, '仪表盘拍照请正对刻度面、避免反光，手写记录请保证光线均匀。若照片里同时有多张记录纸，建议一张一张上传，识别与校对的准确率更高。'],
        [16, 400, '整理好的表格可以直接导出到检验记录练习，或作为实验报告的原始数据附页。']],
      k: [['bg-kp-g', '图片上传'], ['bg-kp-y', '文字识别'], ['bg-kp-o', '表格四列'], ['bg-kp-b', '人工校对']],
      f: ['识别结果能直接导出成表格吗？', '手写体识别准确率怎么样？', '表格怎么并入实验报告？']
    },
    '实验二缺交会扣多少平时分？': {
      a: [[20, 600, '一、 平时分构成与缺交影响'],
        [16, 400, '本课程总评 = 平时 40% + 期末 60%。平时分由实验报告（20 分）、课堂练习（10 分）、出勤与实训表现（10 分）构成。实验报告共 6 次，每次约 3.3 分，缺交一次即扣该次全部分数。'],
        [18, 600, '1. 能不能补'],
        [16, 400, '按课程考核说明，实训周内补交且说明原因的，可补回该次分数的 60%；超过实训周则不再受理。第 2 次报告今天课上交仍属按时交付，不扣分。'],
        [16, 400, '提醒：缺交还会影响实训表现分的连续性评价，建议今天课上按时交给李工。']],
      k: [['bg-kp-g', '总评构成'], ['bg-kp-y', '报告分值'], ['bg-kp-o', '补交受理'], ['bg-kp-b', '实训表现分']],
      f: ['平时分在哪里可以查到？', '补交需要写情况说明吗？', '期末考核范围是什么？']
    },
    '电工实验二有什么配套资源？': {
      a: [[20, 600, '一、 实验二配套资源清单'],
        [16, 400, '实验二「三相异步电动机变频调速」的配套资源共四件：指导书 PDF（含数据记录表模板）、虚拟仿真预练（ilab-x 高压断电与验电流程）、实训台操作视频（变频器调速实训，12 分钟）、章节题库（第 4 章计算题 18 道）。'],
        [18, 600, '1. 建议使用顺序'],
        [16, 400, '先走虚拟仿真把断电与验电顺序过一遍（20 分钟），再看操作视频对照实训台面板，最后进实训室动手并当场填数据记录表。这样读数与单位两栏不容易漏。'],
        [16, 400, '资源已在下方「相关推荐资源」中列出，点击封面即可打开。']],
      k: [['bg-kp-g', '指导书模板'], ['bg-kp-y', '虚拟仿真预练'], ['bg-kp-o', '操作视频'], ['bg-kp-b', '章节题库']],
      f: ['虚拟仿真平台怎么登录？', '数据记录表有哪些必填栏？', '实训台面板各旋钮的作用是什么？']
    },
    '帮我排一下本周学习方案？': {
      a: [[20, 600, '一、 本周方案（第 12 教学周）'],
        [16, 400, '按“先交付、再补弱、后拓展”排三步：① 交掉电工实验报告第 2 次（25 分钟，今天课上交）；② 看一节电池检测对照课（30 分钟，中国大学 MOOC 动力电池检测第 3 讲）；③ 虚拟仿真预练高压断电流程（20 分钟，ilab-x）。'],
        [18, 600, '1. 为什么这样排'],
        [16, 400, '第①步同时消掉一条到期待办和你掌握率最低的薄弱项（实验报告读数与单位规范 51%）；第②步对照课堂笔记找差异，服务于绿色素养讲座「电池的一生」；第③步是进实训室前的安全前置，不可跳过。'],
        [16, 400, '三步合计 75 分钟，已同步到首页「本周学习方案」，完成后各写一条档案记录即可闭环。']],
      k: [['bg-kp-g', '优先级排序'], ['bg-kp-y', '薄弱项优先'], ['bg-kp-o', '安全前置'], ['bg-kp-b', '档案闭环']],
      f: ['这三步可以拆到哪天做？', '今天课上来不及交怎么办？', '周末还需要安排什么？']
    },
    '在题库中创建一个AI批阅功能文件夹？': {
      a: [[20, 600, '一、 创建路径与命名建议'],
        [16, 400, '在资源中心 → 题库 → 新建文件夹，命名为「AI 批阅 · 电工与电子技术」，下挂三个子集：计算题（转速与 V/f）、读数规范题（量纲与有效数字）、实训报告批阅样例。'],
        [18, 600, '1. 批阅规则怎么配'],
        [16, 400, '为每个子集配置评分点：计算题按“公式—代入—单位—结论”四步给分；读数规范题按“数值—单位—有效数字”三栏给分；报告样例上传批阅意见作为参照答案。配置完成后，AI 批阅会按评分点逐条标注失分位置。'],
        [16, 400, '注意：文件夹创建后需要任课教师确认才能对学生端可见，建议同步告知李工。']],
      k: [['bg-kp-g', '题库文件夹'], ['bg-kp-y', '评分点配置'], ['bg-kp-o', '批阅样例'], ['bg-kp-b', '教师确认']],
      f: ['评分点可以按步骤给分吗？', '批阅结果学生能看到吗？', '怎么把已有题目批量导入？']
    },
    '把这次实验核对写进成长档案？': {
      a: [[20, 600, '一、 可以，按“事实—卡点—下一步”三段写'],
        [16, 400, '成长档案的记录不是流水账，每条包含三段：做了什么（事实）、卡在哪里（卡点）、下一步怎么做（可执行动作）。这次实验核对建议这样写：完成实验二数据记录表核对，读数与单位两栏已补齐；卡点是有效数字位数不统一；下一步按指导书模板统一保留三位有效数字后交李工。'],
        [18, 600, '1. 归档位置'],
        [16, 400, '记录归入「实践经历」维度，关联课程《电工与电子技术》与薄弱知识点「实验报告读数与单位规范」。提交后该知识点的掌握率会按批阅结果重新核算。'],
        [16, 400, '我可以按上面的三段直接生成一条草稿，你确认后写入档案。']],
      k: [['bg-kp-g', '三段式记录'], ['bg-kp-y', '实践经历维度'], ['bg-kp-o', '知识点关联'], ['bg-kp-b', '掌握率核算']],
      f: ['档案记录可以附照片吗？', '教师怎么核对我的记录？', '记录写错了能修改吗？']
    },
    '离毕业还差什么？': {
      a: [[20, 600, '一、 毕业核对结果（当前进度 74%）'],
        [16, 400, '培养方案要求总学分 148，已修 110，还差 38 学分；其中专业核心课还差 12 学分、集中实训还差 8 学分、选修与绿色素养还差 18 学分。证书方面要求至少 1 项职业技能等级证书，当前清单待学院确认。'],
        [18, 600, '1. 按学期拆解'],
        [16, 400, '剩余学期平均每学期需修满约 13 学分。建议优先补专业核心课，避免卡住先修链；实训学分集中在第 5 学期，需提前预约工位；绿色素养讲座与选修可分散完成。'],
        [16, 400, '下一步：在成长档案「学分毕业」页逐项核对，把待确认的技能证书清单交学院教务盖章。']],
      k: [['bg-kp-g', '学分缺口'], ['bg-kp-y', '先修链'], ['bg-kp-o', '实训预约'], ['bg-kp-b', '证书确认']],
      f: ['选修课还差哪几类？', '技能证书清单怎么确认？', '实训工位什么时候预约？']
    },
    '为什么变频调速时要保持 V/f 恒定？': {
      a: [[20, 600, '一、 因为磁通与 V/f 成正比'],
        [16, 400, '异步电动机定子每相感应电动势 E ≈ 4.44 f N Φ，忽略定子阻抗压降时 U ≈ E，于是磁通 Φ ≈ U / (4.44 f N)。只降频率不降电压，Φ 会随 f 下降而增大，磁路进入饱和，励磁电流急剧上升、电机发热。'],
        [18, 600, '1. 恒定的意义'],
        [16, 400, '保持 V/f 恒定就是保持磁通恒定，从而在基频以下维持额定转矩能力，这就是“恒转矩调速”。低频段还需做转矩提升（补偿定子电阻压降），否则带载能力下降。'],
        [16, 400, '实训验证：在实训台把频率从 50 Hz 降到 30 Hz，同时按比例把电压从 380 V 降到 228 V，观察电流基本不变；若只降频率，电流会明显上升。']],
      k: [['bg-kp-g', '磁通公式'], ['bg-kp-y', '磁路饱和'], ['bg-kp-o', '转矩提升'], ['bg-kp-b', '恒转矩调速']],
      f: ['低频时转矩提升怎么设？', 'V/f 曲线有几种可选形状？', '磁路饱和会烧电机吗？']
    },
    '矢量控制与 V/f 控制有什么区别？': {
      a: [[20, 600, '一、 控制对象不同：标量与解耦'],
        [16, 400, 'V/f 控制只调节电压与频率的比值，属标量控制，不观测转子磁通位置，动态响应慢、低速转矩弱，但结构简单、无需电机参数辨识，适合风机水泵与实训台演示。'],
        [16, 400, '矢量控制通过坐标变换把定子电流分解为励磁分量与转矩分量并分别闭环，等效于直流电机的解耦控制，低速可输出额定转矩、动态响应快，但需要编码器或无速度传感器辨识，参数调试更复杂。'],
        [18, 600, '1. 怎么选'],
        [16, 400, '对调速精度与动态响应要求高的场合（伺服定位、张力控制）选矢量；对成本与可靠性敏感、负载平稳的场合选 V/f。本专业实训台的变频器两种模式都可切换，建议各做一遍对比记录。']],
      k: [['bg-kp-g', '坐标变换'], ['bg-kp-y', '励磁与转矩解耦'], ['bg-kp-o', '低速转矩'], ['bg-kp-b', '参数辨识']],
      f: ['无速度传感器矢量怎么实现？', '两种模式的参数怎么切换？', '矢量控制需要哪些铭牌数据？']
    },
    '变频器的加减速时间应该如何设定？': {
      a: [[20, 600, '一、 按负载惯量与工艺要求两头夹'],
        [16, 400, '加速时间过短，输出频率上升快于转子转速，转差增大、电流冲击甚至过流跳闸；减速时间过短，电机进入再生发电状态，直流母线电压泵升，触发过压保护。'],
        [18, 600, '1. 设定步骤'],
        [16, 400, '先按负载惯量估算：风机水泵类惯量大，加速取 20～60 s；输送带、实训台小惯量负载取 3～10 s。再空载试运行，观察加速电流不超过额定 1.5 倍、减速母线电压不超限，逐步缩短到工艺允许的最小值。'],
        [16, 400, '若减速必须很快，需加装制动电阻或制动单元消耗再生能量；实训台已配制动电阻，减速时间可压到 2 s 以内。']],
      k: [['bg-kp-g', '负载惯量'], ['bg-kp-y', '过流与过压'], ['bg-kp-o', '再生制动'], ['bg-kp-b', '制动电阻']],
      f: ['母线电压泵升怎么判断？', '制动电阻阻值怎么选？', '加减速用直线还是 S 形曲线？']
    },
    /* 未收录问题的兜底：说清边界并给出可执行的下一步，不编造数值 */
    _: {
      a: [[20, 600, '一、 我先把问题拆成可执行的部分'],
        [16, 400, '这个问题超出当前知识库的收录范围。我可以基于工业过程自动化技术专业的培养方案、课程资源与你的学情数据给出方向性建议；涉及具体数值与政策条款，请以教务系统和任课教师的口径为准。'],
        [18, 600, '1. 建议的下一步'],
        [16, 400, '把问题补充得更具体一些（课程名、实验次数、周次或岗位名），或直接点下方一条引申问题；也可以上传实训报告，我按评分点逐条批阅。']],
      k: [['bg-kp-g', '问题拆解'], ['bg-kp-y', '知识库范围'], ['bg-kp-o', '学情数据'], ['bg-kp-b', '报告批阅']],
      f: ['本课程有哪些未完成的任务？', '离毕业还差什么？', '帮我排一下本周学习方案？']
    }
  };

  /* 文本实测探针：与活写同一字体栈（系统字体，无异步加载），量自然宽或指定宽下的行数。
     lh 缺省取整（Figma 行盒按整像素推进：16→26 / 18→29 / 20→32），显式行高（气泡/问候 32）由调用方传入 */
  var cvP = null;
  function cvLH(s) { return Math.round(s * 8 / 5); }
  /* 墨迹校准：Chrome half-leading 使字形墨迹比 Figma 低 2px(16) / 1px(18) / 0(20)，逐段补回 */
  function cvNY(s) { return s >= 20 ? 0 : s >= 18 ? -1 : -2; }
  function cvM(txt, s, w, ping, width, lh) {
    if (!cvP) cvP = mk('div', 'dt', 'position:absolute;left:-9999px;top:0;visibility:hidden;pointer-events:none;text-spacing-trim:space-all', document.body);
    var L = lh || cvLH(s);
    cvP.style.font = w + ' ' + s + 'px/' + L + 'px ' + (ping ? 'var(--d-ping)' : 'var(--d-sans)');
    cvP.style.width = width == null ? 'auto' : width + 'px';
    cvP.style.whiteSpace = width == null ? 'nowrap' : 'normal';
    cvP.textContent = txt;
    var r = cvP.getBoundingClientRect();
    return { w: r.width, lines: width == null ? 1 : Math.max(1, Math.round(r.height / L)) };
  }
  /* 稿面文案里夹了排版空格（如「我想换方 向」），进气泡前按中文邻接规则清掉 */
  function cvClean(q) { return String(q || '').replace(/([\u4e00-\u9fa5])\s+([\u4e00-\u9fa5])/g, '$1$2'); }

  /* 把一问一答摊成落点表：稿面问题全部取 Figma 定值，其余按同一 gap 链推算 */
  function convData(q) {
    var canon = q === CV_CANON, qa = canon ? null : (CV_QA[q] || CV_QA._), D = { q: q, canon: canon };
    if (canon) {
      D.bub = { x: 378, w: 440, h: 52, tw: 400 };
      D.ans = CV_ANS; D.ansH = 447;
      D.kp = CV_KP; D.kpRows = 1;
      D.fq = CV_Q; D.fqW = 325;
    } else {
      /* 气泡 HUG（pad 20/20/10/10），右缘钉 818 = 头像 834 − gap16；超长则限宽 578 折行 */
      var bm = cvM(q, 16, 400, true, null, 32), bw = Math.min(bm.w, 578), bl = 1;
      if (bm.w > 578) bl = cvM(q, 16, 400, true, 578, 32).lines;
      D.bub = { x: 818 - (bw + 40), w: bw + 40, h: bl * 32 + 20, tw: bw };
      /* 正文：段首行盒顶逐段累加（行高取整像素，段间 paragraphSpacing 8） */
      var y = 0, rows = [];
      qa.a.forEach(function (p, i) {
        rows.push([y, p[0], p[1], p[2]]);
        y += cvM(p[2], p[0], p[1], true, 876).lines * cvLH(p[0]) + (i < qa.a.length - 1 ? 8 : 0);
      });
      D.ans = rows; D.ansH = y;
      /* 知识点 chip：宽 = 文本 + 54（pad16×2 + icon16 + gap6），行内 gap12，超 856 换行 */
      var x = 20, row = 0, kp = [];
      qa.k.forEach(function (k) {
        var w = Math.ceil(cvM(k[1], 14, 400, false, null).w) + 54;
        if (x + w > 856) { x = 20; row++; }
        kp.push([x, w, k[0], k[1], row]); x += w + 12;
      });
      D.kp = kp; D.kpRows = row + 1;
      /* 引申问题：宽 = 文本 + 66（pad20×2 + gap10 + 箭头16），箭头落在文本右缘 +10 */
      var fq = [], mw = 0;
      qa.f.forEach(function (t, i) {
        var tw = Math.ceil(cvM(t, 16, 400, true, null).w), w = tw + 66;
        mw = Math.max(mw, w); fq.push([i * 60, w, tw + 30, t]);
      });
      D.fq = fq; D.fqW = mw;
    }
    D.greetH = cvM(CV_GREET, 16, 400, true, 876, 32).lines * 32;
    D.rowH = Math.max(D.bub.h, 42);
    D.cardH = 369 + (D.kpRows - 1) * 54;
    return D;
  }

  function buildConv(S, ask) {
    var D = convData(cvClean(ask) || CV_CANON);
    /* 垂直链（对话区 gap22 / 正文块 gap30 / ul gap20）：greeting → 回答行 → 正文 → 来源 28 → 白卡 → 引申 168；
       输入框距对话区底 40，容器上下 pad 48 → 容器高 = 输入框顶 + 160 + 48 */
    var rowY = D.greetH + 22;
    var ansY = rowY + D.rowH + 22;
    var srcY = ansY + D.ansH + 30;
    var cardY = srcY + 48;
    var fqY = cardY + D.cardH + 20;
    var colH = fqY + 168;
    var inY = 48 + colH + 40;
    var boxH = inY + 208;
    /* 稿面容器顶 87（页坐标）= scroll 12 + body margin-top 75；底留 16 → 页高 = 容器高 + 115（稿面 1653） */
    S.body.style.margin = '75px 24px 16px';
    /* v19 运行态：容器填充可视高 → 左菜单恒在视口内，滚动只发生在右栏；输入框钉底。
       capture 仍按稿面整高展开，像素对稿口径不变。 */
    var live = !CAP;
    var Hc = live ? Math.max(420, S.scr.clientHeight - 91) : boxH;
    if (live) S.body.style.height = Hc + 'px';
    var C = box('d2d-cv', 0, 0, 1616, Hc, S.body);

    /* ---- 左侧对话菜单 58:6948 ---- */
    var M = box('d2d-cv-menu', 0, 0, 280, Hc, C);
    var nw = box('d2d-cv-new', 16, 16, 213, 42, M);
    nw.setAttribute('data-act', 'cvnew');
    img('cv-new18', 15, 12, 18, 18, nw);
    T('新对话', { x: 43, y: 11, s: 14, lh: 19.6, w: 500, col: '#8C6200' }, nw);
    var cp = box('d2d-cv-hz', 244, 27, 20, 20, M);
    cp.setAttribute('data-act', 'cvcollapse');
    img('cv-collapse20', 0, 0, 20, 20, cp);
    [['AI实践', 64, 'cv-practice18', 'cvpractice'], ['AI应用', 106, 'cv-aiapp18', 'cvaiapp']].forEach(function (f) {
      var b = box('d2d-cv-fn', 16, f[1], 248, 42, M);
      b.setAttribute('data-act', f[3]); b.setAttribute('data-name', f[0]);
      img(f[2], 14, 12, 18, 18, b);
      T(f[0], { x: 42, y: 11, s: 14, lh: 19.6, w: 500, col: '#1C1B26' }, b);
    });
    box('d2d-cv-rule', 6, 158, 268, 1, M);
    CV_HIST.forEach(function (g, gi) {
      T(g[0], { x: 16, y: g[1], s: 13, lh: 18.2, w: 400, f: 'p', col: '#7F7E8C' }, M);
      g[2].forEach(function (h, hi) {
        /* 当前对话 = 本次发送的问题（稿面即 canonical 那一问） */
        var txt = (gi === 0 && hi === 0) ? D.q : h[1];
        var it = box('d2d-cv-hist', 6, h[0], 268, 42, M);
        it.setAttribute('data-act', 'cvhist'); it.setAttribute('data-name', txt); it.setAttribute('data-q', txt);
        img('cv-msg16', 10, 13, 16, 16, it);
        T(txt, { x: 34, y: 11, s: 14, lh: 19.6, w: 400, wd: 224, col: '#1C1B26', clip: 1 }, it);
      });
    });

    /* ---- 对话区 55:5912（运行态套独立滚动容器 RS，稿面态直接落容器） ---- */
    var rsH = Hc - 296;
    var RS = live ? box('d2d-cv-rs', 510, 48, 876, rsH, C) : null;
    var CV = box('d2d-cv-col', live ? 0 : 510, live ? 0 : 48, 876, colH, RS || C);
    T(CV_GREET, { x: 0, y: 0, s: 16, lh: 32, w: 400, f: 'p', col: '#1C1B26', wd: 876, k: 'wrap' }, CV);
    var bub = box('d2d-cv-bub', D.bub.x, rowY, D.bub.w, D.bub.h, CV);
    T(D.q, { x: 20, y: 10, s: 16, lh: 32, w: 400, f: 'p', col: '#1C1B26', wd: D.bub.tw, k: 'wrap' }, bub);
    img('cv-avatar42', 834, rowY, 42, 42, CV);
    var ans = box('', 0, ansY, 876, D.ansH, CV);
    ans.id = 'd2dCvAns';
    D.ans.forEach(function (p) {
      T(p[3], { x: 0, y: p[0], s: p[1], lh: cvLH(p[1]), w: p[2], f: 'p', col: '#1C1B26', wd: 876, k: 'wrap', ny: cvNY(p[1]) }, ans);
    });
    /* 来源行 55:5920：链接 icon + 双色 runs + 右侧六热区（首个带 #F2F2F7 底） */
    var src = box('', 0, srcY, 876, 28, CV);
    src.id = 'd2dCvSrc';
    img('cv-link18', 0, 5, 18, 18, src);
    T('', { x: 28, y: 0, s: 14, lh: 28, w: 400, f: 'p', wd: 125,
      runs: [['问答来源：', '#1C1B26'], ['AI知识库', '#009A44']] }, src);
    CV_ACTS.forEach(function (a, i) {
      var hz = box('d2d-cv-hz' + (i === 0 ? ' lit' : ''), 702 + i * 30, 2, 24, 24, src);
      hz.setAttribute('data-act', a[1]); hz.setAttribute('data-name', a[2]);
      img(a[0], 4, 4, 16, 16, hz);
    });
    /* 相关推荐资源白卡 55:5937（876×369 r20，白 .8；知识点换行时按行高 54 递增） */
    var card = box('d2d-cv-card', 0, cardY, 876, D.cardH, CV);
    card.id = 'd2dCvCard';
    img('cv-star24', 20, 23, 24, 24, card);
    T('相关推荐资源', { x: 50, y: 25.5, s: 16, lh: 19.2, w: 700, ls: .16, col: '#1C1B26' }, card);
    var ex = box('d2d-cv-exit', 826, 20, 30, 30, card);
    ex.setAttribute('data-act', 'cvexit');
    img('cv-exitfull16', 7, 7, 16, 16, ex);
    img('cv-caret10', 20, 78.5, 10, 10, card);
    T('学习资源（16个）', { x: 36, y: 74, s: 16, lh: 19.2, w: 500, ls: .16, col: '#1C1B26' }, card);
    CV_RES.forEach(function (r, ri) {
      var cv = box('d2d-cv-cover', r[0], 107, 192, 108, card);
      cv.setAttribute('data-act', 'cvres'); cv.setAttribute('data-name', r[2]);
      img(r[1], 0, 0, 192, 108, cv);
      /* 封面标题墨迹逐条实测：第 2 条（含 .mp4 拉丁尾）参照落在半档，保留零位移 ±0.5；其余补 1px */
      T(r[2], { x: r[0], y: 230, s: 14, lh: 19.6, w: 400, f: 'p', col: '#131B26', wd: 192, al: 'center', ny: ri === 1 ? 0 : 1 }, card);
    });
    img('cv-caret10', 20, 278.5, 10, 10, card);
    T('知识点', { x: 36, y: 274, s: 16, lh: 19.2, w: 500, ls: .16, col: '#1C1B26' }, card);
    D.kp.forEach(function (k) {
      var c = box('d2d-cv-kp ' + k[2], k[0], 307 + (k[4] || 0) * 54, k[1], 42, card);
      c.setAttribute('data-act', 'cvkp'); c.setAttribute('data-name', k[3]);
      img('cv-bulb16', 16, 13, 16, 16, c);
      T(k[3], { flow: 1, s: 14, lh: 23.1, w: 400, col: '#494759' }, c);
    });
    /* 引申问题 55:6115：三条可点，点了填入输入框并点亮发送键 */
    var fq = box('', 0, fqY, D.fqW, 168, CV);
    fq.id = 'd2dCvFq';
    D.fq.forEach(function (q) {
      var c = box('d2d-cv-q', 0, q[0], q[1], 48, fq);
      c.setAttribute('data-act', 'cvq'); c.setAttribute('data-q', q[3]);
      T(q[3], { x: 20, y: 8, s: 16, lh: 32, w: 400, f: 'p', col: '#1C1B26' }, c);
      img('cv-arrow16', q[2], 16, 16, 16, c);
    });

    /* ---- 输入框 57:6280（底栏白并入同一 r20 容器；运行态钉容器底） ---- */
    var inp = box('d2d-cv-in', 510, live ? Hc - 208 : inY, 876, 160, C);
    var ph = T('今天需要小鹭帮你做什么？输入 / 调用更多技能',
      { x: 20, y: 18, s: 16, lh: 25.6, w: 400, col: '#7F7E8C' }, inp);
    ph.id = 'd2dConvPh';
    ph.setAttribute('data-ph', ph.textContent);
    box('d2d-cv-bar', 0, 104, 876, 56, inp);
    CV_TB.forEach(function (t) {
      var b = box('d2d-tbtn', t[0], 108, t[1], 32, inp);
      b.setAttribute('data-act', 'tool'); b.setAttribute('data-name', t[4]);
      img(t[2], 0, 0, t[3], t[3], b);
      T(t[4], { flow: 1, s: 14, lh: 19.6, w: 400, f: 'p', col: '#494759' }, b);
    });
    var at = box('d2d-ib', 736, 110, 28, 28, inp);
    at.setAttribute('data-act', 'cvattach');
    img('cv-image20', 4, 4, 20, 20, at);
    var dc = box('d2d-ib', 776, 110, 28, 28, inp);
    dc.setAttribute('data-act', 'cvdoc');
    img('cv-doc20', 4, 4, 20, 20, dc);
    var sd = box('d2d-send', 824, 108, 32, 32, inp, 'border-radius:42px');
    sd.setAttribute('data-act', 'send');
    img('send16', 8, 8, 16, 16, sd);
    if (CAP) setH(boxH + 115);
    if (live) {
      S.bars = [sbar(RS, C, 1394, 48, rsH)];
      S.onH = function () {
        var ah = Math.max(420, S.scr.clientHeight - 91);
        C.style.height = ah + 'px'; M.style.height = ah + 'px';
        RS.style.height = (ah - 296) + 'px';
        inp.style.top = (ah - 208) + 'px';
        S.body.style.height = ah + 'px';
        S.bars[0].setH(ah - 296);
      };
      if (MO) cvStream(RS, CV, D);
    }
  }

  /* ============================================================
     v19 流式回答：思考态 → 逐段打字机 → 来源 / 资源 / 引申 staged 揭示。
     仅 MO 档运行；字符 span 全量占位保住换行布局，逐段收口塌回纯文本 →
     播完后的静帧与稿面逐像素一致；capture / static / reduced 不启动，moFreeze 立即归位。
     ============================================================ */
  var cvT = [], cvTick = null, cvUndo = null;
  function cvStop() {
    cvT.forEach(clearTimeout); cvT = [];
    if (cvTick) { clearInterval(cvTick); cvTick = null; }
    if (cvUndo) { var u = cvUndo; cvUndo = null; u(); }
  }
  function cvStream(RS, CV, D) {
    var ans = document.getElementById('d2dCvAns');
    var paras = [].slice.call(ans.children);
    var src = document.getElementById('d2dCvSrc'), card = document.getElementById('d2dCvCard'),
      fq = document.getElementById('d2dCvFq'), bub = CV.querySelector('.d2d-cv-bub');
    var tail = [src, card, fq];
    tail.forEach(function (e) { e.style.opacity = '0'; });
    paras.forEach(function (p) { p.style.visibility = 'hidden'; });
    cvUndo = function () {
      paras.forEach(function (el) {
        var iEl = el.firstChild;
        if (iEl && iEl.nodeType === 1) iEl.textContent = iEl.textContent;
        el.style.visibility = '';
      });
      tail.forEach(function (e) { e.style.opacity = ''; });
      [].forEach.call(CV.querySelectorAll('.d2d-cv-think,.d2d-cv-caret'), function (e) { e.remove(); });
    };
    if (bub) moOne(bub, [{ opacity: 0, transform: 'translateY(8px) scale(.97)' }, { opacity: 1, transform: 'none' }],
      { duration: 300, easing: 'cubic-bezier(.22,.61,.36,1)' });
    /* 思考态：深度思考 icon + 文案 + 三点呼吸（finite 4 轮，播完自摘） */
    var th = box('d2d-cv-think', 0, D.greetH + 22 + D.rowH + 22, 220, 28, CV);
    img('deepthink14', 0, 7, 14, 14, th);
    T('正在思考', { x: 20, y: 4, s: 14, lh: 19.6, w: 500, f: 'p', col: '#5F6F66' }, th);
    var dots = mk('div', 'd2d-cv-dots', 'left:82px;top:12px', th);
    for (var d = 0; d < 3; d++) {
      var dot = mk('i', '', 'left:' + d * 8 + 'px', dots);
      moOne(dot, [{ opacity: .25 }, { opacity: 1, offset: .5 }, { opacity: .25 }],
        { duration: 420, iterations: 4, delay: d * 140, easing: 'ease-in-out' });
    }
    var pi = 0;
    function nextPara() {
      if (pi >= paras.length) {
        tail.forEach(function (e, i) {
          cvT.push(setTimeout(function () {
            e.style.opacity = '';
            moOne(e, [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }],
              { duration: 320, easing: 'cubic-bezier(.22,.61,.36,1)' });
          }, i * 140));
        });
        return;
      }
      var el = paras[pi], iEl = el.firstChild;
      var head = +getComputedStyle(el).fontWeight >= 600;
      el.style.visibility = '';
      if (head) {
        moOne(el, [{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }],
          { duration: 260, easing: 'cubic-bezier(.22,.61,.36,1)' });
        pi++; cvT.push(setTimeout(nextPara, 150));
        return;
      }
      /* 正文打字机：span 全量占位（换行与终态一致），逐 tick 点亮 3 字 */
      var full = iEl.textContent;
      iEl.textContent = '';
      var spans = [];
      full.split('').forEach(function (ch) {
        var s = document.createElement('span');
        s.textContent = ch; s.style.visibility = 'hidden';
        iEl.appendChild(s); spans.push(s);
      });
      var caret = mk('div', 'd2d-cv-caret', '', el);
      var idx = 0, lh = parseFloat(getComputedStyle(el).lineHeight) || 26;
      cvTick = setInterval(function () {
        idx = Math.min(spans.length, idx + 3);
        for (var k = 0; k < idx; k++) spans[k].style.visibility = '';
        var last = spans[idx - 1];
        caret.style.left = (last.offsetLeft + last.offsetWidth) + 'px';
        caret.style.top = (last.offsetTop + 2) + 'px';
        caret.style.height = (lh - 4) + 'px';
        var y = el.offsetTop + last.offsetTop + lh;
        if (y > RS.scrollTop + RS.clientHeight - 48) RS.scrollTop = y - RS.clientHeight + 96;
        if (idx >= spans.length) {
          clearInterval(cvTick); cvTick = null;
          caret.remove(); iEl.textContent = full;
          pi++; cvT.push(setTimeout(nextPara, 90));
        }
      }, 30);
    }
    cvT.push(setTimeout(function () { th.remove(); nextPara(); }, 900));
  }

  /* ============================================================
     成长档案 34:3602 — 左卡 34:3713 / 中列 34:3817 / 右列 34:4068
     全部坐标取自 _d2d/full-arch-left|col1|col2.txt，渐变取自 fills_css.py 现算
     ============================================================ */
  /* v19：左导航 = 右列六维度卡的分类定位索引（文案 / 徽章宽 / 图标切图序 / 目标卡下标 / 环气泡下标）。
     计数不写死：paintAnav 从 AK 同一数据源取维度分，统一单位「分」，与右卡大数字逐一对应。 */
  var ANAV = [
    ['课程学习', 40, 5, 0, 0], ['证书技能', 40, 4, 1, 1], ['实践经历', 40, 2, 2, 2],
    ['绿色素养', 40, 3, 3, 3], ['资源使用', 40, 0, 4, 4], ['成长记录', 40, 1, 5, 7]
  ];
  /* 图标白/暗切换：只有 arch-nav1-on 是白色切图，其余是暗绿切图。
     缺的那一态用同一张切图做 mask + 目标色填充，几何与描边宽度零损伤。
     暗绿 = strokes[渐变绿 → 黑.5] 合成：#009A44→#004D22 / #1D7A5B→#0F3D2E */
  function aNavIcon(el, idx, on) {
    var white = idx === 0, src = (window.__D2D_ASSETS && window.__D2D_ASSETS[white ? 'arch-nav1-on' : 'arch-nav' + (idx + 1)]) ||
      (A + (white ? 'arch-nav1-on' : 'arch-nav' + (idx + 1)) + '.png');
    if (white === on) { img(white ? 'arch-nav1-on' : 'arch-nav' + (idx + 1), 12, 13, 18, 18, el); return; }
    mk('div', 'di d2d-anav-ic', 'left:12px;top:13px;width:18px;height:18px;' +
      '-webkit-mask-image:url("' + src + '");mask-image:url("' + src + '");' +
      (on ? 'background:#FFFFFF' : 'background-image:linear-gradient(90deg,#004D22,#0F3D2E)'), el);
  }
  function paintAnav(el, i, on, count) {
    el.innerHTML = '';
    el.className = 'd2d-anav' + (on ? ' on' : '');
    aNavIcon(el, ANAV[i][2], on);
    T(ANAV[i][0], { x: 39, y: 12, s: 14, lh: 19.6, w: on ? 900 : 400, c: on ? null : 'anav', col: on ? '#FFFFFF' : null }, el);
    var bw = ANAV[i][1], bh = on ? 15 : 17;
    var bd = box('', 188 - bw, on ? 14.5 : 13.5, bw, bh, el,
      'border-radius:' + (on ? 60 : 8) + 'px;background:' + (on ? 'rgba(255,253,246,.2)' : '#F5F3EA'));
    T(count || '', { x: 6, y: on ? 1 : 2, s: 11, lh: 13.2, w: 400, c: on ? 'abadgeon' : 'abadge', wd: bw - 12, al: 'right' }, bd);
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
  /* ---------- v17 统一维度卡（34:4069 / 4163 / 4253 / 4342 / 4431 / 4522 共用同一模板） ----------
     六卡全部走 Figma 自动布局：卡 column → head(pad18) + body(pad 0 18 18 / gap16)
     body = score(pad 8 20 / gap40) + ind(pad 0 10 / gap20) + AI(78)，卡间 gap16
     行高按稿面取整：18×1.3→23 / 12×1.4→17 / 12×1.2→14 / 11×1.4→15 / 12×1.6→19 / 12×1.5→18
     由此六卡高 317/317/319/321/319/319，列总高 1992（与稿面逐像素吻合）
     残留差异全是数据级：分数档 30/36 与 34/34、指标标题 14 与 16（gap 4 与 5）、
     卡4 排名行固定 19 顶对齐、卡1/2 指标左列 hug、卡2/3 金条纯色 —— 按 1:1 忠实保留 */
  var ATONE2 = { g: ['#E6EFE4', '#C8DCC6', '#005525'], y: ['#F6EEDA', '#E4D3A8', '#8C6200'] };
  function fx(css, par, cls) { return mk('div', cls || '', 'position:relative;display:flex;' + css, par); }
  function fimg(name, w, h, par, extra) {
    return img(name, 0, 0, w, h, par, '', 'position:relative;flex:0 0 auto;' + (extra || ''));
  }
  /* 指标 chip：INSIDE 描边参与 hug → 宽 1+10+文本+10+1，高 1+4+15+4+1=25
     宽度取稿面实测（该字体 CJK advance≈10.9，浏览器 hug 会漂 1px，故显式给值） */
  function aChipU(par, w, tone, txt) {
    var t = ATONE2[tone];
    var c = fx('flex:0 0 auto;align-items:center;width:' + w + 'px;height:25px;padding:0 10px;' +
      'border:1px solid ' + t[1] + ';border-radius:8px;background:' + t[0], par);
    T(txt, { flow: 1, s: 11, lh: 15, w: 400, col: t[2], fl: 'flex:0 0 auto' }, c);
    return c;
  }
  function aCardU(par, o) {
    var k = mk('div', 'bg-g99 sk-e5', 'position:relative;display:flex;flex-direction:column;width:400px;' +
      'border-radius:20px;overflow:hidden', par);
    /* 卡头 34:4145：pad18，内层 row gap12（标题组 gap4 + 权重胶囊），右上详情凹角绝对定位 x263 */
    var hd = fx('align-items:center;padding:18px', k);
    var hr = fx('flex:1 1 auto;min-width:0;align-items:center;gap:12px', hd);
    var tg = fx('flex:0 0 auto;align-items:center;gap:4px', hr);
    var ic = mk('div', '', 'position:relative;flex:0 0 auto;width:16px;height:16px', tg);
    box('', 6, 0, 4, 16, ic, 'border-radius:20px;' + (o.grad
      ? 'background-color:#FFB300;background-image:linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,.1))'
      : 'background:#EBA500'));
    T(o.title, { flow: 1, s: 18, lh: 23, w: 700, c: 'dk', fl: 'flex:0 0 auto' }, tg);
    var wc = fx('flex:0 0 auto;align-items:center;gap:2px;padding:4px 6px;border-radius:16px;background:#FAF4E6', hr);
    fimg('arch-weight10', 10, 10, wc);
    T('权重 ' + o.weight, { flow: 1, s: 10, lh: 13, w: 400, c: 'gold', al: 'center', fl: 'flex:0 0 auto' }, wc);
    var nt = mk('div', '', 'position:absolute;left:263px;top:0;display:flex;flex-direction:column;align-items:flex-end', hd);
    var nr = fx('align-items:flex-start', nt);
    fimg('arch-corner-a', 50, 20, nr);
    var det = fx('justify-content:center;align-items:center;gap:2px;padding:12px 24px;' +
      'border-radius:0 0 0 24px;background:#F5EED8;cursor:pointer', nr, 'd2d-adet');
    det.setAttribute('data-act', 'adet'); det.setAttribute('data-name', o.title);
    T('详情', { flow: 1, s: 13, lh: 17, w: 400, ls: .26, c: 'more', al: 'center', fl: 'flex:0 0 auto' }, det);
    fimg('arch-arrow11', 11, 11, det);
    fimg('arch-corner-b', 22, 22, nt);
    /* 卡体 34:4071 */
    var bd = fx('flex-direction:column;gap:16px;padding:0 18px 18px', k);
    /* 分数区 34:4072：左列 hug（大分数行 + 百分制得分），右列 fill 三行对比 */
    var sc = fx('align-items:center;gap:40px;padding:8px 20px;border-radius:16px', bd);
    var sl = fx('flex:0 0 auto;flex-direction:column;gap:10px;padding:0 40px 0 0', sc);
    var sn = fx('align-items:flex-end;gap:4px', sl);
    T(o.num, { flow: 1, s: o.ns, lh: o.nlh, w: 700, f: 's', col: '#0C1F1A', fl: 'flex:0 0 auto' }, sn);
    T('分', { flow: 1, s: 12, lh: 19, w: 400, col: '#93A198', fl: 'flex:0 0 auto' }, sn);
    T('百分制得分', { flow: 1, s: 12, lh: 14, w: 400, c: 'lab', wd: 60, fl: 'flex:0 0 auto' }, sl);
    var sr = fx('flex:1 1 auto;min-width:0;flex-direction:column;gap:8px', sc);
    o.rows.forEach(function (r) {
      var rw = fx('align-items:' + (r[4] ? 'flex-start;height:19px' : 'center') + ';gap:6px', sr);
      fimg(r[0], 16, 16, rw);
      T(r[1], { flow: 1, s: 12, lh: 17, w: 400, col: r[3], fl: 'flex:1 1 auto;min-width:0' }, rw);
      T(r[2], { flow: 1, s: 12, lh: 17, w: 700, col: r[3], al: 'right', fl: 'flex:0 0 auto' }, rw);
    });
    /* 指标区 34:4105：优势 / 待提升两列，标题 + chips */
    var ind = fx('align-items:center;gap:20px;padding:0 10px', bd);
    [[o.A, 'arch-stats14', '优势指标', o.hug], [o.B, 'arch-info14', '待提升指标', false]].forEach(function (c) {
      var col = fx('flex-direction:column;gap:8px;' + (c[3] ? 'flex:0 0 auto' : 'flex:1 1 0;min-width:0'), ind);
      var hg = fx('flex:0 0 auto;align-items:center;gap:' + o.hg + 'px;height:' + o.hh + 'px', col);
      fimg(c[1], 14, 14, hg);
      T(c[2], { flow: 1, s: 12, lh: 14, w: 400, c: 'lab', fl: 'flex:0 0 auto' }, hg);
      var cr = fx('align-items:stretch;gap:8px', col);
      c[0].forEach(function (ch) { aChipU(cr, ch[0], ch[1], ch[2]); });
    });
    /* 小鹭分析 50:6112：161° 绿→金渐变 + 135° 描边环 + 竖排绿帽（28×76，INSIDE 描边内缩 1） */
    var ai = mk('div', 'd2d-ai', 'position:relative;flex:0 0 auto;height:78px;border-radius:12px;' +
      '--fa:161deg;--sa:135deg;--fs:100%', bd);
    var cp = box('bg-status', 1, 1, 28, 76, ai);
    T('小\n鹭\n分\n析', { x: 8, y: 10, s: 12, lh: 14, w: 700, col: '#FAF5E7', wd: 12, al: 'center', k: 'pre' }, cp);
    T(o.ai, { x: 41, y: 21, s: 12, lh: 18, w: 400, c: 'abody', wd: 310, k: 'wrap' }, ai);
    return k;
  }

  /* ============================================================
     v25 · 岗位地图 1:1（Figma 58:9460）
     左卡：标题 + 四统计 + 地图（填充剩余高，拖拽平移 / 滚轮缩放）；
     右卡 360：岗位列表独立滚（自绘条 x348/y62）。地图区外滚轮只滚列表。
     ============================================================ */
  function cmScoreColor(v) { return v >= 100 ? '#EB3C21' : v >= 70 ? '#F57F18' : '#166349'; }
  function cmJobs() {
    var list = filteredJobs();
    var head = ['j1', 'j2', 'x2', 'j3', 'j5'];
    return list.slice().sort(function (a, b) {
      var ia = head.indexOf(a.id), ib = head.indexOf(b.id);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
    });
  }
  function cmCard(j) {
    var c = box('cm-job', 0, 0, 312, 0, null);
    var top = mk('div', 'cm-jtop', '', c);
    mk('i', 'cm-jbar', '', top);
    T(j.name, { x: 14, y: 1, s: 18, lh: 22, w: 700, c: 'dk', wd: 284, k: 'wrap' }, top);
    var meta = mk('div', 'cm-jmeta', '', c);
    [['cm-ic-company', '企业：' + j.company], ['cm-ic-pin', '地点：' + j.area],
     ['cm-ic-people', '规模：' + j.size]].forEach(function (r) {
      var row = mk('div', 'cm-jrow', '', meta);
      img(r[0], 0, 1.5, 14, 14, row);
      T(r[1], { x: 20, y: 0, s: 14, lh: 17, w: 400, col: '#667263', wd: 272, k: 'wrap' }, row);
    });
    var hr = mk('div', 'cm-jrow', '', meta);
    img('cm-ic-heat', 0, 1.5, 14, 14, hr);
    T('推荐度：', { x: 20, y: 0, s: 14, lh: 17, w: 400, col: '#667263' }, hr);
    var sc = score(j);
    T(String(sc), { x: 76, y: 0, s: 14, lh: 17, w: 700, f: 's', col: cmScoreColor(sc) }, hr);
    var foot = mk('div', 'cm-jfoot', '', c);
    var sal = mk('div', 'cm-jsal', '', foot);
    /* v34：薪酬行照稿 Frame306 水平 flex 居中 gap6（标签12/lh14 + 数值18/lh22 同轴居中），
       标签宽48+gap6 → 数值左缘恒 70，与稿逐位一致；原绝对定位 y3/y0 使标签偏高、间隙仅4。 */
    T('薪酬区间', { flow: 1, s: 12, lh: 14, w: 400, col: '#B19C84' }, sal);
    T(j.salary, { flow: 1, s: 18, lh: 22, w: 700, col: '#007B36' }, sal);
    var btn = box('cm-set', 0, 0, 85, 28, foot);
    btn.setAttribute('data-act', 'cmsetjob'); btn.setAttribute('data-id', j.id);
    img('cm-ic-target', 8, 6, 15, 15, btn);
    T('设为目标', { x: 25, y: 5, s: 13, lh: 15.6, w: 500, col: '#1C1B26' }, btn);
    c.setAttribute('data-act', 'cmjob'); c.setAttribute('data-id', j.id);
    return c;
  }
  /* ============================================================
     v26 · 三年路径页重构 1:1（Figma 58:7622）
     山峰攀登路线图 + 选主线/选支线页签 + 学期明细表重排。
     底图为稿面融合图（含主线光晕）；支线页签叠加侧峰光晕并切换表格重点列。
     ============================================================ */
  function tpSideFocus(i) {
    var out = [];
    SIDE_DIMS.forEach(function (d) {
      d.nodes.forEach(function (n) {
        if (n.win.indexOf(i + 1) >= 0 && out.length < 2) out.push(n.name);
      });
    });
    return out.join(' / ') || '自由探索：证书 / 竞赛 / 阅读 / 绿色实践';
  }
  /* ---------- v27 · 三年路径学习地图组件集（Figma 69:12633）三态 ----------
     gate 默认双山峰（主线地图/支线地图页签）→ main 主线（学期竖导航+三列）/ side 支线（五维×4 矩阵）。
     底图 path-{gate,main,side}.webp 为 imageRef 原图按稿面 transform 合成 @2x；叠层全 DOM。 */
  function pathHeader(mp, view) {
    var ttl = view === 'gate' ? job().name + '·学习地图' : view === 'main' ? '主线学习地图' : '支线学习地图';
    var t = T(ttl, { x: 470.5, y: 40, s: 30, lh: 36, w: 1000, col: '#FFFFFF', wd: 635, al: 'center', ls: view === 'gate' ? 2.4 : 3.6 }, mp);
    if (view !== 'gate') { t.className += ' tp-title'; t.setAttribute('data-act', 'ptback'); }
    var sub = mk('div', 'tp-sub', '', mp);
    mk('i', 'tp-subline l', '', sub);
    T(view === 'gate' ? '主线筑底 · 支线拓界' : view === 'main' ? '课程 · 素养 · 实践 三线并行' : '五维自由探索 · 推荐窗只是时机建议',
      { flow: 1, s: 14, lh: 20, w: 400, col: 'rgba(255,255,255,.9)' }, sub);
    mk('i', 'tp-subline r', '', sub);
    if (view !== 'gate') {
      var sw = box('tp-switch', 917.5, 41, 106, 36, mp);
      sw.setAttribute('data-act', 'ptgate'); sw.setAttribute('data-v', view === 'main' ? 'side' : 'main');
      T(view === 'main' ? '切换支线' : '切换主线', { flow: 1, s: 14, lh: 20, w: 500, col: '#FFFFFF' }, sw);
      img('tp-switch', 0, 0, 14, 14, sw);
    }
  }
  function buildPathGate(mp) {
    [[689, 196, '主线地图', 'main'], [1006, 291, '支线地图', 'side']].forEach(function (p) {
      var g = mk('div', 'tp-node', 'left:' + p[0] + 'px;top:' + p[1] + 'px', mp);
      mk('i', 'tp-dot', 'left:0.1px;top:26px', g);
      mk('i', 'tp-stem', 'left:3.6px;top:36px', g);
      var pill = box('tp-pill', 29.2, 0, 181, 61, g);
      pill.setAttribute('data-act', 'ptgate'); pill.setAttribute('data-v', p[3]);
      T(p[2], { x: 30, y: 16, s: 24, lh: 29, w: 900, col: '#009A44', ls: .72 }, pill);
      img('tp-arrow', 131, 20.5, 20, 20, pill);
    });
    /* v34：飞行 IP 形象落入默认山脉概览（右坡上空，照参考图位置） */
    img('ip-fly', 950, 498, 220, null, mp, 'tp-ipfly');
    mk('i', 'tp-glow-gate', '', mp);
    mk('i', 'tp-frost-bottom', '', mp);
  }
  var TP_CN = ['一', '二', '三', '四', '五', '六'];
  var TP_LV = ['认知', '了解', '掌握', '熟悉'];
  function buildPathMain(mp) {
    var outer = box('tp-learn', 40, 126, 1496, 614, mp);
    var nav = mk('div', 'tp-nav', '', outer);
    var tab = pt().tab || 0;
    for (var k = 0; k < 6; k++) {
      var i = 5 - k, s = SEMESTERS[i];
      var card = mk('div', 'tp-semcard' + (i === tab ? ' on' : ''), 'left:40px;top:' + (57 + k * 90) + 'px', nav);
      card.setAttribute('data-act', 'ptsem'); card.setAttribute('data-i', i);
      var lv = mk('div', 'tp-lv' + (i === tab ? ' on' : ''), '', card);
      T('L' + (i + 1) + '.', { flow: 1, s: 22, lh: 33, w: 700, col: '#FFFFFF', k: 'shu' }, lv);
      if (i === tab) {
        var det = mk('div', 'tp-semdet', '', card);
        T('第' + TP_CN[i] + '学期', { flow: 1, s: 16, lh: 22.4, w: 900, col: '#267348' }, det);
        T(s.title, { flow: 1, s: 12, lh: 14.4, w: 400, col: '#63746C' }, det);
      } else {
        T('第' + TP_CN[i] + '学期', { x: 79.3, y: 12.7, s: 18, lh: 25.2, w: 500, col: '#FFFFFF' }, card);
      }
    }
    var margin = box('tp-margin', 360, 0, 1136, 614, outer);
    var sem = SEMESTERS[tab], sid = sem.id;
    var cols = [
      { L: 'A', hue: 'g', t: '课程与教材', n: sem.courses.length + ' 课程 · ' + (PATH_BOOKS[sid] || []).length + ' 教材' },
      { L: 'B', hue: 'gold', t: '能力素养', n: PATH_CAPS[sid].length + ' 项' },
      { L: 'C', hue: 'g', t: '主线实践与竞赛', n: PATH_DUTY[sid].length + ' 项' }
    ];
    cols.forEach(function (c, ci) {
      var cc = mk('div', 'tp-col', '', margin);
      var hd = mk('div', 'tp-chead', '', cc);
      var bd = mk('div', 'tp-badge ' + c.hue, '', hd);
      T(c.L, { flow: 1, s: 12, lh: 19.2, w: 700, col: '#FFFFFF' }, bd);
      T(c.t, { flow: 1, s: 16, lh: 19.2, w: 900, f: 's', col: '#182820' }, hd);
      T(c.n, { flow: 1, s: 13, lh: 15.6, w: 400, col: '#ADA78B', fl: 'margin-left:auto' }, hd);
      var list = mk('div', 'tp-list', '', cc);
      if (ci === 0) {
        sem.courses.forEach(function (co, ki) {
          var it = mk('div', 'tp-item h65', '', list);
          var tx = mk('div', 'tp-itxt', '', it);
          T(co.name, { flow: 1, s: 14, lh: 16.8, w: 500, col: '#182820' }, tx);
          T('课程 · ' + co.credits + ' 学分 · ' + co.hours + ' 学时 · ' + co.cat, { flow: 1, s: 12, lh: 14.4, w: 400, col: '#66756C' }, tx);
          var ac = mk('div', 'tp-acts', '', it);
          var go = mk('button', 'tp-btn white', '', ac); go.textContent = '去学习';
          go.title = '跳转资源中心学习该课程';
          go.setAttribute('data-plearn-course', co.name);
        });
        (PATH_BOOKS[sid] || []).forEach(function (b) {
          var it = mk('div', 'tp-item h65', '', list);
          var tx = mk('div', 'tp-itxt', '', it);
          T(b.name, { flow: 1, s: 14, lh: 16.8, w: 500, col: '#182820' }, tx);
          T('教材 · ' + b.ed, { flow: 1, s: 12, lh: 14.4, w: 400, col: '#66756C' }, tx);
          var ac = mk('div', 'tp-acts', '', it);
          var go = mk('button', 'tp-btn white', '', ac); go.textContent = '去阅读';
          go.title = '跳转图书馆阅读该教材；教材为参考资源，不设完成确认';
          go.setAttribute('data-plearn-book', '1');
        });
      } else if (ci === 1) {
        PATH_CAPS[sid].forEach(function (cp, ki) {
          var it = mk('div', 'tp-item h77', '', list);
          var tx = mk('div', 'tp-itxt g6', '', it);
          T(cp.name, { flow: 1, s: 14, lh: 16.8, w: 500, col: '#182820' }, tx);
          T(cp.dim, { flow: 1, s: 12, lh: 14.4, w: 400, col: '#66756C' }, tx);
          var pg = mk('div', 'tp-prog', '', tx);
          pg.title = '当前掌握度 ' + TP_LV[cp.lv] + '（' + (cp.lv + 1) + '/4 档）；非考试成绩';
          mk('i', '', 'width:' + Math.round(cp.lv / 3 * 100) + '%', pg);
          var ac = mk('div', 'tp-acts', '', it);
          var chip = mk('span', 'tp-lvchip', '', ac);
          chip.textContent = TP_LV[cp.lv];
          chip.title = '当前掌握档位：' + TP_LV[cp.lv];
          var gb = mk('button', 'tp-btn white', '', ac); gb.textContent = '去提升';
          gb.title = '查看该素养的提升路径与资源';
          gb.setAttribute('data-act', 'ptcap'); gb.setAttribute('data-dsem', tab); gb.setAttribute('data-di', ki);
        });
      } else {
        PATH_DUTY[sid].forEach(function (d, ki) {
          var it = mk('div', 'tp-item h63', '', list);
          var tx = mk('div', 'tp-itxt g6', '', it);
          T(d.name, { flow: 1, s: 14, lh: 16.8, w: 500, col: '#182820' }, tx);
          T('截止 ' + d.due + ' · 证据 ' + d.ev, { flow: 1, s: 12, lh: 14.4, w: 400, col: '#66756C' }, tx);
          var ac = mk('div', 'tp-acts', '', it);
          var mb = mk('button', 'tp-btn white', '', ac); mb.textContent = '去实践';
          mb.title = '查看实践任务与证据要求';
          mb.setAttribute('data-act', 'ptduty'); mb.setAttribute('data-dsem', tab); mb.setAttribute('data-di', ki);
        });
      }
    });
  }
  var TP_SIDE_ORDER = { cert: ['c4', 'c1', 'c2', 'c3'], race: ['r1', 'r4', 'r2', 'r3'], explore: ['e1', 'e2', 'e3', 'e4'], green: ['g1', 'g2', 'g3', 'g4'], proof: ['p1', 'p2', 'p3', 'p4'] };
  /* v44：支线五维统一四字 + 限定语副标；动词按动作类型分化（仅课程/书籍类才用去学习）。
     视图层映射（data.js 待审解锁后可归并回数据层）。 */
  var TP_SIDE_NAME = { explore: ['岗位探索', '行业阅读'], green: ['绿色素养', '志愿实践'], proof: ['成果证据', '实习体验'] };
  var TP_SIDE_VERB = { c1: '去考取', c2: '去考取', c3: '去考取', c4: '去考取', r1: '去参赛', r2: '去参赛', r3: '去参赛', r4: '去参与', e1: '去阅读', e2: '去探索', e3: '去探索', e4: '去实践', g1: '去观察', g2: '去参与', g3: '去听讲', g4: '去实践', p1: '去实习', p2: '去体验', p3: '去记录', p4: '去实习' };
  var TP_SIDE_IC = { cert: 'tp-ic-cert', race: 'tp-ic-cup', explore: 'tp-ic-ring', green: 'tp-ic-graph', proof: 'tp-ic-flask' };
  function buildPathSide(mp) {
    var margin = box('tp-margin side', 120, 126, 1336, 614, mp);
    var hd = mk('div', 'tp-sidehead', '', margin);
    mk('i', 'tp-goldbar', '', hd);
    T('自由支线 · 全学期可选', { flow: 1, s: 20, lh: 24, w: 700, col: '#142620' }, hd);
    T('支线不属于任何学期：推荐窗只是时机建议，不是门槛', { flow: 1, s: 12, lh: 14.4, w: 400, col: '#516C6B', fl: 'margin-left:14px' }, hd);
    var inner = mk('div', 'tp-sidein', '', margin);
    var cur = SEMESTERS.findIndex(function (s) { return s.cur; }) + 1;
    SIDE_DIMS.forEach(function (d) {
      var col = mk('div', 'tp-scol', '', inner);
      var ch = mk('div', 'tp-shead', '', col);
      img(TP_SIDE_IC[d.id], 0, 0, 20, 20, ch);
      var nm = TP_SIDE_NAME[d.id] || [d.name, d.sub];
      T(nm[0], { flow: 1, s: 16, lh: 19.2, w: 700, col: '#182820' }, ch);
      if (nm[1]) T(nm[1], { flow: 1, s: 12, lh: 14.4, w: 400, col: '#637469', fl: 'margin-left:6px' }, ch);
      var lit = d.nodes.filter(function (n) { return pt().side[n.id]; }).length;
      T(lit + '/4', { flow: 1, s: 12, lh: 14.4, w: 400, col: lit ? '#009A44' : '#637469', fl: 'margin-left:auto' }, ch);
      var list = mk('div', 'tp-slist', '', col);
      TP_SIDE_ORDER[d.id].forEach(function (nid) {
        var n = d.nodes.find(function (x) { return x.id === nid; });
        var card = mk('div', 'tp-scard' + (pt().side[nid] ? ' lit' : ''), '', list);
        card.setAttribute('data-act', 'ptsidedrawer'); card.setAttribute('data-id', nid);
        T(n.name, { flow: 1, s: 15, lh: 18, w: 700, col: '#192920', wd: 200, k: 'wrap' }, card);
        var row = mk('div', 'tp-srow', '', card);
        if (n.win.indexOf(cur) >= 0) {
          var gd = mk('div', 'tp-good', '', row);
          img('tp-thumb', 0, 0, 14, 14, gd);
          T('本学期好时机', { flow: 1, s: 10, lh: 13, w: 500, col: '#FFFFFF' }, gd);
        }
        var go = mk('button', 'tp-sgo', '', row);
        T(n.verb || TP_SIDE_VERB[nid] || '去学习', { flow: 1, s: 13, lh: 18.2, w: 500, col: '#473309' }, go);
        go.title = n.desc || '';
        img('tp-arrow-s', 0, 0, 10, 10, go);
        go.setAttribute('data-plearn-node', nid);
      });
    });
  }
  /* ============================================================
     v45 · AI知识库 1:1（Figma 78:4941 / 内容 78:4946）
     坐标均为内容卡(1616×1196)相对值；搜索卡+知识图谱卡+个人文件头+三统计卡+文件表。
     ============================================================ */
  var KB_IC = { folder: 'kb-ic-folder', docx: 'kb-ic-doc', xlsx: 'kb-ic-xlsx', pdf: 'kb-ic-pdf', txt: 'kb-ic-txt', dbf: 'kb-ic-dbf', csv: 'kb-ic-csv' };
  var KB_ROWS = [
    { type: 'folder', name: '市场营销学', desc: '', st: 1, date: '2026-11-27 14:50:59', size: '521.9 MB' },
    { type: 'docx', name: '试卷模板_湖州职业技术学院_已填写.docx', desc: '该文档为湖州职业技术学院《市场营销学》课程的2026版期末考试试卷（A卷与B卷）及其配套参考答案、评分标准', st: 0, date: '2026-11-25 14:50:36', size: '131.8 KB' },
    { type: 'pdf', name: '市场营销学_期末复习提纲.pdf', desc: '整理自课堂笔记的期末复习提纲，覆盖4P理论、STP细分与消费者行为模型，含历年真题考点标注', st: 1, date: '2026-11-21 20:05:32', size: '541.8 KB' },
    { type: 'txt', name: '小组汇报_校园咖啡品牌策划_讲稿.txt', desc: '小组作业终稿讲稿：校园咖啡品牌定位、视觉识别与开业活动方案，含分工与排练备注', st: 1, date: '2026-11-18 16:42:48', size: '9.4 KB' },
    { type: 'xlsx', name: '章节题库_市场营销学.xlsx', desc: '该文档是一份市场营销学的考试题库，包含单选题、判断题和简答题三种题型，覆盖核心概念与营销环境分析', st: 1, date: '2026-11-11 12:02:29', size: '41.8 KB' },
    { type: 'docx', name: '教学大纲_市场营销学.docx', desc: '该文档为湖州职业技术学院《市场营销学》课程（2026版）的教学大纲，涵盖课程基本信息、学分学时与考核方式', st: 1, date: '2026-11-10 22:46:22', size: '38.2 KB' },
    { type: 'txt', name: '读书笔记_定位_里斯特劳特.txt', desc: '《定位》读书摘记与心智阶梯模型梳理，附三条可迁移到校园品牌策划的结论', st: 1, date: '2026-11-08 09:12:03', size: '12.6 KB' },
    { type: 'csv', name: '社团招新_报名名单.csv', desc: '社团招新报名导出名单：姓名/学院/意向岗位三列，待去重与面试排期', st: 0, date: '2026-11-06 21:33:40', size: '2.8 KB' },
    { type: 'docx', name: '命题说明书_教务处2026版.docx', desc: '该文档为湖州职业技术学院教务处印发的2026版课程期末考核命题说明书，规定各类课程期末命题规范', st: 1, date: '2026-11-05 10:20:11', size: '37.3 KB' },
    { type: 'dbf', name: '实训素材包_新能源电池拆解_索引.dbf', desc: '实训课素材索引库：拆解步骤图、安全规范与记录表模板的字段索引，按周次归档', st: 1, date: '2026-11-03 15:02:57', size: '86.4 KB' },
    { type: 'docx', name: '往年试卷_2025秋_期末A卷.docx', desc: '该文档为湖州职业技术学院《市场营销学》2025-2026学年第一学期期末试卷（A卷）及参考答案', st: 1, date: '2026-10-28 19:44:02', size: '39.8 KB' },
    { type: 'pdf', name: '证书扫描件_红十字急救员.pdf', desc: '红十字急救员培训合格证书扫描件，用于第二课堂学分认定与毕业核对', st: 1, date: '2026-10-22 08:30:15', size: '1.2 MB' },
    { type: 'docx', name: '往年试卷_2024秋_期末A卷.docx', desc: '该文档为湖州职业技术学院2024-2025学年第一学期《市场营销学》期末试卷（A卷）及参考答案', st: 1, date: '2026-10-15 14:11:48', size: '39.5 KB' },
    { type: 'xlsx', name: '第二课堂学分台账_2026秋.xlsx', desc: '个人第二课堂学分自助台账：志愿时长、讲座签到与竞赛获奖折算，待学院核对', st: 0, date: '2026-10-09 17:26:33', size: '22.4 KB' },
    { type: 'txt', name: '职业规划答辩_新能源质检方向_提纲.txt', desc: '职业规划课程答辩提纲：目标岗位质检员的能力差距分析与三年补齐路径', st: 1, date: '2026-09-28 20:02:09', size: '6.1 KB' },
    { type: 'txt', name: '实习日志_第12周.txt', desc: '岗位实习第12周日志：电池包下线检测跟岗记录，含三个关键动作与师傅点评', st: 1, date: '2026-09-21 18:40:52', size: '8.9 KB' },
    { type: 'dbf', name: '检验记录_样本数据.dbf', desc: '检验记录样本数据库：抽样批次/判定结果/复核人字段，用于毕业核对材料包', st: 1, date: '2026-09-14 11:05:27', size: '3.4 KB' },
    { type: 'docx', name: '简历_林知远_2026秋招.docx', desc: '秋招简历终稿：新能源质检方向，突出实训经历与证书，待投递前再核一遍联系方式', st: 0, date: '2026-09-08 09:55:14', size: '56.2 KB' },
    { type: 'pdf', name: '行业报告_动力电池2026.pdf', desc: '超星发现下载的动力电池行业年度报告，摘记了产能与回收政策两节供课堂讨论', st: 1, date: '2026-08-30 16:18:41', size: '12.7 MB' },
    { type: 'csv', name: '课程资料包_电工电子_成绩明细.csv', desc: '电工与电子技术课程成绩明细导出：平时/实验/期末三列加权，待核对', st: 1, date: '2026-08-22 10:02:36', size: '148.2 KB' },
    { type: 'docx', name: '认识实习总结_检测岗位.docx', desc: '认识实习总结：一天看懂质检岗位日常，记录三个关键动作与是否深走的判断', st: 1, date: '2026-08-15 19:22:58', size: '44.6 KB' },
    { type: 'xlsx', name: '体测成绩自助记录_2026.xlsx', desc: '体测各项目自助记录与达标线对照，缺数项标注待对接', st: 0, date: '2026-08-08 08:47:20', size: '15.3 KB' },
    { type: 'txt', name: '错题本_电工电子_第3章.txt', desc: '第3章错题归因：基尔霍夫定律符号约定混淆，附重做记录', st: 1, date: '2026-07-30 21:12:44', size: '6.8 KB' },
    { type: 'folder', name: '毕业设计_证据包', desc: '', st: 1, date: '2026-07-22 15:36:09', size: '322.5 MB' }
  ];
  function buildKb(S) {
    /* v78：活稿内容原点 y=87（顶栏带 87），旧 76 margin 落 88 致整页 1px 垂直偏移 */
    S.body.style.margin = '75px 24px 24px';
    var H = CAP ? 1254 : Math.max(1254, S.scr.clientHeight - 100);
    S.body.style.height = H + 'px';
    var card = box('kb-card', 0, 0, 1616, H, S.body);
    /* ---- 左上：自然语言搜索卡 ---- */
    var a1 = box('kb-search', 20, 20, 840, 226, card);
    figRads(a1, 840, 226);
    img('kb-mascot', 34, -7.4, 115, 140.2, a1);
    var kt = mk('div', 'kb-title', '', a1);
    kt.innerHTML = '用自然语言搜索 <span class="g">文件</span> 与 <span class="gr">灵感</span>';
    T('统一搜索文件与灵感，快速找到你积累的知识', { x: 179, y: 58, s: 15, lh: 18, w: 400, c: 'sub' }, a1);
    var sb = box('kb-sbar', 24, 96, 792, 60, a1);
    img('kb-ic-search', 22, 18, 24, 24, sb);
    var inp = mk('input', 'kb-input', '', sb);
    inp.type = 'text'; inp.placeholder = '搜索文件、灵感、主题、知识点、人物、日期等...';
    var send = box('kb-send', 738, 6, 48, 48, sb);
    send.setAttribute('data-act', 'kbsearch');
    img('kb-ic-send', 13, 13, 22, 22, send);
    T('试试这些：', { x: 32, y: 178.5, s: 14, lh: 17, w: 400, c: 'sub' }, a1);
    [['湖州职业技术学院试卷', 113, 162], ['市场营销学教学资料', 287, 149], ['人工智能研究报告', 448, 135]].forEach(function (c) {
      var ch = box('kb-chip', c[1], 172, c[2], 30, a1);
      ch.setAttribute('data-act', 'kbchip'); ch.setAttribute('data-q', c[0]);
      T(c[0], { x: 12, y: 5, s: 14, lh: 20, w: 400, col: '#494759' }, ch);
    });
    /* ---- 右上：文件知识图谱卡 ---- */
    var a2 = box('kb-graphcard', 876, 20, 720, 226, card);
    figRads(a2, 720, 226, GRAPH_RAD);
    T('文件知识图谱', { x: 30, y: 24, s: 20, lh: 26, w: 700, c: 'dk' }, a2);
    var ac = box('kb-arrowc', 159, 25, 24, 24, a2);
    img('kb-ic-arrow13', 6.5, 5.5, 13, 13, ac);
    T('发现文件之间的实体与关联', { x: 30, y: 60, s: 15, lh: 18, w: 400, c: 'sub' }, a2);
    T('107', { x: 30, y: 128, s: 28, lh: 34, w: 700, f: 's', col: '#0C1F1A' }, a2);
    T('个', { x: 88, y: 143, s: 12, lh: 19, w: 400, col: '#93A198' }, a2);
    T('文件实体数', { x: 30, y: 178, s: 15, lh: 18, w: 400, c: 'sub' }, a2);
    T('84', { x: 144, y: 128, s: 28, lh: 34, w: 700, f: 's', col: '#0C1F1A' }, a2);
    T('条', { x: 185, y: 143, s: 12, lh: 19, w: 400, col: '#93A198' }, a2);
    T('关系数', { x: 144, y: 178, s: 15, lh: 18, w: 400, c: 'sub' }, a2);
    /* 图谱插画分层：4 自转虚线圆环 + 装饰 + 文件夹下 + 文件icons + 文件夹上；hover 图标外移微放大 */
    var gfx = box('kb-gfx', 238, 0, 482, 226, a2);
    var rings = mk('svg', 'kb-rings', '', gfx);
    rings.setAttribute('width', 482); rings.setAttribute('height', 226); rings.setAttribute('viewBox', '0 0 482 226');
    var RINGS = [[312.2, 199.6, 314.2, 'rgba(255,243,184,.8)', '5 6', 60], [312.2, 199.6, 228, 'rgba(255,228,188,.6)', '5 5', 46], [312.25, 207.45, 170.95, '#FFDC8B', '4 4', 34], [312.25, 199.55, 99.45, '#FFD166', '3 4', 24]];
    RINGS.forEach(function (r, i) {
      var c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      c.setAttribute('cx', r[0]); c.setAttribute('cy', r[1]); c.setAttribute('r', r[2]);
      c.setAttribute('fill', 'none'); c.setAttribute('stroke', r[3]); c.setAttribute('stroke-width', 1); c.setAttribute('stroke-dasharray', r[4]);
      rings.appendChild(c);
    });
    img('kb-g-decor', 43.5, 7.5, 345, 222.2, gfx);
    img('kb-g-foldbot', 201.6, 99.5, 227.2, 184.4, gfx);
    var GIC = [[176.2, 62.3, 42], [269.5, 134.3, 53.8], [282.3, 192.9, 62.3], [362.8, 192.9, 62.3], [302.4, 17.1, 44], [213.2, 134.6, 54.5], [239, 192.9, 54.5], [409.2, 64.7, 32], [336.9, 199.2, 43.4], [349.6, 99.1, 44.1], [72.2, 137.7, 37.1], [308.9, 160.9, 50.7], [145.4, 192.1, 40.1], [268.1, 77.2, 62.4], [350.2, 151, 62.4]];
    GIC.forEach(function (g, i) {
      var cx = g[0] + g[2] / 2, cy = g[1] + g[2] / 2;
      var dx = cx - 312, dy = cy - 200, L = Math.sqrt(dx * dx + dy * dy) || 1;
      var im = img('kb-g-i' + (i + 1), g[0], g[1], g[2], g[2], gfx, 'kb-gicon');
      im.style.setProperty('--ox', (dx / L * 6).toFixed(1) + 'px');
      im.style.setProperty('--oy', (dy / L * 6).toFixed(1) + 'px');
    });
    img('kb-g-foldtop', 197.6, 126.2, 232.4, 157.6, gfx);
    a2.setAttribute('data-act', 'kbgraph');
    /* ---- 个人文件头 ---- */
    img('kb-sec-icon', 20, 284, 20, 20, card);
    T('个人文件', { x: 48, y: 279.5, s: 22, lh: 26.4, w: 900, f: 's', c: 'dk' }, card);
    var pills = [['个人云盘', 164, 88, 1], ['对话上传', 264, 88, 0], ['对话 AI 生成', 364, 108, 0], ['灵感', 484, 60, 0]];
    pills.forEach(function (p, pi) {
      /* v78：稿面选中项 h33@277.5、未选中 h34@277 */
      var pl = box('kb-pill' + (p[3] ? ' on' : ''), p[1], p[3] ? 277.5 : 277, p[2], p[3] ? 33 : 34, card);
      pl.setAttribute('data-act', 'kbpill'); pl.setAttribute('data-i', pi);
      T(p[0], { x: 16, y: 8, s: 14, lh: 18, w: p[3] ? 700 : 400, col: p[3] ? '#FFFFFF' : '#494759' }, pl);
    });
    /* v78：稿面 I84:5491;19:2690 装饰线 fill visible=false → 不装配 */
    var up = box('kb-btn-green', 1211, 276, 110, 36, card);
    up.setAttribute('data-act', 'kbupload');
    img('kb-ic-upload', 18, 11.3, 12, 12.7, up);
    T('上传文件', { x: 38, y: 8, s: 14, lh: 20, w: 500, col: '#FFFFFF' }, up);
    var nf = box('kb-btn-white', 1337, 276, 123, 36, card);
    nf.setAttribute('data-act', 'kbnew');
    img('kb-ic-newfolder', 17.3, 12, 13.3, 12, nf);
    /* v78：稿面文字 fills=绿渐变 op1 + 黑 op.7(visible:false) → 纯绿 #009A44，非深色 */
    T('新建文件夹', { x: 38, y: 8, s: 14, lh: 20, w: 500, col: '#009A44' }, nf);
    var vt = box('kb-vtoggle', 1480, 276, 68, 36, card);
    var v1 = box('kb-vcell on', 3, 3, 30, 30, vt);
    v1.setAttribute('data-act', 'kbview'); v1.setAttribute('data-v', 'list');
    /* v78：切图为 16×16 实例盒 @2x，须按实例盒装配（旧按 12×12 矢量盒二次缩小致图标偏小） */
    img('kb-ic-list', 7, 7, 16, 16, v1);
    var v2 = box('kb-vcell', 35, 3, 30, 30, vt);
    v2.setAttribute('data-act', 'kbview'); v2.setAttribute('data-v', 'grid');
    img('kb-ic-grid', 7, 7, 16, 16, v2);
    var ft = box('kb-filter', 1560, 276, 36, 36, card);
    ft.setAttribute('data-act', 'kbfilter');
    img('kb-ic-filter', 10, 10, 16, 16, ft);
    /* ---- 三统计卡 ---- */
    var stats = [
      ['kb-ill-folder', '全部文件', '较上周 ↑10%', '37', 20],
      ['kb-ill-ai', 'AI已理解', '较上周 ↑5%', '27', 552],
      ['kb-ill-wait', '待解析', '较上周 -', '10', 1084]
    ];
    stats.forEach(function (st, i) {
      var sc = box('kb-stat', st[4], 342, 512, 128, card);
      img(st[0], 36, 24, 80, 80, sc);
      T(st[1], { x: 152, y: 32.5, s: 20, lh: 24, w: 700, c: 'dk' }, sc);
      T(st[2], { x: i === 2 ? 228 : (i === 1 ? 248 : 247), y: 34.5, s: 14, lh: 20, w: 400, col: '#166349' }, sc);
      /* v78：三统计数字接 UI Kit Count-Up（MO 档打标记，enterMotion 登记；静帧=纯文本终值） */
      var vn = T(st[3], { x: 152, y: 64.5, s: 24, lh: 31, w: 700, f: 's', col: '#0C1F1A', ls: 1 }, sc);
      if (MO) { vn.setAttribute('data-odo', st[3]); vn.setAttribute('data-si', i); }
      T('个', { x: 190, y: 74.5, s: 13, lh: 20.8, w: 400, col: '#93A198' }, sc);
      if (i === 2) {
        var vb = box('kb-btn-soft', 379, 45.5, 97, 37, sc);
        T('去查看', { x: 16, y: 8, s: 15, lh: 21, w: 500, col: '#009A44' }, vb);
        img('kb-ic-arrow16', 65, 10.5, 16, 16, vb);
      }
    });
    /* ---- 文件表 ---- */
    var tb = box('kb-table', 20, 490, 1576, 694, card);
    var th = box('kb-thead', 0, 0, 1576, 54, tb);
    mk('i', 'kb-check', 'left:27px;top:19px', th);
    [['名称', 90], ['状态', 696], ['修改日期', 856], ['文件大小', 1096], ['种类', 1206], ['操作', 1316]].forEach(function (h) {
      T(h[0], { x: h[1], y: 17.5, s: 16, lh: 19, w: 400, col: '#664800' }, th);
    });
    function addRow(r, i) {
      var y = 54 + i * 64;
      var row = box('kb-row' + (i % 2 ? ' zebra' : ''), 0, y, 1576, 64, tb);
      mk('i', 'kb-check', 'left:27px;top:24px', row);
      img(KB_IC[r.type] || 'kb-ic-doc', 86, 17, 30, 30, row);
      if (!r.desc) {
        T(r.name, { x: 128, y: 22, s: 14, lh: 20, w: 500, c: 'dk' }, row);
      } else {
        T(r.name, { x: 128, y: 12, s: 14, lh: 20, w: 500, c: 'dk', wd: 552, clip: 1 }, row);
        T(r.desc, { x: 128, y: 36, s: 12, lh: 16, w: 400, c: 'sub', wd: 552, clip: 1 }, row);
      }
      if (r.st) {
        var chip = box('kb-stchip', 716, 19, 85, 26, row);
        img('kb-ic-check', 6, 5, 16, 16, chip);
        T('AI已理解', { x: 28, y: 4, s: 13, lh: 18, w: 400, c: 'dk' }, chip);
      } else {
        T('-', { x: 716, y: 22, s: 14, lh: 20, w: 400, col: '#4A5565' }, row);
      }
      T(r.date, { x: 876, y: 23.5, s: 14, lh: 17, w: 400, c: 'sub' }, row);
      T(r.size, { x: 1116, y: 23.5, s: 14, lh: 17, w: 400, c: 'sub' }, row);
      T(r.type === 'folder' ? '-' : r.type, { x: 1226, y: 23.5, s: 14, lh: 17, w: 400, c: 'sub' }, row);
      var ask = T('问文件', { x: 1336, y: 22, s: 14, lh: 20, w: 500, col: '#009A44' }, row);
      ask.className += ' kb-act'; ask.setAttribute('data-act', 'kbask'); ask.setAttribute('data-i', KB_ROWS.indexOf(r));
      var fill = T('模板填充', { x: 1408, y: 22, s: 14, lh: 20, w: 500, col: '#009A44' }, row);
      fill.className += ' kb-act'; fill.setAttribute('data-act', 'kbfill'); fill.setAttribute('data-i', KB_ROWS.indexOf(r));
      return row;
    }
    /* ---- 页码组件（91:5088）：上一页/页码/下一页 + 跳转 + 每页数量 ---- */
    var kbPage = 1, kbPer = 10, kbQuery = '';
    var pg = box('kb-pg', 20, 1204, 1576, 30, card);
    function kbList() { return KB_ROWS.filter(function (r) { return !kbQuery || (r.name + r.desc).indexOf(kbQuery) >= 0; }); }
    function renderTable() {
      var list = kbList();
      var pages = Math.max(1, Math.ceil(list.length / kbPer));
      if (kbPage > pages) kbPage = pages;
      [].forEach.call(tb.querySelectorAll('.kb-row'), function (e) { e.remove(); });
      var slice = list.slice((kbPage - 1) * kbPer, kbPage * kbPer);
      if (!slice.length) {
        var em = box('kb-row', 0, 54, 1576, 64, tb);
        T('未找到匹配「' + kbQuery + '」的文件', { x: 128, y: 22, s: 14, lh: 20, w: 400, col: '#7F7E8C' }, em);
      } else slice.forEach(function (r, i) { addRow(r, i); });
      pg.innerHTML = '';
      var win = [];
      for (var p = 1; p <= pages; p++) win.push(p);
      if (pages > 5) { win = []; var s0 = Math.max(1, Math.min(kbPage - 2, pages - 4)); for (var q = s0; q < s0 + 5; q++) win.push(q); }
      /* 右对齐自适应：页码组右缘钉 1302，与跳转组(1332)间隔 30，跳转右缘 1456 与每页数量(1486)间隔 30 */
      var numsW = 127 + 43 * win.length;
      var nums = box('kb-pgnums', 1302 - numsW, 0, numsW, 30, pg);
      var prev = box('kb-pgbtn' + (kbPage <= 1 ? ' dis' : ''), 0, 0, 64, 30, nums);
      prev.setAttribute('data-act', 'kbprev'); T('上一页', { x: 14, y: 6.5, s: 12, lh: 17, w: 400, col: kbPage <= 1 ? '#ACB4BF' : '#131B26' }, prev);
      var x = 63;
      win.forEach(function (p) {
        var b = box('kb-pgbtn' + (p === kbPage ? ' on' : ''), x, 0, 44, 30, nums);
        b.setAttribute('data-act', 'kbpage'); b.setAttribute('data-p', p);
        T(String(p), { x: 0, y: 6.5, s: 12, lh: 17, w: 400, col: p === kbPage ? '#FFFFFF' : '#131B26', wd: 44, al: 'center' }, b);
        x += 43;
      });
      var next = box('kb-pgbtn' + (kbPage >= pages ? ' dis' : ''), x, 0, 64, 30, nums);
      next.setAttribute('data-act', 'kbnext'); T('下一页', { x: 14, y: 6.5, s: 12, lh: 17, w: 400, col: kbPage >= pages ? '#ACB4BF' : '#131B26' }, next);
      var jump = box('kb-pgbtn', 1332, 0, 72, 30, pg);
      T('第', { x: 8, y: 6.5, s: 12, lh: 17, w: 400, col: '#ACB4BF' }, jump);
      var ji = mk('input', 'kb-jump', '', jump); ji.type = 'text'; ji.value = String(kbPage);
      T('页', { x: 52, y: 6.5, s: 12, lh: 17, w: 400, col: '#ACB4BF' }, jump);
      var jb = box('kb-pgbtn', 1403, 0, 52, 30, pg);
      jb.setAttribute('data-act', 'kbjump'); T('跳转', { x: 14, y: 6.5, s: 12, lh: 17, w: 400, col: '#ACB4BF' }, jb);
      var per = box('kb-pgbtn kb-per', 1486, 0, 90, 30, pg);
      per.setAttribute('data-act', 'kbper'); T(kbPer + ' 条/页', { x: 14, y: 6.5, s: 12, lh: 17, w: 400, col: '#131B26' }, per);
      img('kb-ic-arrowdn', 67.5, 11, 8, 4.6, per);
    }
    renderTable();
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { kbQuery = inp.value.trim(); kbPage = 1; renderTable(); } });
    S.act = function (a, t) {
      if (a === 'kbsearch') { kbQuery = inp.value.trim(); kbPage = 1; renderTable(); toast(kbQuery ? '已检索：' + kbQuery : '请输入检索词', 'info'); return true; }
      if (a === 'kbchip') { inp.value = t.getAttribute('data-q'); kbQuery = inp.value; kbPage = 1; renderTable(); inp.focus(); return true; }
      if (a === 'kbprev') { if (kbPage > 1) { kbPage--; renderTable(); } return true; }
      if (a === 'kbnext') { var ps = Math.max(1, Math.ceil(kbList().length / kbPer)); if (kbPage < ps) { kbPage++; renderTable(); } return true; }
      if (a === 'kbpage') { kbPage = +t.getAttribute('data-p'); renderTable(); return true; }
      if (a === 'kbjump') { var v = parseInt(pg.querySelector('.kb-jump').value, 10); var ps2 = Math.max(1, Math.ceil(kbList().length / kbPer)); if (v >= 1 && v <= ps2) { kbPage = v; renderTable(); } else toast('页码超出范围（1-' + ps2 + '）', 'info'); return true; }
      if (a === 'kbper') { kbPer = kbPer === 10 ? 20 : (kbPer === 20 ? 50 : 10); kbPage = 1; renderTable(); return true; }
      if (a === 'kbgraph') { toast('文件知识图谱（演示）', 'spark'); return true; }
      if (a === 'kbpill') {
        [].forEach.call(card.querySelectorAll('.kb-pill'), function (e) {
          var on = e === t;
          e.classList.toggle('on', on);
          var ti = e.querySelector('.dt i'); if (ti) ti.style.color = on ? '#FFFFFF' : '#494759';
          var td = e.querySelector('.dt'); if (td) td.style.fontWeight = on ? 700 : 400;
        });
        toast('已切换来源：' + t.textContent, 'info'); return true;
      }
      if (a === 'kbupload') { toast('上传文件（演示）', 'info'); return true; }
      if (a === 'kbnew') { toast('新建文件夹（演示）', 'info'); return true; }
      if (a === 'kbview') {
        [].forEach.call(card.querySelectorAll('.kb-vcell'), function (e) { e.classList.remove('on'); });
        t.classList.add('on'); toast(t.getAttribute('data-v') === 'grid' ? '宫格视图（演示）' : '列表视图', 'info'); return true;
      }
      if (a === 'kbfilter') { toast('筛选文件类型（演示）', 'info'); return true; }
      if (a === 'kbask') { toast('问文件：' + KB_ROWS[+t.getAttribute('data-i')].name + '（演示）', 'spark'); return true; }
      if (a === 'kbfill') { toast('模板填充（演示）', 'info'); return true; }
      return false;
    };
    if (CAP) setH(1369);
  }

  function buildPathD2D(S) {
    S.body.style.margin = '76px 24px 24px';
    /* v42：视图级局部切换（ptViewSync）不清 cssText，须在此复位高度/resize 钩子，避免概览态残留约束主线/支线 */
    S.body.style.height = ''; S.onH = null;
    var view = st().ptView || 'gate';
    var gate = view === 'gate';
    var wrap = mk('div', 'tp-wrap', '', S.body);
    /* ---- 地图卡（组件集三态）---- */
    /* v42：概览态地图卡撑满可视高、整页零滚动（不装学期明细卡，杜绝可下滑错觉）；主线/支线保留自然高 + 明细卡 */
    var availH = gate ? (CAP ? 820 : Math.max(560, S.scr.clientHeight - 100)) : 820;
    var mc = box('tp-card', 0, 0, 1616, availH, wrap);
    var mp = box('tp-map', 20, 20, 1576, 780, mc);
    img('path-' + view, 0, 0, 1576, 780, mp, 'tp-art');
    if (view === 'side') mk('i', 'tp-blue', '', mp);
    pathHeader(mp, view);
    if (gate) buildPathGate(mp);
    else if (view === 'main') buildPathMain(mp);
    else buildPathSide(mp);
    if (gate) {
      mc.style.overflow = 'hidden';
      S.body.style.height = availH + 'px';
      /* 地图等比缩放居中：k 取「高向铺满」与「宽向留 20 内边距」的较小值，
         横纵余量均分 → 左右/上下恒有 ≥20 间距（v47 修线上贴边裁切观感）；resize 经 S.onH 重算 */
      var gateFit = function () {
        var ah = CAP ? 820 : Math.max(560, S.scr.clientHeight - 100);
        availH = ah; mc.style.height = ah + 'px'; S.body.style.height = ah + 'px';
        var k = Math.min((ah - 40) / 780, (1616 - 40) / 1576);
        var tx = (1576 - 1576 * k) / 2, ty = (ah - 40 - 780 * k) / 2;
        mp.style.transformOrigin = '0 0';
        mp.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + k + ')';
        if (SH && SH.bar) SH.bar.sync();
      };
      gateFit(); S.onH = gateFit;
    } else {
    /* ---- 学期明细卡（主线/支线常驻；选主线/支线只影响地图区）---- */
    var tc = box('tp-card tp-card2', 0, 0, 1616, 505, wrap);
    var hd = mk('div', 'tp-head', '', tc);
    img('section-icon', 0, 2, 20, 20, hd);
    T('学期明细', { x: 28, y: 0, s: 20, lh: 24, w: 900, f: 's', c: 'dk' }, hd);
    mk('i', 'tp-rule', '', hd);
    var more = box('tp-more', 0, 0, 234, 24, hd);
    T('本学期重点按「' + jp().route + '」给出', { flow: 1, s: 13, lh: 16, w: 400, c: 'moregold' }, more);
    var tb = box('tp-table', 0, 0, 1568, 417, tc);
    var COLX = [0, 103, 492, 713, 1233, 1383], COLW = [103, 389, 221, 520, 150, 185];
    var hr = mk('div', 'tp-hrow', '', tb);
    ['学期', '主题', '课程 / 学分', '本学期重点', '状态', '操作'].forEach(function (h, i) {
      var c = mk('div', 'tp-hcell', 'left:' + COLX[i] + 'px;width:' + COLW[i] + 'px', hr);
      T(h, { x: 20, y: 16, s: 16, lh: 19, w: 400, col: '#664800' }, c);
      if (i === 4) img('arch-info14', 52, 18, 14, 14, c);
    });
    PATH_ROWS.forEach(function (r, i) {
      var row = mk('div', 'tp-row', 'top:' + (51 + i * 61) + 'px', tb);
      var c0 = mk('div', 'tp-cell', 'left:0px;width:103px', row);
      mk('i', 'tp-sem' + (r.st === '在修' ? ' on' : ''), 'left:20px;top:19px', c0);
      T(String(i + 1), { x: 20, y: 22, s: 12, lh: 16, w: 700, col: r.st === '在修' ? '#FFFFFF' : '#7D8F80', wd: 22, al: 'center' }, c0);
      var c1 = mk('div', 'tp-cell', 'left:103px;width:389px', row);
      T(r.t, { x: 20, y: 10, s: 16, lh: 19, w: 500, col: '#1D2C24', wd: 349, k: 'wrap' }, c1);
      T(r.sub, { x: 20, y: 33, s: 14, lh: 17, w: 400, col: '#758379', wd: 349, k: 'wrap' }, c1);
      var c2 = mk('div', 'tp-cell', 'left:492px;width:221px', row);
      T(r.cr, { x: 20, y: 21, s: 15, lh: 18, w: 400, col: '#3D5245' }, c2);
      var c3 = mk('div', 'tp-cell', 'left:713px;width:520px', row);
      T(r.focus, { x: 20, y: 21, s: 15, lh: 18, w: 400, col: '#3D5245', wd: 480, k: 'wrap' }, c3);
      var c4 = mk('div', 'tp-cell', 'left:1233px;width:150px', row);
      var chip = box('tp-st chip-' + (r.st === '在修' ? 'g' : r.st === '岔口' ? 'gold' : 'mist'), 20, 19, 0, 22, c4);
      T(r.st, { flow: 1, s: 11, lh: 14, w: 400 }, chip);
      var c5 = mk('div', 'tp-cell', 'left:1383px;width:185px', row);
      var btn = box('tp-detail', 20, 17, 67, 27, c5);
      btn.setAttribute('data-act', 'ptdetail'); btn.setAttribute('data-sem', i + 1);
      img('tp-eye', 12, 6, 15, 15, btn);
      T('详情', { x: 31, y: 5, s: 12, lh: 17, w: 600, col: '#3A4A42' }, btn);
    });
    }
    S.act = function (a, t) {
      if (a === 'ptgate' || a === 'ptback') {
        var nv = a === 'ptgate' ? t.getAttribute('data-v') : 'gate';
        if (st().ptView === nv) return true;
        st().ptView = nv; save();
        if (nv === 'main') { pt().tab = 0; save(); }
        var oldArt = document.querySelector('.tp-art');
        if (MO && oldArt) {
          moOne(oldArt, [{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(1.12)', opacity: 0 }], { duration: 190, easing: 'ease-in' });
          setTimeout(function () { ptViewSync(); }, 180);
        } else ptViewSync();
        return true;
      }
      if (a === 'ptsem') { pt().tab = +t.getAttribute('data-i'); save(); ptSemSync(); return true; }
      if (a === 'ptsidedrawer') { p2NodeDrawer(t.getAttribute('data-id')); return true; }
      if (a === 'ptduty') {
        var dd = PATH_DUTY[SEMESTERS[+t.getAttribute('data-dsem')].id][+t.getAttribute('data-di')];
        openDrawer({ icon: 'target', tone: '', title: dd.name, sub: '主线实践 · 截止 ' + dd.due,
          body: '<p class="jd-duty">证据要求：' + dd.ev + '。完成后在成长档案留存证据链；认定以学院口径为准。</p>',
          foot: '<button class="btn btn-o" data-dclose>关闭</button>' });
        return true;
      }
      if (a === 'ptcap') {
        var cp = PATH_CAPS[SEMESTERS[+t.getAttribute('data-dsem')].id][+t.getAttribute('data-di')];
        openDrawer({ icon: 'spark', tone: '', title: cp.name, sub: '能力素养 · ' + cp.dim,
          body: '<p class="jd-duty">当前掌握度：' + TP_LV[cp.lv] + '（' + (cp.lv + 1) + '/4 档）。提升路径：配套课程学习 → 实训/竞赛应用 → 成果证据沉淀；非考试成绩认定。</p>',
          foot: '<button class="btn btn-o" data-dclose>关闭</button>' });
        return true;
      }
      if (a === 'ptlv') { toast('当前档：' + t.getAttribute('data-lv') + ' · 打卡可自评升档', 'info'); return true; }
      if (a === 'ptdetail') { semDetail(+t.getAttribute('data-sem')); return true; }
      return false;
    };
    if (CAP) setH(gate ? 920 : 1465);   /* v42：概览态仅地图卡（920）；主线/支线含明细卡（1465） */
  }

  /* v35：三年路径页内局部切换 —— 保留壳/滚动/地图底图，不整页重建。
     ptSemSync 只换学期三列；ptViewSync 只换地图卡+明细卡（视图级）。 */
  function ptPruneIdle() {
    moIdle = moIdle.filter(function (a) {
      var t = a.effect && a.effect.target;
      if (t && !t.isConnected) { try { a.cancel(); } catch (e) {} return false; }
      return true;
    });
  }
  function ptSemSync() {
    if (!SH) return;
    var mp = SH.body.querySelector('.tp-map'); if (!mp) return;
    ptPruneIdle();
    var old = mp.querySelector('.tp-learn'); if (old) old.remove();
    buildPathMain(mp);
    if (MO) {
      var lv = mp.querySelector('.tp-lv.on'); if (lv) moPulse(lv, [1, .85, 1], 3000, 0);
      [].forEach.call(mp.querySelectorAll('.tp-col'), function (el, i) { moEnter(el, [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], 420, i * 70); });
    }
    if (SH.bar) SH.bar.sync();
  }
  function ptViewSync() {
    if (!SH) return;
    var st0 = SH.scr.scrollTop;
    moClean(true);
    var w = SH.body.querySelector('.tp-wrap'); if (w) w.remove();
    buildPathD2D(SH);
    if (MO) { var mp = SH.body.querySelector('.tp-map'); if (mp) pathMotion(mp, st().ptView || 'gate'); }
    SH.scr.scrollTop = st0;
    if (SH.bar) SH.bar.sync();
  }

  /* ============================================================
     v53 · 岗位探索三档：岗位地图(map) / 发展路径(dev) / 岗位漫游(roam)
     设计稿 118:3485(dev) / 118:6519(roam)；坐标相对内容卡。
     ============================================================ */
  var DEV_STAGES = [
    { n: '01', t: '入职起步（持续时间：0—1 年）', job: '来料 / 过程检验员', sal: '5—6.5K',
      ab: ['照检验单核对尺寸与电性能', '量具读数与记录规范', '不合格品标识与上报', '5S 与安全规程'],
      co: ['电工与电子技术', '机械基础', '传感器与检测技术'], ce: ['低压电工操作证', '质量检验员岗位培训'] },
    { n: '02', t: '骨干成长（1—3 年）', job: '电池质量检验骨干', sal: '6.5—8K',
      ab: ['电芯电性能与外观全项检验', '批次追溯与根因分析', '独立编写检验记录方案', '带教新人'],
      co: ['动力电池检测技术', '动力电池系统诊断与维修', '岗位综合实践'], ce: ['新能源汽车维修工（高级）'] },
    { n: '04', t: '专家 / 主管（5 年+）', job: '质量专家 / 质量主管', sal: '10—15K',
      ab: ['工厂级质量体系搭建', '重大质量问题决策', '客户审核应对'],
      co: ['毕业实习', '毕业设计'], ce: ['高级质量工程师', '质量经理（行业参考）'] }
  ];
  var DEV_BRANCH = [
    { t: '方向一：技术深耕', job: '电池质量工程师', sal: '5.5—7K', chips: ['质量体系与过程审核', '供应商质量管理'] },
    { t: '方向二：管理转身', job: '检验班组长', sal: '8—10K', chips: ['班组排班与人员培养', '质量月报与改善推进'] }
  ];
  var DEV_MODULES = [
    { t: '电池安全', d: '电池安全边界与检测验证，对应质量检验与试制试验方向。', co: [['动力电池安全技术', 2], ['动力电池检测技术', 3]], jb: ['汽车零部件质量检验员', '试制试验技术员'] },
    { t: '续航里程', d: '轻量化车身与电池管理，对应装调与测试方向。', co: [['车身集成化与轻量化技术', 2], ['动力电池管理技术', 3]], jb: ['汽车零部件装调员', '试制试验技术员'] },
    { t: '梯次利用', d: '电池全生命周期与再制造，对应检验与售后服务方向。', co: [['储能电池梯次利用技术', 2], ['新能源汽车再制造技术', 3]], jb: ['汽车零部件质量检验员', '售后服务顾问'] },
    { t: '智能制造', d: '工业网络与智能产线装调，对应装调与试制方向。', co: [['工业网络与组态技术', 2], ['智能产线安装与调试', 3]], jb: ['汽车零部件装调员', '试制试验技术员'] }
  ];
  /* v70：岗位库扩至 13 卡，企业/产业带取湖州真实产业（天能/超威·启智储能/吉利长兴/旺能环保/国网浙江电动汽车，
     来源：发改委湖州新能源汽车产业报道、长兴新能源小镇报道、超威启智储能项目公告）；
     v77：第三筛选改「经验要求」rmexp（稿面槽位图层名 Experience，原「岗位薪资」文案系占位复制，经用户确认修正），
     每卡补 exp 字段（不限经验/应届可投/1年以内/1—3年）并接真实筛选，经验桶与薪资/地区正交 */
  var ROAM_JOBS = [
    { t: '自动化', co: '天能集团', cat: '设备运维', sub: '通信/电子 · 硬件开发 · 硬件开发', chips: ['通信/电子', '硬件开发'], req: 95, city: '湖州', sal: '5—8K', exp: '1—3年', lake: 1, cross: 1,
      d: '自动化是专门从事硬件生产流程优化和智能化改造的专业人员。该职位的核心目标是通过设计、实施和维护自动化系统，提升硬件制造效率和质量。在日常工作中，需要进行自动化设备选型、PLC编程调试、生产线效能评估及持续优化等工作。' },
    { t: 'SMT设备工程师', co: '长兴新能源小镇', cat: '设备运维', sub: '生产制造 · 工程/机械 · 工程/机械', chips: ['生产制造', '半导体/芯片'], req: 83, city: '湖州', sal: '8—12K', exp: '1—3年', lake: 1, cross: 1, bs: 0,
      d: 'SMT设备工程师是专门从事表面贴装技术设备维护与优化的专业人员。该职位的核心目标是通过确保设备高效稳定运行，保障半导体芯片生产的良率与效率。在日常工作中，需要进行设备日常维护、故障诊断排除、工艺参数优化以及新设备导入调试等工作。' },
    { t: '储能电气工程师', co: '浙江启智储能', cat: '研发辅助', sub: '能源/环保/化工 · 能源 · 能源', chips: ['能源/环保/化工', '能源'], req: 79, city: '湖州', sal: '8—12K', exp: '1年以内', lake: 1, cross: 0, bs: 1,
      d: '储能电气工程师是专门从事储能系统电气设计与优化的专业人员。该职位的核心目标是通过设计高效可靠的电气系统，提升储能设备的性能与安全性。在日常工作中，需要进行电气方案设计、设备选型调试、系统故障分析及能效优化等工作。' },
    { t: '电气自动化工程师', co: '浙江旺能环保', cat: '设备运维', sub: '生产制造 · 工程/机械 · 工程/机械', chips: ['生产制造', '工程/机械'], req: 91, city: '湖州', sal: '8—12K', exp: '1—3年', lake: 1, cross: 0, bs: 1,
      d: '电气自动化工程师是专门从事工业自动化系统设计与实施的专业技术人才。该职位的核心目标是通过开发优化电气控制系统，实现生产流程的高效自动化。在日常工作中，需要进行PLC编程调试、电气图纸设计、设备选型配置以及系统维护升级等工作。' },
    { t: '3C设备工程师', co: '吉利长兴基地', cat: '设备运维', sub: '生产制造 · 工程/机械 · 工程/机械', chips: ['生产制造', '工程/机械'], req: 87, city: '湖州', sal: '8—12K', exp: '1年以内', lake: 1, cross: 1, bs: 1,
      d: '3C设备工程师是专门从事计算机、通信和消费电子设备研发与维护的专业人员。该职位的核心目标是通过优化设备性能与可靠性，保障产品高效稳定运行。在日常工作中，需要进行设备调试、故障诊断、技术改进及生产流程优化等工作。' },
    { t: '动力电池质量检验员', co: '天能集团', cat: '质量检验', sub: '能源/化工 · 质量/安全 · 质量/安全', chips: ['能源/化工', '质量/安全'], req: 96, city: '湖州', sal: '5—8K', exp: '应届可投', lake: 1, cross: 0,
      d: '动力电池质量检验员负责电芯与模组来料、过程及成品的质量把关。该职位的核心目标是依据检验标准判定合格与否并推动不合格品闭环。在日常工作中，需要进行量具检测、电性能抽测、记录填写与批次追溯等工作。' },
    { t: '电池包测试技术员', co: '天能集团', cat: '测试试验', sub: '能源/化工 · 测试/验证 · 测试/验证', chips: ['能源/化工', '测试/验证'], req: 90, city: '湖州', sal: '5—8K', exp: '应届可投', lake: 1, cross: 0,
      d: '电池包测试技术员负责电池包充放电、环境与安全试验的执行与数据记录。该职位的核心目标是按测试规程输出可靠数据并识别异常。在日常工作中，需要进行充放电测试、环境试验、数据记录与测试设备日常点检等工作。' },
    { t: '电芯工艺助理工程师', co: '超威集团', cat: '研发辅助', sub: '能源/化工 · 工艺/制程 · 工艺/制程', chips: ['能源/化工', '工艺/制程'], req: 82, city: '湖州', sal: '6—10K', exp: '1年以内', lake: 1, cross: 0,
      d: '电芯工艺助理工程师协助工艺工程师维护涂布、辊压、分容等工序参数。该职位的核心目标是保障制程稳定并推动良率改善。在日常工作中，需要进行参数点检、异常记录、工艺试验与改善提案整理等工作。' },
    { t: '新能源汽车装调工', co: '吉利汽车长兴基地', cat: '装调制造', sub: '生产制造 · 装调/总装 · 装调/总装', chips: ['生产制造', '装调/总装'], req: 88, city: '湖州', sal: '6—9K', exp: '不限经验', lake: 1, cross: 0,
      d: '新能源汽车装调工负责整车高压系统、底盘与内饰的装配与调试。该职位的核心目标是按工艺节拍完成装配并保证一次下线合格率。在日常工作中，需要进行高压断电验电、扭矩紧固、下线检测与异常上报等工作。' },
    { t: '整车质量检验员', co: '吉利汽车长兴基地', cat: '质量检验', sub: '生产制造 · 质量/安全 · 质量/安全', chips: ['生产制造', '质量/安全'], req: 92, city: '湖州', sal: '6—9K', exp: '应届可投', lake: 1, cross: 0,
      d: '整车质量检验员负责整车下线后的外观、功能与路试前检查。该职位的核心目标是依据检查表判定车辆合格并推动缺陷闭环。在日常工作中，需要进行淋雨检查、灯光与电控功能核验、缺陷记录与返修确认等工作。' },
    { t: '充电桩运维技术员', co: '国网浙江电动汽车', cat: '设备运维', sub: '能源/电力 · 运维/检修 · 运维/检修', chips: ['能源/电力', '运维/检修'], req: 84, city: '湖州', sal: '5—8K', exp: '不限经验', lake: 1, cross: 1,
      d: '充电桩运维技术员负责公共充电场站的日常巡检、故障处理与保养。该职位的核心目标是保障充电设施可用率与充电安全。在日常工作中，需要进行桩体巡检、模块更换、绝缘检测与工单记录等工作。' },
    { t: '新能源汽修技师', co: '湖州新能源汽修企业', cat: '售后服务', sub: '汽车服务 · 维修/保养 · 维修/保养', chips: ['汽车服务', '维修/保养'], req: 86, city: '湖州', sal: '5—9K', exp: '1年以内', lake: 1, cross: 1,
      d: '新能源汽修技师负责新能源汽车三电系统检测、维修与保养。该职位的核心目标是按诊断流程定位故障并恢复车辆性能。在日常工作中，需要进行高压安全作业、故障码诊断、部件更换与竣工检验等工作。' },
    { t: '售后服务顾问', co: '吉利湖州授权服务商', cat: '售后服务', sub: '汽车服务 · 售后/客服 · 售后/客服', chips: ['汽车服务', '售后/客服'], req: 80, city: '杭州', sal: '4—7K', exp: '不限经验', lake: 0, cross: 1,
      d: '售后服务顾问负责进店客户的接待、工单开具与交车说明。该职位的核心目标是把技术结论翻译为客户听得懂的服务方案。在日常工作中，需要进行环车检查、维修报价、进度沟通与回访记录等工作。' }
  ];
  var ROAM_SORTS = [['all', '全部岗位'], ['match', '匹配度最高'], ['lake', '环太湖'], ['cross', '跨行业']];
  /* v57：Figma 径向渐变仿射精确复现（handles→matrix），替代 CSS 近似
     v78：o 为光栅标定值（活稿 @2x 干净点逐层最小二乘 .26/.10/.04，稿面 fill.opacity .42/.22/.10；
     Figma 渐变插值空间与 CSS sRGB 不同所致）；几何 handles 仍取稿面真值 */
  var FIG_RAD = [
    { o: .26, h: [[.1054697, 0], [.1054697, 1], [-3.0455862, 0]], s: [[255, 179, 0, 1, 0], [255, 255, 255, 0, .3197058]] },
    { o: .10, h: [[.5667873, 0], [.5667873, 1], [-1.3387, 0]], s: [[219, 212, 0, 1, 0], [255, 255, 255, 0, .2130043]] },
    { o: .04, h: [[.9455631, 0], [.9455631, 1], [-1.7496545, 0]], s: [[0, 154, 68, 1, 0], [255, 255, 255, 0, .2130043]] }
  ];
  /* v78：图谱卡 82:5319 活稿三层径向（首层为旋转/剪切 handles，CSS 径向无法表达，走 figRads 仿射）；o 光栅标定 ×1.168 回归 */
  var GRAPH_RAD = [
    { o: .037, h: [[.1425817, 0], [.1985186, .9700166], [-2.9139949, 1.7889674]], s: [[255, 179, 0, 1, 0], [255, 255, 255, 0, .6079479]] },
    { o: .103, h: [[.5667873, 0], [.5667873, 1], [-1.3387, 0]], s: [[219, 212, 0, 1, 0], [255, 255, 255, 0, .3700567]] },
    { o: .079, h: [[.9455631, 0], [.9455631, 1], [-1.7496545, 0]], s: [[0, 255, 113, 1, 0], [255, 255, 255, 0, .3462959]] }
  ];
  function figLin(par, W, H, f) {
    var d = mk('i', 'd2d-grad', '', par);
    var ax = (f.h[1][0] - f.h[0][0]) * W, ay = (f.h[1][1] - f.h[0][1]) * H;
    var bx = (f.h[2][0] - f.h[0][0]) * W, by = (f.h[2][1] - f.h[0][1]) * H;
    var c0 = f.s[0], c1 = f.s[f.s.length - 1];
    var st = 'rgba(' + c0[0] + ',' + c0[1] + ',' + c0[2] + ',' + c0[3] + ') 0%,' + f.s.map(function (c) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + c[3] + ') ' + (33.333 + c[4] * 33.333) + '%'; }).join(',') + ',rgba(' + c1[0] + ',' + c1[1] + ',' + c1[2] + ',' + c1[3] + ') 100%';
    d.style.cssText = 'position:absolute;left:-1px;top:-2px;width:3px;height:4px;transform-origin:1px 2px;pointer-events:none;' +
      'transform:matrix(' + ax + ',' + ay + ',' + bx + ',' + by + ',' + (f.h[0][0] * W) + ',' + (f.h[0][1] * H) + ');background:linear-gradient(to right,' + st + ')';
  }
  function figRads(par, W, H, table) {
    /* v79：渐变以子元素仿射装配，椭圆覆盖域远超宿主盒；Figma fills 裁于节点自身几何而 CSS 子元素不裁，
       且宿主不能 overflow:hidden（吉祥物草帽故意溢出卡顶）→ 加 inset:0 同圆角裁切层兜住光晕，防溢到父级 */
    var clip = mk('i', 'd2d-gradclip', '', par);
    (table || FIG_RAD).forEach(function (f) {
      var d = mk('i', 'd2d-grad', '', clip);
      var ax = (f.h[2][0] - f.h[0][0]) * W, ay = (f.h[2][1] - f.h[0][1]) * H;
      var bx = (f.h[1][0] - f.h[0][0]) * W, by = (f.h[1][1] - f.h[0][1]) * H;
      var st = f.s.map(function (c) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + c[3] + ') ' + (c[4] * 100) + '%'; }).join(',');
      /* v78 修正：2×2 盒中心(1,1)须映射到 handles 原点 h0；origin 取盒中心、平移减 1，
         旧 origin:0 0 + 平移 h0 会把渐变中心甩出卡外 → 背景光晕整层不可见（kb 搜索卡"背景色消失"根因） */
      d.style.cssText = 'position:absolute;left:0;top:0;width:2px;height:2px;transform-origin:1px 1px;pointer-events:none;opacity:' + f.o +
        ';transform:matrix(' + ax + ',' + ay + ',' + bx + ',' + by + ',' + (f.h[0][0] * W - 1) + ',' + (f.h[0][1] * H - 1) + ');background:radial-gradient(circle closest-side,' + st + ')';
    });
  }
  function cvTab() { return st().cvTab || 'map'; }
  /* 三档切换控件挂在壳顶栏；壳复用时不重建 buildShell，故在 buildCareer 内确保存在 */
  function cvSwitch(top) {
    if (!top || top.querySelector('.cv-switch')) return;
    var sw = mk('div', 'cv-switch', 'left:547px;top:-1px', top);
    var opts = [['map', '岗位地图'], ['roam', '岗位匹配'], ['dev', '发展路径'], ['pace', '求职工具']];
    opts.forEach(function (o, i) {
      var on = cvTab() === o[0];
      var b = mk('div', 'cv-opt' + (on ? ' on' : ''), '', sw);
      b.setAttribute('data-act', 'cvtab'); b.setAttribute('data-v', o[0]);
      if (on) figLin(b, 128, 40, { h: [[.5, 1], [1, -.6385724], [1.3294984, 2.8552319]], s: [[0, 154, 68, 1, 0], [37, 219, 0, 1, 1]] });
      if (on) mk('i', 'd2d-grad', 'position:absolute;left:0;top:0;width:128px;height:40px;background:rgba(0,0,0,.1);pointer-events:none', b);
      T(o[1], { flow: 1, s: 14, lh: 40, w: on ? 900 : 500, col: on ? '#FFFFFF' : '#474C59', wd: 128, al: 'center' }, b);
      /* 分隔线仅存于相邻两未选中项之间；与选中项相邻者隐藏（保留 2px 占位维持 522 几何） */
      if (i < 3) {
        var dv = mk('i', 'cv-div', '', sw);
        if (on || cvTab() === opts[i + 1][0]) dv.style.visibility = 'hidden';
      }
    });
  }
  function cvSync() {
    if (!SH) return;
    var scr = SH.scr, top = scr.scrollTop;
    moClean(true);
    SH.body.innerHTML = '';
    buildCareer(SH);
    if (MO) enterMotion(SH, 'career');
    fit();
    /* 切换态与面包屑随视图同步（壳顶栏不重建） */
    var tab = cvTab();
    var sw0 = SH.top.querySelector('.cv-switch'); if (sw0) sw0.remove();
    cvSwitch(SH.top);
    var crumb = SH.top.querySelectorAll('.dt')[1];
    if (crumb) crumb.style.display = (tab === 'map') ? '' : 'none';
    scr.scrollTop = top;
    if (SH.bar) SH.bar.sync();
  }
  function buildCareerDev(S) {
    S.body.style.margin = '76px 24px 24px';
    var row = mk('div', 'cd-row', '', S.body);
    var L = box('cd-card cd-left', 0, 0, 1180, 100, row);
    L.style.position = 'relative'; L.style.left = 'auto'; L.style.top = 'auto';
    img('section-icon', 24, 24, 20, 20, L);
    T('发展路径 · 从入职到五年后', { x: 52, y: 21.5, s: 20, lh: 24, w: 900, f: 's', c: 'dk' }, L);
    var col = box('cd-col', 64, 68, 1092, 100, L);
    var y = 0, locks = [];
    function head(n, t, yy) {
      var bd = mk('div', 'cd-badge', 'left:0;top:' + yy + 'px', col);
      T(n, { flow: 1, s: 16, lh: 32, w: 700, f: 's', col: '#FFFFFF', wd: 32, al: 'center' }, bd);
      T(t, { x: 44, y: yy + 3, s: 20, lh: 26, w: 500, c: 'dk' }, col);
      locks.push(yy + 6);
    }
    /* 高度自适应：内盒高 = pad + 标题 + gap + 行数×行高 + 行距 */
    function jobCard(stg, yy) {
      head(stg.n, stg.t, yy);
      var rows = Math.max(stg.ab.length, stg.co.length, stg.ce.length);
      var innerH = 48 + 19 + 12 + (rows * 18 + (rows - 1) * 8);
      var bodyH = 40 + innerH, cardH = 66 + bodyH;
      var c = box('cd-job', 0, yy + 52, 1092, cardH, col);
      var hd = mk('div', 'cd-job-hd', '', c);
      img('cd-ic-case', 0, 0, 20, 20, hd, '', 'position:static;flex:none');
      T(stg.job, { flow: 1, s: 20, lh: 28, w: 700, c: 'dk' }, hd);
      T(stg.sal, { flow: 1, s: 18, lh: 18, w: 700, f: 's', col: '#007B36' }, hd);
      var vm = mk('div', 'cd-more', '', hd);
      vm.setAttribute('data-act', 'cvstage'); vm.setAttribute('data-n', stg.n);
      T('阶段详情', { flow: 1, s: 14, lh: 18, w: 400, col: '#66542C', ls: .28 }, vm);
      img('cd-arrow', 0, 0, 11, 11, vm, '', 'position:static;flex:none');
      var bd = mk('div', 'cd-job-bd', 'height:' + bodyH + 'px', c);
      var inner = mk('div', 'cd-3col', 'height:' + innerH + 'px', bd);
      [['所需能力', stg.ab, 0], ['涉及课程', stg.co, 1], ['岗位相关证书', stg.ce, 1]].forEach(function (cc, ci) {
        var cl = mk('div', 'cd-3c', '', inner);
        T(cc[0], { x: 24, y: 24, s: 16, lh: 19, w: 700, c: 'dk' }, cl);
        var ls = mk('div', 'cd-list', 'left:24px;top:55px', cl);
        cc[1].forEach(function (it) {
          var r = mk('div', 'cd-li', '', ls);
          T(it, { flow: 1, s: 14, lh: 18, w: 400, col: '#3F644C' }, r);
          if (cc[2]) img('cd-arrow', 0, 0, 11, 11, r, 'cd-li-ar', 'position:static;flex:none;margin-left:4px');
        });
        if (ci < 2) mk('i', 'cd-vdiv', 'left:' + (348 + ci * 356) + 'px', inner);
      });
      return cardH;
    }
    var h1 = jobCard(DEV_STAGES[0], y); y += 52 + h1 + 24;
    var h2 = jobCard(DEV_STAGES[1], y); y += 52 + h2 + 24;
    /* 03 分叉：名+薪酬 flex 居中 gap16，高度随 chips 数自适应 */
    head('03', '分叉路口（3—5 年）', y);
    var bH = 0;
    DEV_BRANCH.forEach(function (b) { bH = Math.max(bH, 55 + 48 + 22 + 20 + (b.chips.length * 32 + (b.chips.length - 1) * 12)); });
    var br = box('cd-branch', 0, y + 52, 1092, bH, col);
    DEV_BRANCH.forEach(function (b, bi) {
      var bodyH = 48 + 22 + 20 + (b.chips.length * 32 + (b.chips.length - 1) * 12);
      var c = box('cd-bcard', bi * 556, 0, 536, 55 + bodyH, br);
      var hd = mk('div', 'cd-bhd', '', c);
      img('cd-ic-dir', 0, 0, 20, 20, hd, '', 'position:static;flex:none');
      T(b.t, { flow: 1, s: 20, lh: 24, w: 700, c: 'dk' }, hd);
      var vm = mk('div', 'cd-more', '', hd);
      vm.setAttribute('data-act', 'cvtarget'); vm.setAttribute('data-n', b.job);
      T('设为目标', { flow: 1, s: 14, lh: 18, w: 400, col: '#66542C', ls: .28 }, vm);
      img('cd-arrow', 0, 0, 11, 11, vm, '', 'position:static;flex:none');
      var bd = mk('div', 'cd-bbd', '', c);
      var nr = mk('div', 'cd-bname', '', bd);
      T(b.job, { flow: 1, s: 18, lh: 22, w: 700, c: 'dk' }, nr);
      T(b.sal, { flow: 1, s: 18, lh: 18, w: 700, f: 's', col: '#007B36' }, nr);
      b.chips.forEach(function (cp, ci) {
        var ch = mk('div', 'cd-chip', 'left:24px;top:' + (66 + ci * 44) + 'px', bd);
        T(cp, { flow: 1, s: 14, lh: 18, w: 400, col: '#3F644C' }, ch);
      });
    });
    y += 52 + bH + 24;
    var h4 = jobCard(DEV_STAGES[2], y); y += 52 + h4 + 24;
    /* 05 模块：高度随每列 chips 数自适应 */
    head('05', '在校岔口一 · 第 3 学期专业限选（四模块选二）', y);
    function modH(m) {
      var n = Math.max(m.co.length, m.jb.length);
      return 83 + 40 + (25 + 16 + (n * 27 + (n - 1) * 16));
    }
    var r1H = Math.max(modH(DEV_MODULES[0]), modH(DEV_MODULES[1]));
    var r2H = Math.max(modH(DEV_MODULES[2]), modH(DEV_MODULES[3]));
    var mg = box('cd-mods', 0, y + 52, 1092, r1H + 20 + r2H, col);
    var sel = st().cvMods || [0, 1];
    DEV_MODULES.forEach(function (m, mi) {
      var cx = (mi % 2) * 556, cy = mi < 2 ? 0 : r1H + 20;
      var c = box('cd-mcard', cx, cy, 536, modH(m), mg);
      var hd = mk('div', 'cd-mhd', '', c);
      T(m.t, { x: 24, y: 20, s: 18, lh: 22, w: 700, c: 'dk' }, hd);
      T(m.d, { x: 24, y: 48, s: 12, lh: 17, w: 400, col: '#66705C', wd: 370 }, hd);
      var on = sel.indexOf(mi) >= 0;
      var chip = mk('div', 'cd-mchip' + (on ? ' on' : ''), 'left:410px;top:24.5px', hd);
      chip.setAttribute('data-act', 'cvmod'); chip.setAttribute('data-i', mi);
      if (on) img('kb-ic-check', 0, 0, 18, 18, chip, '', 'position:static;flex:none');
      T(on ? '当前方向' : '设为方向', { flow: 1, s: 14, lh: 18, w: 500, col: on ? '#3F6650' : '#66705C' }, chip);
      var bd = mk('div', 'cd-mbd', '', c);
      [['涉及课程', m.co, 1], ['对应岗位', m.jb, 0]].forEach(function (cc, ci) {
        var cl = mk('div', 'cd-mcol', 'left:' + (24 + ci * 256) + 'px', bd);
        T(cc[0], { x: 0, y: 0, s: 14, lh: 25, w: 700, c: 'dk' }, cl);
        cc[1].forEach(function (it, ii) {
          var ch = mk('div', 'cd-mchip2', 'left:0;top:' + (41 + ii * 43) + 'px', cl);
          T(cc[2] ? it[0] : it, { flow: 1, s: 13, lh: 17, w: 400, col: '#3F644C' }, ch);
          if (cc[2]) T(it[1] + ' 学分', { flow: 1, s: 13, lh: 17, w: 700, col: '#009A44' }, ch);
        });
      });
    });
    y += 52 + r1H + 20 + r2H;
    /* 时间轴与左卡高度随内容自适应 */
    var tl = box('cd-tl', 24, 68, 20, y, L);
    mk('i', 'cd-tl-line', '', tl);
    locks.forEach(function (ly, i) { img(i < 2 ? 'cd-lock' : 'cd-lockopen', 0, ly, 20, 20, tl); });
    col.style.height = y + 'px';
    var leftH = 24 + 20 + 24 + y + 24;
    L.style.height = leftH + 'px';
    S.body.style.height = CAP ? leftH + 'px' : 'auto';
    /* 右：目标岗位 */
    var R = box('cd-card cd-right', 1196, 0, 420, 856, row);
    /* v66：右卡填充可视高且 sticky 不随滚轮；仅左卡路径内容滚动 */
    var personEl = null, infoEl = null;
    function fitRight() {
      var ah = CAP ? 856 : Math.max(600, SH.scr.clientHeight - 100);
      R.style.height = ah + 'px';
      if (infoEl) infoEl.style.top = (ah - 244) + 'px';
      if (personEl) {
        var ph = ah - 283.8, pw = ph * 0.4152;
        personEl.style.height = ph + 'px'; personEl.style.width = pw + 'px';
        personEl.style.left = ((420 - pw) / 2) + 'px';
      }
    }
    if (!CAP) {
      R.style.position = 'sticky'; R.style.left = 'auto'; R.style.top = '76px'; R.style.alignSelf = 'flex-start';
      SH.onH = fitRight;
    }
    var rib = mk('div', 'cd-ribbon', '', R);
    rib.setAttribute('data-act', 'cvchange');
    img('cd-ribbon', 0, 0, 163, 63, rib);
    T('当前目标岗位：', { x: 24, y: 24, s: 14, lh: 20, w: 400, col: '#998047' }, R);
    T(st().cvTarget || '汽车零部件质量检验员', { x: 24, y: 52, s: 24, lh: 34, w: 900, f: 's', c: 'dk', ls: .48 }, R);
    personEl = img('cd-person', 91.9, 115.8, 237.8, 572.7, R, 'cd-person');
    var info = box('cd-info', 24, 612, 372, 220, R);
    infoEl = info;
    T('岗位信息', { x: 20, y: 20, s: 18, lh: 22, w: 700, col: '#233C2E', ls: .9 }, info);
    var mo = mk('div', 'cd-more', 'left:310px;top:22.5px', info);
    mo.setAttribute('data-act', 'cvinfo');
    T('更多', { x: 0, y: 0, s: 13, lh: 17, w: 400, col: '#779880' }, mo);
    img('cd-arrow-more', 30, 3, 11, 11, mo);
    [['推荐度：', '95', '（推荐度 = 匹配 82 × 权重 1.30）', 'cd-i-hot'],
     ['薪酬区间：', '5—6.5K', '（供参考）', 'cd-i-case2'],
     ['企业名称：', '湖州某新能源汽车零部件企业', '', 'cd-i-biz'],
     ['企业地点：', '浙江省湖州市南太湖新区', '', 'cd-i-pin'],
     ['企业规模：', '50—100 人', '', 'cd-i-people']].forEach(function (r, ri) {
      var rr = mk('div', 'cd-irow', 'left:20px;top:' + (60 + ri * 30) + 'px', info);
      img(r[3], 0, 1, 18, 18, rr);
      T(r[0], { x: 26, y: 0, s: 14, lh: 20, w: 400, col: '#62826E' }, rr);
      if (ri === 0) T(r[1], { x: 26 + r[0].length * 14, y: 0, s: 17, lh: 20, w: 700, col: '#E27516' }, rr);
      else T(r[1], { x: 26 + r[0].length * 14, y: 0, s: 14, lh: 20, w: 400, col: '#62826E' }, rr);
      if (r[2]) T(r[2], { x: ri === 0 ? 110 : 26 + (r[0].length + r[1].length) * 14 + 4, y: 0, s: 14, lh: 20, w: 400, col: '#62826E' }, rr);
    });
    S.act = function (a, t) {
      if (a === 'cvtab') { st().cvTab = t.getAttribute('data-v'); save(); cvSync(); return true; }
      if (a === 'cvstage') { openDrawer({ icon: 'target', tone: '', title: '阶段 ' + t.getAttribute('data-n'), sub: '发展路径 · 阶段详情', body: '<p class="jd-duty">本阶段聚焦岗位进阶要求与能力要求：完成对应课程与证书后，可进入下一阶段；认定以学院与企业合作口径为准。</p>', foot: '<button class="btn btn-o" data-dclose>关闭</button>' }); return true; }
      if (a === 'cvtarget') { st().cvTarget = t.getAttribute('data-n'); save(); toast('已设为目标：' + t.getAttribute('data-n'), 'ok'); return true; }
      if (a === 'cvmod') {
        var sel2 = (st().cvMods || [0, 1]).slice();
        var i = +t.getAttribute('data-i');
        if (sel2.indexOf(i) >= 0) sel2 = sel2.filter(function (x) { return x !== i; });
        else { if (sel2.length >= 2) sel2.shift(); sel2.push(i); }
        st().cvMods = sel2; save(); cvSync(); return true;
      }
      if (a === 'cvchange') { toast('更换目标岗位（演示）', 'info'); return true; }
      if (a === 'cvinfo') { toast('岗位信息更多（演示）', 'info'); return true; }
      return false;
    };
    fitRight();
    if (CAP) setH(leftH + 124);
  }
  /* ============================================================
     v68 · ② 岗位匹配（决策）= 原岗位漫游位：Figma 118:3485 新稿
     居中检索主视觉 + 三筛选 + 双列岗位卡（内滚）；填充型页高。
     ============================================================ */
  /* ============================================================
     v68 · ② 岗位匹配（决策）= 原岗位漫游位：Figma 118:3485 新稿
     居中检索主视觉 + 三筛选 + 双列岗位卡（内滚）；填充型页高。
     ============================================================ */
  /* ============================================================
     v68 · ② 岗位匹配（决策）= 原岗位漫游位：Figma 118:3485 新稿
     居中检索主视觉 + 三筛选 + 双列岗位卡（内滚）；填充型页高。
     ============================================================ */
  /* ============================================================
     v68 · ② 岗位匹配（决策）= 原岗位漫游位：Figma 118:3485 新稿
     居中检索主视觉 + 三筛选 + 双列岗位卡（内滚）；填充型页高。
     ============================================================ */
  /* ============================================================
     v68 · ② 岗位匹配（决策）= 原岗位漫游位：Figma 118:3485 新稿
     居中检索主视觉 + 三筛选 + 双列岗位卡（内滚）；填充型页高。
     ============================================================ */
  /* ============================================================
     v68 · ② 岗位匹配（决策）= 原岗位漫游位：Figma 118:3485 新稿
     居中检索主视觉 + 三筛选 + 双列岗位卡（内滚）；填充型页高。
     ============================================================ */
  /* ============================================================
     v68 · ② 岗位匹配（决策）= 原岗位漫游位：Figma 118:3485 新稿
     居中检索主视觉 + 三筛选 + 双列岗位卡（内滚）；填充型页高。
     ============================================================ */
  function buildCareerRoam(S) {
    S.body.style.margin = '76px 24px 24px';
    var availH = CAP ? 956 : S.scr.clientHeight - 100;
    S.body.style.height = availH + 'px';
    var C = mk('div', 'rm-card', '', S.body);
    /* v69：背景视觉纹理改用用户直切整图 rm-ill-bg（1743×714 @2x），单层等比装配不拉伸：
       设计组 134:11512 bbox(375.4,-12,871.1,299)；k=871.1/1731(内容宽) → 渲染 877.2×359.3，
       偏移按内容 bbox 左上对齐 (372.9,-12)，替代旧 rm-ill-hero/deco-l/deco-r 三层拼贴（旧拼贴有变形） */
    img('rm-ill-bg', 372.9, -12, 877.2, 359.3, C, 'rm-ill-bg', 'position:absolute;pointer-events:none');
    /* 主视觉：标题 run（AI / 岗位检索 900 合成色，智能 900 纯绿）+ 副标 + 检索条 */
    var hero = mk('div', 'rm-hero', '', C);
    var ht = mk('div', 'rm-htitle', '', hero);
    T('', { flow: 1, s: 28, lh: 36.4, w: 900, runs: [['AI ', mix2(P.dk[0], P.dk[1])], ['智能', '#009A44'], [' 岗位检索', mix2(P.dk[0], P.dk[1])]] }, ht);
    T('按关键词、地区、薪资与经验检索高职起点可投岗位', { flow: 1, s: 16, lh: 19, w: 400, c: 'sub4', ls: .64, al: 'center' }, ht);
    var sb = mk('div', 'rm-sbar', '', hero);
    var sin = mk('div', 'rm-sin', '', sb);
    img('kb-ic-search', 0, 0, 20, 20, sin);
    var inp = mk('input', 'rm-input', '', sin);
    inp.type = 'text'; inp.placeholder = '搜索岗位关键词...';
    var go = mk('div', 'rm-go', '', sb);
    go.setAttribute('data-act', 'rmsearch');
    img('rm-ic-search', 0, 0, 18, 18, go);
    T('搜索', { flow: 1, s: 17, lh: 20.4, w: 500, col: '#FFFFFF' }, go);
    var fm = mk('div', 'rm-form', '', hero);
    [['岗位地区', 'rmregion', ['不限地区', '湖州', '杭州', '嘉兴', '绍兴']],
     ['岗位薪资', 'rmsalary', ['不限薪资', '5K 以下', '5—8K', '8—12K', '12K 以上']],
     ['经验要求', 'rmexp', ['不限经验', '应届可投', '1年以内', '1—3年']]].forEach(function (f) {
      var lb = mk('div', 'rm-label', '', fm);
      T(f[0], { flow: 1, s: 14, lh: 16.8, w: 400, c: 'sub4' }, lb);
      var dd = mk('div', 'rm-dd', '', lb);
      var sel = mk('select', 'rm-select', '', dd);
      sel.setAttribute('data-act', f[1]);
      f[2].forEach(function (o) { var op = document.createElement('option'); op.textContent = o; sel.appendChild(op); });
      sel.value = (st().rmFilter || {})[f[1]] || f[2][0];
      sel.addEventListener('change', function () {
        st().rmFilter = st().rmFilter || {};
        st().rmFilter[f[1]] = sel.value;
        save(); renderJobs();
      });
      img('rm-ar-down', 0, 0, 14, 14, dd, 'rm-dd-ar', 'position:absolute;left:auto;right:12px;top:12px');
    });
    /* v70：小鹭岗位助手 = AI 智能体对话跳转入口（搜索条右侧，稿面 134:11556 @(1393,82) 103×104，gap -16） */
    var as = mk('div', 'rm-assist', '', C);
    as.setAttribute('data-act', 'rmassist');
    img('rm-assist-ava', 0, 0, 90, 90, as, 'rm-assist-ava');
    var apl = mk('div', 'rm-assist-pill', '', as);
    T('小鹭岗位助手', { flow: 1, s: 14, lh: 18.2, w: 900, col: '#FFFFFF' }, apl);
    /* 列表区：标题 + 排序胶囊 + 双列内滚 */
    var lw = mk('div', 'rm-listwrap', '', C);
    var hd = mk('div', 'rm-head', '', lw);
    var hl = mk('div', 'rm-hl', '', hd);
    img('section-icon', 0, 0, 20, 20, hl);
    T('适合关注的岗位方向', { flow: 1, s: 20, lh: 24, w: 900, f: 's', c: 'dk' }, hl);
    var chips = mk('div', 'rm-chips', '', hd);
    var sv = st().rmSort || 'all';
    ROAM_SORTS.forEach(function (s2) {
      var b = mk('div', 'rm-chip' + (sv === s2[0] ? ' on' : ''), '', chips);
      b.setAttribute('data-act', 'rmsort'); b.setAttribute('data-v', s2[0]);
      T(s2[1], { flow: 1, s: 14, lh: sv === s2[0] ? 16.8 : 18.2, w: sv === s2[0] ? 700 : 400, col: sv === s2[0] ? '#FFFFFF' : '#494759' }, b);
    });
    var grid = mk('div', 'rm-grid', '', lw);
    function renderJobs() {
      grid.innerHTML = '';
      var q = (inp.value || '').trim();
      var fl = st().rmFilter || {};
      var arr = ROAM_JOBS.filter(function (j) {
        if (q && (j.t + j.sub + j.d + (j.co || '')).indexOf(q) < 0) return false;
        if (fl.rmexp && fl.rmexp !== '不限经验' && j.exp !== fl.rmexp) return false;
        if (fl.rmregion && fl.rmregion !== '不限地区' && j.city !== fl.rmregion) return false;
        var sal = fl.rmsalary || '不限薪资';
        if (sal !== '不限薪资') {
          var lo = parseInt(j.sal, 10);
          if (sal === '5K 以下' && lo >= 5) return false;
          if (sal === '5—8K' && (lo < 5 || lo > 8)) return false;
          if (sal === '8—12K' && (lo < 8 || lo > 12)) return false;
          if (sal === '12K 以上' && lo < 12) return false;
        }
        if (sv === 'lake' && !j.lake) return false;
        if (sv === 'cross' && !j.cross) return false;
        return true;
      });
      if (sv === 'match') arr = arr.slice().sort(function (a, b) { return b.req - a.req; });
      var half = Math.ceil(arr.length / 2);
      [arr.slice(0, half), arr.slice(half)].forEach(function (colArr) {
        var col = mk('div', 'rm-col', '', grid);
        colArr.forEach(function (j) {
          var c = mk('div', 'rm-art', '', col);
          var ah = mk('div', 'rm-art-hd', '', c);
          var tc = mk('div', 'rm-art-tc', '', ah);
          T(j.t, { flow: 1, s: 18, lh: 23.4, w: 700, c: 'dk' }, tc);
          T(j.sub, { flow: 1, s: 14, lh: 16.8, w: 400, c: 'sub4' }, tc);
          var tag = mk('div', 'rm-tag', '', ah);
          T('高职', { flow: 1, s: 14, lh: 18.2, w: 500, c: 'half', wd: 28, al: 'center' }, tag);
          var bd = mk('div', 'rm-art-bd', '', c);
          var cr = mk('div', 'rm-cr', '', bd);
          j.chips.concat(j.co ? [j.co] : []).forEach(function (cp) {
            var ch = mk('div', 'rm-cchip', '', cr);
            T(cp, { flow: 1, s: 13, lh: 16.9, w: 400, c: 'sub4' }, ch);
          });
          T(j.d, { flow: 1, s: 14, lh: 22.4, w: 400, c: 'desc8', k: 'rm-desc' }, bd);
          var ft = mk('div', 'rm-ft', '', bd);
          T(j.req + '项要求可结合已有经历准备', { flow: 1, s: 14, lh: 18.2, w: 400, c: 'gold' }, ft);
          var vb = mk('div', 'rm-view' + (j.bs ? ' bs' : ''), '', ft);
          vb.setAttribute('data-act', 'rmcompare'); vb.setAttribute('data-n', j.t);
          T('查看岗位对照', { flow: 1, s: 13, lh: 18.2, w: 400, col: '#E6A100' }, vb);
          img('rm-ar-gold', 0, 0, 12, 12, vb, '', 'position:static;flex:none');
        });
      });
      if (!arr.length) T('没有符合条件的岗位，换个关键词或筛选试试', { flow: 1, s: 14, lh: 22, w: 400, col: '#7F7866' }, grid);
    }
    renderJobs();
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') renderJobs(); });
    S.act = function (a, t) {
      if (a === 'cvtab') { st().cvTab = t.getAttribute('data-v'); save(); cvSync(); return true; }
      if (a === 'rmsearch') { renderJobs(); toast(inp.value.trim() ? '已检索：' + inp.value.trim() : '已按当前筛选刷新岗位', 'info'); return true; }
      if (a === 'rmassist') { window.go('chat'); render('conv', '环太湖有哪些适合我的岗位？'); return true; }
      if (a === 'rmregion' || a === 'rmsalary' || a === 'rmexp') {
        st().rmFilter = st().rmFilter || {};
        st().rmFilter[a] = t.value;
        save(); renderJobs(); return true;
      }
      if (a === 'rmsort') { st().rmSort = t.getAttribute('data-v'); save(); cvSync(); return true; }
      if (a === 'rmcompare') {
        var nm = t.getAttribute('data-n');
        var j = ROAM_JOBS.filter(function (x) { return x.t === nm; })[0] || {};
        openDrawer({ icon: 'target', tone: '', title: nm, sub: '岗位对照 · 高职起点',
          body: '<div class="jd-meta"><span class="chip chip-g">' + (j.chips || []).join('</span><span class="chip chip-g">') + '</span><span class="chip">' + (j.co || '') + '</span><span class="chip">' + (j.city || '') + '</span><span class="chip">' + (j.sal || '') + '</span><span class="chip">' + (j.exp || '') + '</span></div>' +
            '<h4 class="jd-h">对照结论</h4><p class="jd-duty">该岗位核心要求与你的实训 / 证书经历匹配度较高（' + (j.req || 0) + ' 项要求可结合已有经历准备），建议补齐「PLC 编程调试」与「检验记录规范」两项后投递。</p>' +
            '<h4 class="jd-h">岗位描述</h4><p class="jd-duty">' + (j.d || '') + '</p>',
          foot: '<button class="btn btn-o" data-dclose>关闭</button><button class="btn btn-p" data-paceact="settarget" data-n="' + nm + '">设为目标岗位</button>' });
        return true;
      }
      return false;
    };
    if (CAP) setH(980);
  }
  /* ============================================================
     v68 · ④ 求职工具（冲刺）= 求职陪跑：Figma 126:7051 新稿 1:1
     左：冲刺看板(差距清单) + 小鹭有问必答 + 检索条；右：求职工具三卡 + 前辈足迹校友库。
     高度内容自适应；CAP 实测反推舞台高。
     ============================================================ */
  var PACE_TASKS = [
    { t: '整理「检验记录规范」实训记录', d: '电池包下线检测实训已归档，记录规范核对通过。', ic: 'pc-ic-done1' },
    { t: '简历量化改写 · 项目经历 2 段', d: '按「动作 + 方法 + 结果」改写完成，量化数据已补齐。', ic: 'pc-ic-done2' },
    { t: '低压电工操作证 · 报名确认', d: '已报名 12 月批次，备考计划见发展路径。', ic: 'pc-ic-done2' },
    { t: '补齐「PLC 编程调试」实训证据', d: '工业网络与组态技术课程项目，上传实训报告与作品照片。', act: 'archive', go: '去传证据' },
    { t: '模拟面试 · 质量问题处理经历', d: '围绕目标岗位高频问题，用 STAR 结构练习 90 秒作答。', act: 'mock', go: '开始练习' }
  ];
  var PACE_CASES = [
    { name: '王学长', year: '2024 届', tag: '民企', ava: 'pc-ava1', same: 1, tic: 'pc-ic-company',
      dest: '湖州 · 汽车零部件质量检验员',
      insight: '面试前把实训记录整理成三页作品集，比简历更有说服力！',
      chips: ['同目标岗位', '作品集加分'],
      path: [['大一', '考取低压电工操作证，加入质量检验兴趣小组'], ['大二', '完成电池包下线检测实训，记录获评优秀'], ['大三', '进入湖州零部件企业顶岗实习，独立承担来料检验'], ['毕业', '校招转正，岗位与在校目标一致']],
      material: '三页实训作品集 + 脱敏简历', borrow: '三页作品集整理法' },
    { name: '周学长', year: '2024 届', tag: '升学', ava: 'pc-ava2', same: 0, tic: 'pc-ic-school',
      dest: '本科 · 新能源汽车工程',
      insight: '升学面试同样要讲项目经历，STAR 结构在哪个考场都好用。',
      chips: ['升学面试', '自我介绍'],
      path: [['大一', '学业成绩保持专业前 10%，加入新能源汽车创新小组'], ['大二', '完成电池管理技术课程，参加职业技能竞赛'], ['大三', '备考升学同时完成毕业设计，项目经历整理成 STAR 自我介绍'], ['毕业', '升入浙江某本科院校新能源汽车工程专业']],
      material: '升学面试自我介绍稿', borrow: 'STAR 自我介绍结构' },
    { name: '沈学长', year: '2023 届', tag: '民企', ava: 'pc-ava3', same: 0, tic: 'pc-ic-company',
      dest: '浙江 · 电气试验员',
      insight: '国企校招看重证书，低压电工证让我过了简历关。',
      chips: ['证书加分', '校招流程'],
      path: [['大一', '加入电气试验兴趣小组，明确证书清单'], ['大二', '考取低压电工操作证，动力电池检测技术课程评优'], ['大三', '通过校招网申与笔试，证书材料一次过审'], ['毕业', '入职浙江某电力设备企业，任电气试验员']],
      material: '证书清单与备考时间表', borrow: '证书备考时间表' },
    { name: '李学姐', year: '2022 届', tag: '民企', ava: 'pc-ava4', same: 0, tic: 'pc-ic-company', borrowPill: 1,
      dest: '杭州 · 自动化调试工程师',
      insight: '从检验岗转调试岗，靠的是毕业前跟老师做的产线改造项目。',
      chips: ['转岗发展', '项目经历'],
      path: [['大一', '完成机械基础与电工课程，加入教师产线改造项目'], ['大二', '承担项目中的 PLC 编程调试，沉淀完整调试记录'], ['大三', '在智能装备企业实习，由检验岗转调试岗'], ['毕业', '入职杭州某智能装备公司，任自动化调试工程师']],
      material: '产线改造项目报告（脱敏）', borrow: '项目经历写法' }
  ];
  function paceTasks() {
    var extra = (st().paceExtra || []).map(function (ci) {
      var c = PACE_CASES[ci];
      return { t: '观摩' + c.name + '的求职路径', d: '借鉴' + c.borrow + '，整理成自己的材料。', act: 'case', ci: ci, go: '去观摩' };
    });
    return PACE_TASKS.concat(extra);
  }
  function paceDone() { return st().paceDone || [0, 1, 2]; }
  function pacePct() { return Math.round(paceDone().length / paceTasks().length * 100); }
  /* 答疑口径：三说三不说；敏感问题给信息不给决定，转人工 */
  function paceAnswer(q) {
    if (/违约|赔偿|纠纷|辞退|仲裁/.test(q)) return { t: '这类问题涉及具体责任认定，我不替你下结论。已把问题整理好转给就业指导老师陈老师，她会结合你的协议文本给口径。', human: 1 };
    if (/offer|两家|怎么选/.test(q)) return { t: '先比岗位内容，再比薪资：把两家企业的岗位说明逐条对照你的差距清单，看哪家「待补齐」更少、发展路径更清晰。王学长当年在两家民企之间，选了能接触电池包全项检验的那家——岗位内容决定三年后的简历。' };
    if (/三方|协议/.test(q)) return { t: '三方协议签前核对三处：岗位名称与培养方向是否一致、试用期与薪资是否写明、违约条款是否对等。涉及违约赔偿的具体口径，建议转就业指导老师确认后再签。', human: 1 };
    if (/面试/.test(q)) return { t: '2024 届王学长面试湖州那家零部件企业时，被问过「发现不合格品怎么处理」。他的答法是 STAR：先讲批次追溯情境，再讲标识上报动作，最后讲闭环结果。要不要现在围绕这道题练一遍？', tool: 2 };
    if (/简历/.test(q)) return { t: '你的简历已完成初步梳理，下一步是把「参与项目」展开为本人任务、行动与成果。点右侧「简历优化」，我逐段给改写建议。', tool: 1 };
    return { t: '这个问题我先记下了。求职季我可以帮你：比较 offer、核对三方协议、准备面试、打磨简历，直接在下方输入即可。' };
  }
  /* 抽屉在 #drawerRoot（app 之外）：借鉴 / 练习完成 / 设目标 走独立前缀属性委托，只登记一次 */
  var paceDocBound = false;
  function paceDocBind() {
    if (paceDocBound) return; paceDocBound = true;
    document.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('[data-paceact]') : null;
      if (!t) return;
      var a = t.getAttribute('data-paceact');
      if (a === 'borrow') {
        var i = +t.getAttribute('data-i'), ex = (st().paceExtra || []).slice();
        closeDrawer();
        if (ex.indexOf(i) >= 0) { toast('该借鉴项已在冲刺清单中', 'info'); return; }
        ex.push(i); st().paceExtra = ex; save();
        if (curPage === 'career' && cvTab() === 'pace') cvSync();
        toast('已加入冲刺清单：观摩' + PACE_CASES[i].name + '的' + PACE_CASES[i].borrow, 'ok');
      } else if (a === 'done') {
        var di = +t.getAttribute('data-i'), dn = paceDone().slice();
        closeDrawer();
        if (dn.indexOf(di) < 0) dn.push(di);
        st().paceDone = dn; save();
        if (curPage === 'career' && cvTab() === 'pace') cvSync();
        toast('已完成（自我确认）：' + paceTasks()[di].t, 'ok');
      } else if (a === 'settarget') {
        st().cvTarget = t.getAttribute('data-n'); save(); closeDrawer();
        if (curPage === 'career') cvSync();
        toast('已设为目标岗位：' + st().cvTarget, 'ok');
      }
    });
  }
  /* v68.2 竖向轮播生命周期（复用 UIkit banner-card 契约：4s interval + 环形索引 + 卸载清理） */
  var paceCarouselTimer = null, paceWrapT = null, paceThinkT = null;
  function paceCarouselStop() {
    if (paceCarouselTimer) { clearInterval(paceCarouselTimer); paceCarouselTimer = null; }
    if (paceWrapT) { clearTimeout(paceWrapT); paceWrapT = null; }
    if (paceThinkT) { clearTimeout(paceThinkT); paceThinkT = null; }
  }
  function buildCareerPace(S) {
    paceCarouselStop();
    S.body.style.margin = '76px 24px 24px';
    S.body.style.height = 'auto';
    var row = mk('div', 'cp-row', '', S.body);
    var target = st().cvTarget || '汽车零部件质量检验员';
    var tasks = paceTasks(), done = paceDone(), pct = pacePct();
    /* ---- 左卡 ---- */
    var L = mk('div', 'cp-card cp-left', '', row);
    var hd = mk('div', 'cp-head', '', L);
    img('section-icon', 0, 0, 20, 20, hd);
    T('求职冲刺工作台', { flow: 1, s: 20, lh: 24, w: 900, f: 's', c: 'dk' }, hd);
    var ch = mk('div', 'cp-more', '', hd);
    ch.setAttribute('data-act', 'pacechange');
    T('更换目标岗位', { flow: 1, s: 13, lh: 15.6, w: 400, c: 'more2' }, ch);
    img('arrow12-more', 0, 0, 12, 12, ch, '', 'position:static;flex:none');
    /* 冲刺看板 */
    var bd = mk('div', 'cp-board', '', L);
    var bh = mk('div', 'cp-bhead', '', bd);
    var r1 = mk('div', 'cp-brow', '', bh);
    var g1 = mk('div', 'cp-bg', '', r1);
    T('当前目标岗位：', { flow: 1, s: 14, lh: 17, w: 400, c: 'labgold' }, g1);
    T(target, { flow: 1, s: 18, lh: 22, w: 900, f: 's', c: 'dk' }, g1);
    var g2 = mk('div', 'cp-bg', '', r1);
    T('投递就绪度：', { flow: 1, s: 14, lh: 17, w: 400, c: 'labgold' }, g2);
    T(pct + '%', { flow: 1, s: 22, lh: 26, w: 900, f: 's', col: '#009A44' }, g2);
    var bar = mk('div', 'cp-bar', '', bh);
    mk('i', '', 'width:' + pct + '%', bar);
    var ts = mk('div', 'cp-tasks', '', bd);
    tasks.forEach(function (tk, i) {
      var dn = done.indexOf(i) >= 0;
      var tr = mk('div', 'cp-task', '', ts);
      if (dn) img(tk.ic || 'pc-ic-done2', 0, 0, 40, 40, tr, 'cp-tic');
      else {
        var num = mk('div', 'cp-num', '', tr);
        T(String(i + 1), { flow: 1, s: 13, lh: 18.2, w: 700, f: 's', col: '#66542C', wd: 40, al: 'center' }, num);
      }
      var tc = mk('div', 'cp-tcol', '', tr);
      T(tk.t, { flow: 1, s: 16, lh: 19, w: 700, c: 'dk' }, tc);
      T(tk.d, { flow: 1, s: 13, lh: 16, w: 400, c: 'sub7' }, tc);
      if (dn) {
        var pl = mk('div', 'cp-donepill', '', tr);
        img('pc-ic-check', 0, 0, 20, 20, pl, '', 'position:static;flex:none');
        T('已完成', { flow: 1, s: 14, lh: 18.2, w: 400, c: 'labg' }, pl);
      } else {
        var gb = mk('div', 'cp-gopill', '', tr);
        gb.setAttribute('data-act', 'pacetask'); gb.setAttribute('data-i', i);
        T(tk.go, { flow: 1, s: 13, lh: 18.2, w: 400, c: 'go7' }, gb);
        img('pc-ar-gold', 0, 0, 12, 12, gb, '', 'position:static;flex:none');
      }
    });
    /* 小鹭有问必答 */
    var cv = mk('div', 'cp-conv', '', L);
    var chd = mk('div', 'cp-chead', '', cv);
    T('小鹭求职助手', { flow: 1, s: 20, lh: 28, w: 700, col: 'rgba(0,17,8,.9)' }, chd);
    T('围绕目标岗位答疑，敏感问题转就业指导老师', { flow: 1, s: 13, lh: 17, w: 400, col: '#798668' }, chd);
    var flow = mk('div', 'cp-flow', '', cv);
    function addOpts(b, opts) {
      if (opts && opts.human) {
        var hb = mk('div', 'cp-ask', '', b);
        hb.setAttribute('data-act', 'pacehuman');
        T('转就业指导老师', { flow: 1, s: 13, lh: 32, w: 500, c: 'go7' }, hb);
      }
      if (opts && opts.tool != null) {
        var tb = mk('div', 'cp-ask', '', b);
        tb.setAttribute('data-act', 'pacetool'); tb.setAttribute('data-i', opts.tool);
        T(opts.tool === 2 ? '开始练习' : '打开简历优化', { flow: 1, s: 13, lh: 32, w: 500, c: 'go7' }, tb);
      }
    }
    function addMsg(who, txt, opts) {
      var m = mk('div', 'cp-msg' + (who === 'user' ? ' user' : ''), '', flow);
      var b;
      if (who === 'user') {
        img('avatar-user', 0, 0, 42, 42, m, 'cp-uava');
        b = mk('div', 'cp-bub user', '', m);
        T(txt, { flow: 1, s: 15, lh: 22.5, w: 400, col: '#1C1B26', al: 'right', k: 'wrap' }, b);
      } else {
        var au = mk('div', 'cp-avaunit', '', m);
        img('pc-mascot', 0, 0, 52, 52, au, '', 'position:static;border-radius:200px');
        var pill = mk('div', 'cp-avapill', '', au);
        T('小鹭求职助手', { flow: 1, s: 8, lh: 10.4, w: 700, col: '#FFFFFF', ls: -.5, wd: 45, al: 'center' }, pill);
        b = mk('div', 'cp-bub' + (opts && opts.think ? ' think' : ''), '', m);
        T(txt, { flow: 1, s: 15, lh: 22.5, w: 400, col: '#1C1B26', k: 'wrap' }, b);
        addOpts(b, opts);
      }
      flow.scrollTop = flow.scrollHeight;
      return { m: m, b: b };
    }
    function resolveThink(th, txt, opts) {
      if (!th.b.isConnected) return;
      th.b.classList.remove('think');
      th.b.innerHTML = '';
      T(txt, { flow: 1, s: 15, lh: 22.5, w: 400, col: '#1C1B26', k: 'wrap' }, th.b);
      addOpts(th.b, opts);
      flow.scrollTop = flow.scrollHeight;
    }
    var pend = tasks.filter(function (x, i) { return done.indexOf(i) < 0; });
    var brief = pend.length
      ? '你的目标岗位「' + target + '」适配复查还差 ' + pend.length + ' 项：' + pend.map(function (x) { return x.t; }).join('；') + '。今天先花 15 分钟完成「' + pend[0].t + '」，就绪度就能到 ' + Math.round((done.length + 1) / tasks.length * 100) + '%。'
      : '差距项已全部完成，投递就绪度 100%。可以生成终版简历，并约一场完整的模拟面试。';
    addMsg('bot', brief);
    addMsg('user', '「PLC 编程调试」实训我还没开始做，你有什么好的学习建议吗？');
    var seedThink = addMsg('bot', '思考中,请稍候...', { think: 1 });
    if (MO) paceThinkT = setTimeout(function () {
      resolveThink(seedThink, '建议先跑「工业网络与组态技术」第 3 讲的 PLC 梯形图示例：15 分钟完成一个电机启停回路仿真，把截图传进成长档案，就是「PLC 编程调试」的第一份证据。需要我把实训指导书找给你吗？');
    }, 1400);
    var sb = mk('div', 'cp-sbar', '', cv);
    var sin = mk('div', 'cp-sin', '', sb);
    img('kb-ic-search', 0, 0, 20, 20, sin);
    var inp = mk('input', 'cp-input', '', sin);
    inp.type = 'text'; inp.placeholder = '问问求职问题，比如：两家 offer 怎么选…';
    var send = mk('div', 'cp-send', '', sb);
    send.setAttribute('data-act', 'pacesend');
    img('pc-send', 0, 0, 22, 22, send);
    function doSend() {
      var q = (inp.value || '').trim();
      if (!q) { toast('先输入问题，再发送', 'info'); return; }
      inp.value = '';
      addMsg('user', q);
      var an = paceAnswer(q);
      var th = addMsg('bot', '思考中,请稍候...', { think: 1 });
      if (MO) setTimeout(function () { resolveThink(th, an.t, an); }, 1100);
      else resolveThink(th, an.t, an);
    }
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') doSend(); });
    /* ---- 右卡：求职工具 ---- */
    var R = mk('div', 'cp-right', '', row);
    var tc = mk('div', 'cp-card cp-tools', '', R);
    var th = mk('div', 'cp-head', '', tc);
    img('section-icon', 0, 0, 20, 20, th);
    T('求职工具', { flow: 1, s: 20, lh: 24, w: 900, f: 's', c: 'dk' }, th);
    var tg = mk('div', 'cp-tgrid', '', tc);
    /* v71：磁片改分层装配（CSS 渐变底 + 精切插画 + 活字 + 查看更多 pill），插画悬停微动 */
    function tileMore(par, x, y, i) {
      var m = mk('div', 'cp-tpill', 'left:' + x + 'px;top:' + y + 'px', par);
      m.setAttribute('data-act', 'pacetool'); m.setAttribute('data-i', i);
      T('查看更多', { flow: 1, s: 10, lh: 13, w: 400, c: 'sub' }, m);
      img('pc-ar-green8', 0, 0, 8, 8, m, '', 'position:static;flex:none');
    }
    var big = mk('div', 'cp-toolbig', '', tg);
    big.setAttribute('data-act', 'pacetool'); big.setAttribute('data-i', 0);
    var bin = mk('div', 'cp-toolbig-in', '', big);
    img('pc-ill1', 17, 40, 380, 347.5, big, 'cp-ill');
    var bt = mk('div', 'cp-tooltxt', '', big);
    T('AI 简历优化诊断', { flow: 1, s: 20, lh: 24, w: 700, col: '#33312E' }, bt);
    T('让经历更具体更好地被看见', { flow: 1, s: 13, lh: 15.6, w: 400, c: 'sub' }, bt);
    tileMore(big, 20, 78, 0);
    var tcol = mk('div', 'cp-toolcol', '', tg);
    function smallTile(i, stops, border, ill, ix, iy, iw, ih, title, desc) {
      var sc = mk('div', 'cp-toolsmall', '', tcol);
      sc.setAttribute('data-act', 'pacetool'); sc.setAttribute('data-i', i);
      sc.style.background = 'linear-gradient(135deg,' + border + ') border-box';
      var sin = mk('div', 'cp-toolsmall-in', '', sc);
      figLin(sin, 248, 112, { h: [[0, 0], [1, .9466], [-.4733, 4.463]], s: stops });
      img(ill, ix, iy, iw, ih, sc, 'cp-ill');
      var stx = mk('div', 'cp-tooltxt sm', '', sc);
      T(title, { flow: 1, s: 16, lh: 19.2, w: 700, col: '#33312E' }, stx);
      T(desc, { flow: 1, s: 12, lh: 14.4, w: 400, c: 'sub' }, stx);
      tileMore(sc, 16, 67, i);
    }
    smallTile(1, [[220, 252, 197, 1, 0], [208, 247, 210, 1, 1]], '#C7EDC7,#D7F5D8', 'pc-ill2', 106, 22, 125, 138.5, '补形象 证件照', '一键回写标准证件照');
    smallTile(2, [[255, 252, 204, 1, 0], [255, 243, 198, 1, 1]], '#FAF4B9,#FAEAD7', 'pc-ill3', 85.5, 48, 152, 106, '练面试 AI面试观战', '模拟作答旁观学话术');
    /* ---- 右卡：前辈足迹 ---- */
    var ac = mk('div', 'cp-card cp-alumni', '', R);
    var ah = mk('div', 'cp-head', '', ac);
    var ahl = mk('div', 'cp-hl', '', ah);
    img('section-icon', 0, 0, 20, 20, ahl);
    T('前辈足迹 · 校友经验库', { flow: 1, s: 20, lh: 24, w: 900, f: 's', c: 'dk' }, ahl);
    var am = mk('div', 'cp-more', '', ah);
    am.setAttribute('data-act', 'pacemore');
    T('查看更多', { flow: 1, s: 13, lh: 15.6, w: 400, c: 'more2' }, am);
    img('arrow12-more', 0, 0, 12, 12, am, '', 'position:static;flex:none');
    var fm = mk('div', 'cp-filters', '', ac);
    var fv = st().paceFilter || 'all';
    [['all', '全部'], ['same', '同目标岗位'], ['民企', '民企'], ['国企', '国企'], ['升学', '升学']].forEach(function (f) {
      var b = mk('div', 'cp-fil' + (fv === f[0] ? ' on' : ''), '', fm);
      b.setAttribute('data-act', 'pacefilter'); b.setAttribute('data-v', f[0]);
      T(f[1], { flow: 1, s: 14, lh: 18.2, w: fv === f[0] ? 900 : 400, col: fv === f[0] ? '#FFFFFF' : '#494759' }, b);
    });
    var list = mk('div', 'cp-list', '', ac);
    var track = mk('div', 'cp-track', '', list);
    var shown = PACE_CASES.filter(function (c) {
      if (fv === 'same') return !!c.same;
      if (fv !== 'all' && fv !== 'same') return c.tag === fv;
      return true;
    });
    function caseCard(c, i) {
      var card = mk('div', 'cp-case', '');
      var chd2 = mk('div', 'cp-case-hd', '', card);
      img(c.ava, 0, 0, 40, 40, chd2, 'cp-cava');
      var cc = mk('div', 'cp-ccol', '', chd2);
      T(c.name + ' · ' + c.year, { flow: 1, s: 16, lh: 22, w: 700, c: 'dk' }, cc);
      T(c.dest, { flow: 1, s: 13, lh: 18, w: 400, c: 'half' }, cc);
      var vb = mk('div', 'cp-view', '', chd2);
      vb.setAttribute('data-act', 'pacecase'); vb.setAttribute('data-i', i);
      T('观摩路径', { flow: 1, s: 14, lh: 18, w: 400, c: 'half' }, vb);
      img('pc-ar-green', 0, 0, 12, 12, vb, '', 'position:static;flex:none');
      var cbd = mk('div', 'cp-case-bd', '', card);
      var ex = mk('div', 'cp-exp', '', cbd);
      img('pc-exp', 0, 0, 75, 22, ex, '', 'position:static;flex:none');
      T(c.insight, { flow: 1, s: 16, lh: 22, w: 500, c: 'ins7', k: 'cp-ins' }, ex);
      var ft = mk('div', 'cp-cfoot', '', cbd);
      var cps = mk('div', 'cp-cchips', '', ft);
      c.chips.forEach(function (cp) {
        var chp = mk('div', 'cp-chipg', '', cps);
        img('pc-ic-hash', 0, 0, 12, 12, chp, '', 'position:static;flex:none');
        T(cp, { flow: 1, s: 11, lh: 14, w: 400, c: 'half' }, chp);
      });
      if (c.borrowPill) {
        var bp = mk('div', 'cp-view', '', ft);
        bp.setAttribute('data-act', 'pacecase'); bp.setAttribute('data-i', i);
        T('观摩路径', { flow: 1, s: 14, lh: 18, w: 400, c: 'half' }, bp);
        img('pc-ar-green', 0, 0, 12, 12, bp, '', 'position:static;flex:none');
      } else {
        var tag = mk('div', 'cp-ctag', '', ft);
        img(c.tic, 0, 0, 12, 12, tag, '', 'position:static;flex:none');
        T(c.tag, { flow: 1, s: 11, lh: 14, w: 400, c: 'half6' }, tag);
      }
      return card;
    }
    shown.forEach(function (c, i) { track.appendChild(caseCard(c, i)); });
    /* 双份轨道供无缝回环；视口恒 3 卡（680=3×216+2×16） */
    if (shown.length > 1) shown.forEach(function (c, i) { track.appendChild(caseCard(c, i)); });
    var pos = 0, n = shown.length, stride = 232, hover = false;
    function apply(anim) {
      track.style.transition = anim ? 'transform .62s cubic-bezier(.22,.9,.3,1)' : 'none';
      track.style.transform = 'translateY(' + (-pos * stride) + 'px)';
    }
    apply(false);
    if (MO && n > 1) {
      paceCarouselTimer = setInterval(function () {
        if (hover || document.hidden || !track.isConnected) return;
        pos = (pos + 1) % (n + 1);
        apply(true);
        if (pos === n) paceWrapT = setTimeout(function () { if (track.isConnected) { pos = 0; apply(false); } }, 700);
      }, 3200);   /* v69.1：用户要求轮播间隔快 20%（4s→3.2s） */
    }
    list.addEventListener('pointerenter', function () { hover = true; });
    list.addEventListener('pointerleave', function () { hover = false; });
    /* ---- 抽屉 ---- */
    function paceTool(i) {
      if (i === 0) openDrawer({ icon: 'idcard', tone: '', title: 'AI 简历优化诊断', sub: '让经历更具体更好地被看见',
        body: '<h4 class="jd-h">诊断结论</h4><p class="jd-duty">简历已完成初步梳理：项目经历 1 段、证书与荣誉 4 项、已整理技能 5 项。当前求职方向与目标岗位「' + target + '」一致。</p><h4 class="jd-h">待完善</h4><p class="jd-duty">个人贡献：把「参与项目」展开为本人承担的任务、采取的行动与形成的成果。</p><p class="jd-duty">成果支撑：选择一份与目标岗位相关的作品、实训记录或项目材料，和简历一起展示。</p>',
        foot: '<button class="btn btn-o" data-dclose>关闭</button><button class="btn btn-p" data-act-toast="AI 简历优化诊断完整流程（演示）">生成诊断报告</button>' });
      else if (i === 1) openDrawer({ icon: 'idcard', tone: '', title: '补形象 证件照', sub: '一键回写标准证件照 · 演示',
        body: '<h4 class="jd-h">证件照回写</h4><p class="jd-duty">上传一寸免冠照后，按简历模板自动裁切、换底并回写到简历头像与成长档案头像，保持求职材料形象统一。</p><h4 class="jd-h">当前状态</h4><p class="jd-duty">档案头像已就位；简历头像待回写。建议与「AI 简历优化诊断」的终版简历一起生成。</p>',
        foot: '<button class="btn btn-o" data-dclose>关闭</button><button class="btn btn-p" data-act-toast="证件照一键回写（演示）">一键回写</button>' });
      else openDrawer({ icon: 'target', tone: '', title: '练面试 AI面试观战', sub: '模拟作答旁观学话术 · 演示',
        body: '<h4 class="jd-h">观战席 · 第 3 场</h4><p class="jd-duty">AI 模拟候选人正在作答「讲一次你发现并解决质量问题的经历」。旁观重点：STAR 结构是否完整、量化数据是否落地、结尾是否闭环。</p><h4 class="jd-h">话术摘记</h4><p class="jd-duty">王学长提示：先讲批次追溯情境，再讲标识上报动作，最后讲闭环结果。轮到你作答时可直接复用该骨架。</p>',
        foot: '<button class="btn btn-o" data-dclose>关闭</button><button class="btn btn-p" data-paceact="done" data-i="4">完成本次练习</button>' });
    }
    function paceCase(i) {
      var c = PACE_CASES[i];
      openDrawer({ icon: 'idcard', tone: '', title: c.name + ' · 求职路径', sub: c.year + ' · ' + c.tag + ' · ' + c.dest,
        body: '<h4 class="jd-h">在校路径回顾</h4>' + c.path.map(function (p) { return '<p class="jd-duty"><b>' + p[0] + '</b>　' + p[1] + '</p>'; }).join('') +
          '<h4 class="jd-h">求职心得</h4><p class="jd-duty">「' + c.insight + '」</p>' +
          '<h4 class="jd-h">可借鉴材料</h4><p class="jd-duty">' + c.material + '（已脱敏，经教师审核）</p>',
        foot: '<button class="btn btn-o" data-dclose>关闭</button><button class="btn btn-p" data-paceact="borrow" data-i="' + i + '">加入我的冲刺清单</button>' });
    }
    S.act = function (a, t) {
      if (a === 'cvtab') { st().cvTab = t.getAttribute('data-v'); save(); cvSync(); return true; }
      if (a === 'pacechange') { st().cvTab = 'roam'; save(); cvSync(); toast('在岗位匹配中检索岗位并设为目标', 'info'); return true; }
      if (a === 'pacetask') {
        var tk = paceTasks()[+t.getAttribute('data-i')];
        if (!tk) return true;
        if (tk.act === 'archive') window.go('archive');
        else if (tk.act === 'mock') paceTool(2);
        else if (tk.act === 'case') paceCase(tk.ci);
        return true;
      }
      if (a === 'pacesend') { doSend(); return true; }
      if (a === 'pacehuman') { toast('已转交就业指导老师陈老师（演示）', 'ok'); return true; }
      if (a === 'pacetool') { paceTool(+t.getAttribute('data-i')); return true; }
      if (a === 'pacefilter') { st().paceFilter = t.getAttribute('data-v'); save(); cvSync(); return true; }
      if (a === 'pacecase') { paceCase(+t.getAttribute('data-i')); return true; }
      if (a === 'pacemore') { toast('校友经验库更多案例（演示）', 'info'); return true; }
      return false;
    };
    paceDocBind();
    R.style.height = L.offsetHeight + 'px';
    if (CAP) {
      var fitCap = function () {
        var h = L.offsetHeight;
        R.style.height = h + 'px';
        S.body.style.height = h + 'px';
        setH(76 + h + 48);
      };
      fitCap();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (SH && SH.body === S.body) fitCap(); });
    }
  }
  function buildCareer(S) {
    cvSwitch(SH.top);
    var tab = cvTab();
    if (tab === 'dev') return buildCareerDev(S);
    if (tab === 'roam') return buildCareerRoam(S);
    if (tab === 'pace') return buildCareerPace(S);
    st().mapLayers = st().mapLayers || { jobs: true, ind: true, route: true, label: true };
    var availH = CAP ? 844 : S.scr.clientHeight - 100;
    S.body.style.margin = '76px 24px 24px';
    S.body.style.height = availH + 'px';
    var row = mk('div', 'cm-row', '', S.body);
    /* ---- 左卡 ---- */
    var L = box('cm-card cm-left', 0, 0, 1240, availH, row);
    var lh = mk('div', 'cm-head', '', L);
    img('section-icon', 0, 2, 20, 20, lh);
    T('环太湖岗位地图', { x: 28, y: 0, s: 20, lh: 24, w: 900, f: 's', c: 'dk' }, lh);
    var stats = mk('div', 'cm-stats', '', L);
    var proN = allJobs().filter(function (x) { return x.tag === '专业相关'; }).length;
    [[String(allJobs().length), '在库岗位'], [String(CITIES.length), '覆盖城市'],
     [String(proN), '专业相关'], [st().city ? (CITIES.find(function (c) { return c.id === st().city; }) || {}).name || '全部' : '全部', '当前范围']].forEach(function (s2) {
      var cd = mk('div', 'cm-stat', '', stats);
      /* v52：卡宽 flex 自适应(≈286)，固定 wd252 左锚致中心偏左；改满宽居中 */
      var sn = T(s2[0], { x: 0, y: 16, s: 24, lh: 28.8, w: 700, f: 's', col: '#0C1F1A', al: 'center' }, cd);
      sn.style.width = '100%';
      var sl = T(s2[1], { x: 0, y: 48.8, s: 16, lh: 19.2, w: 400, col: '#596E5C', al: 'center' }, cd);
      sl.style.width = '100%';
    });
    var mapH = availH - 186;
    var map = box('cm-map', 0, 0, 1192, mapH, L);
    map.id = 'cmMap';
    var pan = mk('div', 'cm-pan', '', map);
    pan.id = 'cmPan';
    img('career-map', 0, 0, 1192, mapH, pan, 'cm-art');
    CAREER_ROUTES.forEach(function (r) {
      img(r[0], r[1], r[2], r[3], r[4], pan, 'cm-route');
      img(r[0], r[1], r[2], r[3], r[4], pan, 'cm-route cm-route-fly');
    });
    T('太 湖', { x: 558.6, y: 308.56, s: 36, lh: 43.2, w: 900, f: 's', col: '#FFFFFF', wd: 81, al: 'center', k: 'cm-lake' }, pan);
    CAREER_NODES.forEach(function (n) {
      var g = mk('div', 'cm-node' + (n.row ? ' row' : '') + (st().city === n.id ? ' on' : ''), 'left:' + n.x + 'px;top:' + n.y + 'px', pan);
      g.setAttribute('data-act', 'cmcity'); g.setAttribute('data-id', n.id);
      /* v35：删除自造白环残留（设计稿 60:4499 仅为尺寸 wrapper、无描边）；徽章脉冲环同删 */
      var bd = mk('i', 'cm-badge' + (n.gold ? ' gold' : ''), 'width:' + n.d + 'px;height:' + n.d + 'px;border-width:' + n.sw + 'px', g);
      /* v33b：数字改 flex 居中。原 left:0 绝对定位相对描边内缘(padding box)放置，被 sw 描边推偏右/下；
         flex 居中作用于对称的 padding box，数字墨迹对准圆心（badge 中心）。
         v53：数字按 allJobs() 该城市实计，不再用配置写死值（总数 = 各徽章之和）。 */
      var cnt = allJobs().filter(function (j) { return j.city === n.id; }).length;
      T(String(cnt), { flow: 1, s: n.fs, lh: n.fs * 1.3, w: 700, col: '#FFFDF6', k: 'cm-num' }, bd);
      var tb = mk('div', 'cm-ntext', '', g);
      T(n.name, { flow: 1, s: 20, lh: 24, w: 900, f: 's', col: '#FFFFFF', al: 'center', k: 'cm-name' }, tb);
      T(n.ring, { flow: 1, s: n.ringGray ? 15 : 16, lh: 19.2, w: 400, col: n.ringGray ? '#5F6F66' : '#FFFFFF', al: 'center', k: 'cm-ring' }, tb);
      if (n.pill) {
        var pl = box('cm-pill' + (n.white ? ' white' : ''), 0, 0, 0, n.white ? 27 : 30, g);
        T(n.pill, { flow: 1, s: n.white ? 14.3 : 14, lh: n.white ? 17.2 : 16.8, w: n.white ? 400 : 500, col: n.white ? '#009A44' : '#FFFFFF' }, pl);
      }
    });
    /* 浮层（不随平移缩放） */
    var com = box('cm-glass cm-commute', 20, 20, 176, 94, map);
    T('本校出发 · 通勤示意', { x: 16, y: 12, s: 12, lh: 14.4, w: 500, col: '#3D4A44' }, com);
    [['长兴', '约 40 分钟'], ['德清', '约 30 分钟'], ['苏州', '约 1 小时 · 高铁']].forEach(function (r, i) {
      T(r[0], { x: 16, y: 34 + i * 18, s: 10, lh: 12, w: 400, col: '#5F6F66' }, com);
      /* 值列右缘钉在卡内容右缘 160（176-16）；宽须容纳最长值「约 1 小时 · 高铁」≈69px，
         否则 nowrap 溢出时 Chrome 改左对齐、文字冲出卡右缘（v33 实测 ink r493.8>卡右488） */
      T(r[1], { x: 60, y: 34 + i * 18, s: 10, lh: 12, w: 400, col: '#5F6F66', wd: 100, al: 'right' }, com);
    });
    var lay = box('cm-glass cm-layers', 849, 20, 323, 44, map);
    T('图层', { flow: 1, s: 10, lh: 12, w: 400, col: '#5F6F66' }, lay);
    [['jobs', '岗位点'], ['ind', '产业带'], ['route', '通勤线'], ['label', '地名']].forEach(function (k) {
      var b = box('cm-lbtn' + (st().mapLayers[k[0]] ? ' on' : ''), 0, 0, 0, 20, lay);
      b.setAttribute('data-act', 'cmlayer'); b.setAttribute('data-k', k[0]);
      T(k[1], { flow: 1, s: 10, lh: 12, w: 400, col: '#F5F1E2' }, b);
    });
    var rst = box('cm-lbtn rst', 0, 0, 0, 20, lay);
    rst.setAttribute('data-act', 'cmreset');
    img('cm-ic-reset', 0, 4, 11, 11, rst);
    T('重置', { flow: 1, s: 10, lh: 12, w: 400, col: '#A8842E' }, rst);
    var cps = box('cm-compass', 20, 290.5, 52, 52, map);
    img('cm-compass', 18.85, 8.5, 14.3, 34.96, cps);
    T('N', { x: 0, y: 56, s: 14.3, lh: 17.2, w: 400, col: '#FFFFFF', wd: 52, al: 'center' }, cps);
    var leg = box('cm-glass cm-legend', 1012, 526, 160, 112, map);
    T('图例', { x: 16, y: 12, s: 12, lh: 14.4, w: 500, col: '#3D4A44' }, leg);
    [['cm-lg1', '在库岗位 · 点越大越多'], ['cm-lg2', '本校所在 · 湖州'], ['cm-lg3', '产业带 · 城市标签'], ['cm-lg4', '本校辐射 · 点击城市筛选']].forEach(function (r, i) {
      mk('i', 'cm-lgi ' + r[0], 'left:' + (i === 3 ? 17 : 16) + 'px;top:' + (34 + i * 18) + 'px', leg);
      T(r[1], { x: 34, y: 34 + i * 18, s: 10, lh: 12, w: 400, col: '#5F6F66', wd: 110 }, leg);
    });
    /* ---- 右卡 ---- */
    var R = box('cm-card cm-right', 0, 0, 360, availH, row);
    var rh = mk('div', 'cm-head', '', R);
    img('section-icon', 0, 2, 20, 20, rh);
    T('岗位列表', { x: 28, y: 0, s: 20, lh: 24, w: 900, f: 's', c: 'dk' }, rh);
    var listH = availH - 88;
    var list = mk('div', 'cm-list', '', R);
    list.id = 'cmList';
    list.style.height = (listH + 18) + 'px';   /* +18 补偿 padding-bottom，滚动视口仍 listH（v33 投影留白） */
    cmJobs().forEach(function (j) { list.appendChild(cmCard(j)); });
    S.bars = [sbar(list, R, 348, 62, listH)];
    /* 地图拖拽平移 + 滚轮缩放（区内），区外滚轮只滚列表 */
    var vt = { x: 0, y: 0, k: 1 };
    function base() { return 1; }
    function apply() {
      var s2 = base() * vt.k;
      vt.x = Math.max(Math.min(0, 1192 - 1192 * s2), Math.min(0, vt.x));
      vt.y = Math.max(Math.min(0, mapH - mapH * s2), Math.min(0, vt.y));
      pan.style.transform = 'translate(' + vt.x + 'px,' + vt.y + 'px) scale(' + s2 + ')';
    }
    var drag = null;
    map.addEventListener('pointerdown', function (e) {
      if (e.target.closest('[data-act]')) return;
      drag = { x: e.clientX, y: e.clientY, vx: vt.x, vy: vt.y, moved: false, id: e.pointerId };
    });
    map.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.moved && Math.abs(dx) + Math.abs(dy) > 4) { drag.moved = true; try { map.setPointerCapture(drag.id); } catch (err) {} }
      if (drag.moved) { vt.x = drag.vx + dx; vt.y = drag.vy + dy; apply(); }
    });
    map.addEventListener('pointerup', function () {
      if (drag && drag.moved) { map.__suppress = true; setTimeout(function () { map.__suppress = false; }, 0); }
      drag = null;
    });
    map.addEventListener('wheel', function (e) {
      e.preventDefault();
      var r = map.getBoundingClientRect(), s0 = base() * vt.k;
      var k1 = Math.max(1, Math.min(4, vt.k * Math.exp(-e.deltaY * 0.0016)));
      var s1 = base() * k1, px = e.clientX - r.left, py = e.clientY - r.top;
      vt.x = px - (px - vt.x) * (s1 / s0); vt.y = py - (py - vt.y) * (s1 / s0); vt.k = k1;
      apply();
    }, { passive: false });
    apply();
    S.onH = function (H) {
      var ah = S.scr.clientHeight - 100;
      S.body.style.height = ah + 'px';
      L.style.height = ah + 'px'; R.style.height = ah + 'px';
      var mh = ah - 186;
      map.style.height = mh + 'px';
      mapH = mh;
      list.style.height = (ah - 88 + 18) + 'px';
      S.bars[0].setH(ah - 88);
      apply();
    };
    S.act = function (a, t) {
      if (a === 'cvtab') { st().cvTab = t.getAttribute('data-v'); save(); cvSync(); return true; }
      if (a === 'cmcity') {
        if (map.__suppress) return true;
        var id = t.getAttribute('data-id');
        st().city = st().city === id ? null : id; save();
        cmSync(true);   /* v35：局部刷新，左地图/壳不动 */
        return true;
      }
      if (a === 'cmlayer') {
        var k = t.getAttribute('data-k');
        st().mapLayers[k] = !st().mapLayers[k]; save();
        t.classList.toggle('on', st().mapLayers[k]);
        map.classList.toggle('hide-' + k, !st().mapLayers[k]);
        return true;
      }
      if (a === 'cmreset') {
        st().mapLayers = { jobs: true, ind: true, route: true, label: true }; st().city = null; save();
        vt.x = 0; vt.y = 0; vt.k = 1; apply();
        [].forEach.call(lay.querySelectorAll('.cm-lbtn[data-k]'), function (b) { b.classList.toggle('on', st().mapLayers[b.getAttribute('data-k')]); });
        ['jobs', 'ind', 'route', 'label'].forEach(function (k2) { map.classList.toggle('hide-' + k2, !st().mapLayers[k2]); });
        cmSync(true);
        return true;
      }
      if (a === 'cmsetjob') { setJob(t.getAttribute('data-id')); return true; }
      if (a === 'cmjob') { jobDrawer(t.getAttribute('data-id')); return true; }
      return false;
    };
    /* v35：页内局部刷新 —— 只更新节点选中态 / 当前范围统计 / 右列卡片（错峰出现），
       不重建壳与地图，保留拖拽/缩放视图与滚动位置，杜绝「点按钮整页刷新」。 */
    function cmSync(anim) {
      [].forEach.call(map.querySelectorAll('.cm-node'), function (g) { g.classList.toggle('on', g.getAttribute('data-id') === st().city); });
      var sv = L.querySelectorAll('.cm-stat')[3];
      if (sv) { var vi = sv.querySelector('.dt i'); if (vi) vi.textContent = st().city ? ((CITIES.find(function (c) { return c.id === st().city; }) || {}).name || '全部') : '全部'; }
      list.innerHTML = '';
      var js = cmJobs();
      js.forEach(function (j, i) {
        var cd = cmCard(j);
        if (anim && MO) { cd.classList.add('cm-enter'); cd.style.setProperty('--d', (i * 45) + 'ms'); }
        list.appendChild(cd);
      });
      if (anim && MO) setTimeout(function () {
        [].forEach.call(list.querySelectorAll('.cm-enter'), function (el) { el.classList.remove('cm-enter'); el.style.removeProperty('--d'); });
      }, js.length * 45 + 460);
      list.scrollTop = 0;
      if (S.bars && S.bars[0]) S.bars[0].sync();
    }
    cmSyncFn = cmSync;
    ['jobs', 'ind', 'route', 'label'].forEach(function (k) { map.classList.toggle('hide-' + k, !st().mapLayers[k]); });
    if (CAP) setH(968);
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
    var navs = [];   /* v19：导航在 AK 数据就位后建（徽章计数与右卡同源），见 AK.forEach 之后 */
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
    /* v43：中栏「人物形象 + 综合成长分」随可视高铺满 —— W1 取 max(825, 列高)，
       成长分卡吃掉剩余高度、AI 分析条锚卡底；中栏不出现横纵双滚动条（x 恒 hidden、y 仅矮窗兜底且隐藏原生条） */
    var W1H = Math.max(825, LH - 40);
    var W1 = mk('div', '', 'position:relative;width:920px;height:' + W1H + 'px', C1);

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
    var sc = box('bg-g99 sk-e5', 0, 431, 920, Math.max(394, W1H - 431), W1, 'border-radius:20px;overflow:hidden');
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
    /* v45：六边形上下两维标签是稿面独立 TEXT（38:7111/38:7114），切图只 bake 了四侧 → 补 DOM 文本，六维齐全 */
    T('课程学习', { x: 701.7, y: 50.6, s: 9.3946, lh: 13.1524, w: 400, col: '#5F6F66', wd: 37, al: 'center' }, sc);
    T('绿色素养', { x: 701.7, y: 222.0, s: 9.3946, lh: 13.1524, w: 400, col: '#5F6F66', wd: 37, al: 'center' }, sc);
    [[614.5, '#229971', 631.5, '本人', 24], [675.5, '#4FADC4', 692.5, '班级平均', 48],
     [760.5, '#C19A3D', 777.5, '专业平均', 48]].forEach(function (l) {
      box('', l[0], 242, 9, 9, sc, 'border-radius:3px;background:' + l[1]);
      T(l[3], { x: l[2], y: 238, s: 12, lh: 16.8, w: 400, col: '#5F6F66', wd: l[4], al: 'center' }, sc);
    });
    var ab = box('d2d-ai', 20, 275, 880, 99, sc, 'border-radius:16px;--fa:177.8003deg;--sa:173.5812deg');
    ab.style.top = 'auto'; ab.style.bottom = '20px';   /* v43：AI 分析条锚卡底，卡增高时构图不散 */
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

    /* ---- 右列 34:4068（400 宽，六卡统一模板，内容 1992，列内独立滚动） ---- */
    var C2 = mk('div', 'd2d-acol2', 'left:960px;top:20px;width:400px;height:' + (LH - 40) + 'px', R);
    var W2 = mk('div', '', 'position:relative;display:flex;flex-direction:column;gap:16px;width:400px', C2);
    /* 逐卡数据全部取自 Figma 六节点；rows=[icon,标签,值,色,顶对齐19] chips=[宽,色调,文案] */
    var AK = [
      { title: '维度1 · 课程学习', weight: 30, grad: true, num: '71', ns: 30, nlh: 36, hh: 14, hg: 4, hug: true,
        rows: [['arch-list16', '班级排名', '16 / 42', '#166349'],
               ['arch-rise16', '优于班级平均 68', '+3', '#166349'],
               ['arch-warn16', '低于专业平均 74', '-3', '#A8402F']],
        A: [[77, 'g', '课堂出勤稳'], [87, 'g', '制图预习在做']],
        B: [[142, 'y', '实验报告读数与单位规范']],
        ai: 'GPA 高于班级均值，但「实验报告读数与单位规范」正确率只有 51%，先把这一项补上最划算。' },
      { title: '维度2 · 证书技能', weight: 15, grad: false, num: '32', ns: 30, nlh: 36, hh: 14, hg: 4, hug: true,
        rows: [['arch-warn16', '低于班级平均 45', '-13', '#A8402F'],
               ['arch-warn16', '低于专业平均 50', '-18', '#A8402F'],
               ['arch-list16', '班级排名', '42 / 42', '#166349']],
        A: [[98, 'g', '证书意识已建立']],
        B: [[98, 'y', '低压电工操作证'], [109, 'y', '新能源汽车维修工']],
        ai: '证书都还没启动。低压电工操作证的报名通常在年初，先把时间问清楚，别等通知。' },
      { title: '维度3 · 实践经历', weight: 20, grad: false, num: '45', ns: 30, nlh: 36, hh: 16, hg: 5, hug: false,
        rows: [['arch-rise16', '优于班级平均 40', '+5', '#166349'],
               ['arch-warn16', '低于专业平均 48', '-3', '#A8402F'],
               ['arch-list16', '班级排名', '42 / 42', '#166349']],
        A: [[98, 'g', '检验记录进行中']],
        B: [[109, 'y', '检验岗位认识实习']],
        ai: '有一次进行中的实践，把它做完并留下记录，比再报一个新活动更有用。' },
      { title: '维度4 · 绿色素养', weight: 15, grad: true, num: '71', ns: 34, nlh: 34, hh: 16, hg: 5, hug: false,
        rows: [['arch-rise16', '优于班级平均 62', '+9', '#166349'],
               ['arch-rise16', '优于专业平均 66', '+5', '#166349'],
               ['arch-list16', '班级排名', '7 / 42', '#166349', 1]],
        A: [[98, 'g', '用电与回收观察']],
        B: [[131, 'y', '废旧电池回收志愿行动']],
        ai: '绿色素养是湖职的育人特色，也是你现在的长板；把回收志愿行动报上，证据链就齐了。' },
      { title: '维度5 · 资源使用', weight: 10, grad: true, num: '39', ns: 34, nlh: 34, hh: 16, hg: 5, hug: false,
        rows: [['arch-warn16', '低于班级平均 50', '-11', '#A8402F'],
               ['arch-warn16', '低于专业平均 55', '-16', '#A8402F'],
               ['arch-list16', '班级排名', '39 / 42', '#166349']],
        A: [[109, 'g', '泛雅与图书馆已用']],
        B: [[101, 'y', 'AI 工具使用偏少']],
        ai: '资源点开得偏少。学伴推荐的补强包与图书都在资源中心，点一次就会记一次足迹。' },
      { title: '维度6 · 成长记录', weight: 10, grad: true, num: '44', ns: 34, nlh: 34, hh: 16, hg: 5, hug: false,
        rows: [['arch-rise16', '优于班级平均 40', '+4', '#166349'],
               ['arch-warn16', '低于专业平均 46', '-2', '#A8402F'],
               ['arch-list16', '班级排名', '15 / 42', '#166349']],
        A: [[98, 'g', '记录习惯养成中']],
        B: [[87, 'y', '记录条数偏少']],
        ai: '记录还少。写下来才算数——一条具体的记录比十句「我学了」有用。' }
    ];
    AK.forEach(function (o) { aCardU(W2, o); });
    /* v19 左导航 = 右列六维度卡索引：徽章 = 该卡维度分 + 统一单位「分」（与右卡大数字同源同值） */
    ANAV.forEach(function (n, i) {
      var b = mk('div', 'd2d-anav', 'top:' + (302 + i * 46) + 'px', LC);
      b.setAttribute('data-act', 'anav'); b.setAttribute('data-i', i);
      paintAnav(b, i, i === 0, AK[i].num + ' 分');
      navs.push(b);
    });

    /* 列内滚动条（舞台语言）+ 视口自适应：左卡与内卡始终等于可视高，菜单永不滚动 */
    S.bars = [];
    if (!CAP) S.bars.push(sbar(C2, R, 1366, 20, LH - 40));
    S.onH = function (H) {
      var lh = H - 115;
      LC.style.height = lh + 'px'; R.style.height = lh + 'px';
      bot.style.top = Math.max(582, lh - 62) + 'px';
      C1.style.height = (lh - 40) + 'px'; C2.style.height = (lh - 40) + 'px';
      var w1h = Math.max(825, lh - 40);
      W1.style.height = w1h + 'px';
      sc.style.height = Math.max(394, w1h - 431) + 'px';
      /* CAP 须双轴 visible：hidden+visible 会被 CSS 计算成 auto，裁掉 orbit 上溢的稿面像素 */
      C1.style.overflowX = CAP ? 'visible' : 'hidden';
      C1.style.overflowY = CAP ? 'visible' : ((lh - 40 < 825) ? 'auto' : 'hidden');
      if (S.bars[0]) S.bars[0].setH(lh - 40);
    };
    S.onH(S.H);

    /* 交互：菜单高亮 + 右列定位 / 学年切换 / 维度循环 */
    var TERMS = ['2026-2027 学年第一学期', '2026-2027 学年第二学期', '2025-2026 学年第二学期'], ti = 0, ni = 0;
    function paintNavs() { navs.forEach(function (b, i) { paintAnav(b, i, i === ni, AK[i].num + ' 分'); }); }
    /* 滚动spy：右列滚到哪张卡，左导航高亮就跟到哪（rAF 节流） */
    var spyQ = false;
    C2.addEventListener('scroll', function () {
      if (spyQ) return; spyQ = true;
      requestAnimationFrame(function () {
        spyQ = false;
        var idx = 0;
        [].forEach.call(W2.children, function (c, i) { if (c.offsetTop <= C2.scrollTop + 60) idx = i; });
        if (idx !== ni) { ni = idx; paintNavs(); }
      });
    });
    S.act = function (a, t) {
      if (a === 'anav') {
        ni = +t.getAttribute('data-i');
        paintNavs();
        C2.scrollTop = W2.children[ANAV[ni][3]].offsetTop;
        setGold(ANAV[ni][4]);
        toast('已定位：维度' + (ni + 1) + ' · ' + ANAV[ni][0] + '（' + AK[ni].num + ' 分）');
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
        /* v42：首页学伴真输入框 —— 快捷问题填入 textarea 并聚焦；学伴舞台仍走占位文填充 */
        if (page === 'today') { var ti = document.getElementById('d2dChatInput'); if (ti) { ti.value = q; ti.focus(); } }
        else fillInput(page === 'chat' ? 'd2dStgPh' : 'd2dChatPh', q);
        toast('已填入问题：' + q);
      } else if (a === 'send') {
        /* 空态是禁用观感：点了给一句引导，不假装在思考 */
        if (t.classList.contains('d2d-send') && !t.classList.contains('on')) {
          toast('先输入问题，或点一条快捷问题');
          return;
        }
        /* v42：首页读真 textarea.value；学伴舞台 / 对话页仍读占位文（其输入框形态未改） */
        var ask;
        if (page === 'today') {
          var ti2 = document.getElementById('d2dChatInput');
          ask = ti2 ? ti2.value.trim() : '';
        } else {
          var ph = document.getElementById(page === 'conv' ? 'd2dConvPh' : 'd2dStgPh');
          ask = ph ? ph.textContent.trim() : '';
          if (ph && ask === (ph.getAttribute('data-ph') || '').trim()) ask = '';
        }
        if (!ask) { toast('先输入问题，或点一条快捷问题'); return; }
        /* v19：舞台 8 个快捷胶囊无论点哪条，发送后统一进稿面演示那一问一答（55:5697） */
        if (page === 'chat' && CAPS_L.concat(CAPS_R).some(function (c) { return c[3] === ask; })) ask = CV_CANON;
        /* 发送 → 「问题已发送」对话态 55:5697；首页发送即联动小鹭学伴二级页，气泡带走本次问题 */
        render('conv', ask);
      } else if (a === 'cvq') {
        var cq = t.getAttribute('data-q');
        fillInput('d2dConvPh', cq);
        toast('已填入问题：' + cq);
      } else if (a === 'cvnew') {
        render('chat');
      } else if (a === 'cvhist') {
        var hq = t.getAttribute('data-q');
        if (hq === CV_CANON || CV_QA[hq]) render('conv', hq);
        else toast('已打开历史对话：' + nm);
      } else if (a === 'cvcopy') {
        var ab = document.getElementById('d2dCvAns');
        var ctxt = ab ? [].map.call(ab.querySelectorAll('.dt'), function (e) { return e.textContent; }).join('\n') : '';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(ctxt).then(function () { toast('已复制回答到剪贴板'); },
            function () { toast('复制未获授权，请手动选择文本'); });
        } else toast('当前环境不支持剪贴板，请手动选择文本');
      } else if (a === 'cvlike' || a === 'cvdislike') {
        toast(t.classList.toggle('lit') ? (a === 'cvlike' ? '已点赞，谢谢反馈' : '已点踩，我会改进这一条回答') : '已取消反馈');
      } else if (a === 'cvrefresh') {
        var bq = document.querySelector('.d2d-cv-bub .dt');
        render('conv', bq ? bq.textContent : CV_CANON);
        toast('已重新生成回答（演示）');
      } else if (a === 'cvshare') {
        toast('分享链接已生成（演示）');
      } else if (a === 'cvmore') {
        toast('更多操作：收藏 / 导出 / 反馈（演示）');
      } else if (a === 'cvexit') {
        toast('已退出资源全屏（演示）');
      } else if (a === 'cvcollapse') {
        toast('收起对话列表（演示）');
      } else if (a === 'cvattach') {
        toast('上传图片，我来识别并整理成表格（演示）');
      } else if (a === 'cvdoc') {
        toast('上传实训报告，我按评分点逐条批阅（演示）');
      } else if (a === 'cvkp') {
        toast('展开知识点：' + nm);
      } else if (a === 'cvres') {
        toast('打开资源：' + nm);
      } else if (a === 'cvpractice' || a === 'cvaiapp') {
        toast('进入' + nm + '（演示）');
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
  /* v36：壳复用 —— 跨二级页只重建右侧内容区，侧栏/顶栏 DOM 保留（仅原位更新激活态与标题），
     杜绝「切一级菜单整页刷新」。capture 仍走整壳重建以保证对稿口径。 */
  function syncShell(page) {
    var M = META[page] || META.today;
    SH.M = M; SH.page = page;
    navSet().forEach(function (n) {
      var on = n[2] === page || (page === 'conv' && n[2] === 'chat');
      var b = SH.side.querySelector('.d2d-nav[data-nav="' + n[2] + '"]');
      if (!b) return;
      b.classList.toggle('on', on);
      var nm = 'nav-' + n[0] + (on ? '-on' : '-off');
      var ic = b.querySelector('.di');
      if (ic) ic.src = (window.__D2D_ASSETS && window.__D2D_ASSETS[nm]) || ('assets/d2d/' + nm + '.png');
      var dt = b.querySelector('.dt');
      if (dt) {
        dt.style.fontWeight = on ? 900 : 500;
        dt.classList.toggle('off', !on);
        var ti = dt.querySelector('i');
        if (ti) ti.style.color = mix2(P[on ? 'navon' : 'navoff'][0], P[on ? 'navon' : 'navoff'][1]);
      }
      var bar = b.querySelector('.d2d-navbar');
      if (on && !bar) mk('div', 'd2d-navbar', 'top:11.5px', b);
      if (!on && bar) bar.remove();
    });
    var dts = SH.top.querySelectorAll('.dt');
    if (dts[0] && dts[0].querySelector('i')) dts[0].querySelector('i').textContent = M.t;
    if (dts[1] && dts[1].querySelector('i')) {
      dts[1].querySelector('i').textContent = M.c;
      dts[1].style.left = (36 + M.t.length * 20) + 'px';
      dts[1].style.display = '';
    }
    /* v53：离开岗位探索时移除三档切换控件 */
    if (page !== 'career') { var sw0 = SH.top.querySelector('.cv-switch'); if (sw0) sw0.remove(); }
  }
  function buildBody(page, S, ask) {
    /* v41：nofx（档案页不滚动）须按页收回 —— v36 壳复用保留同一 .d2d-body，
       离开档案后 overflow:hidden 残留会废掉其它页滚轮（自绘条拖拽仍可用 = 用户报的症状） */
    S.scr.classList.toggle('nofx', page === 'archive');
    if (page === 'chat') {
      buildStage(S.body);
    } else if (page === 'conv') {
      buildConv(S, ask);
    } else if (page === 'path') {
      buildPathD2D(S);
    } else if (page === 'career') {
      buildCareer(S);
    } else if (page === 'archive') {
      buildArchive(S);
    } else if (page === 'kb') {
      buildKb(S);
    } else if (page === 'today') {
      var L = mk('div', '', 'position:absolute;left:0;top:0;width:1180px', S.body);
      var R = mk('div', '', 'position:absolute;left:1196px;top:0;width:420px', S.body);
      /* v16 首页内容原点 y=76（顶栏带 76 高），容器底留 24 → 76+1145+24=1245，
         稿面画板 1269（含 scroll 顶 12 / 底 12） */
      S.body.style.margin = '76px 24px 24px';
      buildAlmanac(L); buildRes(L); buildPlan(L); buildCourses(L); buildFeed(L);
      buildChatCard(R); buildStudy(R); buildTasks(R);
      /* v19：L/R 为绝对定位 → body 自身高 0，滚到底会贴边；显式补内容高，底留 24 由 body margin 给出 */
      if (!CAP) S.body.style.height = Math.max(L.scrollHeight, R.scrollHeight) + 'px';
    } else {
      /* 三年路径 / 岗位地图 / 资源中心：旧原型内容搬进统一壳，顶栏与侧栏共用首页参数 */
      var host = mountLegacy(S.body);
      /* legacy host 绝对定位 → body 盒高恒 0，RO 须观察 host 才能感知内容长高 */
      if (!CAP && host && SH.ro) SH.ro.observe(host);
      /* v21：岗位地图运行态填充可视高 —— 外层不滚，地图拖拽/缩放、岗位列表独立滚 */
      if (page === 'career' && !CAP && host) {
        host.classList.add('lg-fill');
        /* legacy  host 顶补偿 -12：底 margin 收 12 才能让面板底距奶油卡底 24 且外层零滚动 */
        S.body.style.margin = '76px 24px 12px';
        S.body.style.height = (S.scr.clientHeight - 88) + 'px';
        S.onH = function (H) {
          host.style.setProperty('--d2dH', H + 'px');
          S.body.style.height = (S.scr.clientHeight - 88) + 'px';
        };
      }
      /* capture 整页截图：先按整卡边界收口内滚列表，再按旧内容自然高反推舞台高
         （legacy 顶补偿 -12 → H = h - 12 + 115） */
      if (CAP && host) {
        capFitLists(host);
        setH(Math.ceil(host.getBoundingClientRect().height) + 103);
        capRefit(S, host);
      }
    }
  }
  function render(page, ask) {
    var app = document.getElementById('d2dApp');
    if (!app) return;
    /* v68.1：从他页进入岗位探索（含首载）一律回第一页签；页内切档走 cvSync 不受影响 */
    if (page === 'career' && curPage !== 'career') { st().cvTab = 'map'; save(); }
    if (page !== 'career') paceCarouselStop();
    moClean();   /* 换页先断 IO / 清计时器，避免旧舞台的揭示回调落到新节点上 */
    /* cap 类必须先挂：旧原型内滚区的放开规则依赖它，否则舞台高会按未放开的内容算 */
    if (CAP) { app.classList.add('cap'); document.documentElement.classList.add('cap'); }
    var reuse = !CAP && SH && SH.stage && SH.stage.isConnected && SH.role === roleNow();
    var S;
    if (reuse) {
      S = SH; syncShell(page); restorePage();
      S.body.innerHTML = ''; S.body.style.cssText = '';
      S.bars = null; S.onH = null; S.act = null;
    } else S = buildShell(page);
    buildBody(page, S, ask);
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
    if (SH && SH.ro) { try { SH.ro.disconnect(); } catch (e) {} }
    restorePage();
    if (app) { app.classList.remove('on', 'cap', 'mo'); app.innerHTML = ''; }
    document.documentElement.classList.remove('cap');
    document.body.style.height = '';
    document.body.classList.remove('d2d-on');
    SH = null;
    curPage = null;
  }

  paceDocBind();   /* v68：抽屉委托模块级登记，roam 阶段即可用 */
  window.addEventListener('resize', fit);
  window.D2D = { render: render, hide: hide, fit: fit, moFreeze: moFreeze, studyRoll: studyRollRefresh, cmSync: function () { if (curPage === 'career' && cmSyncFn) cmSyncFn(true); }, get page() { return curPage; } };
})();