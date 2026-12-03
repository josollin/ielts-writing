/* WonderSpeak IELTS Writing — 차트 그리기 (학생 사이트·검토실 공용)
 * 모든 차트를 SVG/HTML 문자열로 그려요. PDF로 저장해도 선명해요.
 */
(function () {
  const COLORS = ["#0c70f2", "#f28b3c", "#1fa971", "#8b5cf6", "#e04f7a", "#64748b"];
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const F = 'font-family="Pretendard,Apple SD Gothic Neo,Malgun Gothic,sans-serif"';
  const A = {
    t: F + ' font-size="11.5" font-weight="500" fill="#475569"',
    axis: F + ' font-size="11.5" font-weight="600" fill="#475569"',
    pct: F + ' font-size="13" font-weight="800" fill="#ffffff"',
    num: F + ' font-size="12" font-weight="800" fill="#ffffff"',
    step: F + ' font-size="13.5" font-weight="800" fill="#0b3e86"',
    tSmall: F + ' font-size="10" font-weight="500" fill="#475569"',
    tBold: F + ' font-size="11.5" font-weight="700" fill="#475569"',
    tBlue: F + ' font-size="12" font-weight="700" fill="#0c70f2"',
    north: F + ' font-size="10" font-weight="800" fill="#334155"',
    map: F + ' font-weight="700" fill="#1e293b"'
  };
  const fmt = v => (Math.round(v * 100) / 100).toLocaleString("en-US");

  function niceMax(max) {
    if (max <= 0) return 1;
    const p = Math.pow(10, Math.floor(Math.log10(max)));
    for (const m of [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) if (m * p >= max) return m * p;
    return 10 * p;
  }

  function pickTicks(max) {
    const nice = v => { const p = Math.pow(10, Math.floor(Math.log10(v))), m = +(v / p).toFixed(6); return [1, 2, 2.5, 5, 10].includes(m); };
    for (const t of [5, 4, 6, 8, 10, 3]) if (nice(max / t)) return t;
    return 5;
  }

  function legend(names) {
    return `<div class="ch-legend">${names.map((n, i) => `<span><i style="background:${COLORS[i % COLORS.length]}"></i>${esc(n)}</span>`).join("")}</div>`;
  }

  function axes(W, H, L, T, R, B, yMax, yLabel, xLabels, band) {
    const pw = W - L - R, ph = H - T - B; let g = "";
    const ticks = pickTicks(yMax);
    for (let i = 0; i <= ticks; i++) {
      const v = yMax * i / ticks, y = T + ph - ph * i / ticks;
      g += `<line x1="${L}" x2="${W - R}" y1="${y}" y2="${y}" stroke="${i ? "#e5e9f0" : "#94a3b8"}" stroke-width="1"/>`;
      g += `<text x="${L - 8}" y="${y + 4}" text-anchor="end" ${A.t}>${fmt(v)}</text>`;
    }
    const n = xLabels.length;
    xLabels.forEach((lab, i) => {
      const x = band ? L + pw * (i + 0.5) / n : L + (n === 1 ? pw / 2 : pw * i / (n - 1));
      const long = String(lab).length > 12;
      g += `<text x="${x}" y="${T + ph + 18}" text-anchor="middle" ${long ? A.tSmall : A.t}>${esc(lab)}</text>`;
    });
    if (yLabel) g += `<text transform="translate(14 ${T + ph / 2}) rotate(-90)" text-anchor="middle" ${A.axis}>${esc(yLabel)}</text>`;
    return g;
  }

  function line(c) {
    const W = 640, H = 340, L = 64, T = 20, R = 20, B = 40, pw = W - L - R, ph = H - T - B;
    const yMax = c.yMax || niceMax(Math.max(...c.series.flatMap(s => s.data)));
    let g = axes(W, H, L, T, R, B, yMax, c.yLabel, c.x, false);
    const n = c.x.length, X = i => L + (n === 1 ? pw / 2 : pw * i / (n - 1)), Y = v => T + ph - ph * v / yMax;
    c.series.forEach((s, si) => {
      const col = COLORS[si % COLORS.length];
      g += `<polyline fill="none" stroke="${col}" stroke-width="2.6" stroke-linejoin="round" points="${s.data.map((v, i) => X(i) + "," + Y(v)).join(" ")}"/>`;
      s.data.forEach((v, i) => { g += `<circle cx="${X(i)}" cy="${Y(v)}" r="3.6" fill="#fff" stroke="${col}" stroke-width="2"/>`; });
    });
    return wrap(c.title, `<svg viewBox="0 0 ${W} ${H}" class="ch-svg">${g}</svg>`, c.series.length > 1 || c.series[0].name ? legend(c.series.map(s => s.name)) : "");
  }

  function bar(c) {
    const W = 640, H = 340, L = 64, T = 20, R = 20, B = 44, pw = W - L - R, ph = H - T - B;
    const yMax = c.yMax || niceMax(Math.max(...c.series.flatMap(s => s.data)));
    let g = axes(W, H, L, T, R, B, yMax, c.yLabel, c.x, true);
    const n = c.x.length, k = c.series.length, slot = pw / n, gw = slot * 0.72, bw = gw / k;
    c.series.forEach((s, si) => {
      const col = COLORS[si % COLORS.length];
      s.data.forEach((v, i) => {
        const x = L + slot * i + (slot - gw) / 2 + bw * si, h = ph * v / yMax;
        g += `<rect x="${x + 1}" y="${T + ph - h}" width="${Math.max(bw - 2, 2)}" height="${h}" fill="${col}" rx="2"/>`;
      });
    });
    return wrap(c.title, `<svg viewBox="0 0 ${W} ${H}" class="ch-svg">${g}</svg>`, k > 1 ? legend(c.series.map(s => s.name)) : "");
  }

  function pie(c) {
    const S = 260, cx = S / 2, cy = S / 2, r = 112, tot = c.data.reduce((a, b) => a + b, 0);
    let a0 = -Math.PI / 2, g = "", small = 0;
    c.data.forEach((v, i) => {
      const a1 = a0 + 2 * Math.PI * v / tot, col = COLORS[i % COLORS.length];
      const large = a1 - a0 > Math.PI ? 1 : 0;
      const p = (a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
      const [x0, y0] = p(a0), [x1, y1] = p(a1);
      g += v >= tot ? `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${col}"/>` :
        `<path d="M${cx},${cy} L${x0},${y0} A${r},${r} 0 ${large} 1 ${x1},${y1} Z" fill="${col}" stroke="#fff" stroke-width="2"/>`;
      const am = (a0 + a1) / 2, pct = Math.round(v / tot * 100);
      if (pct >= 4) {
        const lr = r * 0.66;
        g += `<text x="${cx + lr * Math.cos(am)}" y="${cy + lr * Math.sin(am) + 5}" text-anchor="middle" ${A.pct}>${pct}%</text>`;
      } else {
        small = (small || 0) + 1;
        const lr = r + 12 + (small % 2 ? 0 : 13);
        g += `<text x="${cx + lr * Math.cos(am)}" y="${cy + lr * Math.sin(am) + 4}" text-anchor="middle" ${A.tBold}>${pct}%</text>`;
      }
      a0 = a1;
    });
    return wrap(c.title, `<svg viewBox="-30 -30 ${S + 60} ${S + 60}" class="ch-svg ch-pie">${g}</svg>`, legend(c.labels));
  }

  function table(c) {
    return wrap(c.title, `<div class="ch-tablewrap"><table class="ch-table"><thead><tr>${c.head.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${c.rows.map(r => `<tr>${r.map((v, i) => i ? `<td>${esc(v)}</td>` : `<th>${esc(v)}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`, "");
  }

  function process(c) {
    const per = 3, n = c.steps.length, rows = Math.ceil(n / per);
    const BW = 180, BH = 92, GX = 40, GY = 46, W = per * BW + (per - 1) * GX + 20, H = rows * BH + (rows - 1) * GY + 20 + (c.cycle ? 30 : 0);
    let g = `<defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#0c70f2"/></marker></defs>`;
    const pos = i => { const r = Math.floor(i / per); let col = i % per; if (r % 2) col = per - 1 - col; return [10 + col * (BW + GX), 10 + r * (BH + GY)]; };
    c.steps.forEach((s, i) => {
      const [x, y] = pos(i);
      g += `<rect x="${x}" y="${y}" width="${BW}" height="${BH}" rx="12" fill="#f4f8ff" stroke="#bcd4fb" stroke-width="1.5"/>`;
      g += `<circle cx="${x + 18}" cy="${y + 18}" r="12" fill="#0c70f2"/><text x="${x + 18}" y="${y + 22.5}" text-anchor="middle" ${A.num}>${i + 1}</text>`;
      g += `<text x="${x + 38}" y="${y + 23}" ${A.step}>${esc(s.t)}</text>`;
      wrapText(s.d, 24).slice(0, 3).forEach((ln, li) => { g += `<text x="${x + 12}" y="${y + 48 + li * 15}" ${A.t}>${esc(ln)}</text>`; });
      if (i < n - 1) {
        const [x2, y2] = pos(i + 1);
        if (y2 === y) { const dir = x2 > x ? 1 : -1; const xa = dir > 0 ? x + BW + 4 : x - 4, xb = dir > 0 ? x2 - 4 : x2 + BW + 4; g += `<line x1="${xa}" y1="${y + BH / 2}" x2="${xb}" y2="${y + BH / 2}" stroke="#0c70f2" stroke-width="2" marker-end="url(#ar)"/>`; }
        else g += `<line x1="${x + BW / 2}" y1="${y + BH + 4}" x2="${x2 + BW / 2}" y2="${y2 - 4}" stroke="#0c70f2" stroke-width="2" marker-end="url(#ar)"/>`;
      }
    });
    if (c.cycle) g += `<text x="${W / 2}" y="${H - 8}" text-anchor="middle" ${A.tBlue}>↺ The cycle starts again from step 1</text>`;
    return wrap(c.title, `<svg viewBox="0 0 ${W} ${H}" class="ch-svg">${g}</svg>`, "");
  }
  function wrapText(s, max) {
    const out = []; let cur = "";
    String(s).split(" ").forEach(w => { if ((cur + " " + w).trim().length > max) { if (cur) out.push(cur); cur = w; } else cur = (cur + " " + w).trim(); });
    if (cur) out.push(cur); return out;
  }

  const MAPC = {
    water: ["#cfe6fb", "#7fb3e6"], road: ["#d6d9de", "#a4a9b2"], ped: ["#f4e2c8", "#d9b98a"], bld: ["#e7eaf0", "#8e98a8"],
    new: ["#ffe2c7", "#f28b3c"], park: ["#d4f0d8", "#69b97a"], car: ["#eceff3", "#9aa3b1"], farm: ["#f3edc8", "#c9b65a"],
    forest: ["#bfe3c4", "#4f9e5f"], sand: ["#f8eecf", "#dcc58c"]
  };
  function map(c) {
    const W = 400, H = 280; let g = `<rect x="0" y="0" width="${W}" height="${H}" fill="#fbfcfd" stroke="#cbd2dc"/>`;
    c.items.forEach(it => {
      const [f, s] = MAPC[it.c] || MAPC.bld;
      const pat = it.c === "car" ? ` stroke-dasharray="4 3"` : "";
      g += `<rect x="${it.x}" y="${it.y}" width="${it.w}" height="${it.h}" fill="${f}" stroke="${s}" stroke-width="1.3"${pat} rx="${it.c === "water" || it.c === "road" || it.c === "ped" ? 0 : 4}"/>`;
      if (it.c === "forest") for (let tx = it.x + 14; tx < it.x + it.w - 6; tx += 26) g += `<text x="${tx}" y="${it.y + it.h - 8}" font-size="13" fill="#3f8a50">▲</text>`;
    });
    c.items.forEach(it => {
      if (!it.label) return;
      const vertical = it.h > it.w * 1.8 && it.w < 40;
      const fs = it.fs || (it.w < 70 || it.h < 22 ? 9.5 : 11.5);
      if (it.lx != null) { g += `<text x="${it.lx}" y="${it.ly}" text-anchor="middle" ${A.map} font-size="${fs}">${esc(it.label)}</text>`; return; }
      if (vertical) g += `<text transform="translate(${it.x + it.w / 2 + 4} ${it.y + it.h / 2}) rotate(-90)" text-anchor="middle" ${A.map} font-size="${fs}">${esc(it.label)}</text>`;
      else {
        const lines = it.w < 95 && it.label.length > 10 ? wrapText(it.label, 9) : [it.label];
        lines.forEach((ln, i) => { g += `<text x="${it.x + it.w / 2}" y="${it.y + it.h / 2 + 4 + (i - (lines.length - 1) / 2) * 12}" text-anchor="middle" ${A.map} font-size="${fs}">${esc(ln)}</text>`; });
      }
    });
    g += `<g transform="translate(${W - 22} 22)"><circle r="13" fill="#fff" stroke="#94a3b8"/><path d="M0,-9 L4,3 L0,0 L-4,3 Z" fill="#334155"/><text y="-15" text-anchor="middle" ${A.north}>N</text></g>`;
    return wrap(c.title, `<svg viewBox="0 0 ${W} ${H}" class="ch-svg ch-mapsvg">${g}</svg>`, "");
  }

  function wrap(title, body, leg) {
    return `<figure class="ch">${title ? `<figcaption>${esc(title)}</figcaption>` : ""}${body}${leg}</figure>`;
  }

  function render(charts) {
    const list = charts || [];
    const twoUp = list.length === 2 && list.every(c => c.kind === "pie" || c.kind === "map");
    return `<div class="ch-group${twoUp ? " two" : ""}">${list.map(c => ({ line, bar, pie, table, process, map }[c.kind] || (() => ""))(c)).join("")}</div>`;
  }

  // AI 채점용: 차트 데이터를 글로 풀어 주기
  function describe(charts) {
    return (charts || []).map((c, i) => {
      const h = `[Visual ${i + 1}: ${c.kind}${c.title ? " — " + c.title : ""}]`;
      if (c.kind === "line" || c.kind === "bar") return h + `\nUnits: ${c.yLabel || ""}\n` + c.series.map(s => `${s.name}: ` + c.x.map((x, j) => `${x}=${s.data[j]}`).join(", ")).join("\n");
      if (c.kind === "pie") return h + "\n" + c.labels.map((l, j) => `${l}: ${c.data[j]}%`).join(", ");
      if (c.kind === "table") return h + "\n" + [c.head, ...c.rows].map(r => r.join(" | ")).join("\n");
      if (c.kind === "process") return h + "\n" + c.steps.map((s, j) => `${j + 1}. ${s.t}: ${s.d}`).join("\n") + (c.cycle ? "\n(cycle repeats)" : "");
      if (c.kind === "map") return h + "\n" + c.items.filter(it => it.label).map(it => `${it.label} (${it.c === "new" ? "NEW" : it.c}) at x${it.x}-${it.x + it.w}, y${it.y}-${it.y + it.h}`).join("; ") + "\n(north is up; y grows southwards)";
      return h;
    }).join("\n\n");
  }

  const CSS = `
  .ch-group{display:flex;flex-direction:column;gap:14px}
  .ch-group.two{display:grid;grid-template-columns:1fr 1fr;gap:14px}
  @media (max-width:640px){.ch-group.two{grid-template-columns:1fr}}
  .ch{margin:0;background:#fff;border:1px solid #e5e9f0;border-radius:14px;padding:12px 12px 10px}
  .ch figcaption{font-weight:700;font-size:13.5px;color:#1e293b;text-align:center;margin:2px 0 8px}
  .ch-svg{width:100%;height:auto;display:block}
  .ch-pie{max-width:260px;margin:0 auto}
  .ch-t{font:500 11.5px Pretendard,system-ui,sans-serif;fill:#475569}
  .ch-axis{font-weight:600}
  .ch-pct{font:800 13px Pretendard,system-ui,sans-serif;fill:#fff}
  .ch-num{font:800 12px Pretendard,system-ui,sans-serif;fill:#fff}
  .ch-step{font:800 13.5px Pretendard,system-ui,sans-serif;fill:#0b3e86}
  .ch-map{font:700 11.5px Pretendard,system-ui,sans-serif;fill:#1e293b}
  .ch-legend{display:flex;flex-wrap:wrap;gap:6px 14px;justify-content:center;margin-top:8px;font-size:12.5px;color:#334155}
  .ch-legend span{display:inline-flex;align-items:center;gap:6px}
  .ch-legend i{width:12px;height:12px;border-radius:3px;display:inline-block}
  .ch-tablewrap{overflow-x:auto}
  .ch-table{border-collapse:collapse;width:100%;font-size:13px}
  .ch-table th,.ch-table td{border:1px solid #dbe2ea;padding:7px 10px;text-align:center}
  .ch-table thead th{background:#eef4fe;color:#0b3e86;font-weight:700}
  .ch-table tbody th{background:#fafbfc;text-align:left;font-weight:700}`;

  window.Charts = { render, describe, CSS, esc };
})();
