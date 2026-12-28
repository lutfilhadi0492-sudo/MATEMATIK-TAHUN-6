// visuals.js — Enjin Nota Bergambar & Rajah Peperiksaan UASA (Tahun 6)

function renderExamDiagram(v, qText = "") {
  if (!v && qText) v = autoDetectVisual(qText);
  if (!v || !v.type) return "";
  // 1. NOTA BERGAMBAR: PUTARAN BUMI SIANG & MALAM (Tajuk 4)
  if (v.type === "earth_time") {
    return `
      <div class="exam-diagram">
        <svg width="340" height="145" viewBox="0 0 340 145">
          <circle cx="95" cy="70" r="46" fill="#fef08a" stroke="#0f172a" stroke-width="2"/>
          <path d="M 95 24 A 46 46 0 0 0 95 116 Z" fill="#334155" stroke="#0f172a" stroke-width="2"/>
          <text x="72" y="66" fill="#ffffff" font-size="10" font-weight="bold" text-anchor="middle">Kawasan</text>
          <text x="72" y="79" fill="#ffffff" font-size="10" font-weight="bold" text-anchor="middle">Gelap</text>
          <text x="72" y="92" fill="#fde047" font-size="9" text-anchor="middle">(Malam)</text>
          <text x="118" y="66" fill="#0f172a" font-size="10" font-weight="bold" text-anchor="middle">Kawasan</text>
          <text x="118" y="79" fill="#0f172a" font-size="10" font-weight="bold" text-anchor="middle">Terang</text>
          <text x="118" y="92" fill="#1d4ed8" font-size="9" font-weight="bold" text-anchor="middle">(Siang)</text>
          <line x1="215" y1="45" x2="152" y2="45" stroke="#f59e0b" stroke-width="2.5"/>
          <polygon points="152,45 160,41 160,49" fill="#f59e0b"/>
          <line x1="215" y1="70" x2="152" y2="70" stroke="#f59e0b" stroke-width="2.5"/>
          <polygon points="152,70 160,66 160,74" fill="#f59e0b"/>
          <line x1="215" y1="95" x2="152" y2="95" stroke="#f59e0b" stroke-width="2.5"/>
          <polygon points="152,95 160,91 160,99" fill="#f59e0b"/>
          <circle cx="268" cy="70" r="34" fill="#facc15" stroke="#ea580c" stroke-width="2.5"/>
          <text x="268" y="74" fill="#7c2d12" font-size="11" font-weight="bold" text-anchor="middle">MATAHARI</text>
        </svg>
        <div class="diagram-caption">${v.caption || "Putaran Bumi menyebabkan siang dan malam"}</div>
      </div>`;
  }

  // 2. ZON MASA MERIDIAN GREENWICH GMT 0 (Tajuk 4)
  if (v.type === "timezone") {
    const west = v.west || { city: "Mexico City", gmt: "GMT -6", time: "8:12 p.m." };
    const center = v.center || { city: "Greenwich", gmt: "GMT 0", time: "2:12 a.m." };
    const east = v.east || { city: "Kuala Lumpur", gmt: "GMT +8", time: "10:12 a.m." };
    return `
      <div class="exam-diagram">
        <svg width="380" height="145" viewBox="0 0 380 145">
          <line x1="40" y1="55" x2="340" y2="55" stroke="#0f172a" stroke-width="2.5"/>
          <circle cx="65" cy="55" r="7" fill="#dc2626"/>
          <text x="65" y="22" fill="#dc2626" font-size="10.5" font-weight="bold" text-anchor="middle">${west.city}</text>
          <text x="65" y="36" fill="#475569" font-size="9.5" font-weight="bold" text-anchor="middle">(${west.gmt})</text>
          <text x="65" y="76" fill="#0f172a" font-size="9.5" font-weight="bold" text-anchor="middle">${west.time}</text>
          <text x="125" y="47" fill="#dc2626" font-size="9" font-weight="bold" text-anchor="middle">← Barat (Lewat)</text>
          <circle cx="190" cy="55" r="7" fill="#1d4ed8"/>
          <text x="190" y="22" fill="#1d4ed8" font-size="10.5" font-weight="bold" text-anchor="middle">${center.city}</text>
          <text x="190" y="36" fill="#475569" font-size="9.5" font-weight="bold" text-anchor="middle">(${center.gmt})</text>
          <text x="190" y="76" fill="#0f172a" font-size="9.5" font-weight="bold" text-anchor="middle">${center.time}</text>
          <circle cx="315" cy="55" r="7" fill="#16a34a"/>
          <text x="315" y="22" fill="#16a34a" font-size="10.5" font-weight="bold" text-anchor="middle">${east.city}</text>
          <text x="315" y="36" fill="#475569" font-size="9.5" font-weight="bold" text-anchor="middle">(${east.gmt})</text>
          <text x="315" y="76" fill="#0f172a" font-size="9.5" font-weight="bold" text-anchor="middle">${east.time}</text>
          <text x="252" y="47" fill="#16a34a" font-size="9" font-weight="bold" text-anchor="middle">Timur (Awal) →</text>
          <rect x="30" y="96" width="320" height="32" rx="4" fill="#f1f5f9" stroke="#94a3b8"/>
          <text x="190" y="116" fill="#0f172a" font-size="10" font-weight="bold" text-anchor="middle">Ke Timur: Tambah (+) Jam   |   Ke Barat: Tolak (-) Jam</text>
        </svg>
        <div class="diagram-caption">${v.caption || "Zon Masa Dunia (Meridian Greenwich GMT 0)"}</div>
      </div>`;
  }
  // 3. SATAH CARTES KOORDINAT (Tajuk 7)
  if (v.type === "coord") {
    const points = v.points || [{ label: "P", x: 3, y: 4 }];
    const maxVal = v.max || 8;
    const step = Math.floor(200 / maxVal);
    const ox = 42, oy = 25 + maxVal * step;
    const width = ox + maxVal * step + 45, height = oy + 36;

    let grid = "";
    for (let i = 0; i <= maxVal; i++) {
      const gx = ox + i * step, gy = oy - i * step;
      grid += `<line x1="${gx}" y1="25" x2="${gx}" y2="${oy}" stroke="#cbd5e1" stroke-width="1"/>`;
      grid += `<line x1="${ox}" y1="${gy}" x2="${ox + maxVal * step}" y2="${gy}" stroke="#cbd5e1" stroke-width="1"/>`;
      grid += `<text x="${gx}" y="${oy + 15}" fill="#0f172a" font-size="10.5" font-weight="bold" text-anchor="middle">${i}</text>`;
      if (i > 0) grid += `<text x="${ox - 8}" y="${gy + 4}" fill="#0f172a" font-size="10.5" font-weight="bold" text-anchor="end">${i}</text>`;
    }

    let guides = "";
    if (v.showDistance && points.length >= 2) {
      const p1 = points[0], p2 = points[1];
      const x1 = ox + p1.x * step, y1 = oy - p1.y * step;
      const x2 = ox + p2.x * step, y2 = oy - p2.y * step;
      guides += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y1}" stroke="#d97706" stroke-width="2" stroke-dasharray="4,3"/>`;
      guides += `<line x1="${x2}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#16a34a" stroke-width="2" stroke-dasharray="4,3"/>`;
    }

    let dots = "";
    points.forEach((pt, idx) => {
      const px = ox + pt.x * step, py = oy - pt.y * step;
      const color = idx === 0 ? "#1d4ed8" : "#dc2626";
      const txt = v.hideCoords ? pt.label : `${pt.label}(${pt.x}, ${pt.y})`;
      dots += `<circle cx="${px}" cy="${py}" r="5" fill="${color}"/>`;
      dots += `<text x="${px + 7}" y="${py - 6}" fill="${color}" font-size="11" font-weight="bold">${txt}</text>`;
    });

    return `
      <div class="exam-diagram">
        <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
          ${grid}
          <line x1="${ox}" y1="18" x2="${ox}" y2="${oy}" stroke="#0f172a" stroke-width="2.2"/>
          <line x1="${ox}" y1="${oy}" x2="${ox + maxVal * step + 10}" y2="${oy}" stroke="#0f172a" stroke-width="2.2"/>
          <text x="${ox + maxVal * step + 18}" y="${oy + 4}" fill="#0f172a" font-size="12" font-weight="bold">x</text>
          <text x="${ox}" y="12" fill="#0f172a" font-size="12" font-weight="bold" text-anchor="middle">y</text>
          ${guides}${dots}
        </svg>
        <div class="diagram-caption">${v.caption || "Rajah Satah Cartes"}</div>
      </div>`;
  }

   // 4. BULATAN LENGKAP: PUSAT O, LILITAN, JEJARI & DIAMETER (Tajuk 6, m/s 186-189)
  if (v.type === "circle") {
    const p1 = v.p1 || "P", p2 = v.p2 || "Q", p3 = v.p3 || "T";
    const infoTxt = v.info || "Diameter = 2 × Jejari";
    return `
      <div class="exam-diagram">
        <svg width="290" height="175" viewBox="0 0 290 175">
          <circle cx="135" cy="85" r="60" fill="#e0f2fe" stroke="#0f172a" stroke-width="2.4"/>
          <line x1="75" y1="85" x2="195" y2="85" stroke="#dc2626" stroke-width="2.4"/>
          <text x="65" y="89" fill="#dc2626" font-size="11" font-weight="bold">${p1}</text>
          <text x="203" y="89" fill="#dc2626" font-size="11" font-weight="bold">${p2}</text>
          <line x1="135" y1="85" x2="177" y2="43" stroke="#1d4ed8" stroke-width="2.4"/>
          <text x="184" y="39" fill="#1d4ed8" font-size="11" font-weight="bold">${p3}</text>
          <circle cx="135" cy="85" r="4.5" fill="#0f172a"/>
          <text x="135" y="101" fill="#0f172a" font-size="11" font-weight="bold" text-anchor="middle">O</text>
          <text x="238" y="45" fill="#0f172a" font-size="9.5" font-weight="bold" text-anchor="middle">Lilitan</text>
          <text x="238" y="57" fill="#0f172a" font-size="9.5" font-weight="bold" text-anchor="middle">Bulatan</text>
          <text x="135" y="163" fill="#1e3a8a" font-size="10.5" font-weight="bold" text-anchor="middle">${infoTxt}</text>
        </svg>
        <div class="diagram-caption">${v.caption || "Rajah Bulatan berpusat di O (Buku Teks m/s 186-189)"}</div>
      </div>`;
  }

    // 5. CARTA PAI SUDUT 180°, 90°, 45° (Tajuk 8 Tahun 6, m/s 214-219)
  if (v.type === "pie") {
    const slices = v.slices || [];
    const colors = ["#f87171", "#4ade80", "#38bdf8", "#facc15", "#c084fc"];
    const cx = 85, cy = 85, r = 64;
    let startAngle = -Math.PI / 2, paths = "", legend = "";

    slices.forEach((s, idx) => {
      const col = colors[idx % colors.length];
      const deg = s.deg || Math.round((s.pct / 100) * 360);
      const sliceAngle = (deg / 360) * Math.PI * 2;
      const endAngle = startAngle + sliceAngle;
      const x1 = (cx + r * Math.cos(startAngle)).toFixed(1), y1 = (cy + r * Math.sin(startAngle)).toFixed(1);
      const x2 = (cx + r * Math.cos(endAngle)).toFixed(1), y2 = (cy + r * Math.sin(endAngle)).toFixed(1);
      paths += `<path d="M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${deg > 180 ? 1 : 0} 1 ${x2} ${y2} Z" fill="${col}" stroke="#0f172a" stroke-width="1.8"/>`;
      const midAng = startAngle + sliceAngle / 2;
      if (deg >= 30) {
        paths += `<text x="${(cx + r * 0.56 * Math.cos(midAng)).toFixed(1)}" y="${(cy + r * 0.56 * Math.sin(midAng)).toFixed(1)}" fill="#0f172a" font-size="10.5" font-weight="bold" text-anchor="middle">${s.short || deg + "°"}</text>`;
      }
      const legY = 34 + idx * 25;
      legend += `<rect x="172" y="${legY - 10}" width="13" height="13" fill="${col}" stroke="#0f172a" stroke-width="1"/>`;
      legend += `<text x="191" y="${legY}" fill="#0f172a" font-size="11.5" font-weight="bold">${s.label}</text>`;
      startAngle = endAngle;
    });

    return `
      <div class="exam-diagram">
        <svg width="335" height="170" viewBox="0 0 335 170">${paths}${legend}</svg>
        <div class="diagram-caption">${v.caption || "Carta Pai (Satu bulatan penuh = 360°)"}</div>
      </div>`;
  }


  // 6. CARTA PALANG (Tajuk 8)
  if (v.type === "bar") {
    const items = v.items || [];
    const maxVal = Math.max(...items.map(i => i.val), 1);
    const baseY = 140, width = 60 + items.length * 52;
    let bars = "";
    items.forEach((it, idx) => {
      const h = Math.max(10, (it.val / maxVal) * 95);
      const x = 44 + idx * 52, y = baseY - h;
      bars += `<rect x="${x}" y="${y}" width="30" height="${h}" fill="#3b82f6" stroke="#0f172a" stroke-width="1.5"/>`;
      bars += `<text x="${x + 15}" y="${y - 5}" fill="#0f172a" font-size="11" font-weight="bold" text-anchor="middle">${it.val}</text>`;
      bars += `<text x="${x + 15}" y="${baseY + 16}" fill="#0f172a" font-size="10.5" font-weight="bold" text-anchor="middle">${it.label}</text>`;
    });

    return `
      <div class="exam-diagram">
        <svg width="${width}" height="170" viewBox="0 0 ${width} 170">
          <line x1="34" y1="22" x2="34" y2="${baseY}" stroke="#0f172a" stroke-width="2"/>
          <line x1="34" y1="${baseY}" x2="${width - 14}" y2="${baseY}" stroke="#0f172a" stroke-width="2"/>
          ${bars}
        </svg>
        <div class="diagram-caption">${v.caption || "Carta Palang"}</div>
      </div>`;
  }
  // 7. BAR NISBAH (Tajuk 7)
  if (v.type === "ratio") {
    const a = v.a || 1, b = v.b || 3;
    let boxesA = "", boxesB = "";
    for (let i = 0; i < a; i++) boxesA += `<rect x="${20 + i * 24}" y="25" width="20" height="24" fill="#3b82f6" stroke="#0f172a" stroke-width="1.5"/>`;
    const startB = 45 + a * 24;
    for (let i = 0; i < b; i++) boxesB += `<rect x="${startB + i * 24}" y="25" width="20" height="24" fill="#facc15" stroke="#0f172a" stroke-width="1.5"/>`;
    const width = Math.max(260, startB + b * 24 + 25);

    return `
      <div class="exam-diagram">
        <svg width="${width}" height="78" viewBox="0 0 ${width} 78">
          ${boxesA}
          <text x="${startB - 14}" y="42" fill="#0f172a" font-size="16" font-weight="bold" text-anchor="middle">:</text>
          ${boxesB}
          <text x="${20 + (a * 24) / 2}" y="66" fill="#1d4ed8" font-size="10.5" font-weight="bold" text-anchor="middle">${v.labelA || a + " bahagian"}</text>
          <text x="${startB + (b * 24) / 2}" y="66" fill="#b45309" font-size="10.5" font-weight="bold" text-anchor="middle">${v.labelB || b + " bahagian"}</text>
        </svg>
        <div class="diagram-caption">${v.caption || `Nisbah ${a} : ${b}`}</div>
      </div>`;
  }

  // 8. MODEL BAR PENYELESAIAN MASALAH (Seperti Buku Teks m/s 104)
  if (v.type === "bar_model") {
    const topLabel = v.topLabel || "Jumlah / Kuantiti A";
    const part1 = v.part1 || "Bahagian 1";
    const part2 = v.part2 || "Beza / Baki (?)";
    const w1 = v.splitPct || 45;
    const w2 = 100 - w1;
    return `
      <div class="exam-diagram">
        <svg width="350" height="125" viewBox="0 0 350 125">
          <rect x="25" y="18" width="300" height="30" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
          <text x="175" y="37" fill="#1e3a8a" font-size="11" font-weight="bold" text-anchor="middle">${topLabel}</text>
          <rect x="25" y="58" width="${(w1 / 100) * 300}" height="30" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
          <text x="${25 + ((w1 / 100) * 300) / 2}" y="77" fill="#854d0e" font-size="10.5" font-weight="bold" text-anchor="middle">${part1}</text>
          <rect x="${25 + (w1 / 100) * 300}" y="58" width="${(w2 / 100) * 300}" height="30" fill="#fee2e2" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,2"/>
          <text x="${25 + ((w1 / 100) * 300) + ((w2 / 100) * 300) / 2}" y="77" fill="#991b1b" font-size="10.5" font-weight="bold" text-anchor="middle">${part2}</text>
          <text x="175" y="110" fill="#475569" font-size="10" font-weight="bold" text-anchor="middle">${v.formula || "Bandingkan bar atas dan bar bawah"}</text>
        </svg>
        <div class="diagram-caption">${v.caption || "Rajah Model Bar"}</div>
      </div>`;
  }

  // 9. JADUAL NILAI TEMPAT JUTA & PERPULUHAN JUTA (Tajuk 1 Tahun 6)
  if (v.type === "million_grid") {
    const cols = ["Juta", "Ratus Ribu", "Puluh Ribu", "Ribu", "Ratus", "Puluh", "Sa"];
    const digits = (v.digits || ["1", "2", "5", "0", "0", "0", "0"]);
    let cells = "";
    cols.forEach((c, i) => {
      const x = 14 + i * 48;
      cells += `<rect x="${x}" y="12" width="48" height="24" fill="#1e293b" stroke="#0f172a"/>`;
      cells += `<text x="${x + 24}" y="27" fill="#ffffff" font-size="8.5" font-weight="bold" text-anchor="middle">${c}</text>`;
      cells += `<rect x="${x}" y="36" width="48" height="32" fill="${i === 0 ? "#fef08a" : "#ffffff"}" stroke="#0f172a" stroke-width="1.5"/>`;
      cells += `<text x="${x + 24}" y="57" fill="#0f172a" font-size="14" font-weight="bold" text-anchor="middle">${digits[i] ?? "0"}</text>`;
    });
    return `
      <div class="exam-diagram">
        <svg width="364" height="82" viewBox="0 0 364 82">${cells}</svg>
        <div class="diagram-caption">${v.caption || "Carta Nilai Tempat hingga 10 Juta"}</div>
      </div>`;
  }
  // 10. POLIGON SEKATA & SUDUT PEDALAMAN (Tajuk 6, m/s 178-182)
  if (v.type === "polygon") {
    const sides = v.sides || 5;
    const angleTxt = v.angle || "108°";
    const sideTxt = v.side || "5 cm";
    const cx = 120, cy = 82, r = 54, pts = [], coords = [];
    for (let i = 0; i < sides; i++) {
      const ang = (Math.PI * 2 * i) / sides - Math.PI / 2;
      const x = +(cx + r * Math.cos(ang)).toFixed(1);
      const y = +(cy + r * Math.sin(ang)).toFixed(1);
      pts.push(`${x},${y}`);
      coords.push({ x, y });
    }
    return `
      <div class="exam-diagram">
        <svg width="240" height="168" viewBox="0 0 240 168">
          <polygon points="${pts.join(" ")}" fill="#eff6ff" stroke="#0f172a" stroke-width="2.2"/>
          <circle cx="${coords[0].x}" cy="${coords[0].y}" r="14" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="3,2"/>
          <text x="${coords[0].x}" y="${coords[0].y + 24}" fill="#dc2626" font-size="11" font-weight="bold" text-anchor="middle">${angleTxt}</text>
          <text x="120" y="154" fill="#1d4ed8" font-size="11" font-weight="bold" text-anchor="middle">Panjang setiap sisi = ${sideTxt}</text>
        </svg>
        <div class="diagram-caption">${v.caption || `Poligon Sekata (${sides} sisi, sudut ${angleTxt})`}</div>
      </div>`;
  }

  return "";
}
function autoDetectVisual(q) {
  const qL = q.toLowerCase();

  // Tajuk 4: Zon Masa & Waktu (GMT)
  const gmtMatches = [...q.matchAll(/GMT\s*([+-]?\d+)/gi)];
  if (gmtMatches.length >= 2) {
    const g1 = parseInt(gmtMatches[0][1], 10), g2 = parseInt(gmtMatches[1][1], 10);
    const left = g1 <= g2 ? g1 : g2, right = g1 <= g2 ? g2 : g1;
    return {
      type: "timezone",
      west: { city: "Bandar A", gmt: `GMT ${left >= 0 ? "+" + left : left}`, time: "Lebih Lewat" },
      center: { city: "Garis Zon Masa", gmt: "Rujukan", time: "Bandingkan Zon" },
      east: { city: "Bandar B", gmt: `GMT ${right >= 0 ? "+" + right : right}`, time: "Lebih Awal" },
      caption: "Rajah Garis Zon Masa Dunia"
    };
  }
  if (qL.includes("gmt") || qL.includes("waktu") || qL.includes("pukul") || qL.includes("jam")) {
    return {
      type: "bar_model",
      topLabel: "Garis Masa: Waktu Mula / Rujukan → Waktu Akhir",
      part1: "Timur (GMT +): Tambah (+) Jam",
      part2: "Barat (GMT -): Tolak (-) Jam",
      splitPct: 50,
      formula: "Semak arah Timur (+) atau Barat (-)",
      caption: "Rajah Panduan Masa & Zon Waktu"
    };
  }

  // Tajuk 6: Poligon & Bulatan
  const polyList = [
    { k: "segi tiga", s: 3, a: "60°" }, { k: "segi empat sama", s: 4, a: "90°" },
    { k: "pentagon", s: 5, a: "108°" }, { k: "heksagon", s: 6, a: "120°" },
    { k: "heptagon", s: 7, a: "128.5°" }, { k: "oktagon", s: 8, a: "135°" }
  ];
  for (const p of polyList) {
    if (qL.includes(p.k)) return { type: "polygon", sides: p.s, angle: p.a, side: "s", caption: `Rajah Poligon Sekata (${p.s} sisi)` };
  }
  if (qL.includes("jejari") || qL.includes("diameter") || qL.includes("bulatan") || qL.includes("lilitan")) {
    return { type: "circle", info: "Diameter = 2 × Jejari", caption: "Rajah Bulatan berpusat di O" };
  }

  // Tajuk 7: Koordinat & Nisbah
  const coords = [...q.matchAll(/\(\s*(\d+)\s*,\s*(\d+)\s*\)/g)];
  if (coords.length >= 2) {
    return {
      type: "coord", max: 7, showDistance: true,
      points: [
        { label: "A", x: +coords[0][1], y: +coords[0][2] },
        { label: "B", x: +coords[1][1], y: +coords[1][2] }
      ],
      caption: "Rajah Satah Cartes"
    };
  }
  const ratioM = q.match(/(\d+)\s*:\s*(\d+)/);
  if (ratioM && !qL.includes("skala")) {
    const a = Math.min(+ratioM[1], 8), b = Math.min(+ratioM[2], 8);
    if (a >= 1 && b >= 1) return { type: "ratio", a, b, caption: `Perwakilan Nisbah ${ratioM[1]} : ${ratioM[2]}` };
  }

  // Tajuk 8: Carta Pai & Kebolehjadian
  if (qL.includes("carta pai") || qL.includes("sudut sektor")) {
    return {
      type: "pie",
      slices: [
        { label: "180° (1/2)", short: "180°", deg: 180 },
        { label: "90° (1/4)", short: "90°", deg: 90 },
        { label: "45° (1/8)", short: "45°", deg: 45 },
        { label: "45° (1/8)", short: "45°", deg: 45 }
      ],
      caption: "Rajah Rujukan Sudut Carta Pai (360°)"
    };
  }
  if (qL.includes("kebolehjadian") || qL.includes("mustahil") || qL.includes("pasti") || qL.includes("dadu")) {
    return {
      type: "bar_model",
      topLabel: "Skala Kebolehjadian: Mustahil (0%) → Pasti (100%)",
      part1: "Tidak Mungkin: Mustahil",
      part2: "Mungkin: Kecil | Sama | Besar | Pasti",
      splitPct: 35,
      formula: "Bandingkan peluang berlaku vs tidak berlaku",
      caption: "Rajah Skala Kebolehjadian"
    };
  }

  // Default Model Bar untuk Tajuk 1, 2, 3, 5 & Data
  return {
    type: "bar_model",
    topLabel: "Kenal Pasti Maklumat Diberi dalam Soalan",
    part1: "Langkah 1: Samakan unit / nilai",
    part2: "Langkah 2: Kira nilai yang dicari (?)",
    splitPct: 50,
    formula: "Gunakan kaedah bentuk lazim / unitari / perbandingan",
    caption: "Rajah Panduan Penyelesaian Masalah"
  };
}

