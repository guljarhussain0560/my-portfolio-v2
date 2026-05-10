"use client";
import { useRef, useEffect, useCallback } from "react";
import { useTheme } from "@/context/ThemeContext";
import styles from "./Background.module.css";

/* ═══════════════════════════════════════════════════════════════
   10 unique canvas backgrounds – each tells a story
   ═══════════════════════════════════════════════════════════════ */

// Helper: parse hex to rgb
function hexToRgb(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return { r, g, b };
}

// ─── CYBERPUNK: Holographic grid & data streams ──────────────
// Meaning: The digital frontier — technology as a living organism
function drawCyberpunk(ctx, w, h, t) {
  ctx.clearRect(0, 0, w, h);
  // Perspective grid floor
  const horizon = h * 0.45;
  for (let i = 0; i < 30; i++) {
    const y = horizon + (i / 30) * (h - horizon);
    const alpha = (i / 30) * 0.08;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.strokeStyle = `rgba(0,240,255,${alpha})`;
    ctx.lineWidth = 0.5;
    ctx.stroke();
  }
  for (let i = -15; i <= 15; i++) {
    const x = w / 2 + i * 60;
    const alpha = 0.04 * (1 - Math.abs(i) / 15);
    ctx.beginPath();
    ctx.moveTo(w / 2, horizon);
    ctx.lineTo(x, h);
    ctx.strokeStyle = `rgba(255,45,117,${alpha})`;
    ctx.lineWidth = 0.5;
    ctx.stroke();
  }
  // Vertical data stream pillars
  for (let i = 0; i < 8; i++) {
    const seed = i * 197.3;
    const x = (seed * 7.1) % w;
    const streamH = 100 + (seed % 200);
    const baseY = ((t * (20 + seed % 30) + seed * 5) % (h + streamH)) - streamH;
    const grad = ctx.createLinearGradient(x, baseY, x, baseY + streamH);
    grad.addColorStop(0, "rgba(0,240,255,0)");
    grad.addColorStop(0.3, `rgba(0,240,255,${0.06 + Math.sin(t * 3 + i) * 0.03})`);
    grad.addColorStop(1, "rgba(255,45,117,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(x - 1, baseY, 2, streamH);
  }
  // Pulsing hex nodes
  const hexSpacing = 120;
  for (let x = hexSpacing / 2; x < w; x += hexSpacing) {
    for (let y = hexSpacing / 2; y < h; y += hexSpacing) {
      const pulse = Math.sin(t * 2.5 + x * 0.008 + y * 0.008) * 0.5 + 0.5;
      if (pulse < 0.3) continue;
      const sz = 3 + pulse * 4;
      ctx.beginPath();
      for (let s = 0; s < 6; s++) {
        const a = (Math.PI * 2 / 6) * s - Math.PI / 6;
        const px = x + Math.cos(a) * sz;
        const py2 = y + Math.sin(a) * sz;
        s === 0 ? ctx.moveTo(px, py2) : ctx.lineTo(px, py2);
      }
      ctx.closePath();
      ctx.strokeStyle = `rgba(0,240,255,${pulse * 0.15})`;
      ctx.lineWidth = 0.8;
      ctx.stroke();
      ctx.fillStyle = `rgba(255,45,117,${pulse * 0.05})`;
      ctx.fill();
    }
  }
  // Scanning laser
  const scanY = (t * 50) % (h * 1.5) - h * 0.25;
  const scanGrad = ctx.createLinearGradient(0, scanY - 30, 0, scanY + 30);
  scanGrad.addColorStop(0, "rgba(255,45,117,0)");
  scanGrad.addColorStop(0.5, "rgba(255,45,117,0.04)");
  scanGrad.addColorStop(1, "rgba(255,45,117,0)");
  ctx.fillStyle = scanGrad;
  ctx.fillRect(0, scanY - 30, w, 60);
}

// ─── MIDNIGHT OCEAN: Abyssal depths & bioluminescence ───────
// Meaning: Infinite depth of knowledge, fearless exploration
function drawMidnight(ctx, w, h, t) {
  ctx.clearRect(0, 0, w, h);
  // Deep abyss gradient
  const abyss = ctx.createLinearGradient(0, 0, 0, h);
  abyss.addColorStop(0, "rgba(6,182,212,0.01)");
  abyss.addColorStop(1, "rgba(59,130,246,0.04)");
  ctx.fillStyle = abyss;
  ctx.fillRect(0, 0, w, h);
  // Underwater caustic light rays
  for (let r = 0; r < 6; r++) {
    const rx = (r * w / 6) + Math.sin(t * 0.2 + r) * 60;
    const grad = ctx.createLinearGradient(rx, 0, rx + 30, h * 0.7);
    grad.addColorStop(0, `rgba(6,182,212,${0.02 + Math.sin(t * 0.5 + r) * 0.01})`);
    grad.addColorStop(1, "rgba(6,182,212,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(rx, 0, 25 + Math.sin(t + r) * 10, h * 0.7);
  }
  // 6 layered waves
  for (let layer = 0; layer < 6; layer++) {
    const alpha = 0.015 + layer * 0.008;
    const speed = 0.2 + layer * 0.1;
    const amp = 25 + layer * 12;
    const yBase = h * 0.25 + layer * h * 0.1;
    ctx.beginPath();
    ctx.moveTo(0, h);
    for (let x = 0; x <= w; x += 3) {
      const y = yBase + Math.sin(x * 0.004 + t * speed) * amp
        + Math.sin(x * 0.009 + t * speed * 1.5) * amp * 0.4
        + Math.sin(x * 0.002 + t * speed * 0.7) * amp * 0.6;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fillStyle = `rgba(59,130,246,${alpha})`;
    ctx.fill();
  }
  // Bioluminescent particles with glow
  for (let i = 0; i < 80; i++) {
    const seed = i * 137.508;
    const px = ((seed * 7.3 + t * 6) % (w + 40)) - 20;
    const baseY = (seed * 3.7) % h;
    const py = baseY + Math.sin(t * 0.4 + i) * 25;
    const pulse = Math.sin(t * 1.2 + i * 0.7) * 0.5 + 0.5;
    const r = 1 + pulse * 2.5;
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(6,182,212,${0.08 + pulse * 0.15})`;
    ctx.fill();
    if (pulse > 0.5) {
      ctx.beginPath();
      ctx.arc(px, py, r * 4, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(59,130,246,${pulse * 0.03})`;
      ctx.fill();
    }
  }
}

// ─── AURORA: Flowing light curtains ──────────────────────────
// Meaning: Nature's wonder, creative inspiration
function drawAurora(ctx, w, h, t) {
  ctx.clearRect(0, 0, w, h);
  const colors = [
    [34, 211, 238],
    [167, 139, 250],
    [244, 114, 182],
  ];
  for (let c = 0; c < colors.length; c++) {
    const [r, g, b] = colors[c];
    const offset = c * 1.2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    for (let x = 0; x <= w; x += 3) {
      const wave1 = Math.sin(x * 0.003 + t * 0.4 + offset) * 80;
      const wave2 = Math.sin(x * 0.007 + t * 0.2 + offset * 2) * 40;
      const wave3 = Math.sin(x * 0.001 + t * 0.15 + offset) * 120;
      const y = h * 0.25 + c * 60 + wave1 + wave2 + wave3;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(w, 0);
    ctx.closePath();
    const grad = ctx.createLinearGradient(0, 0, w, h * 0.5);
    grad.addColorStop(0, `rgba(${r},${g},${b},0.01)`);
    grad.addColorStop(0.5, `rgba(${r},${g},${b},0.06)`);
    grad.addColorStop(1, `rgba(${r},${g},${b},0.01)`);
    ctx.fillStyle = grad;
    ctx.fill();
  }
  // Twinkling stars
  for (let i = 0; i < 60; i++) {
    const seed = i * 97.3;
    const sx = (seed * 13.7) % w;
    const sy = (seed * 7.1) % (h * 0.6);
    const twinkle = Math.sin(t * 2 + i * 1.3) * 0.5 + 0.5;
    ctx.beginPath();
    ctx.arc(sx, sy, 0.5 + twinkle * 1.2, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${0.1 + twinkle * 0.3})`;
    ctx.fill();
  }
}

// ─── EMBER: Rising sparks & heat distortion ──────────────────
// Meaning: Passion, relentless drive, inner fire
function drawEmber(ctx, w, h, t) {
  ctx.clearRect(0, 0, w, h);
  // Heat glow at bottom
  const grad = ctx.createLinearGradient(0, h, 0, h * 0.4);
  grad.addColorStop(0, "rgba(249,115,22,0.08)");
  grad.addColorStop(0.5, "rgba(239,68,68,0.03)");
  grad.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
  // Rising ember particles
  for (let i = 0; i < 50; i++) {
    const seed = i * 67.3;
    const baseX = (seed * 11.3) % w;
    const speed = 20 + (seed % 40);
    const py = h - ((t * speed + seed * 5) % (h + 100));
    const px = baseX + Math.sin(t + i * 0.5) * 30;
    const life = Math.max(0, 1 - (h - py) / h);
    const size = 1 + life * 3;
    const alpha = life * 0.3;
    // Ember glow
    const grd = ctx.createRadialGradient(px, py, 0, px, py, size * 3);
    grd.addColorStop(0, `rgba(255,200,50,${alpha})`);
    grd.addColorStop(0.5, `rgba(249,115,22,${alpha * 0.5})`);
    grd.addColorStop(1, "rgba(239,68,68,0)");
    ctx.fillStyle = grd;
    ctx.fillRect(px - size * 3, py - size * 3, size * 6, size * 6);
    // Core
    ctx.beginPath();
    ctx.arc(px, py, size * 0.5, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,230,100,${alpha})`;
    ctx.fill();
  }
}

// ─── MATRIX: Binary code rain & digital decode ──────────────
// Meaning: Mastering the language of machines, seeing the code
function drawMatrix(ctx, w, h, t) {
  ctx.clearRect(0, 0, w, h);
  const chars = "01001101 ABCDEF 0xFF ={}>;</#%@$&";
  const colW = 18;
  const cols = Math.ceil(w / colW);
  // Multiple rain streams per column
  for (let c = 0; c < cols; c++) {
    const seed = c * 47.7;
    for (let stream = 0; stream < 2; stream++) {
      const sd = seed + stream * 500;
      const speed = 25 + (sd % 60);
      const colLen = 10 + (sd % 20);
      const headY = ((t * speed + sd * 10) % (h + colLen * 16));
      ctx.font = `${11 + (sd % 4)}px 'JetBrains Mono', monospace`;
      for (let j = 0; j < colLen; j++) {
        const cy = headY - j * 16;
        if (cy < -20 || cy > h + 20) continue;
        const fade = 1 - j / colLen;
        const charIdx = Math.floor(sd + j + t * 5) % chars.length;
        const ch = chars[charIdx];
        if (j === 0) {
          // Bright head glow
          ctx.shadowColor = "rgba(187,247,208,0.6)";
          ctx.shadowBlur = 12;
          ctx.fillStyle = `rgba(220,255,220,${0.7 * fade})`;
        } else if (j < 3) {
          ctx.shadowColor = "rgba(34,197,94,0.3)";
          ctx.shadowBlur = 6;
          ctx.fillStyle = `rgba(74,222,128,${0.35 * fade})`;
        } else {
          ctx.shadowBlur = 0;
          ctx.fillStyle = `rgba(34,197,94,${0.15 * fade})`;
        }
        ctx.fillText(ch, c * colW, cy);
      }
    }
  }
  ctx.shadowBlur = 0;
  // Horizontal scan lines
  for (let i = 0; i < 4; i++) {
    const sy = ((t * (15 + i * 8) + i * 300) % (h + 40)) - 20;
    ctx.fillStyle = `rgba(34,197,94,0.015)`;
    ctx.fillRect(0, sy, w, 2);
  }
}

// ─── ROYAL: Constellation galaxy ─────────────────────────────
// Meaning: Ambition reaching for the stars, boundless potential
function drawRoyal(ctx, w, h, t) {
  ctx.clearRect(0, 0, w, h);
  const stars = [];
  for (let i = 0; i < 80; i++) {
    const seed = i * 127.1;
    stars.push({
      x: (seed * 7.7) % w,
      y: (seed * 4.3) % h,
      size: 0.5 + (seed % 3),
      phase: seed,
    });
  }
  // Draw constellation lines
  for (let i = 0; i < stars.length; i++) {
    for (let j = i + 1; j < stars.length; j++) {
      const dx = stars[i].x - stars[j].x;
      const dy = stars[i].y - stars[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 150) {
        const alpha = (1 - dist / 150) * 0.06;
        ctx.beginPath();
        ctx.moveTo(stars[i].x, stars[i].y);
        ctx.lineTo(stars[j].x, stars[j].y);
        ctx.strokeStyle = `rgba(139,92,246,${alpha})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  }
  // Draw stars
  for (const star of stars) {
    const twinkle = Math.sin(t * 1.5 + star.phase) * 0.5 + 0.5;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.size * (0.5 + twinkle * 0.5), 0, Math.PI * 2);
    ctx.fillStyle = `rgba(236,72,153,${0.15 + twinkle * 0.25})`;
    ctx.fill();
    // Glow
    if (star.size > 1.5) {
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.size * 3, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(139,92,246,${twinkle * 0.04})`;
      ctx.fill();
    }
  }
  // Slow-rotating nebula
  const cx = w * 0.6, cy = h * 0.4;
  const nebR = 200;
  const nebGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, nebR);
  nebGrad.addColorStop(0, `rgba(139,92,246,${0.03 + Math.sin(t * 0.3) * 0.02})`);
  nebGrad.addColorStop(0.6, `rgba(236,72,153,0.02)`);
  nebGrad.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = nebGrad;
  ctx.fillRect(cx - nebR, cy - nebR, nebR * 2, nebR * 2);
}

// ─── ARCTIC: Frozen tundra with northern lights ─────────────
// Meaning: Clarity of mind, pristine precision, inner calm
function drawArctic(ctx, w, h, t) {
  ctx.clearRect(0, 0, w, h);
  // Aurora shimmer bands at top
  for (let band = 0; band < 3; band++) {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    for (let x = 0; x <= w; x += 4) {
      const wave = Math.sin(x * 0.004 + t * 0.3 + band * 1.5) * 40
        + Math.sin(x * 0.008 + t * 0.5 + band) * 20;
      const y = h * 0.08 + band * 30 + wave;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(w, 0);
    ctx.closePath();
    const colors = ["14,165,233", "99,102,241", "139,92,246"];
    const grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, `rgba(${colors[band]},0)`);
    grad.addColorStop(0.3, `rgba(${colors[band]},0.04)`);
    grad.addColorStop(0.7, `rgba(${colors[band]},0.05)`);
    grad.addColorStop(1, `rgba(${colors[band]},0)`);
    ctx.fillStyle = grad;
    ctx.fill();
  }
  // Frozen mountain range
  ctx.beginPath();
  ctx.moveTo(0, h);
  for (let x = 0; x <= w; x += 3) {
    const peak = Math.sin(x * 0.004) * h * 0.15 + Math.sin(x * 0.01) * h * 0.06;
    ctx.lineTo(x, h * 0.55 - Math.abs(peak));
  }
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fillStyle = "rgba(30,60,90,0.06)";
  ctx.fill();
  // Snow caps
  for (let x = 0; x <= w; x += 4) {
    const peak = Math.sin(x * 0.004) * h * 0.15 + Math.sin(x * 0.01) * h * 0.06;
    const y = h * 0.55 - Math.abs(peak);
    if (Math.abs(peak) > h * 0.08) {
      ctx.fillStyle = "rgba(200,225,255,0.04)";
      ctx.fillRect(x, y, 4, 6 + Math.abs(peak) * 0.1);
    }
  }
  // Frozen lake reflection
  const lakeY = h * 0.78;
  const lakeGrad = ctx.createLinearGradient(0, lakeY, 0, h);
  lakeGrad.addColorStop(0, "rgba(14,165,233,0.02)");
  lakeGrad.addColorStop(0.5, "rgba(99,102,241,0.04)");
  lakeGrad.addColorStop(1, "rgba(14,165,233,0.01)");
  ctx.fillStyle = lakeGrad;
  ctx.fillRect(w * 0.1, lakeY, w * 0.8, h - lakeY);
  // Lake ice cracks
  for (let i = 0; i < 8; i++) {
    const seed = i * 97.3;
    const lx = w * 0.15 + (seed * 3.7) % (w * 0.7);
    const ly = lakeY + (seed * 1.3) % (h * 0.15);
    ctx.beginPath();
    ctx.moveTo(lx, ly);
    ctx.lineTo(lx + 30 + Math.sin(seed) * 20, ly + Math.sin(seed * 2) * 15);
    ctx.strokeStyle = "rgba(200,225,255,0.03)";
    ctx.lineWidth = 0.5;
    ctx.stroke();
  }
  // Detailed snowflake fractals
  for (let i = 0; i < 10; i++) {
    const seed = i * 83.5;
    const cx = (seed * 9.1) % w;
    const cy = (seed * 5.7) % (h * 0.7);
    const size = 25 + (seed % 50);
    const rot = t * 0.06 + seed;
    const pulse = Math.sin(t * 0.4 + i) * 0.5 + 0.5;
    const alpha = 0.04 + pulse * 0.05;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    for (let b = 0; b < 6; b++) {
      const angle = (Math.PI * 2 / 6) * b;
      ctx.save();
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(size, 0);
      ctx.strokeStyle = `rgba(14,165,233,${alpha})`;
      ctx.lineWidth = 1;
      ctx.stroke();
      for (let sb = 1; sb <= 3; sb++) {
        const dist = size * sb / 4;
        const subLen = size * 0.3 * (1 - sb / 4);
        for (let dir = -1; dir <= 1; dir += 2) {
          ctx.beginPath();
          ctx.moveTo(dist, 0);
          ctx.lineTo(dist + subLen * 0.4, dir * subLen);
          ctx.strokeStyle = `rgba(99,102,241,${alpha * 0.6})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
      ctx.restore();
    }
    // Glowing center
    const cGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, size * 0.3);
    cGrad.addColorStop(0, `rgba(14,165,233,${alpha * 0.8})`);
    cGrad.addColorStop(1, "rgba(14,165,233,0)");
    ctx.fillStyle = cGrad;
    ctx.fillRect(-size * 0.3, -size * 0.3, size * 0.6, size * 0.6);
    ctx.restore();
  }
  // Ice pillar formations
  for (let i = 0; i < 5; i++) {
    const seed = i * 151.7;
    const px = w * 0.1 + (seed * 3.1) % (w * 0.8);
    const pillarH = 40 + (seed % 60);
    const pillarW = 3 + (seed % 5);
    const alpha = 0.02 + Math.sin(t * 0.3 + i) * 0.01;
    ctx.fillStyle = `rgba(14,165,233,${alpha})`;
    ctx.fillRect(px, h * 0.72 - pillarH, pillarW, pillarH);
    // Pillar glow
    const pg = ctx.createRadialGradient(px + pillarW / 2, h * 0.72 - pillarH, 0, px + pillarW / 2, h * 0.72 - pillarH, 15);
    pg.addColorStop(0, `rgba(99,102,241,${alpha})`);
    pg.addColorStop(1, "rgba(99,102,241,0)");
    ctx.fillStyle = pg;
    ctx.fillRect(px - 12, h * 0.72 - pillarH - 12, pillarW + 24, 24);
  }
  // Blizzard snowflakes
  for (let i = 0; i < 100; i++) {
    const seed = i * 37.7;
    const wind = Math.sin(t * 0.3 + i * 0.2) * 60 + t * 8;
    const px = ((seed * 11) + wind) % (w + 80) - 40;
    const speed = 5 + (seed % 20);
    const py = ((t * speed + seed * 20) % (h + 60)) - 30;
    const sz = 0.3 + (seed % 4);
    const alpha = 0.04 + Math.sin(t * 1.2 + i) * 0.03;
    ctx.beginPath();
    ctx.arc(px, py, sz, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(200,225,255,${alpha})`;
    ctx.fill();
    if (sz > 2.5) {
      ctx.beginPath();
      ctx.arc(px, py, sz * 3, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(14,165,233,${alpha * 0.1})`;
      ctx.fill();
    }
  }
  // Frost vignette edges
  const vL = ctx.createLinearGradient(0, 0, w * 0.15, 0);
  vL.addColorStop(0, "rgba(14,165,233,0.03)");
  vL.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = vL;
  ctx.fillRect(0, 0, w * 0.15, h);
  const vR = ctx.createLinearGradient(w, 0, w * 0.85, 0);
  vR.addColorStop(0, "rgba(99,102,241,0.03)");
  vR.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = vR;
  ctx.fillRect(w * 0.85, 0, w * 0.15, h);
}

// ─── SUNSET: Gradient sky with drifting clouds ───────────────
// Meaning: Transition, growth, beautiful endings & beginnings
function drawSunset(ctx, w, h, t) {
  ctx.clearRect(0, 0, w, h);
  // Horizon glow
  const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
  skyGrad.addColorStop(0, "rgba(225,29,72,0.01)");
  skyGrad.addColorStop(0.6, "rgba(245,158,11,0.04)");
  skyGrad.addColorStop(1, "rgba(225,29,72,0.02)");
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h);
  // Drifting cloud layers
  for (let c = 0; c < 5; c++) {
    const seed = c * 191.3;
    const baseX = ((t * (5 + c * 3) + seed * 10) % (w + 400)) - 200;
    const baseY = h * 0.15 + c * h * 0.12;
    const alpha = 0.02 + c * 0.005;
    // Cloud shape using overlapping circles
    for (let b = 0; b < 5; b++) {
      const bx = baseX + b * 40 - 80;
      const by = baseY + Math.sin(b * 1.2) * 15;
      const br = 30 + Math.sin(seed + b) * 15;
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(245,158,11,${alpha})`;
      ctx.fill();
    }
  }
  // Warm light rays
  for (let r = 0; r < 5; r++) {
    const angle = -0.4 + r * 0.2 + Math.sin(t * 0.1) * 0.05;
    const ox = w * 0.5;
    const oy = h * 0.9;
    ctx.save();
    ctx.translate(ox, oy);
    ctx.rotate(angle);
    const rayGrad = ctx.createLinearGradient(0, 0, 0, -h);
    rayGrad.addColorStop(0, "rgba(225,29,72,0.04)");
    rayGrad.addColorStop(1, "rgba(245,158,11,0)");
    ctx.fillStyle = rayGrad;
    ctx.fillRect(-15, -h, 30, h);
    ctx.restore();
  }
}

// ─── OBSIDIAN: Luxury noir with diamond facets ──────────────
// Meaning: Unshakeable focus, luxury in darkness, refined power
function drawObsidian(ctx, w, h, t) {
  ctx.clearRect(0, 0, w, h);
  // Subtle crosshair grid
  const gridSpacing = 100;
  for (let x = gridSpacing; x < w; x += gridSpacing) {
    const alpha = 0.015 + Math.sin(x * 0.01 + t * 0.2) * 0.005;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.strokeStyle = `rgba(161,161,170,${alpha})`;
    ctx.lineWidth = 0.3;
    ctx.stroke();
  }
  for (let y = gridSpacing; y < h; y += gridSpacing) {
    const alpha = 0.015 + Math.sin(y * 0.01 + t * 0.15) * 0.005;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.strokeStyle = `rgba(161,161,170,${alpha})`;
    ctx.lineWidth = 0.3;
    ctx.stroke();
  }
  // Diamond facets
  for (let i = 0; i < 12; i++) {
    const seed = i * 173.1;
    const cx = (seed * 7.3) % w;
    const cy = (seed * 4.9) % h;
    const size = 20 + (seed % 40);
    const rot = t * 0.08 * (i % 2 === 0 ? 1 : -1) + seed;
    const pulse = Math.sin(t * 0.3 + seed) * 0.5 + 0.5;
    const alpha = 0.02 + pulse * 0.03;
    ctx.save();
    ctx.translate(cx, cy + Math.sin(t * 0.2 + seed) * 8);
    ctx.rotate(rot);
    // Diamond shape (4 sides)
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.lineTo(size * 0.6, 0);
    ctx.lineTo(0, size);
    ctx.lineTo(-size * 0.6, 0);
    ctx.closePath();
    ctx.strokeStyle = `rgba(244,244,245,${alpha})`;
    ctx.lineWidth = 0.8;
    ctx.stroke();
    // Inner cross
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.lineTo(0, size);
    ctx.moveTo(-size * 0.6, 0);
    ctx.lineTo(size * 0.6, 0);
    ctx.strokeStyle = `rgba(161,161,170,${alpha * 0.4})`;
    ctx.lineWidth = 0.3;
    ctx.stroke();
    // Center glow
    if (pulse > 0.6) {
      const dg = ctx.createRadialGradient(0, 0, 0, 0, 0, size * 0.4);
      dg.addColorStop(0, `rgba(244,244,245,${pulse * 0.04})`);
      dg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = dg;
      ctx.fillRect(-size * 0.4, -size * 0.4, size * 0.8, size * 0.8);
    }
    ctx.restore();
  }
  // Golden ratio spiral
  ctx.save();
  ctx.translate(w * 0.6, h * 0.45);
  ctx.rotate(t * 0.03);
  ctx.beginPath();
  let radius = 5;
  for (let a = 0; a < Math.PI * 6; a += 0.05) {
    const x = Math.cos(a) * radius;
    const y = Math.sin(a) * radius;
    a === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    radius += 0.4;
  }
  ctx.strokeStyle = `rgba(161,161,170,${0.02 + Math.sin(t * 0.2) * 0.01})`;
  ctx.lineWidth = 0.5;
  ctx.stroke();
  ctx.restore();
  // Floating monochrome orbs
  for (let i = 0; i < 15; i++) {
    const seed = i * 89.7;
    const ox = (seed * 8.3) % w;
    const oy = (seed * 5.1) % h;
    const pulse = Math.sin(t * 0.5 + seed) * 0.5 + 0.5;
    const sz = 3 + pulse * 5;
    const orbGrad = ctx.createRadialGradient(ox, oy + Math.sin(t * 0.3 + i) * 12, 0, ox, oy + Math.sin(t * 0.3 + i) * 12, sz * 3);
    orbGrad.addColorStop(0, `rgba(244,244,245,${0.03 + pulse * 0.04})`);
    orbGrad.addColorStop(0.5, `rgba(161,161,170,${pulse * 0.02})`);
    orbGrad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = orbGrad;
    ctx.fillRect(ox - sz * 3, oy + Math.sin(t * 0.3 + i) * 12 - sz * 3, sz * 6, sz * 6);
    // Solid core
    ctx.beginPath();
    ctx.arc(ox, oy + Math.sin(t * 0.3 + i) * 12, sz * 0.4, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(244,244,245,${0.04 + pulse * 0.06})`;
    ctx.fill();
  }
  // Horizontal light streaks
  for (let i = 0; i < 4; i++) {
    const seed = i * 237.1;
    const sy = (seed * 2.7) % h;
    const sx = ((t * (8 + i * 5) + seed * 10) % (w + 300)) - 150;
    const streakW = 80 + (seed % 120);
    const grad = ctx.createLinearGradient(sx, sy, sx + streakW, sy);
    grad.addColorStop(0, "rgba(244,244,245,0)");
    grad.addColorStop(0.5, `rgba(244,244,245,${0.02 + Math.sin(t + i) * 0.01})`);
    grad.addColorStop(1, "rgba(244,244,245,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(sx, sy - 0.5, streakW, 1);
  }
  // Fine particle dust
  for (let i = 0; i < 40; i++) {
    const seed = i * 53.3;
    const px = (seed * 11.7 + t * 2) % w;
    const py = (seed * 6.3) % h;
    const alpha = 0.02 + Math.sin(t * 0.8 + seed) * 0.015;
    ctx.beginPath();
    ctx.arc(px, py + Math.sin(t * 0.4 + i) * 8, 0.5 + (seed % 1.5), 0, Math.PI * 2);
    ctx.fillStyle = `rgba(161,161,170,${alpha})`;
    ctx.fill();
  }
}

// ─── SAKURA: Cherry blossom storm & moonlit branches ────────
// Meaning: Beauty in impermanence, grace of new beginnings
function drawSakura(ctx, w, h, t) {
  ctx.clearRect(0, 0, w, h);
  // Multiple bloom glows
  const glows = [[0.25, 0.2], [0.7, 0.15], [0.5, 0.7], [0.15, 0.6]];
  for (const [gx, gy] of glows) {
    const r = 250 + Math.sin(t * 0.3 + gx * 10) * 50;
    const cg = ctx.createRadialGradient(w * gx, h * gy, 0, w * gx, h * gy, r);
    cg.addColorStop(0, "rgba(219,39,119,0.04)");
    cg.addColorStop(0.5, "rgba(147,51,234,0.02)");
    cg.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = cg;
    ctx.fillRect(0, 0, w, h);
  }
  // Tree branch silhouettes
  ctx.strokeStyle = "rgba(147,51,234,0.04)";
  ctx.lineWidth = 2;
  for (let b = 0; b < 3; b++) {
    const bx = w * (0.1 + b * 0.35);
    const by = -20;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    let cx2 = bx, cy2 = by;
    for (let seg = 0; seg < 8; seg++) {
      cx2 += 30 + Math.sin(b + seg) * 20;
      cy2 += 15 + Math.cos(b * 2 + seg) * 10;
      ctx.lineTo(cx2, cy2);
    }
    ctx.stroke();
  }
  // Dense falling petals (60+)
  for (let i = 0; i < 60; i++) {
    const seed = i * 61.8;
    const speed = 8 + (seed % 18);
    const windDrift = Math.sin(t * 0.3 + i * 0.2) * 80;
    const px = ((seed * 9.7) + windDrift + t * 5) % (w + 100) - 50;
    const py = ((t * speed + seed * 15) % (h + 100)) - 50;
    const rot = t * (0.3 + (seed % 0.8)) + seed;
    const size = 3 + (seed % 8);
    const alpha = 0.06 + Math.sin(t * 0.8 + i * 0.5) * 0.04;
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(rot);
    // Petal with glow
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(size * 1.2, -size * 0.6, 0, -size * 1.8);
    ctx.quadraticCurveTo(-size * 1.2, -size * 0.6, 0, 0);
    const colors = [
      `rgba(219,39,119,${alpha})`,
      `rgba(244,114,182,${alpha * 1.2})`,
      `rgba(147,51,234,${alpha * 0.7})`,
    ];
    ctx.fillStyle = colors[i % 3];
    ctx.fill();
    // Petal glow
    if (size > 5) {
      ctx.shadowColor = "rgba(219,39,119,0.3)";
      ctx.shadowBlur = 8;
      ctx.fill();
      ctx.shadowBlur = 0;
    }
    ctx.restore();
  }
  // Sparkle particles
  for (let i = 0; i < 40; i++) {
    const seed = i * 43.1;
    const fx = (seed * 13.3 + Math.sin(t * 0.2 + i) * 30) % w;
    const fy = (seed * 7.9) % h;
    const pulse = Math.sin(t * 1.5 + seed) * 0.5 + 0.5;
    const sz = 0.5 + pulse * 2;
    ctx.beginPath();
    ctx.arc(fx, fy + Math.sin(t * 0.4 + i) * 20, sz, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,182,225,${0.05 + pulse * 0.1})`;
    ctx.fill();
    if (pulse > 0.7) {
      ctx.beginPath();
      ctx.arc(fx, fy + Math.sin(t * 0.4 + i) * 20, sz * 4, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(219,39,119,${pulse * 0.03})`;
      ctx.fill();
    }
  }
}

// ─── FOREST: Living ecosystem sanctuary ─────────────────────
// Meaning: Growth, life force, harmony with nature
function drawForest(ctx, w, h, t) {
  ctx.clearRect(0, 0, w, h);
  // Canopy light filtering
  const cg = ctx.createRadialGradient(w * 0.4, h * 0.1, 0, w * 0.4, h * 0.1, w * 0.5);
  cg.addColorStop(0, "rgba(129,199,132,0.04)");
  cg.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = cg;
  ctx.fillRect(0, 0, w, h);
  // Layered tree silhouettes (back to front)
  for (let layer = 0; layer < 4; layer++) {
    const alpha = 0.02 + layer * 0.015;
    const treeH = h * (0.25 + layer * 0.08);
    const baseY = h - treeH;
    const sway = Math.sin(t * 0.3 + layer) * (4 - layer);
    ctx.fillStyle = `rgba(27,${60 + layer * 15},20,${alpha})`;
    // Draw tree shapes across width
    for (let x = -30; x < w + 30; x += 50 + layer * 20) {
      const seed = x * 3.7 + layer * 100;
      const trH = treeH * (0.5 + (seed % 50) / 100);
      const trW = 20 + (seed % 25);
      const tx = x + sway;
      // Trunk
      ctx.fillRect(tx - 2, h - trH * 0.4, 4, trH * 0.4);
      // Canopy (triangle)
      ctx.beginPath();
      ctx.moveTo(tx - trW, h - trH * 0.35);
      ctx.lineTo(tx, h - trH);
      ctx.lineTo(tx + trW, h - trH * 0.35);
      ctx.closePath();
      ctx.fill();
    }
  }
  // Ground foliage / grass
  for (let x = 0; x < w; x += 8) {
    const gh = 10 + Math.sin(x * 0.1) * 6;
    const sway = Math.sin(t * 1.5 + x * 0.05) * 3;
    ctx.beginPath();
    ctx.moveTo(x, h);
    ctx.quadraticCurveTo(x + sway, h - gh, x + 4, h);
    ctx.fillStyle = `rgba(76,175,80,${0.03 + Math.sin(x * 0.07) * 0.01})`;
    ctx.fill();
  }
  // Fireflies
  for (let i = 0; i < 35; i++) {
    const seed = i * 97.3;
    const fx = (seed * 7.1 + Math.sin(t * 0.5 + i) * 40) % w;
    const fy = h * 0.3 + (seed * 3.3) % (h * 0.6);
    const pulse = Math.sin(t * 2 + seed) * 0.5 + 0.5;
    const sz = 1 + pulse * 2.5;
    ctx.beginPath();
    ctx.arc(fx, fy + Math.sin(t * 0.7 + i) * 15, sz, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,235,59,${0.05 + pulse * 0.2})`;
    ctx.fill();
    if (pulse > 0.6) {
      ctx.beginPath();
      ctx.arc(fx, fy + Math.sin(t * 0.7 + i) * 15, sz * 4, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,235,59,${pulse * 0.03})`;
      ctx.fill();
    }
  }
  // Flying birds (V shapes)
  for (let i = 0; i < 6; i++) {
    const seed = i * 211.7;
    const bx = ((t * (10 + i * 5) + seed * 5) % (w + 200)) - 100;
    const by = h * 0.1 + (seed % 150) + Math.sin(t * 0.8 + i) * 20;
    const wingA = Math.sin(t * 4 + i * 2) * 0.3;
    const sz = 6 + (seed % 6);
    ctx.strokeStyle = `rgba(60,60,40,${0.08 + Math.sin(t + i) * 0.03})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(bx - sz, by + Math.sin(wingA) * sz * 0.5);
    ctx.lineTo(bx, by);
    ctx.lineTo(bx + sz, by + Math.sin(wingA) * sz * 0.5);
    ctx.stroke();
  }
  // Buzzing bees (tiny with trail)
  for (let i = 0; i < 8; i++) {
    const seed = i * 151.3;
    const bx = (seed * 5.1 + Math.sin(t * 2 + i * 3) * 50 + t * 15) % w;
    const by = h * 0.2 + (seed % (h * 0.5)) + Math.sin(t * 3 + i * 2) * 20;
    // Body
    ctx.beginPath();
    ctx.arc(bx, by, 2, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,200,0,0.15)";
    ctx.fill();
    // Wings
    ctx.beginPath();
    ctx.ellipse(bx - 2, by - 2, 3, 1.5, Math.sin(t * 8 + i) * 0.5, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,255,255,0.06)";
    ctx.fill();
  }
  // Butterflies
  for (let i = 0; i < 5; i++) {
    const seed = i * 83.9;
    const bx = (seed * 8.3 + Math.sin(t * 0.7 + i) * 80) % w;
    const by = h * 0.15 + (seed % (h * 0.5)) + Math.sin(t * 0.5 + i * 1.5) * 30;
    const wingFlap = Math.abs(Math.sin(t * 3 + i * 2));
    const sz = 5 + (seed % 4);
    ctx.save();
    ctx.translate(bx, by);
    // Left wing
    ctx.beginPath();
    ctx.ellipse(-sz * 0.5, 0, sz * wingFlap, sz * 0.7, -0.3, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(76,175,80,${0.06 + wingFlap * 0.04})`;
    ctx.fill();
    // Right wing
    ctx.beginPath();
    ctx.ellipse(sz * 0.5, 0, sz * wingFlap, sz * 0.7, 0.3, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(129,199,132,${0.06 + wingFlap * 0.04})`;
    ctx.fill();
    ctx.restore();
  }
  // Falling leaves
  for (let i = 0; i < 15; i++) {
    const seed = i * 73.1;
    const lx = ((seed * 9.7) + Math.sin(t * 0.4 + i) * 50 + t * 3) % w;
    const ly = ((t * (5 + seed % 10) + seed * 12) % (h + 40)) - 20;
    const rot = t * (0.3 + (seed % 0.5)) + seed;
    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(rot);
    ctx.beginPath();
    ctx.ellipse(0, 0, 4 + (seed % 3), 2, 0, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(139,195,74,${0.06 + Math.sin(t + i) * 0.03})`;
    ctx.fill();
    ctx.restore();
  }
}

// ─── MOUNTAIN: Alpine terrain adventure ─────────────────────
// Meaning: Conquering peaks, resilience, adventurous spirit
function drawMountain(ctx, w, h, t) {
  ctx.clearRect(0, 0, w, h);
  // Sky gradient with stars
  const sky = ctx.createLinearGradient(0, 0, 0, h * 0.5);
  sky.addColorStop(0, "rgba(91,143,185,0.03)");
  sky.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h * 0.5);
  // Stars
  for (let i = 0; i < 50; i++) {
    const seed = i * 127.7;
    const sx = (seed * 11.3) % w;
    const sy = (seed * 4.1) % (h * 0.35);
    const twinkle = Math.sin(t * 1.5 + seed) * 0.5 + 0.5;
    ctx.beginPath();
    ctx.arc(sx, sy, 0.5 + twinkle * 1, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(200,215,230,${0.08 + twinkle * 0.15})`;
    ctx.fill();
  }
  // Mountain range layers (back to front)
  const ranges = [
    { baseY: 0.35, color: [40, 55, 75], alpha: 0.06, jagged: 0.15 },
    { baseY: 0.42, color: [50, 65, 85], alpha: 0.08, jagged: 0.2 },
    { baseY: 0.5, color: [35, 50, 70], alpha: 0.1, jagged: 0.25 },
    { baseY: 0.6, color: [25, 40, 55], alpha: 0.12, jagged: 0.18 },
  ];
  for (let r = 0; r < ranges.length; r++) {
    const rng = ranges[r];
    const [cr, cg2, cb] = rng.color;
    ctx.beginPath();
    ctx.moveTo(0, h);
    for (let x = 0; x <= w; x += 3) {
      const peak1 = Math.sin(x * 0.003 + r * 2) * h * rng.jagged;
      const peak2 = Math.sin(x * 0.008 + r * 5) * h * rng.jagged * 0.4;
      const peak3 = Math.sin(x * 0.015 + r * 3) * h * 0.03;
      const y = h * rng.baseY - Math.abs(peak1) - Math.abs(peak2) + peak3;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fillStyle = `rgba(${cr},${cg2},${cb},${rng.alpha})`;
    ctx.fill();
  }
  // Snow caps on front mountains
  ctx.beginPath();
  for (let x = 0; x <= w; x += 3) {
    const peak1 = Math.sin(x * 0.003 + 4) * h * 0.25;
    const peak2 = Math.sin(x * 0.008 + 10) * h * 0.1;
    const y = h * 0.5 - Math.abs(peak1) - Math.abs(peak2);
    const snowLine = y + h * 0.04;
    if (y < snowLine - 10) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 3, y + 1);
      ctx.lineTo(x + 3, y + 8);
      ctx.lineTo(x, y + 8);
      ctx.closePath();
      ctx.fillStyle = "rgba(200,215,230,0.04)";
      ctx.fill();
    }
  }
  // Drifting clouds
  for (let i = 0; i < 4; i++) {
    const seed = i * 311.7;
    const cx = ((t * (3 + i * 2) + seed * 8) % (w + 400)) - 200;
    const cy = h * 0.12 + i * h * 0.08;
    const alpha = 0.02 + i * 0.005;
    for (let b = 0; b < 6; b++) {
      const bx = cx + b * 35 - 90;
      const by = cy + Math.sin(b * 1.5) * 10;
      const br = 25 + Math.sin(seed + b) * 12;
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(150,170,200,${alpha})`;
      ctx.fill();
    }
  }
  // Eagles soaring
  for (let i = 0; i < 3; i++) {
    const seed = i * 177.3;
    const ex = ((t * (8 + i * 4) + seed * 10) % (w + 300)) - 150;
    const ey = h * 0.15 + (seed % 100) + Math.sin(t * 0.3 + i) * 30;
    const wingSpan = 12 + (seed % 8);
    const glide = Math.sin(t * 0.8 + i * 2) * 0.2;
    ctx.strokeStyle = `rgba(60,70,85,${0.08 + Math.sin(t * 0.5 + i) * 0.03})`;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(ex - wingSpan, ey + Math.sin(glide) * wingSpan * 0.3);
    ctx.quadraticCurveTo(ex - wingSpan * 0.3, ey - 3, ex, ey);
    ctx.quadraticCurveTo(ex + wingSpan * 0.3, ey - 3, ex + wingSpan, ey + Math.sin(glide) * wingSpan * 0.3);
    ctx.stroke();
  }
  // Floating trail dust / wind particles
  for (let i = 0; i < 25; i++) {
    const seed = i * 67.9;
    const px = ((seed * 9.3 + t * 12) % (w + 40)) - 20;
    const py = h * 0.5 + (seed * 2.7) % (h * 0.4);
    const alpha = 0.03 + Math.sin(t * 0.8 + i) * 0.02;
    ctx.beginPath();
    ctx.arc(px, py + Math.sin(t * 0.5 + i) * 10, 1 + (seed % 2), 0, Math.PI * 2);
    ctx.fillStyle = `rgba(184,115,51,${alpha})`;
    ctx.fill();
  }
  // Campfire glow at bottom
  const fireX = w * 0.2;
  const fireY = h * 0.92;
  const fireGlow = ctx.createRadialGradient(fireX, fireY, 0, fireX, fireY, 80);
  fireGlow.addColorStop(0, `rgba(255,150,50,${0.04 + Math.sin(t * 3) * 0.02})`);
  fireGlow.addColorStop(0.5, "rgba(184,115,51,0.02)");
  fireGlow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = fireGlow;
  ctx.fillRect(fireX - 80, fireY - 80, 160, 160);
}

// ═══════════════════════════════════════════════════════════════
const drawFunctions = {
  cyberpunk: drawCyberpunk,
  midnight: drawMidnight,
  aurora: drawAurora,
  ember: drawEmber,
  matrix: drawMatrix,
  royal: drawRoyal,
  arctic: drawArctic,
  sunset: drawSunset,
  obsidian: drawObsidian,
  sakura: drawSakura,
  forest: drawForest,
  mountain: drawMountain,
};

export default function Background() {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const { currentTheme } = useTheme();

  const animate = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.width / dpr;
    const h = canvas.height / dpr;
    const t = performance.now() / 1000;

    ctx.save();
    ctx.scale(dpr, dpr);
    const drawFn = drawFunctions[currentTheme] || drawCyberpunk;
    drawFn(ctx, w, h, t);
    ctx.restore();

    animRef.current = requestAnimationFrame(animate);
  }, [currentTheme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
    };

    resize();
    window.addEventListener("resize", resize);
    animRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animRef.current);
    };
  }, [animate]);

  return <canvas ref={canvasRef} className={styles.backgroundCanvas} />;
}
