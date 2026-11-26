// Japan in Numbers — small SVG chart builders.
// No libraries: every chart is drawn by hand from the data in data.js,
// so the first load stays tiny and every figure on the page is traceable
// to a number in data.js. All charts are plain inline SVG with a <title>
// and a text fallback table next to them (see app.js).

function svgOpen(width, height, label) {
  return '<svg viewBox="0 0 ' + width + ' ' + height + '" width="100%" role="img" aria-label="' + label + '" preserveAspectRatio="xMidYMid meet">';
}

function fmtNum(n) {
  return n.toLocaleString("en-US");
}

// Vertical bar chart. points: [{label, value}], valueLabel formats the value.
function barChart(points, opts) {
  const o = Object.assign({ width: 640, height: 260, color: "#22406b", hiColor: "#c8402a", unit: "", max: null, labelEvery: 1 }, opts || {});
  const W = o.width, H = o.height, padL = 44, padB = 30, padT = 14;
  const max = o.max || Math.max.apply(null, points.map(function (p) { return p.value; })) * 1.08;
  const bw = (W - padL - 8) / points.length;
  const y = function (v) { return padT + (H - padT - padB) * (1 - v / max); };
  let s = svgOpen(W, H, o.aria || "Bar chart");
  s += '<line x1="' + padL + '" y1="' + (H - padB) + '" x2="' + (W - 4) + '" y2="' + (H - padB) + '" stroke="#c9c2b4" stroke-width="1"/>';
  // Gridlines at 0, 1/2, max.
  [0, 0.5, 1].forEach(function (f) {
    const gy = padT + (H - padT - padB) * (1 - f);
    s += '<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (W - 4) + '" y2="' + gy.toFixed(1) + '" stroke="#e8e2d4" stroke-width="1"/>';
    s += '<text x="' + (padL - 6) + '" y="' + (gy + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="#6b6558">' + (max * f).toFixed(f === 1 ? 0 : 1) + o.unit + '</text>';
  });
  points.forEach(function (p, i) {
    const x = padL + i * bw + bw * 0.16;
    const w = bw * 0.68;
    const top = y(p.value);
    const col = p.highlight ? o.hiColor : o.color;
    s += '<rect x="' + x.toFixed(1) + '" y="' + top.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + Math.max(0, H - padB - top).toFixed(1) + '" fill="' + col + '" rx="2"><title>' + p.label + ': ' + p.value + o.unit + '</title></rect>';
    if (i % o.labelEvery === 0) {
      s += '<text x="' + (x + w / 2).toFixed(1) + '" y="' + (H - 10) + '" text-anchor="middle" font-size="11" fill="#4a4438">' + p.label + '</text>';
    }
  });
  return s + "</svg>";
}

// Horizontal bar chart, best for ranked lists (prefectures).
function hbarChart(rows, opts) {
  const o = Object.assign({ width: 640, barH: 22, gap: 8, color: "#22406b", hiColor: "#c8402a", unit: "", valueFmt: null }, opts || {});
  const W = o.width;
  const max = Math.max.apply(null, rows.map(function (r) { return r.value; }));
  const labelW = 92;
  const H = rows.length * (o.barH + o.gap) + 6;
  let s = svgOpen(W, H, o.aria || "Horizontal bar chart");
  rows.forEach(function (r, i) {
    const y = 3 + i * (o.barH + o.gap);
    const w = Math.max(2, (W - labelW - 70) * (r.value / max));
    const col = r.highlight ? o.hiColor : o.color;
    s += '<text x="0" y="' + (y + o.barH * 0.68).toFixed(1) + '" font-size="12" fill="#2b2620">' + r.label + '</text>';
    s += '<rect x="' + labelW + '" y="' + y + '" width="' + w.toFixed(1) + '" height="' + o.barH + '" fill="' + col + '" rx="2"><title>' + r.label + ': ' + (o.valueFmt ? o.valueFmt(r.value) : r.value) + '</title></rect>';
    s += '<text x="' + (labelW + w + 6).toFixed(1) + '" y="' + (y + o.barH * 0.68).toFixed(1) + '" font-size="12" fill="#4a4438">' + (o.valueFmt ? o.valueFmt(r.value) : r.value) + o.unit + '</text>';
  });
  return s + "</svg>";
}

// Line chart with dots and value labels on the first/last points.
function lineChart(points, opts) {
  const o = Object.assign({ width: 640, height: 260, color: "#c8402a", unit: "", decimals: 2, labelEvery: 1 }, opts || {});
  const W = o.width, H = o.height, padL = 48, padB = 30, padT = 16, padR = 10;
  const vals = points.map(function (p) { return p.value; });
  let min = Math.min.apply(null, vals), max = Math.max.apply(null, vals);
  const span = (max - min) || 1;
  min -= span * 0.15; max += span * 0.15;
  const x = function (i) { return padL + i * (W - padL - padR) / (points.length - 1); };
  const y = function (v) { return padT + (H - padT - padB) * (1 - (v - min) / (max - min)); };
  let s = svgOpen(W, H, o.aria || "Line chart");
  [0, 0.5, 1].forEach(function (f) {
    const gy = padT + (H - padT - padB) * (1 - f);
    s += '<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + gy.toFixed(1) + '" stroke="#e8e2d4" stroke-width="1"/>';
    s += '<text x="' + (padL - 6) + '" y="' + (gy + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="#6b6558">' + (min + (max - min) * f).toFixed(o.decimals) + o.unit + '</text>';
  });
  let d = "";
  points.forEach(function (p, i) { d += (i === 0 ? "M" : "L") + x(i).toFixed(1) + " " + y(p.value).toFixed(1) + " "; });
  s += '<path d="' + d + '" fill="none" stroke="' + o.color + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>';
  points.forEach(function (p, i) {
    s += '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(p.value).toFixed(1) + '" r="3.5" fill="#faf7f1" stroke="' + o.color + '" stroke-width="2"><title>' + p.label + ': ' + p.value.toFixed(o.decimals) + o.unit + '</title></circle>';
    if (i % o.labelEvery === 0) {
      s += '<text x="' + x(i).toFixed(1) + '" y="' + (H - 10) + '" text-anchor="middle" font-size="11" fill="#4a4438">' + p.label + '</text>';
    }
  });
  const first = points[0], last = points[points.length - 1];
  // First value label sits right of its point, last one left of its point:
  // centred labels collide with the axis labels and run off the right edge.
  s += '<text x="' + (x(0) + 8).toFixed(1) + '" y="' + (y(first.value) - 10).toFixed(1) + '" text-anchor="start" font-size="12" font-weight="700" fill="' + o.color + '">' + first.value.toFixed(o.decimals) + '</text>';
  s += '<text x="' + (x(points.length - 1) - 8).toFixed(1) + '" y="' + (y(last.value) - 10).toFixed(1) + '" text-anchor="end" font-size="12" font-weight="700" fill="' + o.color + '">' + last.value.toFixed(o.decimals) + '</text>';
  return s + "</svg>";
}

// Donut chart. parts: [{label, value, color}]. Centre text is the total.
function donutChart(parts, opts) {
  const o = Object.assign({ size: 240, thickness: 34, centreTop: "", centreBottom: "" }, opts || {});
  const S = o.size, cx = S / 2, cy = S / 2, r = S / 2 - 8, ir = r - o.thickness;
  const total = parts.reduce(function (a, p) { return a + p.value; }, 0);
  let s = svgOpen(S, S, o.aria || "Donut chart");
  let a0 = -Math.PI / 2;
  parts.forEach(function (p) {
    const frac = p.value / total;
    const a1 = a0 + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const x2 = cx + ir * Math.cos(a1), y2 = cy + ir * Math.sin(a1);
    const x3 = cx + ir * Math.cos(a0), y3 = cy + ir * Math.sin(a0);
    s += '<path d="M' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' A' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' L' + x2.toFixed(1) + ' ' + y2.toFixed(1) + ' A' + ir + ' ' + ir + ' 0 ' + large + ' 0 ' + x3.toFixed(1) + ' ' + y3.toFixed(1) + ' Z" fill="' + p.color + '"><title>' + p.label + ': ' + p.value.toLocaleString("en-US") + ' (' + (frac * 100).toFixed(1) + '%)</title></path>';
    a0 = a1;
  });
  s += '<text x="' + cx + '" y="' + (cy - 2) + '" text-anchor="middle" font-size="21" font-weight="700" fill="#1c2733">' + o.centreTop + '</text>';
  s += '<text x="' + cx + '" y="' + (cy + 18) + '" text-anchor="middle" font-size="11" fill="#6b6558">' + o.centreBottom + '</text>';
  return s + "</svg>";
}

// Tiny sparkline for the hero (no axes, just the shape of the series).
function sparkline(points, opts) {
  const o = Object.assign({ width: 260, height: 56, color: "#c8402a" }, opts || {});
  const vals = points.map(function (p) { return p.value; });
  const min = Math.min.apply(null, vals), max = Math.max.apply(null, vals);
  const x = function (i) { return 2 + i * (o.width - 4) / (points.length - 1); };
  const y = function (v) { return 4 + (o.height - 8) * (1 - (v - min) / ((max - min) || 1)); };
  let d = "";
  points.forEach(function (p, i) { d += (i === 0 ? "M" : "L") + x(i).toFixed(1) + " " + y(p.value).toFixed(1) + " "; });
  return svgOpen(o.width, o.height, o.aria || "Sparkline") +
    '<path d="' + d + '" fill="none" stroke="' + o.color + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>' +
    '<circle cx="' + x(points.length - 1).toFixed(1) + '" cy="' + y(vals[vals.length - 1]).toFixed(1) + '" r="3.5" fill="' + o.color + '"/>' +
    "</svg>";
}
