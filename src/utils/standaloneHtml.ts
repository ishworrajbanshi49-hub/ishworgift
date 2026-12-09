export function buildStandaloneHtml(): string {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Surprise Gift Box — ISSW ORISSO</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    *, *::before, *::after { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: #080b14;
      color: #f8f5ee;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
    }
    .font-display { font-family: 'Cinzel', Georgia, serif; }
    #stage-canvas {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      display: block;
    }
    .screen {
      position: relative;
      z-index: 10;
      width: 100%;
      height: 100dvh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 24px;
      text-align: center;
    }
    .hidden { display: none !important; }
    .gift-btn {
      position: relative;
      background: none;
      border: 0;
      padding: 16px;
      cursor: pointer;
      color: inherit;
      display: flex;
      flex-direction: column;
      align-items: center;
      animation: breathe 3.2s ease-in-out infinite;
      transition: transform 250ms ease;
    }
    .gift-btn:hover { transform: scale(1.03); }
    .gift-btn:active { transform: scale(0.98); }
    .gift-btn.exploding { animation: wobble 0.4s ease-in-out infinite; pointer-events: none; }
    .bow {
      display: flex;
      align-items: flex-end;
      justify-content: center;
      margin-bottom: -8px;
      position: relative;
      z-index: 3;
      transition: transform 450ms ease, opacity 450ms ease;
    }
    .bow-loop {
      width: 56px;
      height: 40px;
      border: 2px solid rgba(255,230,153,0.8);
      background: linear-gradient(135deg, #ffe29a, #e5a93b, #9e6b12);
      box-shadow: 0 6px 14px rgba(0,0,0,0.45);
    }
    .bow-left { border-radius: 28px 14px 4px 24px; margin-right: -8px; transform: rotate(-12deg); }
    .bow-right { border-radius: 14px 28px 24px 4px; margin-left: -8px; transform: rotate(12deg); }
    .bow-knot {
      width: 28px;
      height: 24px;
      border-radius: 8px;
      border: 1px solid #fff2c2;
      background: linear-gradient(180deg, #ffe9a8, #b87d16);
      z-index: 2;
    }
    .lid {
      position: relative;
      z-index: 2;
      width: min(348px, 82vw);
      height: 64px;
      border-radius: 12px;
      border: 1px solid rgba(255,216,122,0.45);
      background: linear-gradient(180deg, #a8243a, #8b1e2f, #6b1221);
      box-shadow: 0 14px 30px rgba(0,0,0,0.55);
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      transition: transform 450ms ease, opacity 450ms ease;
    }
    .lid-ribbon {
      position: absolute;
      inset: 0 auto 0 50%;
      width: 40px;
      transform: translateX(-50%);
      background: linear-gradient(90deg, #c88e22, #ffe29a, #b67a14);
    }
    .lid-banner {
      position: relative;
      z-index: 2;
      background: rgba(27,10,16,0.92);
      border: 1px solid rgba(255,226,154,0.6);
      border-radius: 6px;
      padding: 6px 16px;
      font-size: clamp(11px, 2.8vw, 14px);
      font-weight: 700;
      letter-spacing: 0.14em;
      color: #ffe29a;
      white-space: nowrap;
    }
    .box-body {
      position: relative;
      margin-top: -4px;
      width: min(320px, 76vw);
      height: 225px;
      border-radius: 0 0 16px 16px;
      border: 1px solid rgba(255,216,122,0.3);
      border-top: 0;
      background: linear-gradient(180deg, #7b1728, #681220, #460b15);
      box-shadow: 0 28px 60px rgba(0,0,0,0.75);
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }
    .ribbon-v {
      position: absolute;
      inset: 0 auto 0 50%;
      width: 40px;
      transform: translateX(-50%);
      background: linear-gradient(90deg, #b87f19, #ffe08e, #a66d10);
    }
    .ribbon-h {
      position: absolute;
      inset: 50% 0 auto 0;
      height: 36px;
      transform: translateY(-50%);
      background: linear-gradient(180deg, #ffe08e, #d99d2d, #9e6a10);
    }
    .plaque {
      position: relative;
      z-index: 2;
      background: linear-gradient(180deg, rgba(23,12,20,0.95), rgba(13,8,13,0.95));
      border: 1px solid rgba(255,226,154,0.7);
      border-radius: 12px;
      padding: 16px 24px;
      box-shadow: 0 12px 28px rgba(0,0,0,0.65);
    }
    .plaque-title {
      display: block;
      font-size: clamp(20px, 4.5vw, 26px);
      font-weight: 800;
      letter-spacing: 0.16em;
      color: #ffe29a;
    }
    .plaque-sub {
      display: block;
      margin-top: 8px;
      font-size: 12px;
      letter-spacing: 0.08em;
      color: rgba(230,213,184,0.85);
    }
    .finale-wrap {
      pointer-events: none;
      max-width: 960px;
      margin-bottom: 10vh;
      animation: reveal 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }
    .finale-name {
      margin: 0;
      font-size: clamp(28px, 5.4vw, 60px);
      font-weight: 800;
      line-height: 1.18;
      letter-spacing: 0.1em;
      background: linear-gradient(180deg, #fff8dc 0%, #f5c451 55%, #e09f2d 100%);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
      filter: drop-shadow(0 6px 26px rgba(245,196,81,0.45));
      text-wrap: balance;
    }
    .controls {
      position: fixed;
      top: 18px;
      right: 18px;
      z-index: 20;
      display: flex;
      gap: 10px;
    }
    .ctrl-btn {
      min-height: 40px;
      padding: 8px 16px;
      border-radius: 10px;
      border: 1px solid rgba(255,226,154,0.3);
      background: rgba(14,19,35,0.78);
      color: #f8f5ee;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      backdrop-filter: blur(8px);
      white-space: nowrap;
    }
    .ctrl-btn:hover { background: rgba(28,37,66,0.9); }
    @keyframes breathe {
      0%, 100% { transform: translateY(0) scale(1); }
      50% { transform: translateY(-7px) scale(1.015); }
    }
    @keyframes wobble {
      0%, 100% { transform: rotate(0) scale(1); }
      25% { transform: rotate(-3deg) scale(1.04); }
      75% { transform: rotate(3deg) scale(1.04); }
    }
    @keyframes reveal {
      0% { opacity: 0; transform: translateY(24px) scale(0.92); filter: blur(8px); }
      100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
    }
    @keyframes shake {
      0%, 100% { transform: translate3d(0,0,0); }
      20% { transform: translate3d(-8px,6px,0); }
      40% { transform: translate3d(8px,-6px,0); }
      60% { transform: translate3d(-5px,-4px,0); }
      80% { transform: translate3d(5px,4px,0); }
    }
    .shake { animation: shake 0.45s ease both; }
  </style>
</head>
<body>
  <canvas id="stage-canvas" aria-hidden="true"></canvas>

  <div class="controls">
    <button id="replay-btn" class="ctrl-btn hidden" type="button">Replay</button>
    <button id="sound-btn" class="ctrl-btn" type="button">Sound On</button>
  </div>

  <main id="app-root" class="screen">
    <button id="gift-box" class="gift-btn" type="button" aria-label="Open Surprise Gift Box Surprise for ISSW ORISSO">
      <div id="gift-bow" class="bow">
        <div class="bow-loop bow-left"></div>
        <div class="bow-knot"></div>
        <div class="bow-loop bow-right"></div>
      </div>
      <div id="gift-lid" class="lid">
        <div class="lid-ribbon"></div>
        <span class="lid-banner font-display">Surprise Gift Box Surprise</span>
      </div>
      <div class="box-body">
        <div class="ribbon-v"></div>
        <div class="ribbon-h"></div>
        <div class="plaque">
          <span class="plaque-title font-display">ISSW ORISSO</span>
          <span class="plaque-sub">Tap to Open Gift</span>
        </div>
      </div>
    </button>

    <div id="finale-banner" class="finale-wrap hidden">
      <h1 class="finale-name font-display">ISSW ORISSO RAJAPANSS RAJBANSHI</h1>
    </div>
  </main>

  <script>
    (function () {
      const canvas = document.getElementById('stage-canvas');
      const ctx = canvas.getContext('2d');
      const appRoot = document.getElementById('app-root');
      const giftBox = document.getElementById('gift-box');
      const giftBow = document.getElementById('gift-bow');
      const giftLid = document.getElementById('gift-lid');
      const finaleBanner = document.getElementById('finale-banner');
      const replayBtn = document.getElementById('replay-btn');
      const soundBtn = document.getElementById('sound-btn');

      let muted = false;
      let audioCtx = null;
      let stage = 'idle';
      let explosionStart = 0;
      let flashAlpha = 0;
      let nextAutoRocket = 0;
      let width = window.innerWidth;
      let height = window.innerHeight;

      const COLORS = ['#F5C451','#FF6B8B','#4EE2C0','#FFB347','#FF4D6D','#7BDFF2','#FFE699','#C77DFF'];
      const FLOWER_PALETTES = [
        {petal:'#FF4D6D',inner:'#FF8FA3',center:'#FFE066'},
        {petal:'#F59E0B',inner:'#FCD34D',center:'#78350F'},
        {petal:'#FB7185',inner:'#FECDD3',center:'#FDE047'},
        {petal:'#E11D48',inner:'#FDA4AF',center:'#FBBF24'},
        {petal:'#F472B6',inner:'#FBCFE8',center:'#FEF08A'},
        {petal:'#A855F7',inner:'#E9D5FF',center:'#FDE047'}
      ];

      const stars = Array.from({length: 80}, () => ({
        x: Math.random(), y: Math.random() * 0.78,
        r: 0.6 + Math.random() * 1.4, phase: Math.random() * Math.PI * 2, speed: 0.8 + Math.random() * 1.8
      }));
      const garden = Array.from({length: 32}, (_, i) => {
        const pal = FLOWER_PALETTES[i % FLOWER_PALETTES.length];
        const layer = i % 3;
        return {
          xRatio: Math.max(0.03, Math.min(0.97, (i + 0.3 + Math.random() * 0.4) / 32)),
          baseYOffset: layer * 14 + Math.random() * 12,
          stemHeight: (layer === 0 ? 92 : layer === 1 ? 68 : 48) + Math.random() * 48,
          curve: (Math.random() - 0.5) * 30,
          petalCount: 6 + (i % 5) * 2,
          radius: (layer === 0 ? 16 : 13) + Math.random() * 8,
          petalColor: pal.petal, innerColor: pal.inner, centerColor: pal.center,
          delay: 0.15 + Math.random() * 0.9, swayOffset: Math.random() * Math.PI * 2, layer
        };
      }).sort((a, b) => a.layer - b.layer);

      const particles = [];
      const shockwaves = [];
      const rockets = [];
      let scheduled = [];

      function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      resize();
      window.addEventListener('resize', resize);

      function getAudio() {
        if (muted) return null;
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        if (!audioCtx) audioCtx = new Ctx();
        if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
        return audioCtx;
      }

      function boomSound() {
        const c = getAudio();
        if (!c) return;
        const now = c.currentTime;
        const osc = c.createOscillator();
        const g = c.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(140, now);
        osc.frequency.exponentialRampToValueAtTime(26, now + 0.65);
        g.gain.setValueAtTime(0.65, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.75);
        osc.connect(g); g.connect(c.destination);
        osc.start(now); osc.stop(now + 0.78);
      }

      function rocketSound(freqStart, freqEnd) {
        const c = getAudio();
        if (!c) return;
        const now = c.currentTime;
        const osc = c.createOscillator();
        const g = c.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freqStart, now);
        osc.frequency.exponentialRampToValueAtTime(freqEnd, now + 0.4);
        g.gain.setValueAtTime(0.05, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.44);
        osc.connect(g); g.connect(c.destination);
        osc.start(now); osc.stop(now + 0.46);
      }

      function launchRocket(sx, tx, ty) {
        const sy = height - 24;
        const frames = 32 + Math.random() * 14;
        rocketSound(260, 920);
        rockets.push({
          x: sx, y: sy,
          vx: (tx - sx) / frames,
          vy: -(sy - ty) / frames - 0.12 * frames * 0.5,
          targetY: ty,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          trail: []
        });
      }

      function burstFirework(x, y, color) {
        rocketSound(980, 320);
        const sec = COLORS[Math.floor(Math.random() * COLORS.length)];
        shockwaves.push({ x, y, r: 4, maxR: 65, alpha: 0.55, color, lw: 2 });
        for (let i = 0; i < 68; i++) {
          const a = (Math.PI * 2 * i) / 68 + (Math.random() - 0.5) * 0.14;
          const sp = 1.6 + Math.random() * 5.2;
          particles.push({
            x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
            size: 1.8 + Math.random() * 2.4, color: i % 3 === 0 ? sec : color,
            alpha: 1, decay: 0.011 + Math.random() * 0.012, gravity: 0.055, drag: 0.965
          });
        }
      }

      function openGift() {
        if (stage !== 'idle') return;
        stage = 'exploding';
        giftBox.classList.add('exploding');
        giftBow.style.transform = 'translateY(-48px) rotate(-12deg)';
        giftBow.style.opacity = '0';
        giftLid.style.transform = 'translateY(-96px) rotate(-6deg) scale(1.1)';
        giftLid.style.opacity = '0';
        appRoot.classList.add('shake');
        boomSound();

        explosionStart = performance.now();
        flashAlpha = 0.85;
        const cx = width * 0.5, cy = height * 0.5;
        shockwaves.push(
          { x: cx, y: cy, r: 12, maxR: Math.max(width, height) * 0.52, alpha: 0.95, color: '#FFE29A', lw: 5 },
          { x: cx, y: cy, r: 6, maxR: Math.max(width, height) * 0.36, alpha: 0.85, color: '#FF5D73', lw: 3.5 }
        );
        for (let i = 0; i < 140; i++) {
          const a = Math.random() * Math.PI * 2;
          const sp = 2.8 + Math.random() * 11;
          particles.push({
            x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 1.5,
            size: 2.2 + Math.random() * 3.6, color: COLORS[i % COLORS.length],
            alpha: 1, decay: 0.01 + Math.random() * 0.01, gravity: 0.11, drag: 0.96
          });
        }
        scheduled = [
          { at: 320, xr: 0.22, yr: 0.24, fired: false },
          { at: 500, xr: 0.78, yr: 0.23, fired: false },
          { at: 700, xr: 0.50, yr: 0.17, fired: false },
          { at: 950, xr: 0.34, yr: 0.20, fired: false },
          { at: 1180, xr: 0.66, yr: 0.20, fired: false }
        ];
        nextAutoRocket = performance.now() + 1900;

        setTimeout(() => {
          giftBox.classList.add('hidden');
          finaleBanner.classList.remove('hidden');
          replayBtn.classList.remove('hidden');
          stage = 'finale';
        }, 420);
      }

      function resetExperience() {
        stage = 'idle';
        explosionStart = 0;
        particles.length = 0;
        shockwaves.length = 0;
        rockets.length = 0;
        giftBox.classList.remove('hidden', 'exploding');
        giftBow.style.transform = '';
        giftBow.style.opacity = '';
        giftLid.style.transform = '';
        giftLid.style.opacity = '';
        appRoot.classList.remove('shake');
        finaleBanner.classList.add('hidden');
        replayBtn.classList.add('hidden');
      }

      giftBox.addEventListener('click', openGift);
      replayBtn.addEventListener('click', resetExperience);
      soundBtn.addEventListener('click', () => {
        muted = !muted;
        soundBtn.textContent = muted ? 'Sound Off' : 'Sound On';
      });
      window.addEventListener('click', (e) => {
        if (stage === 'finale' && e.target === canvas) {
          launchRocket(e.clientX, e.clientX, e.clientY);
        }
      });

      function drawFlower(f, elapsedSec, timeSec) {
        const raw = Math.max(0, Math.min(1, (elapsedSec - f.delay) / 0.85));
        if (raw <= 0) return;
        const grow = 1 - Math.pow(1 - raw, 3);
        const hp = Math.max(0, Math.min(1, (raw - 0.35) / 0.65));
        const headScale = hp <= 0 ? 0 : 1 - Math.pow(1 - hp, 3) * Math.cos(hp * Math.PI * 1.2);
        const bx = f.xRatio * width;
        const by = height - f.baseYOffset;
        const sway = Math.sin(timeSec * 1.45 + f.swayOffset) * 7 * grow;
        const tx = bx + f.curve * grow + sway;
        const ty = by - f.stemHeight * grow;

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.quadraticCurveTo(bx + f.curve * 0.45 + sway * 0.45, by - f.stemHeight * 0.52 * grow, tx, ty);
        ctx.strokeStyle = f.layer === 0 ? '#1F7A4C' : '#2CA064';
        ctx.lineWidth = f.layer === 0 ? 3.2 : 2.4;
        ctx.lineCap = 'round';
        ctx.stroke();

        if (headScale > 0.02) {
          ctx.translate(tx, ty);
          const r = f.radius * Math.max(0, headScale);
          ctx.fillStyle = f.petalColor;
          for (let p = 0; p < f.petalCount; p++) {
            ctx.save();
            ctx.rotate((Math.PI * 2 * p) / f.petalCount);
            ctx.beginPath();
            ctx.ellipse(r * 0.62, 0, r * 0.55, r * 0.34, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
          ctx.fillStyle = f.innerColor;
          for (let p = 0; p < f.petalCount; p++) {
            ctx.save();
            ctx.rotate((Math.PI * 2 * p) / f.petalCount + Math.PI / f.petalCount);
            ctx.beginPath();
            ctx.ellipse(r * 0.38, 0, r * 0.34, r * 0.22, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
          ctx.fillStyle = f.centerColor;
          ctx.beginPath();
          ctx.arc(0, 0, r * 0.28, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      function frame(now) {
        const timeSec = now * 0.001;
        const bg = ctx.createRadialGradient(width * 0.5, height * 0.42, 40, width * 0.5, height * 0.5, Math.max(width, height) * 0.82);
        bg.addColorStop(0, '#141B33');
        bg.addColorStop(0.55, '#0B0F1D');
        bg.addColorStop(1, '#060811');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, width, height);

        for (const s of stars) {
          const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(timeSec * s.speed + s.phase));
          ctx.fillStyle = 'rgba(255,244,214,' + (tw * 0.72) + ')';
          ctx.beginPath();
          ctx.arc(s.x * width, s.y * height, s.r, 0, Math.PI * 2);
          ctx.fill();
        }

        if (stage !== 'idle' && explosionStart > 0) {
          const elapsedMs = now - explosionStart;
          const elapsedSec = elapsedMs * 0.001;
          for (const item of scheduled) {
            if (!item.fired && elapsedMs >= item.at) {
              item.fired = true;
              launchRocket(width * item.xr, width * item.xr, height * item.yr);
            }
          }
          if (stage === 'finale' && now >= nextAutoRocket) {
            launchRocket(width * (0.15 + Math.random() * 0.7), width * (0.18 + Math.random() * 0.64), height * (0.13 + Math.random() * 0.27));
            nextAutoRocket = now + 900 + Math.random() * 600;
          }

          ctx.save();
          ctx.globalAlpha = Math.min(1, elapsedSec / 0.7);
          const hillTop = height - 42;
          const hg = ctx.createLinearGradient(0, hillTop - 40, 0, height);
          hg.addColorStop(0, '#0F2B1D');
          hg.addColorStop(1, '#07150E');
          ctx.fillStyle = hg;
          ctx.beginPath();
          ctx.moveTo(0, height);
          ctx.lineTo(0, hillTop);
          ctx.quadraticCurveTo(width * 0.5, hillTop - 22, width, hillTop - 16);
          ctx.lineTo(width, height);
          ctx.closePath();
          ctx.fill();
          ctx.restore();

          for (const f of garden) drawFlower(f, elapsedSec, timeSec);
        }

        for (let i = rockets.length - 1; i >= 0; i--) {
          const r = rockets[i];
          r.trail.push({x: r.x, y: r.y});
          if (r.trail.length > 14) r.trail.shift();
          r.x += r.vx; r.y += r.vy; r.vy += 0.12;
          for (let t = 0; t < r.trail.length; t++) {
            const ratio = (t + 1) / r.trail.length;
            ctx.fillStyle = 'rgba(255,226,154,' + (ratio * 0.65) + ')';
            ctx.beginPath();
            ctx.arc(r.trail[t].x, r.trail[t].y, ratio * 2.5, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.fillStyle = '#FFF9E6';
          ctx.beginPath();
          ctx.arc(r.x, r.y, 3, 0, Math.PI * 2);
          ctx.fill();
          if (r.y <= r.targetY || r.vy >= -0.4) {
            burstFirework(r.x, r.y, r.color);
            rockets.splice(i, 1);
          }
        }

        for (let i = shockwaves.length - 1; i >= 0; i--) {
          const sw = shockwaves[i];
          sw.r += (sw.maxR - sw.r) * 0.14 + 3;
          sw.alpha *= 0.92;
          ctx.save();
          ctx.strokeStyle = sw.color;
          ctx.globalAlpha = Math.max(0, sw.alpha);
          ctx.lineWidth = sw.lw;
          ctx.beginPath();
          ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
          if (sw.alpha <= 0.02 || sw.r >= sw.maxR) shockwaves.splice(i, 1);
        }

        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.vx *= p.drag; p.vy *= p.drag; p.vy += p.gravity;
          p.x += p.vx; p.y += p.vy; p.alpha -= p.decay;
          if (p.alpha <= 0.01) { particles.splice(i, 1); continue; }
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        if (flashAlpha > 0.01) {
          ctx.fillStyle = 'rgba(255,240,200,' + flashAlpha + ')';
          ctx.fillRect(0, 0, width, height);
          flashAlpha *= 0.84;
        }
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    })();
  </script>
</body>
</html>`;
}
