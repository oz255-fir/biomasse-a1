/**
 * Scroll-scrubbed Cinema Hero, 3D Studienpass tilt, Photon Canvas & Reveal Observer
 * Inspired by the AERIS 6:50 scroll-film showcase
 */
(function () {
  "use strict";

  const track = document.getElementById("cinema-track");
  const canopy = document.getElementById("scene-canopy");
  const chloroplast = document.getElementById("scene-chloroplast");
  const plant = document.getElementById("scene-plant");
  const phase1 = document.getElementById("phase-1");
  const phase2 = document.getElementById("phase-2");
  const phase3 = document.getElementById("phase-3");
  const hudDepth = document.getElementById("hud-depth");
  const hudEta = document.getElementById("hud-eta");
  const hudStage = document.getElementById("hud-stage");
  const nav = document.getElementById("main-nav");
  const progressRail = document.getElementById("progress-rail");
  const passCard = document.getElementById("study-pass");

  /* ── Ambient photon & CO2 particle canvas ── */
  const canvas = document.getElementById("photon-canvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  let particles = [];
  let cw = 0;
  let ch = 0;
  let currentScrollP = 0;

  function resizeCanvas() {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cw = canvas.clientWidth;
    ch = canvas.clientHeight;
    canvas.width = Math.max(1, Math.floor(cw * dpr));
    canvas.height = Math.max(1, Math.floor(ch * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initParticles() {
    particles = Array.from({ length: 54 }, (_, i) => ({
      x: Math.random() * (cw || 1400),
      y: Math.random() * (ch || 900),
      r: 1.1 + Math.random() * 2.4,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -0.18 - Math.random() * 0.42,
      gold: i % 3 === 0,
      alpha: 0.22 + Math.random() * 0.48
    }));
  }

  function animateParticles() {
    if (!ctx) return;
    ctx.clearRect(0, 0, cw, ch);
    const speedBoost = 1 + currentScrollP * 2.1;
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx * speedBoost;
      p.y += p.vy * speedBoost;
      if (p.y < -10) { p.y = ch + 10; p.x = Math.random() * cw; }
      if (p.x < -10) p.x = cw + 10;
      if (p.x > cw + 10) p.x = -10;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.gold
        ? `rgba(253, 230, 138, ${p.alpha})`
        : `rgba(52, 211, 153, ${p.alpha * 0.9})`;
      ctx.shadowBlur = p.gold ? 12 : 8;
      ctx.shadowColor = p.gold ? "#FDE68A" : "#34D399";
      ctx.fill();
    }
    ctx.shadowBlur = 0;
    requestAnimationFrame(animateParticles);
  }

  /* ── Smooth scroll interpolation for the 3-phase cinema descent ── */
  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function updateCinema() {
    const sy = window.scrollY || 0;
    const docMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (progressRail) {
      progressRail.style.width = `${clamp((sy / docMax) * 100, 0, 100).toFixed(2)}%`;
    }
    if (nav) {
      nav.classList.toggle("scrolled", sy > 36);
    }

    if (!track) return;
    const rect = track.getBoundingClientRect();
    const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
    const p = clamp(-rect.top / scrollable, 0, 1);
    currentScrollP = p;

    // Crossfade & subtle cinema zoom across the 3 bespoke visuals
    const canopyOp = clamp(1 - (p - 0.18) / 0.28, 0, 1);
    const chloroOp = p < 0.55
      ? clamp((p - 0.16) / 0.28, 0, 1)
      : clamp(1 - (p - 0.58) / 0.26, 0, 1);
    const plantOp = clamp((p - 0.56) / 0.28, 0, 1);

    if (canopy) {
      canopy.style.opacity = canopyOp.toFixed(3);
      canopy.style.transform = `scale(${(1 + p * 0.14).toFixed(3)})`;
    }
    if (chloroplast) {
      chloroplast.style.opacity = chloroOp.toFixed(3);
      chloroplast.style.transform = `scale(${(1.08 - Math.abs(p - 0.5) * 0.1).toFixed(3)})`;
    }
    if (plant) {
      plant.style.opacity = plantOp.toFixed(3);
      plant.style.transform = `scale(${(1.08 - plantOp * 0.08).toFixed(3)})`;
    }

    // Text phases
    const p1 = clamp(1 - p / 0.28, 0, 1);
    const p2 = p < 0.52 ? clamp((p - 0.24) / 0.16, 0, 1) : clamp(1 - (p - 0.54) / 0.14, 0, 1);
    const p3 = clamp((p - 0.64) / 0.18, 0, 1);

    if (phase1) {
      phase1.style.opacity = p1.toFixed(3);
      phase1.style.transform = `translateY(${(-p * 60).toFixed(1)}px)`;
      phase1.classList.toggle("is-active", p1 > 0.25);
    }
    if (phase2) {
      phase2.style.opacity = p2.toFixed(3);
      phase2.style.transform = `translateY(${((1 - p2) * 28).toFixed(1)}px)`;
      phase2.classList.toggle("is-active", p2 > 0.25);
    }
    if (phase3) {
      phase3.style.opacity = p3.toFixed(3);
      phase3.style.transform = `translateY(${((1 - p3) * 28).toFixed(1)}px)`;
      phase3.classList.toggle("is-active", p3 > 0.25);
    }

    // Live scroll-scrubbed telemetry HUD
    if (hudDepth) hudDepth.textContent = `${Math.round(p * 100)} %`;
    if (hudStage) {
      hudStage.textContent = p < 0.34 ? "WALD · CO₂-SENKE" : (p < 0.68 ? "CHLOROPLAST · PAR" : "BHKW · KONVERSION");
    }
    if (hudEta) {
      const val = (13.8 + (1 - p) * 0).toFixed(1);
      hudEta.textContent = p < 0.34 ? `CO₂ ${val} G/KWH` : (p < 0.68 ? "ΔG 2.880 KJ/MOL" : "η 0,45 % GLOBAL");
    }
  }

  /* ── 3D Mouse Tilt on Studienpass Card ── */
  if (passCard) {
    passCard.addEventListener("mousemove", (e) => {
      const r = passCard.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      passCard.style.transform = `rotateY(${(nx * 10).toFixed(2)}deg) rotateX(${(-ny * 8).toFixed(2)}deg)`;
    });
    passCard.addEventListener("mouseleave", () => {
      passCard.style.transform = "rotateY(0deg) rotateX(0deg)";
    });
  }

  /* ── Intersection Observer for subtle reveal animations ── */
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("in");
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  /* ── Active Nav Link Highlight ── */
  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  function updateNavActive() {
    const mid = window.scrollY + 180;
    let activeId = "";
    sections.forEach((sec) => {
      if (sec.offsetTop <= mid) activeId = sec.id;
    });
    navLinks.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === `#${activeId}`);
    });
  }

  window.addEventListener("resize", () => {
    resizeCanvas();
    updateCinema();
  }, { passive: true });

  let ticking = false;
  window.addEventListener("scroll", () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        updateCinema();
        updateNavActive();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  resizeCanvas();
  initParticles();
  animateParticles();
  updateCinema();
  updateNavActive();
})();
