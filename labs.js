/* ============================================================
   Apex12 Interactive Visual Labs (All 4 Subjects!)
   Zero-dependency HTML5 Canvas & DOM simulations
   ============================================================ */

window.ChapterLabs = (function () {
  function colors() {
    const light = document.documentElement.classList.contains('light');
    const s = getComputedStyle(document.documentElement);
    const v = (k, fb) => (s.getPropertyValue(k) || '').trim() || fb;
    return {
      light,
      bg: v('--bg-elev', light ? '#fff' : '#11182c'),
      card: v('--card', light ? '#fff' : '#151e35'),
      border: v('--border', light ? '#d9e1f0' : '#253252'),
      fg: v('--fg', light ? '#0f172a' : '#eef2ff'),
      muted: v('--fg-muted', light ? '#475569' : '#9aa7c7'),
      phys: v('--phys', '#60a5fa'),
      chem: v('--chem', '#34d399'),
      math: v('--math', '#a78bfa'),
      bio: v('--bio', '#fbbf24'),
      danger: v('--danger', '#ef4444'),
      success: v('--success', '#22c55e'),
      grid: light ? 'rgba(15,23,42,0.08)' : 'rgba(238,242,255,0.08)',
    };
  }

  function fit(canvas) {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(20, Math.round(r.width));
    const h = Math.max(20, Math.round(r.height));
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h };
  }

  function arrow(ctx, x1, y1, x2, y2, color, lw = 2.2, head = 8) {
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
    if (len < 3) return;
    const ux = dx / len, uy = dy / len;
    ctx.save();
    ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - ux * head * 0.6, y2 - uy * head * 0.6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - ux * head - uy * head * 0.45, y2 - uy * head + ux * head * 0.45);
    ctx.lineTo(x2 - ux * head + uy * head * 0.45, y2 - uy * head - ux * head * 0.45);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  // Cleanup registry when switching chapters
  let cleanups = [];
  function clear() {
    cleanups.forEach(fn => { try { fn(); } catch {} });
    cleanups = [];
  }
  function onTheme(fn) {
    window.addEventListener('apex-theme', fn);
    cleanups.push(() => window.removeEventListener('apex-theme', fn));
  }

  function mount(labId, container) {
    clear();
    if (!labId || !container) return;
    const fn = LABS[labId];
    if (fn) fn(container);
  }

  const LABS = {
    // --------------------------------------------------------
    // PHYSICS CH 4: Full embedded 6-module Moving Charges Lab
    // --------------------------------------------------------
    'phys-mcm-embed'(el) {
      const theme = document.documentElement.classList.contains('light') ? 'light' : 'dark';
      el.innerHTML = `
        <div class="lab-shell">
          <div class="lab-header">
            <div>
              <strong style="font-size:14px;">Interactive Lab: Moving Charges &amp; Magnetism (6 Modules)</strong>
              <div class="text-xs text-muted">Lorentz Force · Biot–Savart · Ampère’s Law · Parallel Wires · Galvanometer · Right-Hand Rule</div>
            </div>
            <a href="assets/moving-charges-lab.html" target="_blank" class="btn btn-secondary btn-sm">Open Fullscreen ↗</a>
          </div>
          <div style="padding:10px;">
            <iframe id="mcm-iframe" class="embedded-lab-frame" src="assets/moving-charges-lab.html?theme=${theme}" title="Moving Charges and Magnetism Interactive Lab"></iframe>
          </div>
        </div>`;
      onTheme(() => {
        const frame = document.getElementById('mcm-iframe');
        if (frame && frame.contentWindow) {
          const t = document.documentElement.classList.contains('light') ? 'light' : 'dark';
          frame.contentWindow.postMessage({ type: 'apex-theme', theme: t }, '*');
        }
      });
    },

    // --------------------------------------------------------
    // PHYSICS CH 1: Electric Field & Dipole Visualizer
    // --------------------------------------------------------
    'phys-efield'(el) {
      el.innerHTML = `
        <div class="lab-shell">
          <div class="lab-header">
            <strong>Interactive Lab: Electric Field &amp; Dipole Vector Map</strong>
            <div class="flex gap-2">
              <button class="btn btn-secondary btn-sm" id="ef-mode">Mode: Dipole (+q, −q)</button>
            </div>
          </div>
          <div class="lab-body">
            <div class="lab-canvas-wrap"><canvas id="ef-canvas"></canvas></div>
            <div class="lab-controls">
              <div class="lab-control-row">
                <label><span>Charge Separation (2a)</span><span class="mono" id="ef-sep-v">120 px</span></label>
                <input type="range" id="ef-sep" min="60" max="200" value="120" />
              </div>
              <div class="lab-control-row">
                <label><span>Charge Magnitude (|q|)</span><span class="mono" id="ef-q-v">2.0 μC</span></label>
                <input type="range" id="ef-q" min="0.5" max="4.0" step="0.1" value="2.0" />
              </div>
              <div class="lab-readout-grid">
                <div class="lab-stat"><div class="k">Dipole Moment (p)</div><div class="v" id="ef-p">—</div></div>
                <div class="lab-stat"><div class="k">E Direction at Center</div><div class="v" id="ef-dir">—</div></div>
              </div>
              <p class="text-xs text-muted" style="margin:0;">Move your cursor across the canvas to inspect the net electric field vector at any point!</p>
            </div>
          </div>
        </div>`;
      let dipole = true, sep = 120, qMag = 2.0, mouse = null;
      const cv = document.getElementById('ef-canvas');
      function draw() {
        const { ctx, w, h } = fit(cv);
        const c = colors();
        ctx.clearRect(0, 0, w, h);
        const cx = w / 2, cy = h / 2;
        const charges = [
          { x: cx - sep / 2, y: cy, q: +qMag },
          { x: cx + sep / 2, y: cy, q: dipole ? -qMag : +qMag }
        ];
        // Field grid
        for (let x = 22; x < w; x += 30) {
          for (let y = 22; y < h; y += 30) {
            let ex = 0, ey = 0, skip = false;
            charges.forEach(ch => {
              const dx = x - ch.x, dy = y - ch.y, r2 = dx * dx + dy * dy;
              if (r2 < 520) skip = true;
              const r = Math.sqrt(r2) || 1;
              ex += (ch.q * dx) / (r2 * r);
              ey += (ch.q * dy) / (r2 * r);
            });
            if (skip) continue;
            const m = Math.hypot(ex, ey) || 1;
            const len = Math.min(18, 6 + Math.log1p(m * 18000) * 3);
            ctx.globalAlpha = Math.min(0.85, 0.25 + m * 2500);
            arrow(ctx, x - (ex/m)*len*0.4, y - (ey/m)*len*0.4, x + (ex/m)*len*0.6, y + (ey/m)*len*0.6, c.phys, 1.5, 5);
          }
        }
        ctx.globalAlpha = 1;
        // Hover probe
        if (mouse) {
          let ex = 0, ey = 0;
          charges.forEach(ch => {
            const dx = mouse.x - ch.x, dy = mouse.y - ch.y, r2 = Math.max(400, dx * dx + dy * dy);
            const r = Math.sqrt(r2);
            ex += (ch.q * dx) / (r2 * r); ey += (ch.q * dy) / (r2 * r);
          });
          const m = Math.hypot(ex, ey) || 1;
          arrow(ctx, mouse.x, mouse.y, mouse.x + (ex/m)*34, mouse.y + (ey/m)*34, c.danger, 2.8, 9);
        }
        charges.forEach(ch => {
          ctx.beginPath(); ctx.arc(ch.x, ch.y, 13, 0, Math.PI * 2);
          ctx.fillStyle = ch.q > 0 ? c.danger : c.phys; ctx.fill();
          ctx.strokeStyle = c.bg; ctx.lineWidth = 2; ctx.stroke();
          ctx.fillStyle = '#fff'; ctx.font = 'bold 14px ui-sans-serif, sans-serif';
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(ch.q > 0 ? '+' : '−', ch.x, ch.y + 0.5);
        });
        document.getElementById('ef-sep-v').textContent = sep + ' px';
        document.getElementById('ef-q-v').textContent = qMag.toFixed(1) + ' μC';
        document.getElementById('ef-p').textContent = dipole ? (qMag * sep * 0.01).toFixed(2) + ' μC·m' : '0 (like)';
        document.getElementById('ef-dir').textContent = dipole ? '→ (+ to −)' : 'Zero (cancel)';
      }
      cv.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); mouse = { x: e.clientX - r.left, y: e.clientY - r.top }; draw(); });
      cv.addEventListener('pointerleave', () => { mouse = null; draw(); });
      document.getElementById('ef-mode').addEventListener('click', e => {
        dipole = !dipole;
        e.target.textContent = dipole ? 'Mode: Dipole (+q, −q)' : 'Mode: Like (+q, +q)';
        draw();
      });
      document.getElementById('ef-sep').addEventListener('input', e => { sep = +e.target.value; draw(); });
      document.getElementById('ef-q').addEventListener('input', e => { qMag = +e.target.value; draw(); });
      onTheme(draw); draw();
    },

    // --------------------------------------------------------
    // PHYSICS CH 3: Series vs Parallel Circuit Builder
    // --------------------------------------------------------
    'phys-circuit'(el) {
      el.innerHTML = `
        <div class="lab-shell">
          <div class="lab-header">
            <strong>Interactive Lab: Ohm’s Law &amp; Resistor Combinations</strong>
            <button class="btn btn-secondary btn-sm" id="cc-mode">Config: Series</button>
          </div>
          <div class="lab-body">
            <div class="lab-canvas-wrap"><canvas id="cc-canvas"></canvas></div>
            <div class="lab-controls">
              <div class="lab-control-row"><label><span>Voltage (V)</span><span class="mono" id="cc-v-lbl">12 V</span></label><input type="range" id="cc-v" min="2" max="24" value="12" /></div>
              <div class="lab-control-row"><label><span>Resistor R₁</span><span class="mono" id="cc-r1-lbl">4 Ω</span></label><input type="range" id="cc-r1" min="1" max="12" value="4" /></div>
              <div class="lab-control-row"><label><span>Resistor R₂</span><span class="mono" id="cc-r2-lbl">6 Ω</span></label><input type="range" id="cc-r2" min="1" max="12" value="6" /></div>
              <div class="lab-readout-grid">
                <div class="lab-stat"><div class="k">R_eq</div><div class="v" id="cc-req">—</div></div>
                <div class="lab-stat"><div class="k">Total Current (I)</div><div class="v" id="cc-i">—</div></div>
                <div class="lab-stat"><div class="k">Power (P = VI)</div><div class="v" id="cc-p">—</div></div>
                <div class="lab-stat"><div class="k">Brighter Bulb</div><div class="v" id="cc-bright">—</div></div>
              </div>
            </div>
          </div>
        </div>`;
      let series = true, V = 12, R1 = 4, R2 = 6, phase = 0, alive = true;
      cleanups.push(() => { alive = false; });
      const cv = document.getElementById('cc-canvas');
      function updateStats() {
        const Req = series ? R1 + R2 : (R1 * R2) / (R1 + R2);
        const I = V / Req;
        const P1 = series ? I * I * R1 : (V * V) / R1;
        const P2 = series ? I * I * R2 : (V * V) / R2;
        document.getElementById('cc-v-lbl').textContent = V + ' V';
        document.getElementById('cc-r1-lbl').textContent = R1 + ' Ω';
        document.getElementById('cc-r2-lbl').textContent = R2 + ' Ω';
        document.getElementById('cc-req').textContent = Req.toFixed(2) + ' Ω';
        document.getElementById('cc-i').textContent = I.toFixed(2) + ' A';
        document.getElementById('cc-p').textContent = (V * I).toFixed(1) + ' W';
        document.getElementById('cc-bright').textContent = P1 === P2 ? 'Equal' : (P1 > P2 ? 'R₁' : 'R₂');
        return I;
      }
      function draw() {
        if (!alive) return;
        const I = updateStats();
        const { ctx, w, h } = fit(cv);
        const c = colors();
        ctx.clearRect(0, 0, w, h);
        const padX = 56, topY = 58, botY = h - 52;
        ctx.strokeStyle = c.phys; ctx.lineWidth = 3;
        if (series) {
          ctx.strokeRect(padX, topY, w - 2 * padX, botY - topY);
          // Resistor boxes on top
          const drawR = (x, label, val) => {
            ctx.fillStyle = c.card; ctx.fillRect(x - 30, topY - 14, 60, 28);
            ctx.strokeStyle = c.chem; ctx.lineWidth = 2; ctx.strokeRect(x - 30, topY - 14, 60, 28);
            ctx.fillStyle = c.fg; ctx.font = 'bold 12px ui-monospace, monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText(`${label}:${val}Ω`, x, topY);
          };
          drawR(w * 0.36, 'R₁', R1); drawR(w * 0.64, 'R₂', R2);
        } else {
          ctx.strokeRect(padX, topY, w - 2 * padX, botY - topY);
          const midY = (topY + botY) / 2;
          ctx.beginPath(); ctx.moveTo(padX, midY); ctx.lineTo(w - padX, midY); ctx.stroke();
          const drawR = (y, label, val) => {
            ctx.fillStyle = c.card; ctx.fillRect(w/2 - 34, y - 14, 68, 28);
            ctx.strokeStyle = c.chem; ctx.lineWidth = 2; ctx.strokeRect(w/2 - 34, y - 14, 68, 28);
            ctx.fillStyle = c.fg; ctx.font = 'bold 12px ui-monospace, monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText(`${label}:${val}Ω`, w/2, y);
          };
          drawR(topY, 'R₁', R1); drawR(midY, 'R₂', R2);
        }
        // Battery on bottom
        ctx.fillStyle = c.bg; ctx.fillRect(w/2 - 18, botY - 14, 36, 28);
        ctx.strokeStyle = c.bio; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(w/2 - 6, botY - 16); ctx.lineTo(w/2 - 6, botY + 16); ctx.stroke();
        ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(w/2 + 6, botY - 8); ctx.lineTo(w/2 + 6, botY + 8); ctx.stroke();
        ctx.fillStyle = c.bio; ctx.font = 'bold 12px ui-monospace, monospace'; ctx.textAlign = 'center';
        ctx.fillText(V + ' V', w/2, botY + 30);
        // Animated charge dots on loop
        phase = (phase + 0.008 * Math.min(8, I)) % 1;
        const perim = 2 * ((w - 2 * padX) + (botY - topY));
        for (let k = 0; k < 10; k++) {
          let d = ((k / 10 + phase) % 1) * perim;
          const rw = w - 2 * padX, rh = botY - topY;
          let qx, qy;
          if (d < rw) { qx = padX + d; qy = topY; }
          else if (d < rw + rh) { qx = padX + rw; qy = topY + (d - rw); }
          else if (d < 2 * rw + rh) { qx = padX + rw - (d - rw - rh); qy = botY; }
          else { qx = padX; qy = botY - (d - 2 * rw - rh); }
          ctx.beginPath(); ctx.arc(qx, qy, 3.6, 0, Math.PI * 2); ctx.fillStyle = c.bio; ctx.fill();
        }
        requestAnimationFrame(draw);
      }
      document.getElementById('cc-mode').addEventListener('click', e => {
        series = !series; e.target.textContent = series ? 'Config: Series' : 'Config: Parallel';
      });
      [['cc-v', v => V = v], ['cc-r1', v => R1 = v], ['cc-r2', v => R2 = v]].forEach(([id, set]) => {
        document.getElementById(id).addEventListener('input', e => set(+e.target.value));
      });
      requestAnimationFrame(draw);
    },

    // --------------------------------------------------------
    // PHYSICS CH 9: Thin Lens Ray Diagram Simulator
    // --------------------------------------------------------
    'phys-lens'(el) {
      el.innerHTML = `
        <div class="lab-shell">
          <div class="lab-header">
            <strong>Interactive Lab: Convex / Concave Lens Ray Tracing</strong>
            <button class="btn btn-secondary btn-sm" id="ln-type">Lens: Convex (+f)</button>
          </div>
          <div class="lab-body">
            <div class="lab-canvas-wrap"><canvas id="ln-canvas"></canvas></div>
            <div class="lab-controls">
              <div class="lab-control-row"><label><span>Object Distance (|u|)</span><span class="mono" id="ln-u-v">30 cm</span></label><input type="range" id="ln-u" min="8" max="60" value="30" /></div>
              <div class="lab-control-row"><label><span>Focal Length (|f|)</span><span class="mono" id="ln-f-v">15 cm</span></label><input type="range" id="ln-f" min="8" max="25" value="15" /></div>
              <div class="lab-readout-grid">
                <div class="lab-stat"><div class="k">Image Dist (v)</div><div class="v" id="ln-v">—</div></div>
                <div class="lab-stat"><div class="k">Magnification (m)</div><div class="v" id="ln-m">—</div></div>
                <div class="lab-stat" style="grid-column:span 2"><div class="k">Image Nature</div><div class="v" id="ln-nat">—</div></div>
              </div>
            </div>
          </div>
        </div>`;
      let convex = true, uMag = 30, fMag = 15;
      const cv = document.getElementById('ln-canvas');
      function draw() {
        const { ctx, w, h } = fit(cv);
        const c = colors();
        ctx.clearRect(0, 0, w, h);
        const cx = w / 2, cy = h / 2, scale = Math.min(w / 120, 4.2);
        const f = convex ? fMag : -fMag;
        const u = -uMag;
        const invV = 1 / f + 1 / u;
        const v = Math.abs(invV) < 1e-3 ? 999 : 1 / invV;
        const m = v / u;
        const objH = 42;

        // Principal axis
        ctx.strokeStyle = c.border; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(10, cy); ctx.lineTo(w - 10, cy); ctx.stroke();
        // Lens
        ctx.strokeStyle = c.phys; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(cx, 24); ctx.lineTo(cx, h - 24); ctx.stroke();
        // Focus ticks
        [-fMag, fMag].forEach(fx => {
          ctx.fillStyle = c.chem;
          ctx.beginPath(); ctx.arc(cx + fx * scale, cy, 4, 0, Math.PI * 2); ctx.fill();
          ctx.font = 'bold 11px ui-monospace, monospace'; ctx.textAlign = 'center';
          ctx.fillText(fx < 0 ? 'F₁' : 'F₂', cx + fx * scale, cy + 16);
        });
        // Object
        const ox = cx + u * scale, oy = cy - objH;
        arrow(ctx, ox, cy, ox, oy, c.bio, 3, 9);
        // Rays
        // 1) Parallel to axis -> through F2
        ctx.strokeStyle = c.danger; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(cx, oy);
        if (convex) {
          ctx.lineTo(cx + 220, oy + (220 / (fMag * scale)) * objH);
        } else {
          ctx.lineTo(cx + 220, oy - (220 / (fMag * scale)) * objH);
        }
        ctx.stroke();
        // 2) Through optical center
        ctx.strokeStyle = c.math;
        ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(cx + (cx - ox) * 1.4, cy + (cy - oy) * 1.4); ctx.stroke();
        // Image
        if (Math.abs(v) < 120) {
          const ix = cx + v * scale, iy = cy - objH * m;
          ctx.save();
          if (v < 0) ctx.setLineDash([4, 3]);
          arrow(ctx, ix, cy, ix, iy, c.success, 3, 9);
          ctx.restore();
        }
        document.getElementById('ln-u-v').textContent = uMag + ' cm';
        document.getElementById('ln-f-v').textContent = (convex ? '+' : '−') + fMag + ' cm';
        document.getElementById('ln-v').textContent = Math.abs(v) > 300 ? '∞' : (v > 0 ? '+' : '') + v.toFixed(1) + ' cm';
        document.getElementById('ln-m').textContent = Math.abs(v) > 300 ? '∞' : m.toFixed(2) + '×';
        let nat = Math.abs(v) > 300 ? 'At infinity (parallel rays)' : (v > 0 ? 'Real & Inverted' : 'Virtual & Erect');
        document.getElementById('ln-nat').textContent = nat;
      }
      document.getElementById('ln-type').addEventListener('click', e => { convex = !convex; e.target.textContent = convex ? 'Lens: Convex (+f)' : 'Lens: Concave (−f)'; draw(); });
      document.getElementById('ln-u').addEventListener('input', e => { uMag = +e.target.value; draw(); });
      document.getElementById('ln-f').addEventListener('input', e => { fMag = +e.target.value; draw(); });
      onTheme(draw); draw();
    },

    // --------------------------------------------------------
    // PHYSICS CH 10: Young's Double-Slit Interference
    // --------------------------------------------------------
    'phys-ydse'(el) {
      el.innerHTML = `
        <div class="lab-shell">
          <div class="lab-header"><strong>Interactive Lab: Young’s Double-Slit Interference (β = λD/d)</strong></div>
          <div class="lab-body">
            <div class="lab-canvas-wrap"><canvas id="yd-canvas"></canvas></div>
            <div class="lab-controls">
              <div class="lab-control-row"><label><span>Wavelength (λ)</span><span class="mono" id="yd-l-v">560 nm</span></label><input type="range" id="yd-l" min="400" max="700" step="10" value="560" /></div>
              <div class="lab-control-row"><label><span>Slit Separation (d)</span><span class="mono" id="yd-d-v">0.50 mm</span></label><input type="range" id="yd-d" min="0.2" max="1.2" step="0.05" value="0.5" /></div>
              <div class="lab-control-row"><label><span>Screen Distance (D)</span><span class="mono" id="yd-D-v">1.2 m</span></label><input type="range" id="yd-D" min="0.5" max="2.5" step="0.1" value="1.2" /></div>
              <div class="lab-readout-grid">
                <div class="lab-stat"><div class="k">Fringe Width (β)</div><div class="v" id="yd-beta">—</div></div>
                <div class="lab-stat"><div class="k">Peak Intensity</div><div class="v">4 I₀</div></div>
              </div>
            </div>
          </div>
        </div>`;
      let lam = 560, d = 0.5, D = 1.2;
      const cv = document.getElementById('yd-canvas');
      function waveRGB(nm) {
        if (nm < 450) return [120, 110, 255];
        if (nm < 495) return [40, 180, 255];
        if (nm < 565) return [50, 230, 100];
        if (nm < 595) return [245, 210, 40];
        if (nm < 625) return [255, 130, 40];
        return [255, 70, 70];
      }
      function draw() {
        const { ctx, w, h } = fit(cv);
        const c = colors();
        ctx.clearRect(0, 0, w, h);
        const betaMm = (lam * 1e-9 * D) / (d * 1e-3) * 1000;
        const [r, g, b] = waveRGB(lam);
        const bandH = h * 0.44;
        // Interference band
        for (let x = 0; x < w; x++) {
          const yMm = ((x - w / 2) / w) * 14;
          const phi = (2 * Math.PI * yMm) / betaMm;
          const I = Math.pow(Math.cos(phi / 2), 2);
          ctx.fillStyle = `rgba(${r},${g},${b},${I.toFixed(3)})`;
          ctx.fillRect(x, 14, 1, bandH);
        }
        // Intensity graph below
        const baseY = h - 22, amp = h * 0.36;
        ctx.strokeStyle = c.border; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(10, baseY); ctx.lineTo(w - 10, baseY); ctx.stroke();
        ctx.beginPath();
        for (let x = 0; x < w; x++) {
          const yMm = ((x - w / 2) / w) * 14;
          const I = Math.pow(Math.cos((Math.PI * yMm) / betaMm), 2);
          const py = baseY - I * amp;
          if (x === 0) ctx.moveTo(x, py); else ctx.lineTo(x, py);
        }
        ctx.strokeStyle = `rgb(${r},${g},${b})`; ctx.lineWidth = 2.4; ctx.stroke();
        document.getElementById('yd-l-v').textContent = lam + ' nm';
        document.getElementById('yd-d-v').textContent = d.toFixed(2) + ' mm';
        document.getElementById('yd-D-v').textContent = D.toFixed(1) + ' m';
        document.getElementById('yd-beta').textContent = betaMm.toFixed(2) + ' mm';
      }
      document.getElementById('yd-l').addEventListener('input', e => { lam = +e.target.value; draw(); });
      document.getElementById('yd-d').addEventListener('input', e => { d = +e.target.value; draw(); });
      document.getElementById('yd-D').addEventListener('input', e => { D = +e.target.value; draw(); });
      onTheme(draw); draw();
    },

    // --------------------------------------------------------
    // CHEMISTRY CH 1: Raoult's Law Vapor Pressure
    // --------------------------------------------------------
    'chem-solutions'(el) {
      el.innerHTML = `
        <div class="lab-shell">
          <div class="lab-header"><strong>Interactive Lab: Raoult’s Law (Binary Ideal Solution)</strong></div>
          <div class="lab-body">
            <div class="lab-canvas-wrap"><canvas id="cs-canvas"></canvas></div>
            <div class="lab-controls">
              <div class="lab-control-row"><label><span>Mole Fraction x<sub>A</sub></span><span class="mono" id="cs-xa-v">0.50</span></label><input type="range" id="cs-xa" min="0" max="1" step="0.02" value="0.5" /></div>
              <div class="lab-control-row"><label><span>Pure p°<sub>A</sub> (mmHg)</span><span class="mono" id="cs-pa-v">100</span></label><input type="range" id="cs-pa" min="40" max="160" value="100" /></div>
              <div class="lab-control-row"><label><span>Pure p°<sub>B</sub> (mmHg)</span><span class="mono" id="cs-pb-v">60</span></label><input type="range" id="cs-pb" min="20" max="140" value="60" /></div>
              <div class="lab-readout-grid">
                <div class="lab-stat"><div class="k">p<sub>total</sub></div><div class="v" id="cs-pt">—</div></div>
                <div class="lab-stat"><div class="k">x<sub>B</sub> = 1−x<sub>A</sub></div><div class="v" id="cs-xb">—</div></div>
              </div>
            </div>
          </div>
        </div>`;
      let xa = 0.5, pa0 = 100, pb0 = 60;
      const cv = document.getElementById('cs-canvas');
      function draw() {
        const { ctx, w, h } = fit(cv);
        const c = colors();
        ctx.clearRect(0, 0, w, h);
        const padL = 42, padR = 20, padT = 22, padB = 34;
        const gw = w - padL - padR, gh = h - padT - padB, maxP = 180;
        const sx = x => padL + x * gw, sy = p => padT + gh - (p / maxP) * gh;
        ctx.strokeStyle = c.border; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, padT + gh); ctx.lineTo(padL + gw, padT + gh); ctx.stroke();
        // pA line
        ctx.strokeStyle = c.chem; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(sx(0), sy(0)); ctx.lineTo(sx(1), sy(pa0)); ctx.stroke();
        // pB line
        ctx.strokeStyle = c.phys; ctx.beginPath(); ctx.moveTo(sx(0), sy(pb0)); ctx.lineTo(sx(1), sy(0)); ctx.stroke();
        // pTotal line
        ctx.strokeStyle = c.danger; ctx.lineWidth = 2.8; ctx.beginPath(); ctx.moveTo(sx(0), sy(pb0)); ctx.lineTo(sx(1), sy(pa0)); ctx.stroke();
        // Operating point
        const pt = pa0 * xa + pb0 * (1 - xa);
        ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = c.muted;
        ctx.beginPath(); ctx.moveTo(sx(xa), padT + gh); ctx.lineTo(sx(xa), sy(pt)); ctx.stroke(); ctx.restore();
        ctx.fillStyle = c.danger; ctx.beginPath(); ctx.arc(sx(xa), sy(pt), 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = c.muted; ctx.font = '11px ui-monospace, monospace'; ctx.textAlign = 'center';
        ctx.fillText('x_A = 0', sx(0), h - 10); ctx.fillText('x_A = 1', sx(1), h - 10);
        ctx.fillText('p_total', sx(0.5), sy((pa0+pb0)/2) - 10);
        document.getElementById('cs-xa-v').textContent = xa.toFixed(2);
        document.getElementById('cs-pa-v').textContent = pa0;
        document.getElementById('cs-pb-v').textContent = pb0;
        document.getElementById('cs-pt').textContent = pt.toFixed(1) + ' mmHg';
        document.getElementById('cs-xb').textContent = (1 - xa).toFixed(2);
      }
      document.getElementById('cs-xa').addEventListener('input', e => { xa = +e.target.value; draw(); });
      document.getElementById('cs-pa').addEventListener('input', e => { pa0 = +e.target.value; draw(); });
      document.getElementById('cs-pb').addEventListener('input', e => { pb0 = +e.target.value; draw(); });
      onTheme(draw); draw();
    },

    // --------------------------------------------------------
    // CHEMISTRY CH 2: Nernst Equation & Daniell Cell
    // --------------------------------------------------------
    'chem-nernst'(el) {
      el.innerHTML = `
        <div class="lab-shell">
          <div class="lab-header"><strong>Interactive Lab: Daniell Cell &amp; Nernst Equation (298 K)</strong></div>
          <div class="lab-body">
            <div class="lab-canvas-wrap"><canvas id="cn-canvas"></canvas></div>
            <div class="lab-controls">
              <div class="lab-control-row"><label><span>[Zn²⁺] (Anode)</span><span class="mono" id="cn-zn-v">1.00 M</span></label><input type="range" id="cn-zn" min="-3" max="1" step="0.1" value="0" /></div>
              <div class="lab-control-row"><label><span>[Cu²⁺] (Cathode)</span><span class="mono" id="cn-cu-v">1.00 M</span></label><input type="range" id="cn-cu" min="-3" max="1" step="0.1" value="0" /></div>
              <div class="lab-readout-grid">
                <div class="lab-stat"><div class="k">E_cell (298 K)</div><div class="v" id="cn-e">1.100 V</div></div>
                <div class="lab-stat"><div class="k">ΔG = −nFE</div><div class="v" id="cn-dg">−212 kJ</div></div>
              </div>
              <p class="text-xs text-muted" style="margin:0;">E = 1.10 − (0.059/2) log([Zn²⁺]/[Cu²⁺])</p>
            </div>
          </div>
        </div>`;
      let logZn = 0, logCu = 0;
      const cv = document.getElementById('cn-canvas');
      function draw() {
        const zn = Math.pow(10, logZn), cu = Math.pow(10, logCu);
        const E = 1.10 - (0.059 / 2) * Math.log10(zn / cu);
        const dG = -2 * 96.5 * E;
        const { ctx, w, h } = fit(cv);
        const c = colors();
        ctx.clearRect(0, 0, w, h);
        // Beakers
        const bw = Math.min(130, w * 0.3), bh = 120, by = h - 42;
        const lx = w * 0.25 - bw / 2, rx = w * 0.75 - bw / 2;
        ctx.fillStyle = 'rgba(148,163,184,0.22)'; ctx.fillRect(lx, by - bh + 28, bw, bh - 28);
        ctx.fillStyle = 'rgba(59,130,246,0.30)'; ctx.fillRect(rx, by - bh + 28, bw, bh - 28);
        ctx.strokeStyle = c.border; ctx.lineWidth = 2;
        ctx.strokeRect(lx, by - bh, bw, bh); ctx.strokeRect(rx, by - bh, bw, bh);
        // Electrodes
        ctx.fillStyle = '#94a3b8'; ctx.fillRect(lx + 18, by - bh - 20, 16, bh - 4);
        ctx.fillStyle = '#d97706'; ctx.fillRect(rx + bw - 34, by - bh - 20, 16, bh - 4);
        // Salt bridge
        ctx.strokeStyle = c.fg; ctx.lineWidth = 10; ctx.globalAlpha = 0.28;
        ctx.beginPath(); ctx.moveTo(lx + bw - 20, by - 45); ctx.lineTo(lx + bw - 20, by - bh - 12);
        ctx.lineTo(rx + 20, by - bh - 12); ctx.lineTo(rx + 20, by - 45); ctx.stroke(); ctx.globalAlpha = 1;
        // Wire + Voltmeter
        ctx.strokeStyle = c.chem; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(lx + 26, by - bh - 20); ctx.lineTo(lx + 26, 36);
        ctx.lineTo(rx + bw - 26, 36); ctx.lineTo(rx + bw - 26, by - bh - 20); ctx.stroke();
        arrow(ctx, w/2 - 22, 26, w/2 + 22, 26, c.bio, 2.4, 8);
        ctx.fillStyle = c.card; ctx.beginPath(); ctx.arc(w/2, 36, 26, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = c.chem; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = c.fg; ctx.font = 'bold 11px ui-monospace, monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(E.toFixed(2) + 'V', w/2, 36);
        ctx.fillStyle = c.muted; ctx.font = 'bold 12px ui-sans-serif, sans-serif';
        ctx.fillText('Zn (−) Anode', lx + bw/2, h - 18); ctx.fillText('Cu (+) Cathode', rx + bw/2, h - 18);
        document.getElementById('cn-zn-v').textContent = zn.toFixed(3) + ' M';
        document.getElementById('cn-cu-v').textContent = cu.toFixed(3) + ' M';
        document.getElementById('cn-e').textContent = E.toFixed(3) + ' V';
        document.getElementById('cn-dg').textContent = dG.toFixed(0) + ' kJ/mol';
      }
      document.getElementById('cn-zn').addEventListener('input', e => { logZn = +e.target.value; draw(); });
      document.getElementById('cn-cu').addEventListener('input', e => { logCu = +e.target.value; draw(); });
      onTheme(draw); draw();
    },

    // --------------------------------------------------------
    // CHEMISTRY CH 3: Reaction Order & Half-Life Plotter
    // --------------------------------------------------------
    'chem-kinetics'(el) {
      el.innerHTML = `
        <div class="lab-shell">
          <div class="lab-header"><strong>Interactive Lab: 0th vs 1st vs 2nd Order Decay Curves</strong></div>
          <div class="lab-body">
            <div class="lab-canvas-wrap"><canvas id="ck-canvas"></canvas></div>
            <div class="lab-controls">
              <div class="lab-control-row"><label><span>Rate Constant (k)</span><span class="mono" id="ck-k-v">0.25</span></label><input type="range" id="ck-k" min="0.08" max="0.6" step="0.02" value="0.25" /></div>
              <div class="lab-control-row"><label><span>Initial [R]₀ (M)</span><span class="mono" id="ck-r0-v">2.0 M</span></label><input type="range" id="ck-r0" min="0.8" max="3.0" step="0.1" value="2.0" /></div>
              <div class="lab-readout-grid">
                <div class="lab-stat"><div class="k">0th t₁/₂</div><div class="v" id="ck-t0">—</div></div>
                <div class="lab-stat"><div class="k">1st t₁/₂ (const!)</div><div class="v" id="ck-t1">—</div></div>
              </div>
              <div class="text-xs text-muted">
                <span style="color:var(--bio)">● Zero-order</span> &nbsp; <span style="color:var(--chem)">● First-order</span> &nbsp; <span style="color:var(--math)">● Second-order</span>
              </div>
            </div>
          </div>
        </div>`;
      let k = 0.25, r0 = 2.0;
      const cv = document.getElementById('ck-canvas');
      function draw() {
        const { ctx, w, h } = fit(cv);
        const c = colors();
        ctx.clearRect(0, 0, w, h);
        const padL = 38, padR = 16, padT = 18, padB = 28;
        const gw = w - padL - padR, gh = h - padT - padB, tMax = 12;
        ctx.strokeStyle = c.border; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, padT + gh); ctx.lineTo(padL + gw, padT + gh); ctx.stroke();
        const plot = (fn, col) => {
          ctx.beginPath();
          for (let i = 0; i <= 100; i++) {
            const t = (i / 100) * tMax;
            const val = Math.max(0, fn(t));
            const x = padL + (t / tMax) * gw, y = padT + gh - (val / 3.2) * gh;
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = col; ctx.lineWidth = 2.4; ctx.stroke();
        };
        plot(t => r0 - k * t, c.bio);
        plot(t => r0 * Math.exp(-k * t), c.chem);
        plot(t => r0 / (1 + r0 * k * t), c.math);
        ctx.fillStyle = c.muted; ctx.font = '11px ui-monospace, monospace'; ctx.textAlign = 'center';
        ctx.fillText('Time (t)', padL + gw / 2, h - 8);
        document.getElementById('ck-k-v').textContent = k.toFixed(2);
        document.getElementById('ck-r0-v').textContent = r0.toFixed(1) + ' M';
        document.getElementById('ck-t0').textContent = (r0 / (2 * k)).toFixed(2) + ' s';
        document.getElementById('ck-t1').textContent = (0.693 / k).toFixed(2) + ' s';
      }
      document.getElementById('ck-k').addEventListener('input', e => { k = +e.target.value; draw(); });
      document.getElementById('ck-r0').addEventListener('input', e => { r0 = +e.target.value; draw(); });
      onTheme(draw); draw();
    },

    // --------------------------------------------------------
    // MATH CH 5 & 6: Interactive Derivative & Tangent Line
    // --------------------------------------------------------
    'math-deriv'(el) {
      el.innerHTML = `
        <div class="lab-shell">
          <div class="lab-header">
            <strong>Interactive Lab: Derivative &amp; Tangent Slope Explorer</strong>
            <select id="md-fn" class="select-input" style="padding:4px 8px;font-size:12px;">
              <option value="cubic">f(x) = x³ − 3x</option>
              <option value="quad">f(x) = x² − 2</option>
              <option value="sin">f(x) = 2 sin(x)</option>
            </select>
          </div>
          <div class="lab-body">
            <div class="lab-canvas-wrap"><canvas id="md-canvas"></canvas></div>
            <div class="lab-controls">
              <div class="lab-control-row"><label><span>Point x₀</span><span class="mono" id="md-x-v">0.80</span></label><input type="range" id="md-x" min="-2.6" max="2.6" step="0.05" value="0.8" /></div>
              <div class="lab-readout-grid">
                <div class="lab-stat"><div class="k">f(x₀)</div><div class="v" id="md-fx">—</div></div>
                <div class="lab-stat"><div class="k">Slope f′(x₀)</div><div class="v" id="md-dfx">—</div></div>
                <div class="lab-stat" style="grid-column:span 2"><div class="k">Behavior</div><div class="v" id="md-beh">—</div></div>
              </div>
            </div>
          </div>
        </div>`;
      const fns = {
        cubic: { f: x => x*x*x - 3*x, df: x => 3*x*x - 3 },
        quad:  { f: x => x*x - 2,     df: x => 2*x },
        sin:   { f: x => 2*Math.sin(x), df: x => 2*Math.cos(x) }
      };
      let key = 'cubic', x0 = 0.8;
      const cv = document.getElementById('md-canvas');
      function draw() {
        const { ctx, w, h } = fit(cv);
        const c = colors();
        ctx.clearRect(0, 0, w, h);
        const sx = x => w / 2 + x * (w / 6.2), sy = y => h / 2 - y * (h / 9);
        // Axes
        ctx.strokeStyle = c.border; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(0, sy(0)); ctx.lineTo(w, sy(0)); ctx.moveTo(sx(0), 0); ctx.lineTo(sx(0), h); ctx.stroke();
        const { f, df } = fns[key];
        // Curve
        ctx.beginPath();
        for (let i = 0; i <= 140; i++) {
          const x = -3.1 + (i / 140) * 6.2;
          if (i === 0) ctx.moveTo(sx(x), sy(f(x))); else ctx.lineTo(sx(x), sy(f(x)));
        }
        ctx.strokeStyle = c.math; ctx.lineWidth = 2.6; ctx.stroke();
        // Tangent line
        const y0 = f(x0), m = df(x0);
        ctx.strokeStyle = c.bio; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(sx(x0 - 1.4), sy(y0 - m * 1.4)); ctx.lineTo(sx(x0 + 1.4), sy(y0 + m * 1.4)); ctx.stroke();
        ctx.fillStyle = c.danger; ctx.beginPath(); ctx.arc(sx(x0), sy(y0), 6, 0, Math.PI * 2); ctx.fill();
        document.getElementById('md-x-v').textContent = x0.toFixed(2);
        document.getElementById('md-fx').textContent = y0.toFixed(2);
        document.getElementById('md-dfx').textContent = m.toFixed(2);
        document.getElementById('md-beh').textContent = Math.abs(m) < 0.12 ? 'Stationary / Turning point!' : (m > 0 ? '↗ Increasing (f′ > 0)' : '↘ Decreasing (f′ < 0)');
      }
      document.getElementById('md-fn').addEventListener('change', e => { key = e.target.value; draw(); });
      document.getElementById('md-x').addEventListener('input', e => { x0 = +e.target.value; draw(); });
      onTheme(draw); draw();
    },

    // --------------------------------------------------------
    // MATH CH 7: Definite Integral / Riemann Sum Visualizer
    // --------------------------------------------------------
    'math-integral'(el) {
      el.innerHTML = `
        <div class="lab-shell">
          <div class="lab-header"><strong>Interactive Lab: Definite Integral &amp; Riemann Sums (∫ x² dx)</strong></div>
          <div class="lab-body">
            <div class="lab-canvas-wrap"><canvas id="mi-canvas"></canvas></div>
            <div class="lab-controls">
              <div class="lab-control-row"><label><span>Upper Bound (b)</span><span class="mono" id="mi-b-v">3.0</span></label><input type="range" id="mi-b" min="1" max="3.5" step="0.1" value="3.0" /></div>
              <div class="lab-control-row"><label><span>Rectangles (n)</span><span class="mono" id="mi-n-v">8</span></label><input type="range" id="mi-n" min="2" max="40" step="1" value="8" /></div>
              <div class="lab-readout-grid">
                <div class="lab-stat"><div class="k">Riemann Sum</div><div class="v" id="mi-sum">—</div></div>
                <div class="lab-stat"><div class="k">Exact b³/3</div><div class="v" id="mi-exact">—</div></div>
              </div>
              <p class="text-xs text-muted" style="margin:0;">Watch the midpoint rectangle sum converge to the exact definite integral as n increases!</p>
            </div>
          </div>
        </div>`;
      let b = 3.0, n = 8;
      const cv = document.getElementById('mi-canvas');
      function draw() {
        const { ctx, w, h } = fit(cv);
        const c = colors();
        ctx.clearRect(0, 0, w, h);
        const padL = 34, padR = 16, padT = 18, padB = 28;
        const gw = w - padL - padR, gh = h - padT - padB, maxX = 3.7, maxY = 13;
        const sx = x => padL + (x / maxX) * gw, sy = y => padT + gh - (y / maxY) * gh;
        const dx = b / n;
        let sum = 0;
        for (let i = 0; i < n; i++) {
          const mid = (i + 0.5) * dx, y = mid * mid;
          sum += y * dx;
          ctx.fillStyle = 'rgba(167,139,250,0.34)';
          ctx.strokeStyle = c.math; ctx.lineWidth = 1;
          ctx.fillRect(sx(i * dx), sy(y), sx((i+1)*dx) - sx(i*dx), sy(0) - sy(y));
          ctx.strokeRect(sx(i * dx), sy(y), sx((i+1)*dx) - sx(i*dx), sy(0) - sy(y));
        }
        ctx.strokeStyle = c.border; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, sy(0)); ctx.lineTo(w - padR, sy(0)); ctx.stroke();
        ctx.beginPath();
        for (let i = 0; i <= 100; i++) {
          const x = (i / 100) * maxX;
          if (i === 0) ctx.moveTo(sx(x), sy(x*x)); else ctx.lineTo(sx(x), sy(x*x));
        }
        ctx.strokeStyle = c.bio; ctx.lineWidth = 2.6; ctx.stroke();
        document.getElementById('mi-b-v').textContent = b.toFixed(1);
        document.getElementById('mi-n-v').textContent = n;
        document.getElementById('mi-sum').textContent = sum.toFixed(3);
        document.getElementById('mi-exact').textContent = (b*b*b/3).toFixed(3);
      }
      document.getElementById('mi-b').addEventListener('input', e => { b = +e.target.value; draw(); });
      document.getElementById('mi-n').addEventListener('input', e => { n = +e.target.value; draw(); });
      onTheme(draw); draw();
    },

    // --------------------------------------------------------
    // MATH CH 13: Binomial Distribution Explorer
    // --------------------------------------------------------
    'math-prob'(el) {
      el.innerHTML = `
        <div class="lab-shell">
          <div class="lab-header"><strong>Interactive Lab: Probability Distribution P(X = k)</strong></div>
          <div class="lab-body">
            <div class="lab-canvas-wrap"><canvas id="mp-canvas"></canvas></div>
            <div class="lab-controls">
              <div class="lab-control-row"><label><span>Trials (n)</span><span class="mono" id="mp-n-v">10</span></label><input type="range" id="mp-n" min="2" max="16" value="10" /></div>
              <div class="lab-control-row"><label><span>Success Prob (p)</span><span class="mono" id="mp-p-v">0.50</span></label><input type="range" id="mp-p" min="0.1" max="0.9" step="0.05" value="0.5" /></div>
              <div class="lab-readout-grid">
                <div class="lab-stat"><div class="k">Mean E(X) = np</div><div class="v" id="mp-mean">5.00</div></div>
                <div class="lab-stat"><div class="k">Variance = npq</div><div class="v" id="mp-var">2.50</div></div>
              </div>
            </div>
          </div>
        </div>`;
      let n = 10, p = 0.5;
      const fact = x => x <= 1 ? 1 : x * fact(x - 1);
      const comb = (N, k) => fact(N) / (fact(k) * fact(N - k));
      const cv = document.getElementById('mp-canvas');
      function draw() {
        const { ctx, w, h } = fit(cv);
        const c = colors();
        ctx.clearRect(0, 0, w, h);
        const probs = [];
        for (let k = 0; k <= n; k++) probs.push(comb(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k));
        const maxP = Math.max(...probs, 0.05);
        const padL = 28, padR = 16, padB = 28, padT = 20;
        const gw = w - padL - padR, gh = h - padT - padB;
        const bw = gw / (n + 1);
        probs.forEach((pr, k) => {
          const bh = (pr / maxP) * gh;
          ctx.fillStyle = c.math;
          ctx.fillRect(padL + k * bw + 3, padT + gh - bh, Math.max(4, bw - 6), bh);
          ctx.fillStyle = c.muted; ctx.font = '11px ui-monospace, monospace'; ctx.textAlign = 'center';
          ctx.fillText(k, padL + k * bw + bw / 2, h - 10);
        });
        document.getElementById('mp-n-v').textContent = n;
        document.getElementById('mp-p-v').textContent = p.toFixed(2);
        document.getElementById('mp-mean').textContent = (n * p).toFixed(2);
        document.getElementById('mp-var').textContent = (n * p * (1 - p)).toFixed(2);
      }
      document.getElementById('mp-n').addEventListener('input', e => { n = +e.target.value; draw(); });
      document.getElementById('mp-p').addEventListener('input', e => { p = +e.target.value; draw(); });
      onTheme(draw); draw();
    },

    // --------------------------------------------------------
    // BIOLOGY CH 4: Interactive Punnett Square
    // --------------------------------------------------------
    'bio-punnett'(el) {
      el.innerHTML = `
        <div class="lab-shell">
          <div class="lab-header"><strong>Interactive Lab: Monohybrid Punnett Square Cross</strong></div>
          <div class="lab-body" style="grid-template-columns:1fr 1fr;">
            <div id="bp-grid" class="punnett-grid" style="grid-template-columns:repeat(3,1fr);"></div>
            <div class="lab-controls">
              <div class="flex gap-3">
                <label class="flex-col gap-1" style="flex:1;"><span class="text-xs text-muted">Parent 1</span>
                  <select id="bp-p1" class="select-input"><option>TT</option><option selected>Tt</option><option>tt</option></select>
                </label>
                <label class="flex-col gap-1" style="flex:1;"><span class="text-xs text-muted">Parent 2</span>
                  <select id="bp-p2" class="select-input"><option>TT</option><option selected>Tt</option><option>tt</option></select>
                </label>
              </div>
              <div class="lab-readout-grid">
                <div class="lab-stat"><div class="k">Genotypic Ratio</div><div class="v" id="bp-geno" style="font-size:12px;">—</div></div>
                <div class="lab-stat"><div class="k">Tall : Dwarf</div><div class="v" id="bp-pheno" style="font-size:12px;">—</div></div>
              </div>
            </div>
          </div>
        </div>`;
      function draw() {
        const p1 = document.getElementById('bp-p1').value;
        const p2 = document.getElementById('bp-p2').value;
        const g1 = [p1[0], p1[1]], g2 = [p2[0], p2[1]];
        const norm = (a, b) => a === b ? a + b : (a === 'T' ? 'Tt' : 'Tt');
        const counts = { TT: 0, Tt: 0, tt: 0 };
        const cells = ['<div class="punnett-cell punnett-head">×</div>', `<div class="punnett-cell punnett-head">${g2[0]}</div>`, `<div class="punnett-cell punnett-head">${g2[1]}</div>`];
        g1.forEach(a => {
          cells.push(`<div class="punnett-cell punnett-head">${a}</div>`);
          g2.forEach(b => {
            const g = norm(a, b); counts[g]++;
            const col = g === 'tt' ? 'var(--bio)' : 'var(--success)';
            cells.push(`<div class="punnett-cell" style="border-color:${col};color:${col}">${g}</div>`);
          });
        });
        document.getElementById('bp-grid').innerHTML = cells.join('');
        document.getElementById('bp-geno').textContent = `${counts.TT} TT : ${counts.Tt} Tt : ${counts.tt} tt`;
        const tall = counts.TT + counts.Tt;
        document.getElementById('bp-pheno').textContent = `${tall * 25}% Tall / ${counts.tt * 25}% Dwarf`;
      }
      document.getElementById('bp-p1').addEventListener('change', draw);
      document.getElementById('bp-p2').addEventListener('change', draw);
      draw();
    },

    // --------------------------------------------------------
    // BIOLOGY CH 5: DNA -> mRNA -> Protein Lab
    // --------------------------------------------------------
    'bio-dna'(el) {
      el.innerHTML = `
        <div class="lab-shell">
          <div class="lab-header"><strong>Interactive Lab: Transcription &amp; Translation (Central Dogma)</strong></div>
          <div style="padding:16px;" class="flex-col gap-3">
            <div class="flex flex-wrap items-center gap-3">
              <label class="text-xs text-muted">DNA Template Strand (3′ → 5′, use A/T/G/C):</label>
              <input id="bd-input" class="text-input mono" value="TACGGACTTCAGATT" maxlength="24" style="text-transform:uppercase;letter-spacing:1.5px;min-width:220px;" />
            </div>
            <div class="codon-strip" id="bd-out"></div>
            <div class="text-xs text-muted">Try mutating a single base to see silent, missense, or nonsense (stop codon!) mutations immediately.</div>
          </div>
        </div>`;
      const COMP = { A:'U', T:'A', G:'C', C:'G' };
      const AA = {
        AUG:'Met (Start)', UUU:'Phe', UUC:'Phe', UUA:'Leu', UUG:'Leu', CCU:'Pro', CCC:'Pro', CCA:'Pro', CCG:'Pro',
        GAA:'Glu', GAG:'Glu', GAU:'Asp', GAC:'Asp', GUG:'Val', GUA:'Val', GUC:'Val', GUU:'Val',
        UAA:'STOP', UAG:'STOP', UGA:'STOP', UGG:'Trp', GGC:'Gly', GGA:'Gly', GGG:'Gly', GGU:'Gly',
        AAA:'Lys', AAG:'Lys', AGU:'Ser', AGC:'Ser', UCU:'Ser', UCC:'Ser', UCA:'Ser', UCG:'Ser',
        CGU:'Arg', CGC:'Arg', CGA:'Arg', CGG:'Arg', CAC:'His', CAU:'His', CAA:'Gln', CAG:'Gln',
      };
      function draw() {
        const raw = (document.getElementById('bd-input').value || '').toUpperCase().replace(/[^ATGC]/g, '');
        const out = document.getElementById('bd-out');
        out.innerHTML = '';
        for (let i = 0; i + 2 < raw.length; i += 3) {
          const dna = raw.slice(i, i + 3);
          const mrna = dna.split('').map(b => COMP[b]).join('');
          const aa = AA[mrna] || 'Amino acid';
          const chip = document.createElement('div');
          chip.className = 'codon-chip';
          chip.innerHTML = `<div class="dna">3′-${dna}-5′</div><div class="mrna">${mrna}</div><div class="aa">${aa}</div>`;
          out.appendChild(chip);
        }
      }
      document.getElementById('bd-input').addEventListener('input', draw);
      draw();
    },

    // --------------------------------------------------------
    // BIOLOGY CH 12: Ecological 10% Energy Pyramid
    // --------------------------------------------------------
    'bio-energy'(el) {
      el.innerHTML = `
        <div class="lab-shell">
          <div class="lab-header"><strong>Interactive Lab: Ecological Pyramid of Energy (Lindeman’s Law)</strong></div>
          <div class="lab-body">
            <div class="lab-canvas-wrap"><canvas id="be-canvas"></canvas></div>
            <div class="lab-controls">
              <div class="lab-control-row"><label><span>Producer Energy (NPP)</span><span class="mono" id="be-e-v">10,000 J</span></label><input type="range" id="be-e" min="1000" max="50000" step="1000" value="10000" /></div>
              <div class="lab-control-row"><label><span>Transfer Efficiency</span><span class="mono" id="be-eff-v">10%</span></label><input type="range" id="be-eff" min="5" max="20" step="1" value="10" /></div>
              <p class="text-xs text-muted" style="margin:0;">Most energy is lost as metabolic heat at every step — that’s why food chains rarely exceed 4–5 trophic levels and the pyramid of energy is ALWAYS upright.</p>
            </div>
          </div>
        </div>`;
      let E0 = 10000, eff = 10;
      const cv = document.getElementById('be-canvas');
      function draw() {
        const { ctx, w, h } = fit(cv);
        const c = colors();
        ctx.clearRect(0, 0, w, h);
        const levels = ['Producers (T₁)', 'Primary Consumers (T₂)', 'Secondary (T₃)', 'Tertiary (T₄)'];
        const cols = [c.success, c.chem, c.bio, c.danger];
        const barH = 44, gap = 10, startY = h - 26 - barH;
        levels.forEach((lbl, i) => {
          const val = E0 * Math.pow(eff / 100, i);
          const frac = Math.max(0.18, Math.pow(0.62, i));
          const bw = (w - 48) * frac;
          const x = (w - bw) / 2, y = startY - i * (barH + gap);
          ctx.fillStyle = cols[i]; ctx.globalAlpha = 0.85;
          ctx.beginPath(); ctx.roundRect(x, y, bw, barH, 8); ctx.fill(); ctx.globalAlpha = 1;
          ctx.fillStyle = '#fff'; ctx.font = 'bold 12px ui-sans-serif, sans-serif';
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(`${lbl}: ${Math.round(val).toLocaleString()} J`, w / 2, y + barH / 2);
        });
        document.getElementById('be-e-v').textContent = E0.toLocaleString() + ' J';
        document.getElementById('be-eff-v').textContent = eff + '%';
      }
      document.getElementById('be-e').addEventListener('input', e => { E0 = +e.target.value; draw(); });
      document.getElementById('be-eff').addEventListener('input', e => { eff = +e.target.value; draw(); });
      onTheme(draw); draw();
    }
  };

  return { mount, clear };
})();
