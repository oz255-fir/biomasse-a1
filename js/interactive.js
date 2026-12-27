/**
 * Interactive Modules for BIOMASSE · A1 (Zero-dependency Vanilla JS)
 */
(function () {
  "use strict";

  const D = window.BIOMASSE_DATA;
  if (!D) return;

  const fmt = (n, dec = 1) =>
    Number(n).toLocaleString("de-DE", { minimumFractionDigits: dec, maximumFractionDigits: dec });

  /* ─────────────────────────────────────────────────────────────────────────
     1. Split-Flap Konversionspfade Board (Folien 40–48)
     ───────────────────────────────────────────────────────────────────────── */
  const sfBoard = document.getElementById("splitflap-board");
  const pathwayDetail = document.getElementById("pathway-detail");
  let activePathId = D.pathways[0].id;

  function renderTiles(text) {
    return text
      .split("")
      .map((ch) =>
        ch === " "
          ? `<span class="sf-tile space"></span>`
          : `<span class="sf-tile">${ch}</span>`
      )
      .join("");
  }

  function renderPathwayDetail(p) {
    if (!pathwayDetail) return;
    pathwayDetail.innerHTML = `
      <div class="pathway-detail-top">
        <div>
          <span class="eyebrow">${p.code} · ${p.slide}</span>
          <h3 style="margin-top:8px;">${p.flapTitle.trim()}</h3>
          <p style="color:var(--text-muted); margin-top:6px; max-width:680px;">${p.subtitle}</p>
        </div>
        <span class="chip amber">${p.metric}</span>
      </div>
      <div class="pathway-chain">
        <div class="chain-step">
          <div class="chain-step-num">01 · QUELLEN</div>
          <h4>Biomasse-Input</h4>
          <ul class="chain-list">${p.sources.map((s) => `<li>${s}</li>`).join("")}</ul>
        </div>
        <div class="chain-step">
          <div class="chain-step-num">02 · BEREITSTELLUNG</div>
          <h4>Ernte & Aufbereitung</h4>
          <ul class="chain-list">${p.prep.map((s) => `<li>${s}</li>`).join("")}</ul>
        </div>
        <div class="chain-step">
          <div class="chain-step-num">03 · KONVERSION</div>
          <h4>Kernprozess</h4>
          <p style="font-size:0.84rem; color:var(--text-muted); line-height:1.55;">${p.process}</p>
        </div>
        <div class="chain-step">
          <div class="chain-step-num">04 · NUTZENERGIE</div>
          <h4>Träger & Maschinen</h4>
          <ul class="chain-list">${p.carriers.concat(p.machines).slice(0, 6).map((s) => `<li>${s}</li>`).join("")}</ul>
        </div>
      </div>
      <div class="power-badges">
        ${p.powerRanges.map((pr) => `<div class="power-badge"><strong>${pr.fuel}:</strong>${pr.range}</div>`).join("")}
      </div>
    `;
  }

  function renderSplitFlap() {
    if (!sfBoard) return;
    const rowsHtml = D.pathways
      .map(
        (p) => `
      <button type="button" class="sf-row ${p.id === activePathId ? "active" : ""}" data-path="${p.id}" aria-pressed="${p.id === activePathId}">
        <span class="sf-code">${p.code}</span>
        <span class="sf-tiles" aria-label="${p.flapTitle.trim()}">${renderTiles(p.flapTitle)}</span>
        <span class="sf-metric">${p.metric}</span>
        <span class="sf-tag">${p.shortTag}</span>
        <span class="sf-arrow">→</span>
      </button>`
      )
      .join("");

    sfBoard.innerHTML = `
      <div class="sf-head">
        <span>PFAD</span>
        <span>KONVERSIONSVERFAHREN (ANKLICKEN)</span>
        <span>KENNZAHL / LEISTUNG</span>
        <span class="col-tag">TYP</span>
        <span></span>
      </div>
      ${rowsHtml}
    `;

    sfBoard.querySelectorAll(".sf-row").forEach((btn) => {
      btn.addEventListener("click", () => {
        activePathId = btn.dataset.path;
        sfBoard.querySelectorAll(".sf-row").forEach((r) => {
          const isAct = r.dataset.path === activePathId;
          r.classList.toggle("active", isAct);
          r.setAttribute("aria-pressed", isAct);
          if (isAct) {
            r.classList.remove("flipping");
            void r.offsetWidth;
            r.classList.add("flipping");
          }
        });
        const chosen = D.pathways.find((x) => x.id === activePathId);
        if (chosen) renderPathwayDetail(chosen);
      });
    });

    renderPathwayDetail(D.pathways[0]);
  }

  /* ─────────────────────────────────────────────────────────────────────────
     2. 5 Ticket-Notched KPI Cards (AERIS "Why AERIS." analog)
     ───────────────────────────────────────────────────────────────────────── */
  const ticketGrid = document.getElementById("ticket-grid");
  if (ticketGrid) {
    ticketGrid.innerHTML = D.ticketKPIs
      .map(
        (k) => `
      <article class="ticket-card" data-theme="${k.theme}" title="${k.source}">
        <div>
          <div class="ticket-top">
            <span>${k.num}</span>
            <span>${k.tag}</span>
          </div>
          <div class="ticket-kpi">
            <div class="ticket-val">${k.value}</div>
            <div class="ticket-unit">${k.unit}</div>
          </div>
        </div>
        <div>
          <div class="ticket-divider"></div>
          <div class="ticket-title">${k.title}</div>
          <p class="ticket-desc">${k.desc}</p>
          <div class="ticket-source">${k.source}</div>
        </div>
      </article>`
      )
      .join("");
  }

  /* ─────────────────────────────────────────────────────────────────────────
     3. CO₂-Emissionsvergleich 2024 & Haushalts-Einsparrechner (Folie 9)
     ───────────────────────────────────────────────────────────────────────── */
  const co2Chart = document.getElementById("co2-chart");
  const heatDemandSlider = document.getElementById("heat-demand");
  const heatDemandVal = document.getElementById("heat-demand-val");
  const compareSelect = document.getElementById("co2-compare-select");
  const saveOutGas = document.getElementById("save-gas");
  const saveOutOil = document.getElementById("save-oil");

  function colorForGroup(g) {
    if (g === "Biomasse") return "linear-gradient(90deg, #059669, #34D399)";
    if (g === "EE") return "linear-gradient(90deg, #84CC16, #BEF264)";
    if (g === "Strommix") return "linear-gradient(90deg, #0284C7, #38BDF8)";
    if (g === "Fossil") return "linear-gradient(90deg, #D97706, #F59E0B)";
    return "linear-gradient(90deg, #64748B, #94A3B8)";
  }

  function renderCO2() {
    if (!co2Chart) return;
    const max = 330;
    co2Chart.innerHTML = D.co2Factors2024
      .map(
        (item) => `
      <div class="bar-row" title="${item.note}">
        <span class="bar-label">${item.name}</span>
        <span class="bar-track">
          <span class="bar-fill" style="width:${((item.value / max) * 100).toFixed(1)}%; background:${colorForGroup(item.group)}"></span>
        </span>
        <span class="bar-val" style="color:${item.group === "Biomasse" ? "var(--emerald-bright)" : "var(--text-muted)"}">${fmt(item.value, 1)} g</span>
      </div>`
      )
      .join("");
  }

  function updateSavings() {
    if (!heatDemandSlider || !compareSelect) return;
    const kwh = Number(heatDemandSlider.value);
    const factor = Number(compareSelect.value);
    if (heatDemandVal) heatDemandVal.textContent = `${kwh.toLocaleString("de-DE")} kWh/a`;
    const gasSavedKg = ((242.3 - factor) * kwh) / 1000;
    const oilSavedKg = ((312.7 - factor) * kwh) / 1000;
    if (saveOutGas) saveOutGas.textContent = `${fmt(gasSavedKg / 1000, 2)} t CO₂/a`;
    if (saveOutOil) saveOutOil.textContent = `${fmt(oilSavedKg / 1000, 2)} t CO₂/a`;
  }

  if (heatDemandSlider) heatDemandSlider.addEventListener("input", updateSavings);
  if (compareSelect) compareSelect.addEventListener("change", updateSavings);

  /* ─────────────────────────────────────────────────────────────────────────
     4. Kohlenstoffkreislauf Mode Toggle (Folien 20–22)
     ───────────────────────────────────────────────────────────────────────── */
  const carbonBtns = document.querySelectorAll("[data-carbon-mode]");
  const carbonCard = document.getElementById("carbon-mode-card");
  const svgFossilFlow = document.getElementById("flow-fossil");
  const svgMethaneFlow = document.getElementById("flow-methane");
  const svgBioFlow = document.getElementById("flow-bio");

  function setCarbonMode(modeKey) {
    const m = D.carbonCycle.modes[modeKey];
    if (!m || !carbonCard) return;
    carbonBtns.forEach((b) => b.classList.toggle("active", b.dataset.carbonMode === modeKey));
    carbonCard.style.borderColor = m.color;
    carbonCard.style.background = `${m.color}12`;
    carbonCard.innerHTML = `
      <span class="carbon-mode-badge" style="background:${m.color}26; color:${m.color}; border:1px solid ${m.color}66;">${m.badge}</span>
      <h4 style="font-size:1.05rem; margin-bottom:8px;">${m.title}</h4>
      <p style="font-size:0.88rem; color:var(--text-muted); line-height:1.6;">${m.summary}</p>
      <p style="font-size:0.82rem; color:var(--gold); margin-top:10px;">→ ${m.bullet}</p>
    `;
    if (svgBioFlow) svgBioFlow.style.opacity = modeKey === "biomasse" ? "1" : "0.22";
    if (svgMethaneFlow) svgMethaneFlow.style.opacity = modeKey === "verrottung" ? "1" : "0.18";
    if (svgFossilFlow) svgFossilFlow.style.opacity = modeKey === "fossil" ? "1" : "0.22";
  }

  carbonBtns.forEach((b) => b.addEventListener("click", () => setCarbonMode(b.dataset.carbonMode)));

  /* ─────────────────────────────────────────────────────────────────────────
     5. Wald-Alter & CO₂-Einbindung Slider (Folien 23 & 57)
     ───────────────────────────────────────────────────────────────────────── */
  const forestSlider = document.getElementById("forest-age-slider");
  const forestAgeChart = document.getElementById("forest-age-chart");
  const forestAgeOut = document.getElementById("forest-age-out");

  function renderForestAge(age) {
    if (!forestAgeChart) return;
    const brackets = D.forestAgeBrackets;
    const idx = brackets.findIndex((b) => age >= b.min && age <= b.max);
    const activeIdx = idx === -1 ? brackets.length - 1 : idx;
    const active = brackets[activeIdx];
    const maxG = 16.0;

    forestAgeChart.innerHTML = brackets
      .map(
        (b, i) => `
      <div class="age-col ${i === activeIdx ? "active" : ""}">
        <span style="font-family:var(--font-mono); font-size:9px; color:${i === activeIdx ? "var(--gold)" : "var(--text-dim)"};">${fmt(b.growth, 1)}</span>
        <div class="age-bar ${b.growth >= 13 ? "peak" : ""}" style="height:${((b.growth / maxG) * 92 + 8).toFixed(0)}%;"></div>
        <span class="age-lbl">${b.label.replace(" J.", "")}</span>
      </div>`
      )
      .join("");

    if (forestAgeOut) {
      forestAgeOut.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <div>
            <span class="mono" style="font-size:11px; color:var(--emerald-bright);">ALTER ${age} JAHRE · ${active.label}</span>
            <h4 style="font-size:1.05rem; margin-top:3px;">${active.phase}</h4>
          </div>
          <span class="chip ${active.growth >= 13 ? "amber" : ""}">${fmt(active.growth, 1)} Vfm/(ha·a) · ${active.areaPct} % Waldfläche</span>
        </div>
        <p style="font-size:0.86rem; color:var(--text-muted); margin-top:8px;">${active.split}</p>
      `;
    }
  }

  if (forestSlider) {
    forestSlider.addEventListener("input", () => renderForestAge(Number(forestSlider.value)));
  }

  /* ─────────────────────────────────────────────────────────────────────────
     6. Deutschland-Statistik-Tabs (Folien 10–17 & 52–58)
     ───────────────────────────────────────────────────────────────────────── */
  const statsTabsEl = document.getElementById("stats-tabs");
  const statsBodyEl = document.getElementById("stats-body");

  function renderStatsTab(id) {
    const t = D.statsTabs.find((x) => x.id === id) || D.statsTabs[0];
    if (!statsTabsEl || !statsBodyEl) return;
    statsTabsEl.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b.dataset.stat === t.id));
    const maxV = Math.max(...t.items.map((i) => i.val));

    let subHtml = "";
    if (t.subItems) {
      subHtml = `
        <div style="margin-top:22px; padding-top:18px; border-top:1px solid var(--border-subtle);">
          <div style="font-size:0.86rem; font-weight:600; color:var(--text);">${t.subTitle}</div>
          <div class="sub-stack">
            ${t.subItems.map((s) => `<div style="width:${s.pct}%; background:${s.color};" title="${s.label}: ${s.pct} %"></div>`).join("")}
          </div>
          <div class="sub-legend">
            ${t.subItems.map((s) => `<span><i class="dot" style="background:${s.color}"></i>${s.label}: <strong>${s.pct} %</strong></span>`).join("")}
          </div>
        </div>`;
    }

    statsBodyEl.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:flex-end; flex-wrap:wrap; gap:12px; margin-bottom:18px;">
        <div>
          <h3 style="font-size:1.3rem;">${t.title}</h3>
          <div class="source-note" style="margin-top:4px;">${t.slide}</div>
        </div>
        <span class="chip amber">GESAMT: ${t.total}</span>
      </div>
      ${t.items
        .map(
          (i) => `
        <div class="bar-row wide-val" title="${i.sub}">
          <span class="bar-label">${i.label}</span>
          <span class="bar-track"><span class="bar-fill" style="width:${((i.val / maxV) * 100).toFixed(1)}%; background:${i.color};"></span></span>
          <span class="bar-val">${i.display}</span>
        </div>`
        )
        .join("")}
      ${subHtml}
    `;
  }

  if (statsTabsEl) {
    statsTabsEl.innerHTML = D.statsTabs
      .map((t, idx) => `<button type="button" class="tab-btn ${idx === 0 ? "active" : ""}" data-stat="${t.id}">${t.tab}</button>`)
      .join("");
    statsTabsEl.querySelectorAll(".tab-btn").forEach((b) =>
      b.addEventListener("click", () => renderStatsTab(b.dataset.stat))
    );
    renderStatsTab(D.statsTabs[0].id);
  }

  /* ─────────────────────────────────────────────────────────────────────────
     7. NaWaRo, Papier-Verfahren & 1–50 ha Raps Simulator (Folien 25–38, 50)
     ───────────────────────────────────────────────────────────────────────── */
  const nawaroGrid = document.getElementById("nawaro-grid");
  if (nawaroGrid) {
    nawaroGrid.innerHTML = D.nawaroCategories
      .map(
        (c) => `
      <div class="nawaro-card" style="border-top: 2px solid ${c.color};">
        <span class="mono" style="font-size:10px; letter-spacing:0.14em; color:${c.color};">${c.slide}</span>
        <h4>${c.label}</h4>
        <ul class="chain-list">${c.items.map((it) => `<li>${it}</li>`).join("")}</ul>
      </div>`
      )
      .join("");
  }

  const paperBtns = document.querySelectorAll("[data-paper]");
  const paperOut = document.getElementById("paper-out");
  const paperData = {
    kraft: {
      title: "Sulfat- / Kraftverfahren (chemisch)",
      badge: "INKL. SCHWARZLAUGE (ENERGIE)",
      color: "#10B981",
      desc: "Lignin wird mit Natronlauge bei 7–10 bar aus den Holzfasern gelöst. Ergebnis: sehr reißfester, reiner Zellstoff für hochwertiges Papier — plus das Nebenprodukt Schwarzlauge (Alkali-Lignin, 3,0 % des Holzaufkommens), das direkt im Werk energetisch verwertet wird."
    },
    schliff: {
      title: "Holzschliffverfahren (mechanisch)",
      badge: "HOHER LIGNINANTEIL",
      color: "#F59E0B",
      desc: "Mechanische Zerfaserung des Holzes ohne chemisches Herauslösen des Lignins. Hohe Stoffausbeute, aber hoher Ligninanteil führt zu Vergilbung und geringwertigerem Papier (z. B. Zeitungsdruckpapier)."
    }
  };

  function setPaper(key) {
    const p = paperData[key];
    if (!p || !paperOut) return;
    paperBtns.forEach((b) => b.classList.toggle("active", b.dataset.paper === key));
    paperOut.innerHTML = `
      <span class="carbon-mode-badge" style="background:${p.color}26; color:${p.color}; border:1px solid ${p.color}55;">${p.badge}</span>
      <h4 style="margin-bottom:6px;">${p.title}</h4>
      <p style="font-size:0.86rem; color:var(--text-muted); line-height:1.58;">${p.desc}</p>
    `;
  }
  paperBtns.forEach((b) => b.addEventListener("click", () => setPaper(b.dataset.paper)));
  setPaper("kraft");

  const rapsSlider = document.getElementById("raps-ha-slider");
  const rapsHaVal = document.getElementById("raps-ha-val");
  const rapsOut = document.getElementById("raps-outputs");

  function renderRaps(ha) {
    if (rapsHaVal) rapsHaVal.textContent = `${ha} ha (${fmt(ha * 3.8, 1)} t Korn)`;
    if (!rapsOut) return;
    rapsOut.innerHTML = `
      <div class="raps-out"><div class="mono" style="font-size:10px;color:var(--text-dim);">RAPSÖL</div><div class="big">${fmt(ha * 1.3, 1)} t</div><div class="sm">≈ ${Math.round(ha * 120).toLocaleString("de-DE")} h Feldarbeit (${ha * 15} ha)</div></div>
      <div class="raps-out"><div class="mono" style="font-size:10px;color:var(--text-dim);">PRESSKUCHEN</div><div class="big">${fmt(ha * 2.5, 1)} t</div><div class="sm">≈ ${(ha * 5500).toLocaleString("de-DE")} l Milch + Dünger</div></div>
      <div class="raps-out"><div class="mono" style="font-size:10px;color:var(--text-dim);">STROH</div><div class="big">${fmt(ha * 6, 0)} t</div><div class="sm">Festbrennstoff / Einstreu</div></div>
      <div class="raps-out"><div class="mono" style="font-size:10px;color:var(--text-dim);">WURZELN & STOPPELN</div><div class="big">${fmt(ha * 4, 0)} t</div><div class="sm">Humusaufbau im Boden</div></div>
      <div class="raps-out"><div class="mono" style="font-size:10px;color:var(--text-dim);">HONIG (NEBENNUTZEN)</div><div class="big">${ha * 40} kg</div><div class="sm">Bestäubungsleistung</div></div>
    `;
  }
  if (rapsSlider) {
    rapsSlider.addEventListener("input", () => renderRaps(Number(rapsSlider.value)));
    renderRaps(1);
  }

  /* ─────────────────────────────────────────────────────────────────────────
     8. Strahlungsspektrum Canvas (Folie 64: A + R + T = 1)
     ───────────────────────────────────────────────────────────────────────── */
  const specCanvas = document.getElementById("spectrum-canvas");
  const specSlider = document.getElementById("wavelength-slider");
  const specReadout = document.getElementById("wavelength-readout");

  function leafART(nm) {
    // Stylized physical envelope matching Slide 64 (PAR 400-700nm high absorption, NIR 700-1100nm high transmission)
    let abs = 0.08;
    let ref = 0.12;
    if (nm < 400) { abs = 0.86; ref = 0.06; }
    else if (nm <= 500) { abs = 0.88 - (nm - 400) * 0.0012; ref = 0.07; }
    else if (nm <= 600) { abs = 0.72 - Math.sin(((nm - 500) / 100) * Math.PI) * 0.14; ref = 0.18 + Math.sin(((nm - 500) / 100) * Math.PI) * 0.08; }
    else if (nm <= 700) { abs = 0.86 - Math.max(0, (nm - 665) * 0.02); ref = 0.09; }
    else if (nm <= 1150) {
      const t = (nm - 700) / 450;
      abs = 0.16 - t * 0.08;
      ref = 0.36 - t * 0.04;
    } else {
      abs = 0.34 + Math.min(0.45, ((nm - 1150) / 1200) * 0.45);
      ref = 0.14;
    }
    const trans = Math.max(0.02, 1 - abs - ref);
    return { abs, ref, trans };
  }

  function drawSpectrum(selNm) {
    if (!specCanvas) return;
    const ctx = specCanvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = specCanvas.clientWidth;
    const h = specCanvas.clientHeight;
    specCanvas.width = Math.max(1, Math.floor(w * dpr));
    specCanvas.height = Math.max(1, Math.floor(h * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.clearRect(0, 0, w, h);
    const padL = 42, padR = 16, padT = 22, padB = 30;
    const pw = w - padL - padR;
    const ph = h - padT - padB;
    const nmMin = 350, nmMax = 1500;
    const xOf = (nm) => padL + ((nm - nmMin) / (nmMax - nmMin)) * pw;
    const yOf = (val) => padT + (1 - val) * ph;

    // PAR band highlight (400-700 nm)
    ctx.fillStyle = "rgba(16, 185, 129, 0.12)";
    ctx.fillRect(xOf(400), padT, xOf(700) - xOf(400), ph);
    ctx.fillStyle = "rgba(52, 211, 153, 0.85)";
    ctx.font = "10px monospace";
    ctx.fillText("PAR 400–700 nm (~50 %)", xOf(408), padT + 14);
    ctx.fillStyle = "rgba(245, 158, 11, 0.72)";
    ctx.fillText("NIR Transmission (0,7–1,1 µm)", xOf(745), padT + 14);

    // Grid
    ctx.strokeStyle = "rgba(255,255,255,0.08)";
    ctx.lineWidth = 1;
    [0, 0.5, 1].forEach((g) => {
      ctx.beginPath();
      ctx.moveTo(padL, yOf(g));
      ctx.lineTo(w - padR, yOf(g));
      ctx.stroke();
      ctx.fillStyle = "#647A70";
      ctx.fillText(`${Math.round(g * 100)}%`, 6, yOf(g) + 4);
    });

    // Draw curves
    const drawCurve = (key, color) => {
      ctx.beginPath();
      for (let nm = nmMin; nm <= nmMax; nm += 10) {
        const y = yOf(leafART(nm)[key]);
        if (nm === nmMin) ctx.moveTo(xOf(nm), y);
        else ctx.lineTo(xOf(nm), y);
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.4;
      ctx.stroke();
    };
    drawCurve("abs", "#34D399");
    drawCurve("ref", "#FDE68A");
    drawCurve("trans", "#38BDF8");

    // Selected wavelength marker
    const mx = xOf(selNm);
    ctx.beginPath();
    ctx.setLineDash([4, 4]);
    ctx.moveTo(mx, padT);
    ctx.lineTo(mx, padT + ph);
    ctx.strokeStyle = "rgba(255,255,255,0.65)";
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.setLineDash([]);

    // X-axis labels
    [400, 600, 700, 900, 1100, 1400].forEach((nm) => {
      ctx.fillStyle = "#9CB0A6";
      ctx.fillText(`${nm}`, xOf(nm) - 12, h - 10);
    });

    const v = leafART(selNm);
    if (specReadout) {
      const zone = selNm >= 400 && selNm <= 700 ? "PAR (Photosynthese aktiv!)" : (selNm > 700 && selNm <= 1150 ? "Nahes IR (hohe Transmission)" : "UV / Mittleres IR");
      specReadout.innerHTML = `
        <strong>λ = ${selNm} nm</strong> · <span style="color:var(--text-muted);">${zone}</span>
        &nbsp;|&nbsp; <span style="color:#34D399;">A: ${Math.round(v.abs * 100)} %</span>
        + <span style="color:#FDE68A;">R: ${Math.round(v.ref * 100)} %</span>
        + <span style="color:#38BDF8;">T: ${Math.round(v.trans * 100)} %</span> = <strong>100 %</strong>
      `;
    }
  }

  if (specSlider) {
    specSlider.addEventListener("input", () => drawSpectrum(Number(specSlider.value)));
    window.addEventListener("resize", () => drawSpectrum(Number(specSlider.value)), { passive: true });
    drawSpectrum(Number(specSlider.value));
  }

  /* ─────────────────────────────────────────────────────────────────────────
     9. Makromoleküle, Heizwerte & Elementaranalyse (Folien 60, 66, 67)
     ───────────────────────────────────────────────────────────────────────── */
  const macroTabs = document.getElementById("macro-tabs");
  const macroBody = document.getElementById("macro-body");

  function renderMacro(idx) {
    const m = D.macromolecules[idx];
    if (!macroTabs || !macroBody || !m) return;
    macroTabs.querySelectorAll(".tab-btn").forEach((b, i) => b.classList.toggle("active", i === idx));
    const avg = (arr) => (arr[0] + arr[1]) / 2;
    macroBody.innerHTML = `
      <div style="margin-top:10px;">
        <h4 style="font-size:1.1rem; margin-bottom:4px;">${m.name}</h4>
        <p style="font-size:0.84rem; color:var(--text-muted); margin-bottom:14px;">${m.note}</p>
        <div class="bar-row" style="grid-template-columns:150px 1fr 78px;">
          <span class="bar-label">Zellulose (Hexosen)</span>
          <span class="bar-track"><span class="bar-fill" style="width:${avg(m.cell)}%; background:#10B981;"></span></span>
          <span class="bar-val">${m.cell[0]}–${m.cell[1]} %</span>
        </div>
        <div class="bar-row" style="grid-template-columns:150px 1fr 78px;">
          <span class="bar-label">Hemicellulose</span>
          <span class="bar-track"><span class="bar-fill" style="width:${avg(m.hemi)}%; background:#34D399;"></span></span>
          <span class="bar-val">${m.hemi[0]}–${m.hemi[1]} %</span>
        </div>
        <div class="bar-row" style="grid-template-columns:150px 1fr 78px;">
          <span class="bar-label">Lignin (Holzstoff)</span>
          <span class="bar-track"><span class="bar-fill" style="width:${avg(m.lignin)}%; background:#F59E0B;"></span></span>
          <span class="bar-val">${m.lignin[0]}–${m.lignin[1]} %</span>
        </div>
      </div>
    `;
  }
  if (macroTabs) {
    macroTabs.innerHTML = D.macromolecules
      .map((m, i) => `<button type="button" class="tab-btn ${i === 0 ? "active" : ""}" data-macro="${i}">${m.name}</button>`)
      .join("");
    macroTabs.querySelectorAll(".tab-btn").forEach((b) =>
      b.addEventListener("click", () => renderMacro(Number(b.dataset.macro)))
    );
    renderMacro(0);
  }

  const hvChart = document.getElementById("heating-values-chart");
  if (hvChart) {
    hvChart.innerHTML = D.heatingValues
      .map(
        (h) => `
      <div class="bar-row" style="grid-template-columns:110px 1fr 92px;">
        <span class="bar-label">${h.name}</span>
        <span class="bar-track"><span class="bar-fill" style="width:${((h.value / 40) * 100).toFixed(1)}%; background:${h.color};"></span></span>
        <span class="bar-val">${h.display}</span>
      </div>`
      )
      .join("");
  }

  const elBox = document.getElementById("elements-box");
  if (elBox) {
    elBox.innerHTML = `
      <div class="sub-stack" style="height:14px;">
        ${D.elements.main.map((e) => `<div style="width:${e.mid}%; background:${e.color};" title="${e.name}: ${e.pct}"></div>`).join("")}
      </div>
      <div class="sub-legend" style="margin-bottom:14px;">
        ${D.elements.main.map((e) => `<span><i class="dot" style="background:${e.color};"></i><strong>${e.sym}</strong> ${e.pct}</span>`).join("")}
      </div>
      <div class="mono" style="font-size:10px; color:var(--emerald-bright); letter-spacing:0.12em;">MAKRONÄHRSTOFFE</div>
      <div class="element-pills">${D.elements.macro.map((x) => `<span class="el-pill">${x}</span>`).join("")}</div>
      <div class="mono" style="font-size:10px; color:var(--amber); letter-spacing:0.12em; margin-top:14px;">MIKRONÄHRSTOFFE</div>
      <div class="element-pills">${D.elements.micro.map((x) => `<span class="el-pill">${x}</span>`).join("")}</div>
    `;
  }

  /* ─────────────────────────────────────────────────────────────────────────
     10. Solarer Nutzungsgrad-Rechner & Wald-Stoffbilanzen (Folien 69–73)
     ───────────────────────────────────────────────────────────────────────── */
  const presetEl = document.getElementById("crop-presets");
  const sTme = document.getElementById("calc-tme");
  const sHi = document.getElementById("calc-hi");
  const sG = document.getElementById("calc-g");
  const vTme = document.getElementById("val-tme");
  const vHi = document.getElementById("val-hi");
  const vG = document.getElementById("val-g");
  const outE = document.getElementById("out-energy-mj");
  const outMwh = document.getElementById("out-energy-mwh");
  const outGj = document.getElementById("out-energy-gj");
  const outEta = document.getElementById("out-eta");
  const calcSteps = document.getElementById("calc-steps");
  const presetNote = document.getElementById("preset-note");

  function updateCalc() {
    if (!sTme || !sHi || !sG) return;
    const tme = Number(sTme.value);
    const hi = Number(sHi.value);
    const g = Number(sG.value);
    const eMjM2 = tme * hi * 0.1; // TME * 10^3 * Hi * 10^-4
    const gMjM2 = g * 3.6;
    const eta = (eMjM2 / gMjM2) * 100;
    const gjHa = tme * hi;
    const mwhHa = gjHa / 3.6;

    if (vTme) vTme.textContent = `${fmt(tme, 1)} t/(ha·a)`;
    if (vHi) vHi.textContent = `${fmt(hi, 1)} MJ/kg`;
    if (vG) vG.textContent = `${g.toLocaleString("de-DE")} kWh/(m²·a)`;
    if (outE) outE.textContent = `${fmt(eMjM2, 1)} MJ/(m²·a)`;
    if (outGj) outGj.textContent = `${fmt(gjHa, 0)} GJ/(ha·a)`;
    if (outMwh) outMwh.textContent = `${fmt(mwhHa, 1)} MWh/(ha·a)`;
    if (outEta) outEta.textContent = `${fmt(eta, 2)} %`;

    if (calcSteps) {
      calcSteps.innerHTML = `
        1. E<sub>Biomasse</sub> = <span class="em">${fmt(tme, 1)}</span> t/(ha·a) · 10³ kg/t · <span class="em">${fmt(hi, 1)}</span> MJ/kg · 10⁻⁴ ha/m² = <span class="hi">${fmt(eMjM2, 2)} MJ/(m²·a)</span><br>
        2. E<sub>Sonne</sub> = ${g.toLocaleString("de-DE")} kWh/(m²·a) · 3,6 MJ/kWh = <span class="hi">${fmt(gMjM2, 0)} MJ/(m²·a)</span><br>
        3. η = ${fmt(eMjM2, 2)} / ${fmt(gMjM2, 0)} = <span class="em">${fmt(eta, 2)} %</span> &nbsp;(${fmt(gjHa, 0)} GJ/ha ÷ 3,6 = ${fmt(mwhHa, 1)} MWh/ha)
      `;
    }
  }

  if (presetEl) {
    presetEl.innerHTML = D.cropPresets
      .map((p, i) => `<button type="button" class="tab-btn ${i === 0 ? "active" : ""}" data-preset="${i}">${p.name}</button>`)
      .join("");
    presetEl.querySelectorAll(".tab-btn").forEach((b) => {
      b.addEventListener("click", () => {
        const idx = Number(b.dataset.preset);
        const p = D.cropPresets[idx];
        presetEl.querySelectorAll(".tab-btn").forEach((x, j) => x.classList.toggle("active", j === idx));
        if (sTme) sTme.value = p.tme;
        if (sHi) sHi.value = p.hi;
        if (sG) sG.value = p.g;
        if (presetNote) presetNote.textContent = `${p.group} · ${p.note}`;
        updateCalc();
      });
    });
    if (presetNote) presetNote.textContent = `${D.cropPresets[0].group} · ${D.cropPresets[0].note}`;
  }

  [sTme, sHi, sG].forEach((el) => {
    if (el) el.addEventListener("input", updateCalc);
  });
  updateCalc();

  /* Forest Balance Waterfall Toggle (Folien 70 & 71) */
  const wfBtns = document.querySelectorAll("[data-wf]");
  const wfBox = document.getElementById("waterfall-box");
  const wfData = {
    laub: {
      title: "Stoffbilanz Laubwald (Folie 70 · IER Eltrop)",
      sub: "Sonneneinstrahlung: 37 TJ/(ha·a) (~1.000 kWh/m²·a) → Aufbau-Wirkungsgrad ~1 % → Oberirdisch ~0,3 %",
      rows: [
        { lbl: "Bruttogewinn Biomasse", val: "24,0 t/(ha·a)", pct: 100, color: "#10B981" },
        { lbl: "− Atmung der Pflanzen", val: "−12,0 t (50 %)", pct: 50, color: "#EF4444" },
        { lbl: "− Pflanzenfresser", val: "−0,3 t (1,25 %)", pct: 4, color: "#F59E0B" },
        { lbl: "− Laubzersetzung", val: "−0,8 t (3,33 %)", pct: 6, color: "#D97706" },
        { lbl: "− Humuszersetzung", val: "−2,8 t (11,6 %)", pct: 12, color: "#B45309" },
        { lbl: "− Unterirdisch (Wurzel/Humus)", val: "−2,4 t (10 %)", pct: 10, color: "#64748B" },
        { lbl: "= Speicherung oberirdisch", val: "5,7 t (23,75 %)", pct: 23.75, color: "#FDE68A" }
      ]
    },
    eiche: {
      title: "Stoffbilanz Eichenwald (Folie 71)",
      sub: "Umrechnung: 1 kg/(m²·a) × 10 = 10 t/(ha·a) · Netto-Wachstum entspricht ca. 3,3 g/(m²·d)",
      rows: [
        { lbl: "Bruttowachstum (Aufbau)", val: "2,65 kg/(m²·a)", pct: 100, color: "#10B981" },
        { lbl: "− Respiration / Veratmung", val: "−1,45 kg (~55 %)", pct: 54.7, color: "#EF4444" },
        { lbl: "= Nettowachstum Pflanze", val: "1,20 kg/(m²·a)", pct: 45.3, color: "#34D399" },
        { lbl: "− Verrottung (Moderschicht)", val: "−0,65 kg/(m²·a)", pct: 24.5, color: "#F59E0B" },
        { lbl: "= Jahresspeicherung (BM)", val: "0,55 kg = 5,5 t/ha", pct: 20.8, color: "#FDE68A" }
      ]
    }
  };

  function renderWaterfall(key) {
    const d = wfData[key];
    if (!wfBox || !d) return;
    wfBtns.forEach((b) => b.classList.toggle("active", b.dataset.wf === key));
    wfBox.innerHTML = `
      <h4 style="font-size:1.05rem;">${d.title}</h4>
      <p style="font-size:0.82rem; color:var(--text-muted); margin:4px 0 14px;">${d.sub}</p>
      ${d.rows
        .map(
          (r) => `
        <div class="wf-row">
          <span style="font-size:0.83rem;">${r.lbl}</span>
          <span class="bar-track"><span class="bar-fill" style="width:${r.pct}%; background:${r.color};"></span></span>
          <span class="mono" style="font-size:0.78rem; text-align:right; color:${r.color};">${r.val}</span>
        </div>`
        )
        .join("")}
    `;
  }
  wfBtns.forEach((b) => b.addEventListener("click", () => renderWaterfall(b.dataset.wf)));
  renderWaterfall("laub");

  /* Korn / Stroh Table (Folie 73) */
  const gsBody = document.getElementById("grain-straw-tbody");
  if (gsBody) {
    gsBody.innerHTML = D.grainStrawTable
      .map(
        (r) => `
      <tr>
        <td><strong>${r.crop}</strong></td>
        <td class="mono">${r.kLow}</td>
        <td class="mono" style="color:var(--emerald-bright);">${r.kMid}</td>
        <td class="mono">${r.kHigh}</td>
        <td class="mono" style="color:var(--gold);">${r.ratio}</td>
        <td class="mono">${r.sLow}</td>
        <td class="mono" style="color:var(--emerald-bright);">${r.sMid}</td>
        <td class="mono">${r.sHigh}</td>
      </tr>`
      )
      .join("");
  }

  /* ─────────────────────────────────────────────────────────────────────────
     11. Prüfungs-Trainer: 18-Fragen Quiz + 20 3D-Flip Lernkarten + localStorage
     ───────────────────────────────────────────────────────────────────────── */
  const STORE_KEY = "biomasse_a1_mastery_v1";
  let state = { bestScore: 0, knownCards: [] };
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
    if (saved) state = { bestScore: saved.bestScore || 0, knownCards: saved.knownCards || [] };
  } catch (e) { /* ignore */ }
  const saveState = () => {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
  };

  let qIdx = 0;
  let qScore = 0;
  let qAnswered = false;
  const quizBox = document.getElementById("quiz-box");
  const quizScoreChip = document.getElementById("quiz-score-chip");

  function renderQuiz() {
    if (!quizBox) return;
    if (quizScoreChip) {
      quizScoreChip.textContent = `BEST: ${state.bestScore}/${D.quiz.length}`;
    }
    if (qIdx >= D.quiz.length) {
      if (qScore > state.bestScore) {
        state.bestScore = qScore;
        saveState();
      }
      const pct = Math.round((qScore / D.quiz.length) * 100);
      quizBox.innerHTML = `
        <div style="text-align:center; padding:26px 12px;">
          <span class="eyebrow">PRÜFUNG ABGESCHLOSSEN</span>
          <h3 style="font-size:2.6rem; margin:12px 0;">${qScore} / ${D.quiz.length} <span class="serif-it" style="color:var(--gold);">(${pct} %)</span></h3>
          <p style="color:var(--text-muted); max-width:420px; margin:0 auto 22px;">
            ${pct >= 80 ? "Stark! Du bist bestens für den Biomasse-Teil A1 vorbereitet." : "Guter Durchlauf! Wiederhole die Lernkarten für die genauen Zahlen & Einheiten."}
          </p>
          <button type="button" class="btn btn-primary" id="quiz-restart">Quiz neu starten →</button>
        </div>
      `;
      document.getElementById("quiz-restart").addEventListener("click", () => {
        qIdx = 0; qScore = 0; qAnswered = false; renderQuiz();
      });
      return;
    }

    const q = D.quiz[qIdx];
    const letters = ["A", "B", "C", "D"];
    quizBox.innerHTML = `
      <div class="quiz-progress-bar"><div class="quiz-progress-fill" style="width:${((qIdx / D.quiz.length) * 100).toFixed(1)}%;"></div></div>
      <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:12px;">
        <span class="mono" style="font-size:11px; color:var(--emerald-bright);">FRAGE ${qIdx + 1} / ${D.quiz.length} · ${q.topic}</span>
        <span class="chip">${q.slide}</span>
      </div>
      <h4 style="font-size:1.12rem; line-height:1.42;">${q.q}</h4>
      <div class="quiz-options">
        ${q.options
          .map(
            (opt, i) => `
          <button type="button" class="quiz-opt" data-opt="${i}">
            <span class="letter">${letters[i]}</span>
            <span>${opt}</span>
          </button>`
          )
          .join("")}
      </div>
      <div id="quiz-feedback"></div>
      <div style="display:flex; justify-content:space-between; align-items:center; gap:12px;">
        <span class="mono" style="font-size:11px; color:var(--text-dim);">PUNKTE: ${qScore}</span>
        <button type="button" class="btn btn-primary" id="quiz-next" style="display:none;">Nächste Frage →</button>
      </div>
    `;

    quizBox.querySelectorAll(".quiz-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (qAnswered) return;
        qAnswered = true;
        const chosen = Number(btn.dataset.opt);
        const isRight = chosen === q.correct;
        if (isRight) qScore++;
        quizBox.querySelectorAll(".quiz-opt").forEach((b, i) => {
          b.disabled = true;
          if (i === q.correct) b.classList.add("correct");
          else if (i === chosen && !isRight) b.classList.add("wrong");
        });
        const fb = document.getElementById("quiz-feedback");
        fb.innerHTML = `<div class="quiz-exp"><strong>${isRight ? "Richtig!" : "Nicht ganz — richtig ist " + letters[q.correct] + "."}</strong> ${q.exp}</div>`;
        const nextBtn = document.getElementById("quiz-next");
        nextBtn.style.display = "inline-flex";
        nextBtn.textContent = qIdx === D.quiz.length - 1 ? "Ergebnis anzeigen →" : "Nächste Frage →";
        nextBtn.addEventListener("click", () => {
          qIdx++; qAnswered = false; renderQuiz();
        });
      });
    });
  }

  /* 3D Flip Flashcards */
  let fcIdx = 0;
  const flashCard = document.getElementById("flash-card");
  const fcCat = document.getElementById("fc-cat");
  const fcFront = document.getElementById("fc-front");
  const fcBack = document.getElementById("fc-back");
  const fcCount = document.getElementById("fc-count");
  const fcKnownBtn = document.getElementById("fc-mark-known");
  const fcMasteredChip = document.getElementById("fc-mastered-chip");

  function renderFlashcard() {
    const c = D.flashcards[fcIdx];
    if (!c || !flashCard) return;
    flashCard.classList.remove("flipped");
    const isKnown = state.knownCards.includes(fcIdx);
    if (fcCat) fcCat.textContent = `${c.cat.toUpperCase()} · KARTE ${fcIdx + 1}/${D.flashcards.length}`;
    if (fcFront) fcFront.textContent = c.front;
    if (fcBack) fcBack.textContent = c.back;
    if (fcCount) fcCount.textContent = `${fcIdx + 1} / ${D.flashcards.length}`;
    if (fcKnownBtn) fcKnownBtn.textContent = isKnown ? "✓ Sitzt!" : "Als gewusst markieren";
    if (fcMasteredChip) fcMasteredChip.textContent = `GEWUSST: ${state.knownCards.length}/${D.flashcards.length}`;
  }

  if (flashCard) {
    flashCard.addEventListener("click", () => flashCard.classList.toggle("flipped"));
    flashCard.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        flashCard.classList.toggle("flipped");
      }
    });
  }
  const fcPrev = document.getElementById("fc-prev");
  const fcNext = document.getElementById("fc-next");
  if (fcPrev) fcPrev.addEventListener("click", () => { fcIdx = (fcIdx - 1 + D.flashcards.length) % D.flashcards.length; renderFlashcard(); });
  if (fcNext) fcNext.addEventListener("click", () => { fcIdx = (fcIdx + 1) % D.flashcards.length; renderFlashcard(); });
  if (fcKnownBtn) {
    fcKnownBtn.addEventListener("click", () => {
      if (state.knownCards.includes(fcIdx)) {
        state.knownCards = state.knownCards.filter((i) => i !== fcIdx);
      } else {
        state.knownCards.push(fcIdx);
      }
      saveState();
      renderFlashcard();
    });
  }

  /* ─────────────────────────────────────────────────────────────────────────
     12. Formel-Spickzettel Modal
     ───────────────────────────────────────────────────────────────────────── */
  const modal = document.getElementById("formula-modal");
  const modalList = document.getElementById("formula-modal-list");
  const openModalBtns = document.querySelectorAll("[data-open-formulas]");
  const closeModalBtn = document.getElementById("close-formula-modal");

  if (modalList) {
    modalList.innerHTML = D.formulas
      .map(
        (f) => `
      <div class="formula-item">
        <div style="font-size:0.88rem; font-weight:600;">${f.name}</div>
        <div class="f-eq">${f.eq}</div>
        <div class="f-meta">${f.meta}</div>
      </div>`
      )
      .join("");
  }

  const toggleModal = (open) => {
    if (!modal) return;
    modal.classList.toggle("open", open);
    document.body.style.overflow = open ? "hidden" : "";
  };

  openModalBtns.forEach((b) => b.addEventListener("click", () => toggleModal(true)));
  if (closeModalBtn) closeModalBtn.addEventListener("click", () => toggleModal(false));
  if (modal) modal.addEventListener("click", (e) => { if (e.target === modal) toggleModal(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") toggleModal(false); });

  /* Initial renders */
  renderSplitFlap();
  renderCO2();
  updateSavings();
  setCarbonMode("biomasse");
  renderForestAge(42);
  renderQuiz();
  renderFlashcard();
})();
