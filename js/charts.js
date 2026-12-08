/* Tiny dependency-free SVG charts. Colours are CSS variables, so charts follow the light/dark theme. */
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  function el(tag, attrs, parent, text) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) if (attrs[k] !== undefined) e.setAttribute(k, attrs[k]);
    if (text !== undefined) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }
  function svg(w, h) { return el('svg', { viewBox: '0 0 ' + w + ' ' + h, role: 'img' }); }
  function compact(n) {
    var a = Math.abs(n);
    if (a >= 1e6) return (n / 1e6).toFixed(a >= 1e7 ? 1 : 2).replace(/\.?0+$/, '') + 'M';
    if (a >= 1e3) return (n / 1e3).toFixed(a >= 1e5 ? 0 : 1).replace(/\.0$/, '') + 'k';
    return String(Math.round(n * 10) / 10);
  }
  function title(node, text) { el('title', {}, node, text); }

  // Horizontal bars. items: [{label, value, color, note}]; opts: {log, fmt, labelW, unit}
  function hbar(items, opts) {
    opts = opts || {};
    var fmt = opts.fmt || compact, rowH = 24, w = opts.w || 520, labelW = Math.min(opts.labelW || 130, w * 0.36), padR = 64;
    var h = items.length * rowH + 8, s = svg(w, h);
    var vals = items.map(function (d) { return d.value; });
    var max = Math.max.apply(null, vals), min = Math.min.apply(null, vals);
    var lo = opts.log ? Math.pow(10, Math.floor(Math.log10(Math.max(min, 1)))) : 0;
    function x(v) {
      var span = w - labelW - padR;
      if (opts.log) return span * (Math.log10(Math.max(v, lo)) - Math.log10(lo)) / (Math.log10(max) - Math.log10(lo));
      return span * v / max;
    }
    items.forEach(function (d, i) {
      var y = 4 + i * rowH, bw = Math.max(2, x(d.value));
      el('text', { x: labelW - 8, y: y + rowH / 2 + 4, 'text-anchor': 'end' }, s, d.label);
      var r = el('rect', { x: labelW, y: y + 4, width: bw, height: rowH - 8, rx: 3, fill: d.color || 'var(--c1)' }, s);
      title(r, d.label + ': ' + d.value.toLocaleString() + (opts.unit ? ' ' + opts.unit : ''));
      el('text', { x: labelW + bw + 6, y: y + rowH / 2 + 4, class: 'val' }, s, fmt(d.value) + (d.note ? '  ' + d.note : ''));
    });
    return s;
  }

  // Grouped vertical bars. cats: [label]; series: [{name, values, color}]; opts: {pct (normalise each series), yLabel}
  function grouped(cats, series, opts) {
    opts = opts || {};
    var w = opts.w || 520, h = 230, padL = 38, padB = 34, padT = 10, padR = 6;
    var s = svg(w, h);
    var data = series.map(function (se) {
      var tot = se.values.reduce(function (a, b) { return a + b; }, 0) || 1;
      return se.values.map(function (v) { return opts.pct ? 100 * v / tot : v; });
    });
    var max = Math.max.apply(null, data.map(function (a) { return Math.max.apply(null, a); }));
    var step = max > 40 ? 20 : max > 20 ? 10 : 5;
    var top = Math.ceil(max / step) * step;
    var ph = h - padB - padT, pw = w - padL - padR;
    function y(v) { return padT + ph - ph * v / top; }
    for (var g = 0; g <= top; g += step) {
      el('line', { x1: padL, x2: w - padR, y1: y(g), y2: y(g), class: 'grid' }, s);
      el('text', { x: padL - 6, y: y(g) + 4, 'text-anchor': 'end' }, s, g + (opts.pct ? '%' : ''));
    }
    var gw = pw / cats.length, bw = Math.min(16, (gw - 6) / series.length);
    cats.forEach(function (c, i) {
      var gx = padL + i * gw + (gw - bw * series.length) / 2;
      series.forEach(function (se, k) {
        var v = data[k][i];
        var r = el('rect', { x: gx + k * bw, y: y(v), width: bw - 1, height: Math.max(0, padT + ph - y(v)), fill: se.color, rx: 1.5 }, s);
        title(r, se.name + ', ' + c + ': ' + (opts.pct ? v.toFixed(1) + '%' : v.toLocaleString()) + ' (' + se.values[i].toLocaleString() + ' sessions)');
      });
      el('text', { x: padL + i * gw + gw / 2, y: h - padB + 15, 'text-anchor': 'middle' }, s, c);
    });
    el('line', { x1: padL, x2: w - padR, y1: padT + ph, y2: padT + ph, class: 'axis' }, s);
    if (opts.xLabel) el('text', { x: padL + pw / 2, y: h - 3, 'text-anchor': 'middle' }, s, opts.xLabel);
    return s;
  }

  // One 100% stacked bar. parts: [{label, value, color}]
  function stacked(parts, opts) {
    var w = (opts && opts.w) || 520, h = 64, s = svg(w, h);
    var tot = parts.reduce(function (a, p) { return a + p.value; }, 0), x = 0;
    parts.forEach(function (p) {
      var pw = w * p.value / tot;
      var r = el('rect', { x: x, y: 4, width: Math.max(0, pw - 2), height: 34, fill: p.color, rx: 3 }, s);
      title(r, p.label + ': ' + p.value.toLocaleString() + ' (' + (100 * p.value / tot).toFixed(1) + '%)');
      el('text', { x: x + 4, y: 56 }, s, p.label + ' ' + Math.round(100 * p.value / tot) + '%');
      x += pw;
    });
    return s;
  }

  // Funnel: steps [{label, value, unit}] drawn as bars proportional to the first.
  function funnel(steps, opts) {
    var w = (opts && opts.w) || 520, rowH = 46, h = steps.length * rowH + 4, s = svg(w, h), max = steps[0].value;
    steps.forEach(function (st, i) {
      var bw = (w - 10) * st.value / max, y = 4 + i * rowH;
      el('rect', { x: (w - bw) / 2, y: y, width: bw, height: 30, rx: 4, fill: i === 0 ? 'var(--c5)' : 'var(--c1)' }, s);
      el('text', { x: w / 2, y: y + 20, 'text-anchor': 'middle', style: 'fill:var(--card);font-weight:600;font-size:13px' }, s,
        st.label + ': ' + st.display);
      if (i > 0) {
        var drop = 100 * (1 - st.value / steps[i - 1].value);
        el('text', { x: w / 2, y: y + 42, 'text-anchor': 'middle' }, s, '−' + drop.toFixed(1) + '% ' + (st.note || ''));
      } else if (st.note) {
        el('text', { x: w / 2, y: y + 42, 'text-anchor': 'middle' }, s, st.note);
      }
    });
    return s;
  }

  window.EDCharts = { hbar: hbar, grouped: grouped, stacked: stacked, funnel: funnel, compact: compact };
})();
