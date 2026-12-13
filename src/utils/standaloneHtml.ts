import {
  PAGE_SPEECH_SCRIPTS,
  PHOTO_SLIDES,
} from '../components/CinematicPages';

export function buildStandaloneHtml(embeddedSources?: string[]): string {
  const slidesJson = JSON.stringify(
    PHOTO_SLIDES.map((s, idx) => ({
      src: embeddedSources?.[idx] ?? s.src,
      alt: s.alt,
      objectPosition: s.objectPosition,
      direction: s.direction,
      chapterTitle: s.chapterTitle,
      story: s.story,
      detail: s.detail,
    })),
  );
  const speechesJson = JSON.stringify(PAGE_SPEECH_SCRIPTS);

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Surprise Gift — Ishwor Rajbanshi | CEO, Athlete Marketing</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Great+Vibes&family=Noto+Sans+Devanagari:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    *, *::before, *::after { box-sizing: border-box; }
    html, body {
      margin: 0; padding: 0; width: 100%; min-height: 100%;
      background: #050d24; color: #f8f5ee;
      font-family: 'Plus Jakarta Sans', 'Noto Sans Devanagari', system-ui, sans-serif;
      overflow-x: hidden; -webkit-tap-highlight-color: transparent; touch-action: manipulation;
    }
    .font-display { font-family: 'Cinzel', 'Noto Sans Devanagari', Georgia, serif; }
    .font-signature { font-family: 'Great Vibes', cursive; }
    #stage-canvas { position: fixed; inset: 0; width: 100%; height: 100%; display: block; }
    .hidden { display: none !important; }
    .controls {
      position: fixed; top: 16px; right: 16px; z-index: 30;
      display: flex; flex-wrap: wrap; gap: 8px; justify-content: flex-end;
    }
    .ctrl-btn {
      min-height: 44px; padding: 8px 14px; border-radius: 10px;
      border: 1px solid rgba(250,204,21,0.32); background: rgba(7,21,53,0.85);
      color: #f8f5ee; font-size: 13px; font-weight: 600; cursor: pointer;
      backdrop-filter: blur(8px); white-space: nowrap;
    }
    .ctrl-btn:hover { background: rgba(16,41,102,0.92); }
    main {
      position: relative; z-index: 20; min-height: 100dvh; width: 100%;
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      padding: 64px 14px 32px;
    }
    .gift-btn {
      position: relative; background: none; border: 0; padding: 18px; cursor: pointer;
      color: inherit; display: flex; flex-direction: column; align-items: center;
      animation: breathe 3.1s ease-in-out infinite; transition: transform 250ms ease;
    }
    .gift-btn:hover { transform: scale(1.03); }
    .gift-btn.exploding { animation: wobble 0.4s ease-in-out infinite; pointer-events: none; }
    .bow { display: flex; align-items: flex-end; justify-content: center; margin-bottom: -10px; z-index: 3; transition: all 450ms ease; }
    .bow-loop { width: 62px; height: 46px; border: 2px solid #fef08a; background: linear-gradient(135deg,#fef08a,#facc15,#b45309); }
    .bow-left { border-radius: 30px 16px 6px 26px; margin-right: -10px; transform: rotate(-12deg); }
    .bow-right { border-radius: 16px 30px 26px 6px; margin-left: -10px; transform: rotate(12deg); }
    .bow-knot { width: 32px; height: 28px; border-radius: 10px; border: 2px solid #fef9c3; background: linear-gradient(180deg,#fef08a,#ca8a04); z-index: 2; }
    .lid {
      position: relative; z-index: 2; width: min(374px, 86vw); height: 68px; border-radius: 12px;
      border: 2px solid rgba(253,224,71,0.65); background: linear-gradient(180deg,#1d4ed8,#1e3a8a,#172554);
      box-shadow: 0 16px 36px rgba(0,0,0,0.65); display: flex; align-items: center; justify-content: center; overflow: hidden;
      transition: all 450ms ease;
    }
    .lid-ribbon { position: absolute; inset: 0 auto 0 50%; width: 44px; transform: translateX(-50%); background: linear-gradient(90deg,#ca8a04,#fef08a,#b45309); }
    .lid-banner { position: relative; z-index: 2; background: rgba(8,18,46,0.95); border: 1px solid rgba(254,240,138,0.75); border-radius: 8px; padding: 6px 18px; font-size: 13px; font-weight: 700; letter-spacing: 0.18em; color: #fef08a; }
    .box-body {
      position: relative; margin-top: -4px; width: min(342px, 80vw); height: 248px; border-radius: 0 0 16px 16px;
      border: 2px solid rgba(253,224,71,0.45); border-top: 0; background: linear-gradient(180deg,#1e3a8a,#172554,#0b1437);
      box-shadow: 0 30px 70px rgba(0,0,0,0.82); display: flex; align-items: center; justify-content: center; overflow: hidden;
    }
    .ribbon-v { position: absolute; inset: 0 auto 0 50%; width: 44px; transform: translateX(-50%); background: linear-gradient(90deg,#b45309,#fef08a,#a16207); }
    .ribbon-h { position: absolute; inset: 50% 0 auto 0; height: 40px; transform: translateY(-50%); background: linear-gradient(180deg,#fef08a,#eab308,#a16207); }
    .plaque {
      position: relative; z-index: 2; background: linear-gradient(180deg,rgba(7,17,46,0.95),rgba(4,9,27,0.95));
      border: 2px solid rgba(254,240,138,0.85); border-radius: 12px; padding: 18px 30px; text-align: center;
      box-shadow: 0 14px 32px rgba(0,0,0,0.75);
    }
    .plaque-title { display: block; font-size: clamp(24px, 5vw, 32px); font-weight: 800; color: #fef08a; letter-spacing: 0.08em; }
    .plaque-sub { display: block; margin-top: 8px; font-size: 13px; font-weight: 600; color: #93c5fd; letter-spacing: 0.08em; }

    .stage-box { width: min(980px, 100%); }
    .panel {
      border-radius: 18px; border: 1px solid rgba(250,204,21,0.38);
      background: rgba(7,21,53,0.88); box-shadow: 0 24px 70px rgba(0,0,0,0.74);
      backdrop-filter: blur(10px);
    }
    .panel-gold { border-color: rgba(250,204,21,0.45); background: rgba(27,20,5,0.86); }
    .slide-left { animation: slideFromLeft 0.65s cubic-bezier(0.16,1,0.3,1) forwards; }
    .slide-right { animation: slideFromRight 0.65s cubic-bezier(0.16,1,0.3,1) forwards; }
    .rise-bottom { opacity: 0; animation: riseBottom 0.7s cubic-bezier(0.16,1,0.3,1) forwards; }
    .ceo-pop { opacity: 0; display: inline-block; animation: ceoPop 0.5s cubic-bezier(0.16,1,0.3,1) forwards; }
    .letter-in { opacity: 0; display: inline-block; animation: letterIn 0.42s cubic-bezier(0.16,1,0.3,1) forwards; }

    .slide-grid { display: grid; grid-template-columns: 1fr; overflow: hidden; }
    @media (min-width: 900px) { .slide-grid { grid-template-columns: 1fr 1fr; } }
    .slide-photo-wrap { position: relative; height: 340px; overflow: hidden; background: #040b1e; }
    @media (min-width: 900px) { .slide-photo-wrap { height: 500px; } }
    .slide-photo { width: 100%; height: 100%; object-fit: cover; animation: photoCinematic 3.9s cubic-bezier(0.16,1,0.3,1) forwards; }
    .slide-body { padding: 28px; display: flex; flex-direction: column; justify-content: center; text-align: left; }
    .nav-strip { margin-top: 16px; border-radius: 12px; border: 1px solid rgba(96,165,250,0.22); background: rgba(6,17,44,0.85); padding: 12px 16px; }
    .progress-track { height: 6px; width: 100%; border-radius: 99px; background: rgba(255,255,255,0.12); overflow: hidden; }
    .progress-fill { height: 100%; width: 0%; background: linear-gradient(90deg,#38bdf8,#60a5fa,#facc15); }
    .slide-actions { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-top: 12px; flex-wrap: wrap; }

    .letter-card {
      position: relative; width: min(760px, 100%); border-radius: 18px;
      border: 1px solid rgba(250,204,21,0.45);
      background: linear-gradient(180deg, rgba(12,32,82,0.95), rgba(5,14,38,0.96));
      padding: clamp(22px, 4vw, 44px); box-shadow: 0 30px 80px rgba(0,0,0,0.82);
      text-align: left;
    }
    .letter-head { border-bottom: 1px solid rgba(250,204,21,0.25); padding-bottom: 18px; display: flex; justify-content: space-between; align-items: center; gap: 14px; flex-wrap: wrap; }
    .letter-body p { font-size: 15px; line-height: 1.7; color: #e9e2d4; margin: 14px 0; }
    .sig-row { margin-top: 28px; padding-top: 20px; border-top: 1px solid rgba(250,204,21,0.25); display: flex; justify-content: space-between; align-items: flex-end; gap: 20px; flex-wrap: wrap; }
    .sig-path { stroke-dasharray: 620; stroke-dashoffset: 620; animation: drawSig 2.1s ease 0.4s forwards; }
    .seal {
      width: 78px; height: 78px; border-radius: 50%; border: 2px dashed rgba(250,204,21,0.75);
      background: rgba(10,25,65,0.85); display: flex; flex-direction: column; align-items: center; justify-content: center;
      text-align: center; font-size: 10px; font-weight: 700; color: #facc15;
    }

    @keyframes breathe { 0%,100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-9px) scale(1.02); } }
    @keyframes wobble { 0%,100% { transform: rotate(0); } 25% { transform: rotate(-3.5deg) scale(1.04); } 75% { transform: rotate(3.5deg) scale(1.04); } }
    @keyframes slideFromLeft { 0% { opacity: 0; transform: translate3d(-68px,0,0) scale(0.95); } 100% { opacity: 1; transform: translate3d(0,0,0) scale(1); } }
    @keyframes slideFromRight { 0% { opacity: 0; transform: translate3d(68px,0,0) scale(0.95); } 100% { opacity: 1; transform: translate3d(0,0,0) scale(1); } }
    @keyframes riseBottom { 0% { opacity: 0; transform: translate3d(0,52px,0) scale(0.95); } 100% { opacity: 1; transform: translate3d(0,0,0) scale(1); } }
    @keyframes ceoPop { 0% { opacity: 0; transform: translate3d(-44px,0,0) scale(0.6); } 65% { opacity: 1; transform: translate3d(4px,0,0) scale(1.08); } 100% { opacity: 1; transform: translate3d(0,0,0) scale(1); } }
    @keyframes letterIn { 0% { opacity: 0; transform: translate3d(38px,-8px,0) scale(0.75); } 70% { opacity: 1; transform: translate3d(-3px,0,0) scale(1.06); } 100% { opacity: 1; transform: translate3d(0,0,0) scale(1); } }
    @keyframes photoCinematic { 0% { opacity: 0; transform: scale(1.12) translate3d(0,14px,0); } 100% { opacity: 1; transform: scale(1) translate3d(0,0,0); } }
    @keyframes drawSig { to { stroke-dashoffset: 0; } }
    @keyframes shake { 0%,100%{transform:translate3d(0,0,0)} 20%{transform:translate3d(-7px,5px,0)} 40%{transform:translate3d(7px,-5px,0)} 60%{transform:translate3d(-4px,-3px,0)} 80%{transform:translate3d(4px,3px,0)} }
    .shake { animation: shake 0.42s ease both; }
  </style>
</head>
<body>
  <canvas id="stage-canvas" aria-hidden="true"></canvas>

  <div class="controls">
    <button id="replay-btn" class="ctrl-btn hidden" type="button">Replay</button>
    <button id="sound-btn" class="ctrl-btn" type="button">Audio</button>
  </div>

  <main id="app-root">
    <button id="gift-box" class="gift-btn" type="button" aria-label="Open Surprise Gift">
      <div id="gift-bow" class="bow">
        <div class="bow-loop bow-left"></div>
        <div class="bow-knot"></div>
        <div class="bow-loop bow-right"></div>
      </div>
      <div id="gift-lid" class="lid">
        <div class="lid-ribbon"></div>
        <span class="lid-banner font-display">ATHLETE MARKETING</span>
      </div>
      <div class="box-body">
        <div class="ribbon-v"></div>
        <div class="ribbon-h"></div>
        <div class="plaque">
          <span class="plaque-title font-display">Surprise Gift</span>
          <span class="plaque-sub">Tap to Open Surprise</span>
        </div>
      </div>
    </button>

    <section id="pages-section" class="stage-box hidden"></section>

    <section id="letter-section" class="letter-card slide-left hidden">
      <div class="letter-head">
        <div>
          <div style="font-size:12px;font-weight:700;letter-spacing:0.2em;color:#facc15;text-transform:uppercase;">Athlete Marketing · Office of the CEO</div>
          <h1 class="font-display" style="margin:6px 0 0;font-size:clamp(24px,4vw,34px);color:#fffbeb;">Congratulations Letter</h1>
        </div>
        <div style="padding:8px 14px;border-radius:10px;border:1px solid rgba(250,204,21,0.4);background:rgba(10,30,74,0.8);font-size:12px;">
          <div style="font-weight:700;color:#fef08a;">CEO Appointment</div>
          <div style="color:#bae6fd;">Age 18 · Milestone</div>
        </div>
      </div>
      <div class="letter-body">
        <p style="font-weight:700;color:#fef08a;font-size:17px;">प्रिय Ishwor Rajbanshi,</p>
        <p>दिल की गहराइयों से हार्दिक बधाई! अनगिनत बिना सोए गुज़री रातों, खामोश संघर्ष और कभी हार न मानने वाले जज़्बे के दम पर आज आपने मात्र <strong style="color:#facc15;">१८ वर्ष की उम्र में</strong> <strong style="color:#38bdf8;">Athlete Marketing</strong> के <strong style="color:#facc15;">Chief Executive Officer (CEO)</strong> का यह गौरवशाली मुकाम हासिल किया है।</p>
        <p>जब रास्ते बंद थे और हर कदम पर इम्तिहान था, तब भी आपने मुस्कुराकर अपने सपने को ज़िंदा रखा। यह सफलता और यह प्रस्तुति आपकी उसी सच्ची मेहनत, त्याग और अटूट विश्वास का जीता-जागता प्रमाण है।</p>
        <p style="color:#cbd5e1;font-size:13px;">Congratulations on becoming CEO of Athlete Marketing at Age 18—your hard work, silent sacrifice, and courage have turned struggle into history.</p>
      </div>
      <div class="sig-row">
        <div>
          <div style="font-size:12px;color:#bae6fd;">Original Signature</div>
          <svg viewBox="0 0 320 82" style="width:230px;height:66px;overflow:visible;margin-top:4px;">
            <path class="sig-path" d="M14 58 C 22 22, 34 14, 30 56 C 28 66, 40 38, 48 42 C 52 44, 46 58, 56 54 C 66 50, 74 20, 76 16 C 74 36, 70 58, 76 54 C 82 50, 88 38, 94 42 C 98 46, 94 56, 102 52 C 110 48, 114 38, 120 44 C 124 48, 122 56, 130 52 C 142 46, 148 24, 152 16 C 146 42, 142 58, 152 48 C 160 40, 172 38, 176 46 C 180 54, 166 58, 178 52 C 194 44, 206 24, 212 18 C 204 42, 198 58, 208 50 C 216 44, 224 40, 232 48 C 238 54, 246 44, 256 46 C 272 48, 288 42, 304 38" fill="none" stroke="#FEF08A" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" />
            <path class="sig-path" d="M20 69 C 95 62, 205 60, 298 64" fill="none" stroke="#FACC15" stroke-width="1.6" stroke-linecap="round" opacity="0.7" />
          </svg>
          <div class="font-signature" style="font-size:28px;color:#fef08a;margin-top:-8px;">Ishwor Rajbanshi</div>
          <div style="font-size:12px;font-weight:600;color:#eff6ff;">Ishwor Rajbanshi · CEO, Athlete Marketing (Age 18)</div>
        </div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:12px;">
          <div class="seal">
            <span>OFFICIAL</span>
            <span class="font-display" style="font-size:13px;color:#fef9c3;">CEO</span>
            <span>AGE 18</span>
          </div>
          <button id="view-journey-btn" class="ctrl-btn" type="button">View Journey Again</button>
        </div>
      </div>
    </section>
  </main>

  <script>
    (function () {
      const SLIDES = ${slidesJson};
      const SPEECHES = ${speechesJson};
      const DURATIONS = [3800, 4000, 4000, 4000, 4000, 4000];
      const BG_PALETTES = [
        {in:[18,56,138], out:[5,14,42]},
        {in:[94,68,8], out:[8,23,62]},
        {in:[12,68,128], out:[4,16,44]},
        {in:[104,74,10], out:[10,24,58]},
        {in:[16,62,148], out:[5,16,46]},
        {in:[92,66,8], out:[7,20,56]},
        {in:[22,58,136], out:[6,15,42]}
      ];
      // Strictly Blue, Cyan, Yellow-Gold, Emerald (NO RED)
      const COLORS = ['#FACC15','#38BDF8','#FEF08A','#60A5FA','#34D399','#FDE047','#93C5FD'];
      const THEMES = [
        [{f:523.25,d:0.24},{f:587.33,d:0.24},{f:659.25,d:0.28},{f:783.99,d:0.36},{f:880,d:0.24},{f:783.99,d:0.24},{f:659.25,d:0.38},{f:587.33,d:0.22}],
        [{f:659.25,d:0.32},{f:587.33,d:0.28},{f:523.25,d:0.36},{f:493.88,d:0.28},{f:440,d:0.42},{f:523.25,d:0.26},{f:587.33,d:0.34},{f:659.25,d:0.42}],
        [{f:587.33,d:0.22},{f:659.25,d:0.22},{f:739.99,d:0.28},{f:880,d:0.36},{f:987.77,d:0.24},{f:880,d:0.24},{f:739.99,d:0.32},{f:587.33,d:0.34}],
        [{f:783.99,d:0.24},{f:880,d:0.24},{f:1046.5,d:0.38},{f:987.77,d:0.24},{f:880,d:0.26},{f:783.99,d:0.28},{f:659.25,d:0.3},{f:783.99,d:0.42}],
        [{f:523.25,d:0.2},{f:659.25,d:0.2},{f:783.99,d:0.24},{f:1046.5,d:0.38},{f:880,d:0.22},{f:1046.5,d:0.26},{f:987.77,d:0.24},{f:1046.5,d:0.46}]
      ];

      const canvas = document.getElementById('stage-canvas');
      const ctx = canvas.getContext('2d');
      const appRoot = document.getElementById('app-root');
      const giftBox = document.getElementById('gift-box');
      const giftBow = document.getElementById('gift-bow');
      const giftLid = document.getElementById('gift-lid');
      const pagesSection = document.getElementById('pages-section');
      const letterSection = document.getElementById('letter-section');
      const replayBtn = document.getElementById('replay-btn');
      const soundBtn = document.getElementById('sound-btn');
      const viewJourneyBtn = document.getElementById('view-journey-btn');

      let stage = 'idle', pageIdx = 0, paused = false, muted = false, speaking = false;
      let audioCtx = null, masterGain = null, musicTimer = null, stepIdx = 0, themeIdx = 0, musicOn = false;
      let pageTimer = null, progressRaf = 0, flashAlpha = 0, nextRocket = 0, beatTimers = [];
      let width = window.innerWidth, height = window.innerHeight;
      let curIn = [14,40,104], curOut = [5,13,38];
      const particles = [], rockets = [], shockwaves = [];
      const stars = Array.from({length: 60}, () => ({x:Math.random(), y:Math.random()*0.8, r:0.7+Math.random()*1.2, p:Math.random()*6.28}));

      function resize() {
        width = window.innerWidth; height = window.innerHeight;
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        canvas.width = Math.floor(width * dpr); canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      resize();
      window.addEventListener('resize', resize);

      function getAudio() {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        if (!audioCtx) audioCtx = new Ctx();
        if (audioCtx.state === 'suspended') audioCtx.resume().catch(()=>{});
        return audioCtx;
      }

      function updateDucking() {
        if (!audioCtx || !masterGain) return;
        masterGain.gain.setTargetAtTime(muted ? 0 : (speaking ? 0.25 : 0.72), audioCtx.currentTime, 0.08);
      }

      let speechWatch = null;
      function clearSpeechWatch() {
        if (speechWatch) { clearInterval(speechWatch); speechWatch = null; }
      }

      function speakLady(text, onDone) {
        clearSpeechWatch();
        if (muted || !('speechSynthesis' in window) || !text) {
          if (onDone) onDone();
          return;
        }
        let settled = false;
        function finish() {
          if (settled) return;
          settled = true;
          clearSpeechWatch();
          speaking = false;
          updateDucking();
          if (onDone) onDone();
        }
        try {
          window.speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(text);
          const vs = window.speechSynthesis.getVoices();
          const hiList = vs.filter(v => v.lang.toLowerCase().startsWith('hi'));
          const fVoice = (hiList.find(v => /female|woman|lekha|kalpana|heera|swara|neerja|google हिन्दी|google hindi/i.test(v.name)) || hiList.find(v => !/hemant|madhur|male/i.test(v.name)) || hiList[0]) || vs.find(v => /female|woman|zira|samantha|victoria|karen|veena/i.test(v.name)) || vs.find(v => v.lang.startsWith('en'));
          if (fVoice) u.voice = fVoice;
          u.lang = (fVoice && fVoice.lang) || 'hi-IN';
          u.pitch = 1.08; u.rate = 0.94;
          let started = false;
          const stTime = performance.now();
          u.onstart = () => { started = true; speaking = true; updateDucking(); };
          u.onend = finish;
          u.onerror = finish;
          window.speechSynthesis.speak(u);
          speechWatch = setInterval(() => {
            const el = performance.now() - stTime;
            const sp = window.speechSynthesis.speaking;
            if (started && !sp && el > 800) finish();
            else if (!started && el > 2400 && !sp) finish();
            else if (el > 18000) { try { window.speechSynthesis.cancel(); } catch(e){} finish(); }
          }, 250);
        } catch(e){ finish(); }
      }

      function boomSound() {
        if (muted) return;
        const c = getAudio(); if (!c) return;
        const now = c.currentTime, o = c.createOscillator(), g = c.createGain();
        o.type = 'triangle'; o.frequency.setValueAtTime(160, now); o.frequency.exponentialRampToValueAtTime(24, now + 0.72);
        g.gain.setValueAtTime(0.78, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.88);
        o.connect(g); g.connect(c.destination); o.start(now); o.stop(now + 0.9);
      }

      function beatHit(pitch) {
        if (muted) return;
        const c = getAudio(); if (!c) return;
        const now = c.currentTime, o = c.createOscillator(), g = c.createGain();
        o.type = 'triangle'; o.frequency.setValueAtTime(pitch || 220, now); o.frequency.exponentialRampToValueAtTime(68, now + 0.09);
        g.gain.setValueAtTime(0.16, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
        o.connect(g); g.connect(c.destination); o.start(now); o.stop(now + 0.12);
      }

      function startMusic() {
        const c = getAudio(); if (!c) return;
        stopMusic();
        masterGain = c.createGain();
        masterGain.gain.setValueAtTime(muted ? 0 : 0.72, c.currentTime);
        masterGain.connect(c.destination);
        musicOn = true; stepIdx = 0;
        function tick() {
          if (!musicOn || !audioCtx || !masterGain) return;
          const th = THEMES[themeIdx % THEMES.length];
          const st = th[stepIdx % th.length];
          const t = audioCtx.currentTime + 0.03;
          const o = audioCtx.createOscillator(), g = audioCtx.createGain();
          o.type = 'triangle'; o.frequency.setValueAtTime(st.f, t);
          g.gain.setValueAtTime(0.001, t); g.gain.linearRampToValueAtTime(0.13, t + 0.04);
          g.gain.exponentialRampToValueAtTime(0.001, t + st.d + 0.18);
          o.connect(g); g.connect(masterGain); o.start(t); o.stop(t + st.d + 0.22);

          const tb = audioCtx.createOscillator(), tg = audioCtx.createGain();
          const acc = stepIdx % 2 === 0;
          tb.type = acc ? 'sine' : 'triangle';
          tb.frequency.setValueAtTime(acc ? 142 : 310, t);
          tb.frequency.exponentialRampToValueAtTime(acc ? 58 : 185, t + 0.12);
          tg.gain.setValueAtTime(acc ? 0.2 : 0.09, t); tg.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
          tb.connect(tg); tg.connect(masterGain); tb.start(t); tb.stop(t + 0.16);
          stepIdx++;
          musicTimer = setTimeout(tick, st.d * 1000);
        }
        tick();
      }

      function stopMusic() {
        musicOn = false;
        if (musicTimer) { clearTimeout(musicTimer); musicTimer = null; }
        if (masterGain) { try { masterGain.disconnect(); } catch(e){} masterGain = null; }
      }

      function launchRocket(tx, ty) {
        const sx = width * (0.15 + Math.random() * 0.7), sy = height - 20, frames = 32;
        rockets.push({ x: sx, y: sy, vx: (tx - sx) / frames, vy: -(sy - ty) / frames - 0.12 * frames * 0.5, ty, color: COLORS[Math.floor(Math.random() * COLORS.length)] });
      }

      function clearPageTimers() {
        clearTimeout(pageTimer); cancelAnimationFrame(progressRaf);
        clearSpeechWatch();
        if ('speechSynthesis' in window) try { window.speechSynthesis.cancel(); } catch(e){}
        beatTimers.forEach(clearTimeout); beatTimers = [];
      }

      function renderPage() {
        clearPageTimers();
        const themeMap = [0, 0, 1, 2, 3, 4];
        themeIdx = themeMap[pageIdx] || 0;
        stepIdx = 0;

        let minDone = false, spDone = false, moved = false;
        function tryNext() {
          if (!moved && minDone && spDone && !paused && stage === 'photos') {
            moved = true;
            advancePage();
          }
        }
        if (!paused) {
          speakLady(SPEECHES[pageIdx], () => { spDone = true; tryNext(); });
        }

        const isGold = pageIdx % 2 === 1;
        const pClass = isGold ? 'panel panel-gold' : 'panel';
        let bodyHtml = '';

        if (pageIdx === 0) {
          ['C','E','O'].forEach((_, idx) => beatTimers.push(setTimeout(() => beatHit(220 + idx*55), 120 + idx*250)));
          bodyHtml =
            '<div class="'+pClass+' slide-left" style="padding:52px 24px;text-align:center;">' +
              '<p style="margin:0;font-size:13px;font-weight:700;letter-spacing:0.16em;color:#38bdf8;">संघर्ष से सफलता की कहानी</p>' +
              '<div style="margin-top:20px;display:flex;justify-content:center;gap:clamp(16px,4vw,32px);">' +
                ['C','E','O'].map((ch, idx) => '<span class="ceo-pop font-display" style="animation-delay:'+(120+idx*250)+'ms;font-size:clamp(56px,12vw,116px);font-weight:800;color:#fef08a;text-shadow:0 8px 28px rgba(250,204,21,0.45);">'+ch+'</span>').join('') +
              '</div>' +
              '<div class="rise-bottom" style="animation-delay:950ms;margin-top:28px;">' +
                '<h1 class="font-display" style="margin:0;font-size:clamp(26px,5vw,48px);font-weight:800;letter-spacing:0.12em;color:#eff6ff;">Athlete Marketing</h1>' +
                '<p style="margin:12px 0 0;font-size:clamp(14px,2.2vw,18px);color:#bae6fd;">Ishwor Rajbanshi · उम्र १८ वर्ष · एक प्रेरणादायक सफर</p>' +
              '</div>' +
            '</div>';
        } else if (pageIdx === 1) {
          const letters = 'Congratulations'.split('');
          letters.forEach((_, idx) => { if (idx % 2 === 0) beatTimers.push(setTimeout(() => beatHit(260 + (idx%5)*30), 90 + idx*70)); });
          bodyHtml =
            '<div class="'+pClass+' slide-right" style="padding:52px 20px;text-align:center;">' +
              '<p style="margin:0;font-size:13px;font-weight:700;letter-spacing:0.14em;color:#facc15;">आँसुओं और मेहनत से लिखी गई कामयाबी</p>' +
              '<h1 class="font-display" style="margin:24px 0 0;display:flex;flex-wrap:wrap;justify-content:center;gap:2px;font-size:clamp(28px,6vw,60px);font-weight:800;color:#fef08a;">' +
                letters.map((ch, idx) => '<span class="letter-in" style="animation-delay:'+(90+idx*70)+'ms;">'+ch+'</span>').join('') +
              '</h1>' +
              '<div class="rise-bottom" style="animation-delay:1220ms;margin-top:24px;">' +
                '<p style="margin:0;font-size:clamp(16px,2.5vw,21px);font-weight:700;color:#fef08a;">Ishwor Rajbanshi — CEO, Athlete Marketing</p>' +
                '<p style="margin:8px 0 0;font-size:14px;color:#dbeafe;">जिन्होंने अंधेरी रातों में भी हार नहीं मानी, आज वही १८ साल की उम्र में सफलता की रोशनी बन गए हैं।</p>' +
              '</div>' +
            '</div>';
        } else if (pageIdx >= 2 && pageIdx <= 4) {
          const si = pageIdx - 2, s = SLIDES[si];
          const anim = s.direction === 'left' ? 'slide-left' : 'slide-right';
          bodyHtml =
            '<div class="'+pClass+' slide-grid ' + anim + '">' +
              '<div class="slide-photo-wrap"><img class="slide-photo" src="' + s.src + '" alt="' + s.alt + '" style="object-position:' + s.objectPosition + ';"/></div>' +
              '<div class="slide-body">' +
                '<div style="font-size:13px;font-weight:600;color:#facc15;">अध्याय 0' + (si+1) + ' / 03 · CEO — Athlete Marketing · उम्र १८ वर्ष</div>' +
                '<h1 class="font-display" style="margin:10px 0 4px;font-size:clamp(24px,3.6vw,36px);font-weight:800;color:#fffbeb;">Ishwor Rajbanshi</h1>' +
                '<p style="margin:0;font-size:15px;font-weight:600;color:#38bdf8;">Chief Executive Officer · Athlete Marketing (१८ वर्ष)</p>' +
                '<div style="height:1px;background:rgba(250,204,21,0.2);margin:18px 0;"></div>' +
                '<h2 style="margin:0 0 10px;font-size:18px;font-weight:700;color:#fef08a;">' + s.chapterTitle + '</h2>' +
                '<p style="margin:0 0 10px;font-size:15px;line-height:1.65;color:#eff6ff;">' + s.story + '</p>' +
                '<p style="margin:0;font-size:13px;line-height:1.6;color:#cbd5e1;">' + s.detail + '</p>' +
              '</div>' +
            '</div>';
        } else {
          bodyHtml =
            '<div class="'+pClass+' slide-right" style="padding:44px 24px;text-align:center;">' +
              '<p style="margin:0;font-size:13px;font-weight:700;letter-spacing:0.16em;color:#facc15;">हर संघर्ष सफल हुआ</p>' +
              '<h1 class="font-display" style="margin:12px 0 0;font-size:clamp(24px,4.5vw,44px);font-weight:800;color:#fffbeb;">संघर्ष से शिखर तक का सफर</h1>' +
              '<p style="margin:16px auto 0;max-width:640px;font-size:15px;line-height:1.7;color:#e2e8f0;">कुछ भी आसानी से नहीं मिला—हर कदम पर त्याग था और हर रात एक नई परीक्षा थी। लेकिन सच्ची लगन और मेहनत ने <strong style="color:#38bdf8;">Ishwor Rajbanshi</strong> को मात्र <strong style="color:#facc15;">१८ वर्ष की उम्र में</strong> <strong style="color:#facc15;">Athlete Marketing</strong> का <strong style="color:#38bdf8;">CEO</strong> बना दिया।</p>' +
              '<div style="margin:28px auto 0;max-width:640px;display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:14px;">' +
                '<div style="border:1px solid rgba(56,189,248,0.3);background:rgba(10,30,74,0.7);border-radius:12px;padding:16px;"><div class="font-display" style="font-size:26px;font-weight:800;color:#fef08a;">१८ वर्ष</div><div style="font-size:12px;color:#bae6fd;margin-top:4px;">युवा नेतृत्व</div></div>' +
                '<div style="border:1px solid rgba(250,204,21,0.35);background:rgba(10,30,74,0.7);border-radius:12px;padding:16px;"><div class="font-display" style="font-size:26px;font-weight:800;color:#fef08a;">CEO</div><div style="font-size:12px;color:#bae6fd;margin-top:4px;">Athlete Marketing</div></div>' +
                '<div style="border:1px solid rgba(56,189,248,0.3);background:rgba(10,30,74,0.7);border-radius:12px;padding:16px;"><div class="font-display" style="font-size:26px;font-weight:800;color:#fef08a;">१००%</div><div style="font-size:12px;color:#bae6fd;margin-top:4px;">सच्चा संघर्ष</div></div>' +
              '</div>' +
            '</div>';
        }

        pagesSection.innerHTML =
          bodyHtml +
          '<div class="nav-strip">' +
            '<div class="progress-track"><div id="pfill" class="progress-fill"></div></div>' +
            '<div class="slide-actions">' +
              '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
                Array.from({length:6}, (_,i) => '<button type="button" class="ctrl-btn" data-pidx="'+i+'" style="'+(i===pageIdx?'background:#facc15;color:#09122b;':'')+'">'+(i+1)+'</button>').join('') +
              '</div>' +
              '<div style="display:flex;gap:6px;">' +
                '<button id="prev-p" class="ctrl-btn" type="button">Prev</button>' +
                '<button id="pause-p" class="ctrl-btn" type="button">'+(paused?'Resume':'Pause')+'</button>' +
                '<button id="next-p" class="ctrl-btn" type="button">Next</button>' +
              '</div>' +
            '</div>' +
          '</div>';

        pagesSection.querySelectorAll('[data-pidx]').forEach(btn => {
          btn.addEventListener('click', () => { pageIdx = Number(btn.dataset.pidx); renderPage(); });
        });
        document.getElementById('prev-p').addEventListener('click', () => { if (pageIdx > 0) { pageIdx--; renderPage(); } });
        document.getElementById('next-p').addEventListener('click', advancePage);
        document.getElementById('pause-p').addEventListener('click', () => { paused = !paused; renderPage(); });

        if (!paused) {
          const dur = DURATIONS[pageIdx] || 4000;
          const fill = document.getElementById('pfill');
          const start = performance.now();
          function stepBar(now) {
            const pct = Math.min(100, ((now - start) / dur) * 100);
            if (pct >= 100) {
              minDone = true;
              if (fill) fill.style.width = (spDone ? 100 : 96) + '%';
              tryNext();
              if (!moved && !paused && stage === 'photos') progressRaf = requestAnimationFrame(stepBar);
              return;
            }
            if (fill) fill.style.width = pct + '%';
            if (!paused && stage === 'photos') progressRaf = requestAnimationFrame(stepBar);
          }
          progressRaf = requestAnimationFrame(stepBar);
        }
      }

      function advancePage() {
        if (pageIdx + 1 < 6) { pageIdx++; renderPage(); }
        else { showLetter(); }
      }

      function showLetter() {
        clearPageTimers();
        stage = 'letter';
        themeIdx = 4; stepIdx = 0;
        pagesSection.classList.add('hidden');
        letterSection.classList.remove('hidden');
        speakLady('ईश्वर राजबंशी को एथलीट मार्केटिंग के सीईओ बनने पर दिल से बहुत-बहुत बधाई। आपकी मेहनत ने आज हर दिल जीत लिया है।');
      }

      giftBox.addEventListener('click', () => {
        if (stage !== 'idle') return;
        stage = 'exploding';
        if ('speechSynthesis' in window) { try { window.speechSynthesis.getVoices(); } catch(e){} }
        giftBox.classList.add('exploding');
        giftBow.style.opacity = '0'; giftLid.style.opacity = '0';
        appRoot.classList.add('shake');
        boomSound();
        flashAlpha = 0.85;
        const cx = width * 0.5, cy = height * 0.5;
        shockwaves.push({x:cx, y:cy, r:12, maxR:Math.max(width,height)*0.5, alpha:0.95, color:'#FEF08A'});
        for (let i=0;i<110;i++){
          const a = Math.random()*6.28, sp = 2.6+Math.random()*10;
          particles.push({x:cx,y:cy,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-1.2,size:2.5+Math.random()*3,color:COLORS[i%COLORS.length],alpha:1,decay:0.011,g:0.1});
        }
        setTimeout(startMusic, 340);
        setTimeout(() => {
          appRoot.classList.remove('shake');
          giftBox.classList.add('hidden');
          replayBtn.classList.remove('hidden');
          pagesSection.classList.remove('hidden');
          stage = 'photos'; pageIdx = 0; paused = false;
          nextRocket = performance.now() + 650;
          renderPage();
        }, 760);
      });

      replayBtn.addEventListener('click', () => {
        clearPageTimers(); stopMusic();
        if ('speechSynthesis' in window) try { window.speechSynthesis.cancel(); } catch(e){}
        stage = 'idle'; pageIdx = 0; paused = false;
        pagesSection.classList.add('hidden'); letterSection.classList.add('hidden'); replayBtn.classList.add('hidden');
        giftBox.classList.remove('hidden','exploding'); giftBow.style.opacity = ''; giftLid.style.opacity = '';
      });

      viewJourneyBtn.addEventListener('click', () => {
        letterSection.classList.add('hidden'); pagesSection.classList.remove('hidden');
        stage = 'photos'; pageIdx = 0; paused = false; renderPage();
      });

      soundBtn.addEventListener('click', () => {
        muted = !muted;
        soundBtn.textContent = muted ? 'Muted' : 'Audio';
        if (muted && 'speechSynthesis' in window) try { window.speechSynthesis.cancel(); } catch(e){}
        updateDucking();
      });

      function drawLasers(timeSec) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const beams = [
          {ox:width*0.1, oy:0, ba:1.05, sw:0.26, sp:1.35, c:'rgba(56,189,248,0.22)'},
          {ox:width*0.32, oy:0, ba:1.38, sw:0.22, sp:1.65, c:'rgba(250,204,21,0.20)'},
          {ox:width*0.68, oy:0, ba:1.76, sw:0.22, sp:-1.6, c:'rgba(250,204,21,0.20)'},
          {ox:width*0.9, oy:0, ba:2.08, sw:0.26, sp:-1.3, c:'rgba(96,165,250,0.22)'}
        ];
        const len = Math.hypot(width, height) * 1.1;
        for (const b of beams) {
          const ang = b.ba + Math.sin(timeSec * b.sp) * b.sw;
          const grad = ctx.createLinearGradient(b.ox, b.oy, b.ox + Math.cos(ang)*len*0.85, b.oy + Math.sin(ang)*len*0.85);
          grad.addColorStop(0, b.c); grad.addColorStop(1, 'transparent');
          ctx.fillStyle = grad;
          ctx.beginPath(); ctx.moveTo(b.ox, b.oy);
          ctx.lineTo(b.ox + Math.cos(ang-0.08)*len, b.oy + Math.sin(ang-0.08)*len);
          ctx.lineTo(b.ox + Math.cos(ang+0.08)*len, b.oy + Math.sin(ang+0.08)*len);
          ctx.closePath(); ctx.fill();
        }
        ctx.restore();
      }

      function frame(now) {
        const timeSec = now * 0.001;
        const pid = (stage === 'idle' || stage === 'exploding') ? 0 : (stage === 'letter' ? 6 : pageIdx % BG_PALETTES.length);
        const pal = BG_PALETTES[pid];
        for (let k=0;k<3;k++) { curIn[k]+=(pal.in[k]-curIn[k])*0.055; curOut[k]+=(pal.out[k]-curOut[k])*0.055; }
        const bg = ctx.createRadialGradient(width*0.5,height*0.4,30,width*0.5,height*0.5,Math.max(width,height)*0.85);
        bg.addColorStop(0,'rgb('+Math.round(curIn[0])+','+Math.round(curIn[1])+','+Math.round(curIn[2])+')');
        bg.addColorStop(1,'rgb('+Math.round(curOut[0])+','+Math.round(curOut[1])+','+Math.round(curOut[2])+')');
        ctx.fillStyle = bg; ctx.fillRect(0,0,width,height);

        if (stage==='photos' || stage==='letter') drawLasers(timeSec);

        for (const s of stars) {
          ctx.fillStyle = 'rgba(254,240,138,'+(0.35+0.45*Math.sin(now*0.0015+s.p))+')';
          ctx.beginPath(); ctx.arc(s.x*width,s.y*height,s.r,0,6.28); ctx.fill();
        }
        if ((stage==='photos' || stage==='letter') && now >= nextRocket) {
          launchRocket(width*(0.15+Math.random()*0.7), height*(0.12+Math.random()*0.25));
          nextRocket = now + (stage==='letter' ? 1150 : 1850);
        }
        for (let i=rockets.length-1;i>=0;i--){
          const r=rockets[i]; r.x+=r.vx; r.y+=r.vy; r.vy+=0.12;
          ctx.fillStyle='#FEF9C3'; ctx.beginPath(); ctx.arc(r.x,r.y,3,0,6.28); ctx.fill();
          if (r.y<=r.ty || r.vy>=-0.4) {
            for(let k=0;k<44;k++){
              const a=(6.28*k)/44, sp=1.5+Math.random()*4.6;
              particles.push({x:r.x,y:r.y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,size:2.1,color:r.color,alpha:1,decay:0.014,g:0.05});
            }
            rockets.splice(i,1);
          }
        }
        for (let i=shockwaves.length-1;i>=0;i--){
          const sw=shockwaves[i]; sw.r+=(sw.maxR-sw.r)*0.14+3; sw.alpha*=0.91;
          ctx.strokeStyle=sw.color; ctx.globalAlpha=Math.max(0,sw.alpha); ctx.lineWidth=4;
          ctx.beginPath(); ctx.arc(sw.x,sw.y,sw.r,0,6.28); ctx.stroke(); ctx.globalAlpha=1;
          if(sw.alpha<0.02) shockwaves.splice(i,1);
        }
        for (let i=particles.length-1;i>=0;i--){
          const p=particles[i]; p.vx*=0.962; p.vy*=0.962; p.vy+=p.g; p.x+=p.vx; p.y+=p.vy; p.alpha-=p.decay;
          if(p.alpha<=0.01){particles.splice(i,1);continue;}
          ctx.globalAlpha=p.alpha; ctx.fillStyle=p.color; ctx.beginPath(); ctx.arc(p.x,p.y,p.size,0,6.28); ctx.fill(); ctx.globalAlpha=1;
        }
        if(flashAlpha>0.01){ctx.fillStyle='rgba(254,249,195,'+flashAlpha+')';ctx.fillRect(0,0,width,height);flashAlpha*=0.84;}
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    })();
  </script>
</body>
</html>`;
}
