/* EmiliaDuplex demo page.
 *
 * Data (loaded by <script> tags in index.html, written by build_site.py):
 *
 * window.ED_STATS = {
 *   headline: { lede, tiles: [{value, label, sub}] },
 *   statsIntro, charts: [{ kind: 'hbar'|'grouped'|'stacked'|'funnel', title, sub, wide, source, ...kind data }],
 *     hbar:    items: [{label, value, color, note}], log, unit
 *     grouped: cats: [label], series: [{name, values, color}], pct, xLabel
 *     stacked: parts: [{label, value, color}]
 *     funnel:  steps: [{label, value, display, note}]
 *   pipeline: { steps: [{title, text, who}], contract: [html string] }
 * }
 * window.ED_SESSIONS = {
 *   categories: [{id, label}],
 *   sessions: [{ id, title, category, tags: [..], why, lang, duration (s),
 *     assistantVoices: [display label],
 *     audio: 'assets/audio/<id>.m4a'   // stereo: LEFT = user channel, RIGHT = assistant channel
 *     placeholder: true|false, source: {session_id},
 *     segments: [{ ch: 'user'|'asst'|'backend', start, end, text,
 *                  kind: 'speech'|'backchannel'|'side_talk'|'pause'|'truncated' }],
 *     events:   [{ t, type: one of EVENT_TYPES keys, label, text }] }]
 * }
 * window.ED_LANGUAGES = { languages: [{ code, name, sessions, audio, duration, assistantVoices, lines: [{ch, text}], source, placeholder }] }
 */
(function () {
  'use strict';
  var STATS = window.ED_STATS || {}, SESS = window.ED_SESSIONS || { sessions: [] }, LANGS = window.ED_LANGUAGES || { languages: [] };
  var C = window.EDCharts;
  var FILE_MODE = location.protocol === 'file:';

  var EVENT_TYPES = {
    decision:    { letter: 'R', label: 'Reply decision', v: '--ev-decision' },
    yield:       { letter: 'Y', label: 'Yield (assistant stops)', v: '--ev-yield' },
    interrupt:   { letter: '!', label: 'User barge-in', v: '--ev-interrupt' },
    backchannel: { letter: 'b', label: 'Backchannel', v: '--ev-backchannel' },
    pause:       { letter: '…', label: 'Hesitation pause', v: '--ev-pause' },
    side_talk:   { letter: 'S', label: 'Side talk / background', v: '--ev-side' },
    delegate:    { letter: 'D', label: 'Delegate to backend', v: '--ev-delegate' },
    progress:    { letter: 'P', label: 'Backend progress', v: '--ev-progress' },
    result:      { letter: '✓', label: 'Backend result', v: '--ev-result' },
    tool:        { letter: 'T', label: 'Tool / page call', v: '--ev-tool' },
    paste:       { letter: '¶', label: 'Pasted / typed text', v: '--ev-paste' }
  };

  function $(sel, root) { return (root || document).querySelector(sel); }
  function h(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function fmtT(t) { t = Math.max(0, t || 0); var m = Math.floor(t / 60), s = t - m * 60; return m + ':' + (s < 10 ? '0' : '') + s.toFixed(1); }
  function addAssistantVoice(parent, voices) {
    if (!voices || !voices.length) return;
    var label = voices.length === 1 ? 'Assistant voice' : 'Assistant voices';
    parent.appendChild(h('p', 'assistant-voice', label + ' · ' + voices.join(', ')));
  }
  function cssv(name) { return getComputedStyle(document.documentElement).getPropertyValue(name).trim(); }

  /* ---------- theme ---------- */
  $('#themeBtn').addEventListener('click', function () {
    var root = document.documentElement, cur = root.getAttribute('data-theme');
    if (!cur) cur = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    var next = cur === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('ed-theme', next); } catch (e) {}
  });

  /* ---------- tooltip ---------- */
  var tip = h('div', 'tl-tip'); document.body.appendChild(tip);
  function showTip(e, head, body) {
    tip.innerHTML = ''; tip.appendChild(h('b', null, head)); tip.appendChild(document.createTextNode(body || ''));
    tip.classList.add('on'); moveTip(e);
  }
  function moveTip(e) {
    var x = Math.min(e.clientX + 12, innerWidth - tip.offsetWidth - 8), y = e.clientY + 14;
    if (y + tip.offsetHeight > innerHeight - 8) y = e.clientY - tip.offsetHeight - 10;
    tip.style.left = x + 'px'; tip.style.top = y + 'px';
  }
  function hideTip() { tip.classList.remove('on'); }

  /* ---------- hero ---------- */
  var hd = STATS.headline || {};
  $('#heroLede').textContent = hd.lede || '';
  (hd.tiles || []).forEach(function (t) {
    var d = h('div', 'tile'); d.appendChild(h('div', 'v', t.value)); d.appendChild(h('div', 'l', t.label));
    if (t.sub) d.appendChild(h('div', 's', t.sub));
    $('#heroTiles').appendChild(d);
  });

  /* ---------- legend + filter chips ---------- */
  var legend = $('#legend');
  [['User speech', 'var(--user)'], ['Assistant speech', 'var(--asst)'], ['Backend note', 'var(--backend)']].forEach(function (p) {
    var s = h('span'); var i = h('i'); i.style.background = p[1]; s.appendChild(i); s.appendChild(document.createTextNode(p[0])); legend.appendChild(s);
  });
  Object.keys(EVENT_TYPES).forEach(function (k) {
    var t = EVENT_TYPES[k], s = h('span'), i = h('i');
    i.style.background = 'var(' + t.v + ')'; i.style.borderRadius = '50%'; s.appendChild(i);
    s.appendChild(document.createTextNode(t.letter + ' ' + t.label)); legend.appendChild(s);
  });

  var players = [];
  function matchesCategory(session, category) {
    return session.category === category || (session.tags || []).indexOf(category) >= 0;
  }

  var cats = [{ id: 'all', label: 'All' }].concat(SESS.categories || []);
  cats.forEach(function (c) {
    var b = h('button', 'chip', c.label); b.type = 'button'; b.setAttribute('aria-pressed', c.id === 'all' ? 'true' : 'false');
    b.addEventListener('click', function () {
      [].forEach.call($('#chips').children, function (x) { x.setAttribute('aria-pressed', 'false'); });
      b.setAttribute('aria-pressed', 'true');
      players.forEach(function (p) {
        var show = c.id === 'all' || matchesCategory(p.s, c.id);
        p.card.style.display = show ? '' : 'none';
        if (show) p.layout();
      });
    });
    $('#chips').appendChild(b);
  });

  /* ---------- audio routing (stereo: L user, R assistant) ---------- */
  var actx = null;
  function routeAudio(p) {
    if (FILE_MODE || p.graph) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      var src = actx.createMediaElementSource(p.audio), split = actx.createChannelSplitter(2), merge = actx.createChannelMerger(2);
      var gU = actx.createGain(), gA = actx.createGain();
      src.connect(split); split.connect(gU, 0); split.connect(gA, 1);
      [gU, gA].forEach(function (g) { g.connect(merge, 0, 0); g.connect(merge, 0, 1); });
      merge.connect(actx.destination);
      p.graph = { gU: gU, gA: gA };
      applySolo(p);
    } catch (e) { p.graph = null; }
  }
  function applySolo(p) {
    if (!p.graph) return;
    p.graph.gU.gain.value = p.solo === 'asst' ? 0 : (p.solo === 'user' ? 1 : 0.8);
    p.graph.gA.gain.value = p.solo === 'user' ? 0 : (p.solo === 'asst' ? 1 : 0.8);
  }

  var PLAY_ICON = '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M7 4.5v15l13-7.5z"/></svg>';
  var PAUSE_ICON = '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M6 4h4.5v16H6zM13.5 4H18v16h-4.5z"/></svg>';
  function pauseOthers(except) {
    players.forEach(function (p) { if (p !== except && !p.audio.paused) p.audio.pause(); });
    langPlayers.forEach(function (a) { if (a !== except && !a.paused) a.pause(); });
  }

  /* ---------- timeline geometry ---------- */
  var AXIS_H = 20, PIN_ROWS = [33, 55], LANES = { user: [68, 108], asst: [112, 152], backend: [156, 190] }, TL_H = 196;
  var LANE_LABELS = [['Events', 44, 'var(--ink-3)'], ['User', 88, 'var(--user)'], ['Assistant', 132, 'var(--asst)'], ['Backend', 173, 'var(--backend)']];

  function buildSession(s) {
    var card = h('article', 'session'); card.id = 's-' + s.id;
    var head = h('div', 'session-head'), h3 = h('h3', null, s.title);
    if (s.placeholder) h3.appendChild(h('span', 'placeholder-badge', 'placeholder'));
    head.appendChild(h3);
    var tags = h('div', 'tags');
    [s.lang].concat(s.tags || []).concat([fmtT(s.duration).replace(/\.\d$/, '') + ' min']).forEach(function (t) { if (t) tags.appendChild(h('span', 'tag', t)); });
    head.appendChild(tags);
    head.appendChild(h('p', 'why', s.why || ''));
    addAssistantVoice(head, s.assistantVoices);
    card.appendChild(head);

    // preload: python http.server has no Range support, so Chrome can only seek inside what is already buffered.
    var audio = new Audio(); audio.preload = 'auto'; audio.src = s.audio;
    if (!FILE_MODE) audio.crossOrigin = 'anonymous';
    var p = { s: s, card: card, audio: audio, solo: 'mix', graph: null, pps: 0, zoom: 'fit', items: [] };

    /* player row */
    var row = h('div', 'player');
    var btn = h('button', 'play'); btn.type = 'button'; btn.innerHTML = PLAY_ICON; btn.setAttribute('aria-label', 'Play');
    var time = h('span', 'time', '0:00.0 / ' + fmtT(s.duration));
    var solo = h('div', 'seg-ctl'); solo.setAttribute('role', 'group'); solo.setAttribute('aria-label', 'Channel');
    [['mix', 'Mix'], ['user', 'User only'], ['asst', 'Assistant only']].forEach(function (m) {
      var b = h('button', null, m[1]); b.type = 'button'; b.setAttribute('aria-pressed', m[0] === 'mix' ? 'true' : 'false');
      if (FILE_MODE && m[0] !== 'mix') { b.disabled = true; b.title = 'Channel solo needs the page served over http (see README); with headphones, user = left, assistant = right.'; }
      b.addEventListener('click', function () {
        p.solo = m[0]; [].forEach.call(solo.children, function (x) { x.setAttribute('aria-pressed', 'false'); });
        b.setAttribute('aria-pressed', 'true'); routeAudio(p); applySolo(p);
      });
      solo.appendChild(b);
    });
    var zoom = h('div', 'seg-ctl zoom'); zoom.setAttribute('role', 'group'); zoom.setAttribute('aria-label', 'Timeline zoom');
    [['fit', 'Fit'], ['zoom', 'Zoom']].forEach(function (m) {
      var b = h('button', null, m[1]); b.type = 'button'; b.setAttribute('aria-pressed', m[0] === 'fit' ? 'true' : 'false');
      b.addEventListener('click', function () {
        p.zoom = m[0]; [].forEach.call(zoom.children, function (x) { x.setAttribute('aria-pressed', 'false'); });
        b.setAttribute('aria-pressed', 'true'); p.layout(); follow(true);
      });
      zoom.appendChild(b);
    });
    row.appendChild(btn); row.appendChild(time); row.appendChild(solo); row.appendChild(zoom);
    card.appendChild(row);

    /* timeline */
    var outer = h('div', 'tl-outer'), labels = h('div', 'tl-labels'), scroll = h('div', 'tl-scroll'), tl = h('div', 'tl');
    tl.style.height = TL_H + 'px';
    LANE_LABELS.forEach(function (l) { var d = h('div', null, l[0]); d.style.top = l[1] + 'px'; d.style.color = l[2]; labels.appendChild(d); });
    outer.appendChild(labels); outer.appendChild(scroll); scroll.appendChild(tl); card.appendChild(outer);
    var head2 = h('div', 'playhead'); tl.appendChild(head2);

    function seek(t, play) {
      if (audio.readyState < 1) {  // not loaded yet: seek once metadata is in
        audio.addEventListener('loadedmetadata', function once() { audio.removeEventListener('loadedmetadata', once); seek(t, play); });
        audio.load(); return;
      }
      audio.currentTime = Math.max(0, Math.min(t, (audio.duration || s.duration) - 0.05));
      tick();
      if (play && audio.paused) start();
    }
    function start() { pauseOthers(p); routeAudio(p); if (actx && actx.state === 'suspended') actx.resume(); audio.play().catch(function () {}); }
    btn.addEventListener('click', function () { if (audio.paused) start(); else audio.pause(); });
    audio.addEventListener('play', function () { btn.innerHTML = PAUSE_ICON; btn.setAttribute('aria-label', 'Pause'); loop(); });
    audio.addEventListener('pause', function () { btn.innerHTML = PLAY_ICON; btn.setAttribute('aria-label', 'Play'); });
    audio.addEventListener('ended', function () { btn.innerHTML = PLAY_ICON; });
    tl.addEventListener('click', function (e) {
      if (e.target !== tl && !e.target.classList.contains('lane-bg') && !e.target.classList.contains('tl-axis')) return;
      var r = tl.getBoundingClientRect(); seek((e.clientX - r.left) / p.pps, true);
    });

    /* build elements once; layout() positions them */
    var segs = (s.segments || []).slice().sort(function (a, b) { return a.start - b.start; });
    var evs = (s.events || []).slice().sort(function (a, b) { return a.t - b.t; });
    Object.keys(LANES).forEach(function (k) { var d = h('div', 'lane-bg'); d.style.top = LANES[k][0] + 'px'; d.style.height = (LANES[k][1] - LANES[k][0]) + 'px'; tl.appendChild(d); });
    var axis = h('div', 'tl-axis'); tl.appendChild(axis);
    var segEls = segs.map(function (g) {
      var kind = g.kind || 'speech', ch = g.ch === 'assistant' ? 'asst' : g.ch;
      var e = h('div', 'seg ' + (ch === 'backend' ? 'backend' : ch) + (kind !== 'speech' ? ' ' + kind : ''), kind === 'pause' ? '' : g.text || '');
      e.addEventListener('click', function (ev) { ev.stopPropagation(); seek(g.start, true); });
      var who = ch === 'user' ? 'User' : ch === 'asst' ? 'Assistant' : 'Backend';
      var kindLabel = { backchannel: ' · backchannel', side_talk: ' · side talk', pause: ' · hesitation pause', truncated: ' · cut off (yielded)' }[kind] || '';
      e.addEventListener('mouseenter', function (ev) { showTip(ev, who + kindLabel + '  ' + fmtT(g.start) + '–' + fmtT(g.end), g.text || ''); });
      e.addEventListener('mousemove', moveTip); e.addEventListener('mouseleave', hideTip);
      tl.appendChild(e); return { g: g, e: e, ch: ch };
    });
    var evEls = evs.map(function (v) {
      var T = EVENT_TYPES[v.type] || { letter: '?', label: v.type, v: '--ink-3' };
      var line = h('div', 'ev'); line.style.setProperty('--evc', 'var(' + T.v + ')');
      var pin = h('div', 'ev-pin', T.letter); pin.style.setProperty('--evc', 'var(' + T.v + ')');
      pin.setAttribute('role', 'button'); pin.setAttribute('aria-label', T.label + ' at ' + fmtT(v.t));
      pin.addEventListener('click', function (ev) { ev.stopPropagation(); seek(v.t, true); });
      pin.addEventListener('mouseenter', function (ev) {
        var text = v.text || '';
        if (v.type === 'paste' && text.length > 160) text = text.slice(0, 159) + '…';
        showTip(ev, (v.label || T.label) + '  ' + fmtT(v.t), text);
      });
      pin.addEventListener('mousemove', moveTip); pin.addEventListener('mouseleave', hideTip);
      tl.appendChild(line); tl.appendChild(pin); return { v: v, line: line, pin: pin };
    });

    p.layout = function () {
      var avail = scroll.clientWidth || 600;
      var fit = avail / s.duration;
      p.pps = p.zoom === 'fit' ? Math.max(fit, 14) : Math.max(fit, 60);
      var W = Math.ceil(s.duration * p.pps);
      tl.style.width = W + 'px';
      [].slice.call(axis.querySelectorAll('.tl-tick')).forEach(function (x) { x.remove(); });
      [].slice.call(tl.querySelectorAll('.tl-grid')).forEach(function (x) { x.remove(); });
      var step = p.pps >= 50 ? 1 : p.pps >= 25 ? 2 : p.pps >= 10 ? 5 : 10;
      for (var t = 0; t <= s.duration + 1e-6; t += step) {
        var x = t * p.pps;
        var lab = h('div', 'tl-tick', (t % 60 === 0 && t ? (t / 60) + 'm' : Math.round(t % 60) + 's'));
        if (t === 0) { lab.style.transform = 'none'; }
        lab.style.left = x + 'px'; axis.appendChild(lab);
        var gl = h('div', 'tl-grid'); gl.style.left = x + 'px'; tl.insertBefore(gl, tl.firstChild);
      }
      segEls.forEach(function (o) {
        var L = LANES[o.ch] || LANES.user, kind = o.g.kind || 'speech', x = o.g.start * p.pps, w = Math.max(4, (o.g.end - o.g.start) * p.pps);
        var hgt = o.ch === 'backend' ? 24 : 30, top = (L[0] + L[1]) / 2 - hgt / 2;
        if (kind === 'pause') { hgt = 6; top = (L[0] + L[1]) / 2 - 3; }
        if (kind === 'side_talk') { hgt = 18; top = L[1] - 20; }
        if (kind === 'backchannel') { hgt = 20; top = L[0] + 2; }
        o.e.style.left = x + 'px'; o.e.style.width = w + 'px'; o.e.style.top = top + 'px'; o.e.style.height = hgt + 'px'; o.e.style.lineHeight = (hgt - 2) + 'px';
      });
      var lastX = [-1e9, -1e9];
      evEls.forEach(function (o) {
        var x = o.v.t * p.pps, row = x - lastX[0] >= 22 ? 0 : (x - lastX[1] >= 22 ? 1 : 0);
        lastX[row] = x;
        o.line.style.left = x + 'px'; o.pin.style.left = x + 'px'; o.pin.style.top = (PIN_ROWS[row] - 10) + 'px';
      });
      tick();
    };

    /* transcript */
    var det = h('details', 'transcript'), sum = h('summary', null, 'Transcript and annotations');
    var list = h('ul', 'tr-list'); det.appendChild(sum); det.appendChild(list); card.appendChild(det);
    var rows = [];
    segs.forEach(function (g) {
      if ((g.kind || 'speech') === 'pause' && !g.text) return;
      rows.push({ t: g.start, end: g.end, who: g.ch === 'assistant' ? 'asst' : g.ch, text: g.text || '', kind: g.kind });
    });
    evs.forEach(function (v) { if (v.text) rows.push({ t: v.t, end: v.t + 0.5, who: 'event', type: v.type, label: (EVENT_TYPES[v.type] || {}).label || v.type, text: v.text }); });
    rows.sort(function (a, b) { return a.t - b.t; });
    rows.forEach(function (r) {
      var isPaste = r.type === 'paste';
      var li = h('li', isPaste ? 'tr-paste' : null);
      var stamp = h(isPaste ? 'button' : 'span', 'tr-t', fmtT(r.t));
      if (isPaste) {
        stamp.type = 'button';
        stamp.setAttribute('aria-label', 'Play from ' + fmtT(r.t));
      }
      li.appendChild(stamp);
      var whoLabel = r.who === 'user' ? 'User' : r.who === 'asst' ? 'Assistant' : r.who === 'backend' ? 'Backend' : r.label;
      if (r.kind && r.kind !== 'speech') whoLabel += ' (' + r.kind.replace('_', ' ') + ')';
      li.appendChild(h('span', 'tr-who ' + r.who, whoLabel)); li.appendChild(h('span', 'tr-x', r.text));
      (isPaste ? stamp : li).addEventListener('click', function () { seek(r.t, true); });
      list.appendChild(li); r.li = li;
    });
    if (s.source && s.source.session_id) {
      card.appendChild(h('div', 'session-foot', 'Session: ' + s.source.session_id));
    }

    /* playback sync */
    function follow(force) {
      var x = audio.currentTime * p.pps, L = scroll.scrollLeft, W = scroll.clientWidth;
      if (force || x < L + 20 || x > L + W - 60) scroll.scrollLeft = Math.max(0, x - W * 0.3);
    }
    function tick() {
      var t = audio.currentTime || 0;
      head2.style.left = (t * p.pps) + 'px';
      time.textContent = fmtT(t) + ' / ' + fmtT(s.duration);
      segEls.forEach(function (o) { o.e.classList.toggle('active', t >= o.g.start && t < o.g.end && (o.g.kind || 'speech') !== 'pause'); });
      if (det.open) rows.forEach(function (r) { r.li.classList.toggle('active', t >= r.t && t < r.end); });
      if (!audio.paused) follow(false);
    }
    function loop() { tick(); if (!audio.paused) requestAnimationFrame(loop); }
    audio.addEventListener('seeked', tick);
    audio.addEventListener('timeupdate', function () { if (audio.paused) tick(); });

    p.tick = tick;
    players.push(p);
    return card;
  }

  var list = $('#sessionList');
  if (!SESS.sessions.length) list.appendChild(h('p', 'empty', 'No sessions in data/sessions.js yet.'));
  var sessions = SESS.sessions.slice().sort(function (a, b) {
    return Number(matchesCategory(b, 'delegation')) - Number(matchesCategory(a, 'delegation'));
  });
  sessions.forEach(function (s) { list.appendChild(buildSession(s)); });
  function layoutAll() { players.forEach(function (p) { if (p.card.style.display !== 'none') p.layout(); }); }
  requestAnimationFrame(layoutAll);
  var rt; addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(layoutAll, 120); });

  /* ---------- statistics ---------- */
  $('#statsIntro').textContent = STATS.statsIntro || '';
  // Charts are drawn at their box's real width (1 SVG unit = 1 CSS px), so labels keep their size on phones.
  var chartBoxes = [];
  (STATS.charts || []).forEach(function (c) {
    var box = h('div', 'chart' + (c.wide ? ' wide' : ''));
    box.appendChild(h('h4', null, c.title)); if (c.sub) box.appendChild(h('p', 'sub', c.sub));
    if (c.kind === 'grouped') {
      var keys = h('div', 'keys');
      c.series.forEach(function (se) { var k = h('span'); var i = h('i'); i.style.background = se.color; k.appendChild(i); k.appendChild(document.createTextNode(se.name)); keys.appendChild(k); });
      box.appendChild(keys);
    }
    var holder = h('div'); box.appendChild(holder);
    if (c.source) box.appendChild(h('p', 'src', 'source: ' + c.source));
    $('#charts').appendChild(box);
    chartBoxes.push({ c: c, holder: holder, w: 0 });
  });
  function drawCharts() {
    chartBoxes.forEach(function (o) {
      var w = Math.round(o.holder.clientWidth || 480), c = o.c, node;
      if (w === o.w) return;
      o.w = w; o.holder.innerHTML = '';
      if (c.kind === 'hbar') node = C.hbar(c.items, { log: c.log, unit: c.unit, labelW: c.labelW, w: w });
      else if (c.kind === 'grouped') node = C.grouped(c.cats, c.series, { pct: c.pct, xLabel: c.xLabel, w: w });
      else if (c.kind === 'stacked') node = C.stacked(c.parts, { w: w });
      else if (c.kind === 'funnel') node = C.funnel(c.steps, { w: w });
      if (node) { node.setAttribute('aria-label', c.title); o.holder.appendChild(node); }
      (c.after || []).forEach(function (sub) {
        o.holder.appendChild(h('p', 'sub', sub.title));
        o.holder.appendChild(C.hbar(sub.items, { unit: sub.unit, labelW: sub.labelW, w: w }));
      });
    });
  }
  drawCharts();
  addEventListener('resize', function () { clearTimeout(drawCharts.t); drawCharts.t = setTimeout(drawCharts, 150); });
  if (STATS.sources) $('#statsSources').textContent = 'Sources: ' + STATS.sources.join('; ');

  /* ---------- languages ---------- */
  var langPlayers = [];
  (LANGS.languages || []).forEach(function (l) {
    var d = h('div', 'lang'), top = h('div', 'lang-top');
    top.appendChild(h('span', 'lang-code', l.code)); top.appendChild(h('span', 'lang-name', l.name));
    if (l.sessions) top.appendChild(h('span', 'lang-n', C.compact(l.sessions) + ' sessions'));
    d.appendChild(top);
    var a = new Audio(); a.preload = 'auto'; a.src = l.audio; langPlayers.push(a);
    var mp = h('div', 'mini-play'), b = h('button', 'play'); b.type = 'button'; b.innerHTML = PLAY_ICON; b.setAttribute('aria-label', 'Play ' + l.name + ' sample');
    var bar = h('div', 'mini-bar'), fill = h('span'); bar.appendChild(fill);
    var tm = h('span', 'time', fmtT(l.duration)); tm.style.minWidth = '0';
    mp.appendChild(b); mp.appendChild(bar); mp.appendChild(tm); d.appendChild(mp);
    b.addEventListener('click', function () { if (a.paused) { pauseOthers(a); a.play().catch(function () {}); } else a.pause(); });
    a.addEventListener('play', function () { b.innerHTML = PAUSE_ICON; });
    a.addEventListener('pause', function () { b.innerHTML = PLAY_ICON; });
    a.addEventListener('timeupdate', function () { fill.style.width = (100 * a.currentTime / (a.duration || l.duration)) + '%'; tm.textContent = fmtT(a.currentTime); });
    bar.addEventListener('click', function (e) { var r = bar.getBoundingClientRect(); a.currentTime = (e.clientX - r.left) / r.width * (a.duration || l.duration); });
    var txt = h('p', 'lang-text');
    (l.lines || []).forEach(function (ln, i) {
      if (i) txt.appendChild(h('br'));
      var w = h('span', 'who ' + (ln.ch === 'user' ? 'ch-user' : 'ch-asst'), ln.ch === 'user' ? 'User: ' : 'Assistant: ');
      txt.appendChild(w); txt.appendChild(document.createTextNode(ln.text));
    });
    d.appendChild(txt);
    addAssistantVoice(d, l.assistantVoices);
    if (l.placeholder) top.appendChild(h('span', 'placeholder-badge', 'placeholder'));
    $('#langGrid').appendChild(d);
  });

  /* ---------- pipeline ---------- */
  var pl = STATS.pipeline || {};
  (pl.steps || []).forEach(function (st) {
    var d = h('div', 'step'); d.appendChild(h('h4', null, st.title)); d.appendChild(h('p', null, st.text));
    if (st.who) d.appendChild(h('p', 'who', st.who)); $('#steps').appendChild(d);
  });
  (pl.contract || []).forEach(function (c) { var li = h('li'); li.innerHTML = c; $('#contract').appendChild(li); });
})();
