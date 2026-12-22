// Playable project cards, the boarding pass, and the midnight ending.
// Everything here paints its own DOM, so scrolling never re-renders the homepage.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lang = () => (window.DAYX_LANG === 'en' ? 'en' : 'zh');
  const pad = n => String(n).padStart(2, '0');
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const COPY = {
    zh: {
      diffHint: '选一个日期，看 X 改了什么', diffSource: '在 PostDiff 查看来源 ↗',
      lapsePlay: '播放', lapsePause: '暂停', lapseSlider: '拖动，预览这一天的延时', recorded: '已录制', output: '成片', lapseNote: '示意画面：每 2 分钟记录一帧，按每秒 30 帧播放。',
      genieSlider: '拖动，回看任意一天', balance: '总资产', gain: '当日收益', loss: '当日亏损', legendUp: '收益', legendDown: '亏损', genieNote: '示例数据，并非真实账户。红涨绿跌，与应用一致。',
      passTitle: '你的登机牌', passName: '乘客姓名', passPlaceholder: '访客', passSave: '保存图片', passShare: '分享', passClose: '关闭', passNote: '姓名只留在这张图里，不会上传。', passAlt: '登机牌',
      fyDoc: '今天要做的事', fyText: '把浮窗拖到任何地方。它盖住这段文字时，打开“幽灵”就能看清下面写了什么。拖到左右边缘，它会自己收起来。', fyFloat: '实时时钟浮窗，可用方向键移动', fyFreeze: '冻结', fyLive: '继续', fyGhost: '幽灵', fyPop: '浮到页面上', fyBack: '收回', fyNote: '点“浮到页面上”，它会一直陪你逛完整个网站。',
      mcView: '取景画面，拖动或用方向键移动', mcDrag: '拖动画面，让两个圆环重合', mcNear: '很接近了，再移一点', mcHold: '保持住，即将自动拍摄', mcShot: ['已拍下 · 三分法', '已拍下 · 留白', '已拍下 · 中心构图'], mcNext: '换个构图再拍', mcNote: '示意画面，插画代替实景。'
    },
    en: {
      diffHint: 'Pick a date to see what X changed', diffSource: 'See the source on PostDiff ↗',
      lapsePlay: 'Play', lapsePause: 'Pause', lapseSlider: 'Drag to preview the day as a timelapse', recorded: 'Recorded', output: 'Video', lapseNote: 'Illustration: one frame every 2 minutes, played at 30 frames per second.',
      genieSlider: 'Drag to look back at any day', balance: 'Total balance', gain: 'Gain that day', loss: 'Loss that day', legendUp: 'Gain', legendDown: 'Loss', genieNote: 'Sample data, not a real account. Red is up and green is down, as in the app.',
      passTitle: 'Your boarding pass', passName: 'Passenger name', passPlaceholder: 'Visitor', passSave: 'Save image', passShare: 'Share', passClose: 'Close', passNote: 'Your name stays in this image. Nothing is uploaded.', passAlt: 'Boarding pass',
      fyDoc: 'To do today', fyText: 'Drag the float anywhere. When it covers this text, turn on Ghost to read what’s underneath. Drag it to the left or right edge and it tucks itself away.', fyFloat: 'Live clock float, move with arrow keys', fyFreeze: 'Freeze', fyLive: 'Resume', fyGhost: 'Ghost', fyPop: 'Float over page', fyBack: 'Put back', fyNote: 'Choose “Float over page” and it will follow you around the whole site.',
      mcView: 'Viewfinder, drag or use arrow keys to move', mcDrag: 'Drag the scene until the two rings meet', mcNear: 'Almost there, a little more', mcHold: 'Hold steady, about to shoot', mcShot: ['Captured · Rule of thirds', 'Captured · Negative space', 'Captured · Centered'], mcNext: 'Try another framing', mcNote: 'Illustration in place of a live camera.'
    }
  };
  const t = key => COPY[lang()][key];
  // Each demo returns a function that rewrites its text when the language changes.
  const relabel = [];
  document.addEventListener('dayx:languagechange', () => relabel.forEach(fn => fn()));

  // Scroll drives a demo until the visitor takes hold of its slider.
  function scrollDriven(host, paint) {
    const state = { manual: false };
    if (reduce) { paint(1); return state; }
    let raf = 0;
    const update = () => {
      raf = 0;
      if (state.manual) return;
      const r = host.getBoundingClientRect(), vh = innerHeight;
      // Starts as the card enters and completes when its middle reaches the screen's upper third.
      paint(clamp((vh * 0.95 - r.top) / (vh * 0.6 + r.height / 2)));
    };
    const onScroll = () => { if (!raf && !state.manual) raf = requestAnimationFrame(update); };
    new IntersectionObserver(entries => {
      if (entries[entries.length - 1].isIntersecting) { addEventListener('scroll', onScroll, { passive: true }); onScroll(); }
      else removeEventListener('scroll', onScroll);
    }, { rootMargin: '10%' }).observe(host);
    paint(0);
    return state;
  }

  // ---------- PostDiff: entries copied from postdiff.com/changelog on 2026-12-22 ----------
  const CHANGES = [
    { date: '09.08', slug: 'ocr-opens-revenue-sharing-ends', zh: ['变现', '创作者广告分成 Revenue Sharing', 'Original Content Rewards，老成员达到门槛可申请'], en: ['Monetization', 'Creator Revenue Sharing', 'Original Content Rewards, open to former members who meet its thresholds'] },
    { date: '09.18', slug: 'under-the-hood-legal-withholding', zh: ['算法', '可见度报告不显示法律屏蔽', '报告会说明帖子因法律要求在哪个国家被屏蔽'], en: ['Algorithm', 'Visibility report omits legal withholding', 'The report names the country where a post is legally withheld'] },
    { date: '10.02', slug: 'api-free-credit-incentives', zh: ['API 和价格', '新的按量付费账号没有免费额度', '首次保存付款卡送 $20，首次自动充值最多再补 $50'], en: ['API & Pricing', 'No free credits for new pay-per-use accounts', '$20 for saving a first card, plus up to $50 matched on the first auto-recharge'] },
    { date: '10.13', slug: 'x-subscription-bundle', zh: ['产品', 'X Premium 单独订阅', '并入 The X Subscription 套餐，付费档每月 $8 起'], en: ['Product', 'X Premium as its own plan', 'Folded into The X Subscription bundle, paid tiers from $8 a month'] }
  ];
  function diff(host) {
    let at = CHANGES.length - 1, seen = reduce;
    host.append(el('<div class="diff"><p class="diff-hint"></p><div class="diff-dates" role="group"></div><div class="diff-body" aria-live="polite"><p class="diff-kind"></p><p class="diff-line old"><span aria-hidden="true">−</span><del></del></p><p class="diff-line new"><span aria-hidden="true">+</span><ins></ins></p></div><a class="diff-source" target="_blank" rel="noopener noreferrer"></a></div>'));
    const q = s => host.querySelector(s), body = q('.diff-body');
    const buttons = CHANGES.map((c, i) => {
      const b = el('<button type="button">' + c.date + '</button>');
      b.onclick = () => { at = i; seen = true; show(true); };
      q('.diff-dates').append(b);
      return b;
    });
    function show(animate) {
      const c = CHANGES[at], copy = c[lang()];
      q('.diff-hint').textContent = t('diffHint');
      q('.diff-dates').setAttribute('aria-label', t('diffHint'));
      buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === at)));
      q('.diff-kind').textContent = '2026.' + c.date + ' · ' + copy[0];
      q('del').innerHTML = q('ins').innerHTML = '';
      q('del').append(Object.assign(document.createElement('span'), { textContent: copy[1] }));
      q('ins').append(Object.assign(document.createElement('span'), { textContent: copy[2] }));
      const a = q('.diff-source');
      a.textContent = t('diffSource'); a.href = 'https://postdiff.com/' + (lang() === 'zh' ? 'zh/' : '') + 'changelog/' + c.slug + '/';
      if (animate && !reduce) { body.classList.remove('run'); void body.offsetWidth; body.classList.add('run'); }
    }
    show(false);
    if (!seen) {
      const io = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { io.disconnect(); if (!seen) show(true); } }, { threshold: 0.6 });
      io.observe(host);
    }
    relabel.push(() => show(false));
  }

  // ---------- Screen TimeLapseZ: nine hours at a desk, building this very homepage ----------
  const SKY = [[9, [143, 184, 217], [240, 226, 200]], [13, [126, 176, 219], [214, 229, 236]], [16, [150, 178, 205], [244, 214, 170]], [17.4, [104, 88, 140], [236, 140, 92]], [18, [52, 44, 92], [196, 88, 66]]];
  function skyAt(h) {
    let i = 0;
    while (i < SKY.length - 2 && SKY[i + 1][0] <= h) i++;
    const a = SKY[i], b = SKY[i + 1], p = clamp((h - a[0]) / (b[0] - a[0]));
    const mix = k => 'rgb(' + a[k].map((v, j) => Math.round(v + (b[k][j] - v) * p)).join(',') + ')';
    return 'linear-gradient(' + mix(1) + ',' + mix(2) + ')';
  }
  function lapse(host) {
    const lines = Array.from({ length: 13 }, (_, i) => '<i style="width:' + [62, 40, 74, 52, 30, 68, 46, 80, 36, 58, 70, 28, 50][i] + '%;margin-left:' + [0, 6, 12, 12, 6, 6, 12, 18, 12, 6, 6, 0, 0][i] + '%"></i>').join('');
    host.append(el('<div class="lapse"><div class="lapse-screen" aria-hidden="true"><div class="lapse-menubar"><b>dayxlab</b><span class="lapse-rec"></span><time></time></div>' +
      '<div class="lapse-win w-notes"><i></i><i></i><i></i><i></i></div>' +
      '<div class="lapse-win w-code">' + lines + '</div>' +
      '<div class="lapse-win w-draw"><u></u><u></u><s></s><u></u><u></u></div>' +
      '<div class="lapse-win w-site"><strong>day<em>×</em>lab</strong><p><u>1</u><u>8</u><s>:</s><u>0</u><u>0</u></p></div>' +
      '<svg class="lapse-cursor" viewBox="0 0 12 16"><path d="M1 1v12l3-3 2 5 2-1-2-5h4z" fill="#17130e" stroke="#fff"/></svg></div>' +
      '<div class="lapse-bar"><button type="button" class="lapse-play"></button><dl><div><dt></dt><dd></dd></div><div><dt></dt><dd></dd></div></dl></div>' +
      '<input class="cost-range on-paper" type="range" min="0" max="270" step="1"><p class="demo-note"></p></div>'));
    const q = s => host.querySelector(s), all = s => Array.from(host.querySelectorAll(s));
    const input = q('input'), play = q('.lapse-play'), code = all('.w-code i'), notes = all('.w-notes i'), draw = all('.w-draw>*'), dt = all('dt'), dd = all('dd');
    const path = [[20, 30], [34, 46], [30, 62], [66, 34], [74, 52], [44, 58], [60, 40], [52, 66], [78, 24], [50, 54]];
    let p = 0, playing = 0;
    const win = (sel, from, to = 2) => { const k = clamp((p - from) / 0.03) * (1 - clamp((p - to) / 0.03)); const n = q(sel); n.style.opacity = k; n.style.transform = 'scale(' + (0.94 + 0.06 * k) + ')'; };
    function paint(next) {
      p = next;
      const frame = Math.round(p * 270), min = frame * 2, h = 9 + min / 60;
      q('.lapse-screen').style.background = skyAt(h);
      q('time').textContent = pad(Math.floor(h + 1e-6)) + ':' + pad(min % 60);
      notes.forEach((n, i) => { n.style.transform = 'scaleX(' + clamp((p - 0.02 - i * 0.03) / 0.04) + ')'; });
      win('.w-notes', 0.005, 0.5); win('.w-code', 0.14); win('.w-draw', 0.36, 0.72); win('.w-site', 0.76);
      code.forEach((n, i) => { n.style.transform = 'scaleX(' + clamp((p - 0.17 - i * 0.045) / 0.045) + ')'; });
      draw.forEach((n, i) => { n.style.opacity = clamp((p - 0.4 - i * 0.05) / 0.04); });
      const s = p * (path.length - 1), i = Math.min(path.length - 2, Math.floor(s)), f = s - i;
      const c = q('.lapse-cursor'); c.style.left = path[i][0] + (path[i + 1][0] - path[i][0]) * f + '%'; c.style.top = path[i][1] + (path[i + 1][1] - path[i][1]) * f + '%';
      dd[0].textContent = pad(Math.floor(min / 60)) + ':' + pad(min % 60) + ':00';
      dd[1].textContent = '00:' + pad(Math.floor(frame / 30)) + '.' + Math.floor(frame % 30 / 3);
      input.value = frame; input.style.setProperty('--fill', (p * 100).toFixed(1) + '%');
      input.setAttribute('aria-valuetext', q('time').textContent + ', ' + t('output') + ' ' + dd[1].textContent);
    }
    const label = () => {
      play.textContent = t(playing ? 'lapsePause' : 'lapsePlay'); input.setAttribute('aria-label', t('lapseSlider'));
      dt[0].textContent = t('recorded'); dt[1].textContent = t('output'); q('.demo-note').textContent = t('lapseNote');
      paint(p);
    };
    const drive = scrollDriven(host, paint);
    const stop = () => { cancelAnimationFrame(playing); playing = 0; label(); };
    input.oninput = () => { drive.manual = true; const v = Number(input.value) / 270; if (playing) stop(); paint(v); };
    play.onclick = () => {
      drive.manual = true;
      if (playing) return stop();
      if (p >= 1) p = 0;
      const from = p, start = performance.now();
      // The finished video really is nine seconds long.
      const step = now => { const v = Math.min(1, from + Math.max(0, now - start) / 9000); paint(v); if (v < 1) playing = requestAnimationFrame(step); else stop(); };
      playing = requestAnimationFrame(step); label();
    };
    label(); relabel.push(label);
  }

  // ---------- InvestmentGenieTracker: 26 weeks of sample data ----------
  function genie(host) {
    let seed = 20260107;
    const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
    const days = [], N = 130; let v = 100000;
    for (let i = 0; i < N; i++) { const r = (rnd() + rnd() + rnd() - 1.5) * 0.017 + 0.0013; const d = Math.round(v * r); v += d; days.push({ v, d, r }); }
    const lo = Math.min(...days.map(d => d.v)), hi = Math.max(...days.map(d => d.v));
    const X = i => i / (N - 1) * 400, Y = n => 112 - (n - lo) / (hi - lo) * 100;
    const line = days.map((d, i) => (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(d.v).toFixed(1)).join('');
    const cells = days.map((d, i) => '<i class="' + (d.d >= 0 ? 'up' : 'down') + '" style="--k:' + (30 + clamp(Math.abs(d.r) / 0.015) * 70).toFixed(0) + '%"></i>').join('');
    host.append(el('<div class="genie"><div class="genie-top"><p><small></small><strong></strong></p><p class="genie-day"><small></small><span></span></p></div>' +
      '<div class="genie-chart" aria-hidden="true"><svg viewBox="0 0 400 124" preserveAspectRatio="none"><path class="ghost" d="' + line + '"/><path class="live" d="' + line + '"/></svg><b></b></div>' +
      '<div class="genie-cal" aria-hidden="true">' + cells + '</div><input class="cost-range on-paper" type="range" min="0" max="' + (N - 1) + '" step="1">' +
      '<div class="genie-legend" aria-hidden="true"><span class="down"></span><span class="up"></span></div><p class="demo-note"></p></div>'));
    const q = s => host.querySelector(s), input = q('input'), live = q('.live'), dot = q('.genie-chart b'), cal = Array.from(host.querySelectorAll('.genie-cal i'));
    const start = Date.UTC(2026, 5, 1), money = n => '$' + Math.abs(n).toLocaleString('en-US');
    let p = 0, last = -1;
    function paint(next) {
      p = next;
      const i = Math.round(p * (N - 1)), d = days[i];
      if (i === last) return;
      last = i;
      const date = new Date(start + (Math.floor(i / 5) * 7 + i % 5) * 864e5), day = date.getUTCFullYear() + '.' + pad(date.getUTCMonth() + 1) + '.' + pad(date.getUTCDate());
      live.style.clipPath = 'inset(-4px ' + (100 - i / (N - 1) * 100) + '% -4px 0)';
      dot.style.left = i / (N - 1) * 100 + '%'; dot.style.top = Y(d.v) / 124 * 100 + '%';
      cal.forEach((c, j) => { c.classList.toggle('on', j <= i); c.classList.toggle('now', j === i); });
      q('strong').textContent = money(d.v);
      q('.genie-day small').textContent = day + ' · ' + t(d.d >= 0 ? 'gain' : 'loss');
      const s = q('.genie-day span'); s.textContent = (d.d >= 0 ? '+' : '−') + money(d.d); s.className = d.d >= 0 ? 'up' : 'down';
      input.value = i; input.style.setProperty('--fill', (p * 100).toFixed(1) + '%');
      input.setAttribute('aria-valuetext', day + ', ' + money(d.v) + ', ' + s.textContent);
    }
    const drive = scrollDriven(host, paint);
    input.oninput = () => { drive.manual = true; paint(Number(input.value) / (N - 1)); };
    const label = () => {
      q('small').textContent = t('balance'); input.setAttribute('aria-label', t('genieSlider'));
      q('.genie-legend .up').textContent = t('legendUp'); q('.genie-legend .down').textContent = t('legendDown'); q('.demo-note').textContent = t('genieNote');
      last = -1; paint(p);
    };
    label(); relabel.push(label);
  }

  // ---------- Floaty: a float you can drag, tuck, ghost, and take with you ----------
  function floaty(host) {
    host.append(el('<div class="fy"><div class="fy-stage"><div class="fy-doc"><b></b><p></p></div></div><p class="demo-note"></p></div>'));
    const stage = host.querySelector('.fy-stage');
    const f = el('<div class="fy-float" tabindex="0" role="group"><div class="fy-body" aria-hidden="true"><span></span><time></time></div><div class="fy-tools"><button type="button"></button><button type="button" aria-pressed="false"></button><button type="button"></button></div></div>');
    stage.append(f);
    const [freeze, ghost, pop] = f.querySelectorAll('button'), time = f.querySelector('time'), dateEl = f.querySelector('.fy-body span');
    let x = 0, y = 0, page = false, frozen = false, tuck = 0, peek = false, drag = null, placed = false;
    const box = () => (page ? { w: document.documentElement.clientWidth, h: innerHeight, top: 76 } : { w: stage.clientWidth, h: stage.clientHeight, top: 8 });
    function place() {
      const b = box(), w = f.offsetWidth, h = f.offsetHeight;
      y = clamp(y, b.top, Math.max(b.top, b.h - h - 8));
      if (!drag) x = clamp(x, 8, Math.max(8, b.w - w - 8));
      let px = x;
      if (tuck && !peek && !drag) px = tuck > 0 ? b.w - 16 : 16 - w;
      f.style.transform = 'translate(' + px.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
      f.classList.toggle('tucked', !!tuck && !peek && !drag);
      f.dataset.side = tuck > 0 ? 'right' : 'left';
    }
    function home() { const b = box(); x = b.w - f.offsetWidth - (page ? 24 : b.w * 0.06); y = page ? b.h - f.offsetHeight - 24 : b.h * (b.w < 560 ? 0.6 : 0.42); tuck = 0; peek = false; place(); }
    function tick() {
      if (frozen) return;
      const d = new Date(), h = d.getHours() + d.getMinutes() / 60;
      time.textContent = pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());
      dateEl.textContent = d.getFullYear() + '.' + pad(d.getMonth() + 1) + '.' + pad(d.getDate());
      f.querySelector('.fy-body').style.background = h >= 9 && h < 18 ? 'linear-gradient(transparent 30%,rgba(24,14,34,.55)),' + skyAt(h) : 'linear-gradient(#1b1d3a,#4a2f4f)';
    }
    f.addEventListener('pointerdown', e => {
      if (e.target.closest('button') || e.button) return;
      if (f.classList.contains('tucked')) { peek = true; place(); return; }
      drag = { px: e.clientX, py: e.clientY, x, y, id: e.pointerId };
      f.setPointerCapture(e.pointerId); f.classList.add('dragging');
    });
    f.addEventListener('pointermove', e => { if (!drag) return; x = drag.x + e.clientX - drag.px; y = drag.y + e.clientY - drag.py; place(); });
    const drop = () => {
      if (!drag) return;
      const b = box(), w = f.offsetWidth;
      // Past the edge by a fifth of its width: tuck it away, like Edge Peek.
      tuck = x + w > b.w + w * 0.2 ? 1 : x < -w * 0.2 ? -1 : 0;
      drag = null; peek = false; f.classList.remove('dragging'); place();
    };
    f.addEventListener('pointerup', drop); f.addEventListener('pointercancel', drop);
    f.addEventListener('pointerenter', e => { if (tuck && e.pointerType === 'mouse') { peek = true; place(); } });
    f.addEventListener('pointerleave', () => { if (tuck && peek && !drag) { peek = false; place(); } });
    f.addEventListener('focusin', () => { if (tuck && !peek && f.matches(':focus-visible')) { peek = true; place(); } });
    f.addEventListener('focusout', e => { if (tuck && !f.contains(e.relatedTarget)) { peek = false; place(); } });
    f.addEventListener('keydown', e => {
      if (e.key === 'Escape' && page) return setPage(false);
      if (e.target !== f) return;
      const m = { ArrowLeft: [-16, 0], ArrowRight: [16, 0], ArrowUp: [0, -16], ArrowDown: [0, 16] }[e.key];
      if (m) { e.preventDefault(); tuck = 0; x += m[0]; y += m[1]; place(); }
      else if (e.key === ' ') { e.preventDefault(); freeze.click(); }
    });
    freeze.onclick = () => { frozen = !frozen; tick(); label(); };
    ghost.onclick = () => { const on = f.classList.toggle('ghost'); ghost.setAttribute('aria-pressed', String(on)); };
    function setPage(on) { page = on; (on ? document.body : stage).append(f); f.classList.toggle('on-page', on); home(); label(); pop.focus({ preventScroll: true }); }
    pop.onclick = () => setPage(!page);
    const label = () => {
      host.querySelector('b').textContent = t('fyDoc'); host.querySelector('.fy-doc p').textContent = t('fyText'); host.querySelector('.demo-note').textContent = t('fyNote');
      f.setAttribute('aria-label', t('fyFloat')); freeze.textContent = t(frozen ? 'fyLive' : 'fyFreeze'); ghost.textContent = t('fyGhost'); pop.textContent = t(page ? 'fyBack' : 'fyPop');
      f.classList.toggle('frozen', frozen);
    };
    label(); tick(); setInterval(tick, 1000); relabel.push(label);
    new ResizeObserver(() => { if (!placed) { placed = true; home(); } else place(); }).observe(stage);
    addEventListener('resize', () => { if (page) place(); });
  }

  // ---------- MagicCamera: line up with the suggested frame and it shoots ----------
  const SCENE = '<svg viewBox="0 0 1200 800" preserveAspectRatio="none"><defs><linearGradient id="mc-sky" x2="0" y2="1"><stop stop-color="#38406f"/><stop offset=".45" stop-color="#a76a86"/><stop offset=".78" stop-color="#f0a067"/><stop offset="1" stop-color="#fbd79a"/></linearGradient><linearGradient id="mc-sea" x2="0" y2="1"><stop stop-color="#d98a68"/><stop offset=".3" stop-color="#6f5b7e"/><stop offset="1" stop-color="#23294a"/></linearGradient><radialGradient id="mc-sun"><stop stop-color="#fff3cf"/><stop offset=".25" stop-color="#ffdf9e" stop-opacity=".75"/><stop offset="1" stop-color="#ffc67a" stop-opacity="0"/></radialGradient><linearGradient id="mc-beam" x1="1" x2="0" y2="0"><stop stop-color="#ffe9ae" stop-opacity=".5"/><stop offset="1" stop-color="#ffe9ae" stop-opacity="0"/></linearGradient></defs>' +
    '<path fill="url(#mc-sky)" d="M0 0h1200v500H0z"/><circle cx="560" cy="400" r="230" fill="url(#mc-sun)"/><circle cx="560" cy="400" r="44" fill="#fff0c4"/>' +
    '<path fill="#f6c9a0" opacity=".5" d="M90 180q70-26 150 0t150-4q-60 34-160 26T90 180M700 130q90-30 190 0t170-6q-90 40-200 30t-160-24"/>' +
    '<path fill="#87587c" d="M0 470 130 372l70 46 120-104 150 124 90 40v22H0zM640 500l150-90 90 40 140-110 180 130v30z"/><path fill="#5f4570" d="M0 500v-24l170-52 150 50 120 26zM820 500l200-64 180 40v24z"/>' +
    '<path fill="url(#mc-sea)" d="M0 498h1200v302H0z"/><g fill="#ffe0a6"><path opacity=".85" d="M505 508h110l-18 8h-74z"/><path opacity=".7" d="M490 530h136l-26 8h-88z"/><path opacity=".5" d="M516 556h96l-20 8h-60z"/><path opacity=".4" d="M476 586h160l-40 9h-90z"/><path opacity=".25" d="M500 624h120l-30 9h-60z"/></g>' +
    '<g stroke="#f3c79c" stroke-width="3" opacity=".3"><path d="M60 560h90M210 610h120M90 680h150M760 570h110M700 640h140M930 700h160M380 720h150"/></g>' +
    '<g><path fill="#231c35" d="M286 560h128l-22 30h-84z"/><path fill="#f7ead2" d="M346 434v118h-58zM354 452v100h48z"/><path stroke="#231c35" stroke-width="5" d="M350 426v136"/></g>' +
    '<path fill="#1f1a30" d="M740 640q40-62 110-70 60-26 110 0 90 4 130 66l110 24v140H690q10-110 50-160z"/><path fill="#352b47" d="M770 640q50-46 100-50 50-20 90 4-60 10-90 34t-100 12z"/>' +
    '<path fill="#f7ead2" d="M838 576 850 330h48l12 246z"/><path fill="#c9462f" d="m846 420 56 0 2 46h-61zM841 512h67l3 46h-73z"/><path fill="#231c35" d="M842 318h64v14h-64zM850 280h48v38h-48z"/><path fill="#ffe49a" d="M856 286h36v28h-36z"/><path fill="#c9462f" d="m844 280 30-28 30 28z"/><path fill="url(#mc-beam)" d="m856 290-420-90v90l420 22z"/>' +
    '<path fill="#e9d5bb" d="M950 520h84v56h-84z"/><path fill="#8d3b32" d="m938 522 54-42 54 42z"/><path fill="#ffd780" d="M966 538h18v18h-18zM1000 538h18v18h-18z"/>' +
    '<g fill="none" stroke="#2c2542" stroke-width="4" stroke-linecap="round"><path d="M640 250q12-14 24 0 12-14 24 0M700 214q9-11 18 0 9-11 18 0M610 206q8-9 16 0 8-9 16 0"/></g></svg>';
  function camera(host) {
    host.append(el('<div class="mc"><div class="mc-view" tabindex="0" role="group"><div class="mc-scene" aria-hidden="true">' + SCENE + '<div class="mc-frame"><i></i></div></div><div class="mc-center" aria-hidden="true"></div><p class="mc-hint" role="status"></p><div class="mc-photo" aria-hidden="true"><div></div></div><div class="mc-flash" aria-hidden="true"></div></div><div class="mc-bar"><button type="button"></button><p class="demo-note"></p></div></div>'));
    const q = s => host.querySelector(s), view = q('.mc-view'), scene = q('.mc-scene'), frame = q('.mc-frame'), photo = q('.mc-photo'), hint = q('.mc-hint'), next = q('button');
    // Target centers and starting views, as fractions of the scene.
    const shots = [{ at: [0.685, 0.5], from: [0.42, 0.56] }, { at: [0.32, 0.6], from: [0.62, 0.45] }, { at: [0.467, 0.52], from: [0.72, 0.6] }];
    let n = 0, cx = shots[0].from[0], cy = shots[0].from[1], drag = null, state = 'drag', timer = 0, done = false, V = 0, H = 0, W = 0, S = 0;
    const size = () => { V = view.clientWidth; H = view.clientHeight; S = H * 1.4; W = S * 1.5; scene.style.width = W + 'px'; scene.style.height = S + 'px'; };
    const setState = v => { if (state === v) return; state = v; view.dataset.state = v; hint.textContent = v === 'shot' ? t('mcShot')[n] : t({ drag: 'mcDrag', near: 'mcNear', hold: 'mcHold' }[v]); };
    function paint(sync) {
      cx = clamp(cx, V / 2 / W, 1 - V / 2 / W); cy = clamp(cy, H / 2 / S, 1 - H / 2 / S);
      scene.style.transform = 'translate(' + (V / 2 - cx * W).toFixed(1) + 'px,' + (H / 2 - cy * S).toFixed(1) + 'px)';
      const a = shots[n].at; frame.style.left = a[0] * 100 + '%'; frame.style.top = a[1] * 100 + '%'; frame.style.width = V * 0.74 + 'px'; frame.style.height = H * 0.74 + 'px';
      if (done || sync) return;
      const d = Math.hypot((a[0] - cx) * W, (a[1] - cy) * S);
      if (d < 16) { setState('hold'); if (!timer) timer = setTimeout(shoot, 750); }
      else { clearTimeout(timer); timer = 0; setState(d < 70 ? 'near' : 'drag'); }
    }
    function shoot() {
      timer = 0; done = true; drag = null;
      const box = photo.firstElementChild, k = 1 / 0.74, a = shots[n].at;
      box.innerHTML = SCENE;
      const pw = photo.clientWidth, ph = photo.clientHeight, ks = pw / V * k, svg = box.firstElementChild;
      svg.style.width = W * ks + 'px'; svg.style.height = S * ks + 'px'; svg.style.transform = 'translate(' + (pw / 2 - a[0] * W * ks) + 'px,' + (ph / 2 - a[1] * S * ks) + 'px)';
      setState('shot'); next.hidden = false;
    }
    function reset() { n = (n + 1) % shots.length; done = false; cx = shots[n].from[0]; cy = shots[n].from[1]; state = ''; next.hidden = true; paint(); view.focus({ preventScroll: true }); }
    view.addEventListener('pointerdown', e => { if (done || e.button) return; drag = { px: e.clientX, py: e.clientY, cx, cy }; view.setPointerCapture(e.pointerId); });
    view.addEventListener('pointermove', e => {
      if (!drag || done) return;
      cx = drag.cx - (e.clientX - drag.px) / W;
      if (e.pointerType === 'touch') {
        // Vertical swipes still scroll the page, so height follows as the frame gets closer.
        const a = shots[n], p = clamp((cx - a.from[0]) / (a.at[0] - a.from[0])); cy = a.from[1] + (a.at[1] - a.from[1]) * p;
      } else cy = drag.cy - (e.clientY - drag.py) / S;
      paint();
    });
    ['pointerup', 'pointercancel'].forEach(k => view.addEventListener(k, () => { drag = null; }));
    view.addEventListener('keydown', e => { const m = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }[e.key]; if (!m || done) return; e.preventDefault(); cx += m[0] / W; cy += m[1] / S; paint(); });
    next.onclick = reset; next.hidden = true;
    const label = () => { view.setAttribute('aria-label', t('mcView')); next.textContent = t('mcNext'); q('.demo-note').textContent = t('mcNote'); const v = state; state = ''; setState(v); };
    label(); relabel.push(label);
    new ResizeObserver(() => { size(); paint(true); if (done) shoot(); }).observe(view);
  }

  // ---------- Boarding pass ----------
  const CODE39 = { 0: 'nnnwwnwnn', 1: 'wnnwnnnnw', 2: 'nnwwnnnnw', 3: 'wnwwnnnnn', 4: 'nnnwwnnnw', 5: 'wnnwwnnnn', 6: 'nnwwwnnnn', 7: 'nnnwnnwnw', 8: 'wnnwnnwnn', 9: 'nnwwnnwnn', D: 'nnnnwwnnw', X: 'nwnnwnnnw', '-': 'nwnnnnwnw', '*': 'nwnnwnwnn' };
  let pass;
  function drawPass(cv, info, name) {
    const W = 1000, H = 1500, c = cv.getContext('2d'), ink = '#17130e', d = info.date, hm = pad(d.getHours()) + ':' + pad(d.getMinutes());
    const mono = (s, w = 500) => w + ' ' + s + "px 'JetBrains Mono','PingFang SC',monospace", serif = s => s + "px 'Instrument Serif','Songti SC',serif", board = s => '600 ' + s + "px 'Barlow Condensed','PingFang SC',sans-serif";
    const text = (s, x, y, font, color, align = 'left', max) => { c.font = font; c.fillStyle = color; c.textAlign = align; if (max) { let n = parseFloat(font.match(/(\d+)px/)[1]); while (c.measureText(s).width > max && n > 20) { n -= 2; c.font = font.replace(/\d+px/, n + 'px'); } } c.fillText(s, x, y); };
    c.clearRect(0, 0, W, H); c.save();
    c.beginPath(); c.roundRect(0, 0, W, H, 36); c.clip();
    c.fillStyle = '#f3eee2'; c.fillRect(0, 0, W, H);
    const S = 680, g = c.createLinearGradient(0, 0, 0, S);
    g.addColorStop(0, info.zen); g.addColorStop(1, info.bg); c.fillStyle = g; c.fillRect(0, 0, W, S);
    const day = info.h >= 6 && info.h < 18, k = day ? (info.h - 6) / 12 : ((info.h + 6) % 24) / 12, bx = 180 + k * 640, by = 470 - Math.sin(Math.PI * k) * 270;
    if (info.dark) { let s = d.getMinutes() * 97 + 11; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; c.fillStyle = '#f4f0e8'; for (let i = 0; i < 90; i++) { c.globalAlpha = 0.25 + r() * 0.65; c.beginPath(); c.arc(r() * W, r() * S * 0.85, 0.8 + r() * 1.8, 0, 7); c.fill(); } c.globalAlpha = 1; }
    const glow = c.createRadialGradient(bx, by, 20, bx, by, 330); glow.addColorStop(0, day ? 'rgba(255,248,228,.95)' : 'rgba(244,240,232,.3)'); glow.addColorStop(1, 'rgba(255,248,228,0)'); c.fillStyle = glow; c.fillRect(0, 0, W, S);
    if (day) { c.fillStyle = '#fff3d6'; c.beginPath(); c.arc(bx, by, 58, 0, 7); c.fill(); }
    else { c.fillStyle = '#f4ead2'; c.beginPath(); c.arc(bx, by, 50, Math.PI * 0.5, Math.PI * 1.5); c.ellipse(bx, by, 22, 50, 0, Math.PI * 1.5, Math.PI * 0.5, true); c.fill(); }
    const fg = info.fg;
    c.textAlign = 'left'; c.fillStyle = fg; c.font = 'italic ' + serif(64); c.fillText('day', 60, 108); let x = 60 + c.measureText('day').width;
    c.font = serif(38); c.fillStyle = info.accent; c.fillText(' × ', x, 104); x += c.measureText(' × ').width; c.font = serif(64); c.fillStyle = fg; c.fillText('lab', x, 108);
    text('BOARDING PASS', W - 60, 100, mono(22), fg, 'right');
    text(hm, 52, 580, board(300), fg);
    text(info.phase + ' · ' + d.getFullYear() + '.' + pad(d.getMonth() + 1) + '.' + pad(d.getDate()), 60, 634, mono(24), fg);
    const label = (s, a, b) => text(s, a, b, mono(20), 'rgba(23,19,14,.62)');
    label('FROM', 60, 752); text(info.city, 60, 826, serif(76), ink, 'left', 410);
    text('→', W / 2, 818, serif(54), '#c4431c', 'center');
    label('TO', 550, 752); text('dayxlab', 550, 826, serif(76), ink, 'left', 390);
    c.fillStyle = 'rgba(23,19,14,.18)'; c.fillRect(60, 872, W - 120, 2);
    [['PASSENGER', name, 60, 940, 560], ['FLIGHT', info.flight, 690, 940, 250], ['GATE', info.gate, 60, 1064, 300], ['SEAT', info.seat, 410, 1064, 230], ['ZONE', info.utc, 690, 1064, 250]].forEach(f => { label(f[0], f[2], f[3]); text(f[1], f[2], f[3] + 60, board(58), ink, 'left', f[4]); });
    c.strokeStyle = 'rgba(23,19,14,.4)'; c.lineWidth = 3; c.setLineDash([4, 14]); c.lineCap = 'round'; c.beginPath(); c.moveTo(50, 1190); c.lineTo(W - 50, 1190); c.stroke(); c.setLineDash([]);
    // A real Code 39 barcode containing the flight and boarding time.
    const code = info.flight + '-' + hm.replace(':', ''), seq = ('*' + code + '*').split('').map(ch => CODE39[ch]);
    const units = seq.length * (6 + 3 * 3 + 1) - 1, u = Math.floor((W - 160) / units); let bxx = Math.round((W - units * u) / 2);
    c.fillStyle = ink; seq.forEach(s => { s.split('').forEach((n, i) => { const w = (n === 'w' ? 3 : 1) * u; if (i % 2 === 0) c.fillRect(bxx, 1240, w, 160); bxx += w; }); bxx += u; });
    text(code, W / 2, 1446, mono(24), ink, 'center');
    c.restore(); c.globalCompositeOperation = 'destination-out'; [0, W].forEach(a => { c.beginPath(); c.arc(a, 1190, 28, 0, 7); c.fill(); }); c.globalCompositeOperation = 'source-over';
  }
  async function openPass(detail) {
    const d = new Date(), off = -d.getTimezoneOffset() / 60, h = d.getHours();
    const zone = (Intl.DateTimeFormat().resolvedOptions().timeZone || 'Earth').split('/').pop().replace(/_/g, ' ');
    const doy = Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(d.getFullYear(), 0, 1)) / 864e5) + 1;
    const info = Object.assign({ date: d, city: zone, flight: 'DX' + String(doy).padStart(3, '0'), gate: h >= 22 || h < 7 ? '22 CONTACT' : h >= 19 ? '19 NEW APPS' : h >= 9 ? '09 WORKS' : '07 ABOUT', seat: h + 'ABCDEF'[Math.floor(d.getMinutes() / 10)], utc: 'UTC' + (off >= 0 ? '+' : '') + off }, detail);
    if (!pass) {
      pass = el('<dialog class="pass" aria-labelledby="pass-title"><canvas width="1000" height="1500" role="img"></canvas><form method="dialog"><h2 id="pass-title" tabindex="-1" autofocus></h2><label><span></span><input maxlength="20" autocomplete="off"></label><p></p><div><button type="button" class="pass-save"></button><button type="button" class="pass-share"></button><button type="button" class="pass-close"></button></div></form></dialog>');
      document.body.append(pass);
      const q = s => pass.querySelector(s), blob = () => new Promise(r => q('canvas').toBlob(r, 'image/png'));
      pass.redraw = () => {
        q('h2').textContent = t('passTitle'); q('label span').textContent = t('passName'); q('input').placeholder = t('passPlaceholder'); q('p').textContent = t('passNote');
        q('.pass-save').textContent = t('passSave'); q('.pass-share').textContent = t('passShare'); q('.pass-close').textContent = t('passClose');
        const i = pass.info; drawPass(q('canvas'), i, q('input').value.trim() || t('passPlaceholder'));
        q('canvas').setAttribute('aria-label', [t('passAlt'), i.flight, i.city + ' → dayxlab', i.gate, i.seat].join(', '));
      };
      q('input').oninput = pass.redraw;
      q('form').onsubmit = e => e.preventDefault();
      q('.pass-close').onclick = () => pass.close();
      q('.pass-save').onclick = async () => { const a = document.createElement('a'); a.href = URL.createObjectURL(await blob()); a.download = 'dayxlab-' + pass.info.flight + '.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };
      const probe = new File([''], 'pass.png', { type: 'image/png' });
      q('.pass-share').hidden = !(navigator.canShare && navigator.canShare({ files: [probe] }) && matchMedia('(pointer: coarse)').matches);
      q('.pass-share').onclick = async () => { try { await navigator.share({ files: [new File([await blob()], 'dayxlab-boarding-pass.png', { type: 'image/png' })], url: 'https://www.dayxlab.com/' }); } catch (_) {} };
      pass.onclick = e => { if (e.target === pass) pass.close(); };
      relabel.push(() => pass.redraw());
    }
    pass.info = info;
    try { await Promise.all(["600 100px 'Barlow Condensed'", "64px 'Instrument Serif'", "italic 64px 'Instrument Serif'", "500 20px 'JetBrains Mono'"].map(f => document.fonts.load(f))); } catch (_) {}
    pass.redraw(); if (!pass.open) pass.showModal();
  }
  document.addEventListener('dayx:pass', e => openPass(e.detail));

  // ---------- Midnight: stars, then a new day ----------
  function midnight(host) {
    let s = 77; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const dots = Array.from({ length: 150 }, (_, i) => '<circle cx="' + (r() * 1440).toFixed(0) + '" cy="' + (Math.pow(r(), 1.3) * 640).toFixed(0) + '" r="' + (0.5 + r() * 1.2).toFixed(1) + '" opacity="' + (0.25 + r() * 0.7).toFixed(2) + '"' + (i % 9 ? '' : ' class="tw" style="animation-delay:-' + (r() * 5).toFixed(1) + 's"') + '/>').join('');
    host.append(el('<svg class="stars" viewBox="0 0 1440 640" preserveAspectRatio="xMidYMin slice" fill="#f4f0e8">' + dots + '</svg>'));
    new IntersectionObserver(e => host.classList.toggle('on', e[e.length - 1].isIntersecting), { threshold: 0.25 }).observe(host);
  }
  function newDay() {
    const top = () => { const root = document.documentElement, old = root.style.scrollBehavior; root.style.scrollBehavior = 'auto'; void getComputedStyle(root).scrollBehavior; scrollTo(0, 0); requestAnimationFrame(() => { root.style.scrollBehavior = old; }); const m = document.getElementById('main'); if (m) m.focus({ preventScroll: true }); };
    if (reduce) return top();
    if (document.querySelector('.sunrise')) return;
    const card = (a, b) => '<span class="fx k0" data-to="' + b + '"><span class="fx-h t"><span>' + a + '</span></span><span class="fx-h b"><span>' + a + '</span><i class="fx-sh"></i></span><span class="fx-f t"><span>' + a + '</span></span><span class="fx-f b"><span>' + b + '</span></span></span>';
    const o = el('<div class="sunrise dx" aria-hidden="true"><div class="dawn"></div><p>' + card(2, 0) + card(4, 0) + '<span class="fx-colon"><i></i><i></i></span>' + card(0, 0) + card(0, 0) + '</p></div>');
    document.body.append(o); void o.offsetWidth; o.classList.add('in');
    setTimeout(top, 480);
    setTimeout(() => { o.classList.add('light'); o.querySelectorAll('.fx').forEach(f => { f.querySelector('.fx-h.t span').textContent = f.dataset.to; f.classList.replace('k0', 'ka'); }); }, 750);
    setTimeout(() => o.querySelectorAll('.fx').forEach(f => { f.querySelector('.fx-h.b span').textContent = f.dataset.to; f.classList.replace('ka', 'k0'); }), 1050);
    setTimeout(() => o.classList.add('out'), 2100);
    setTimeout(() => o.remove(), 2900);
  }
  document.addEventListener('click', e => { if (e.target instanceof Element && e.target.closest('[data-new-day]')) newDay(); });

  const kinds = { diff, lapse, genie, floaty, camera, midnight };
  let tries = 0;
  (function mount() {
    const hosts = Array.from(document.querySelectorAll('.dx [data-demo]')).filter(h => !h.closest('x-dc'));
    if (!hosts.length) { if (tries++ < 200) setTimeout(mount, 50); return; }
    hosts.forEach(h => { if (!h.childElementCount) kinds[h.dataset.demo](h); });
  })();
})();
