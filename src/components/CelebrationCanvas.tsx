import {useEffect, useRef} from 'react';
import {playFireworkBurst, playRocketLaunch} from '../utils/soundEffects';

export type CelebrationStage = 'idle' | 'exploding' | 'photos' | 'letter';

interface CelebrationCanvasProps {
  stage: CelebrationStage;
  pageIndex: number;
  burstKey: number;
  muted: boolean;
}

interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
}

interface BlastParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  decay: number;
  gravity: number;
  drag: number;
  twinkle?: boolean;
  isPetal?: boolean;
  rotation?: number;
  rotSpeed?: number;
}

interface Shockwave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  color: string;
  lineWidth: number;
}

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  trail: Array<{x: number; y: number}>;
  scale: number;
}

interface GardenFlower {
  xRatio: number;
  baseYOffset: number;
  stemHeight: number;
  curve: number;
  petalCount: number;
  radius: number;
  petalColor: string;
  innerColor: string;
  centerColor: string;
  delay: number;
  swayOffset: number;
  layer: number;
}

// Strictly Blue, Gold/Yellow, Cyan, Emerald — NO RED
const FIREWORK_COLORS = [
  '#FACC15',
  '#38BDF8',
  '#FEF08A',
  '#60A5FA',
  '#34D399',
  '#FBBF24',
  '#93C5FD',
  '#FDE047',
];

const FLOWER_PALETTES = [
  {petal: '#FACC15', inner: '#FEF08A', center: '#78350F'},
  {petal: '#38BDF8', inner: '#BAE6FD', center: '#FDE047'},
  {petal: '#FBBF24', inner: '#FDE68A', center: '#1E3A8A'},
  {petal: '#60A5FA', inner: '#DBEAFE', center: '#FACC15'},
  {petal: '#34D399', inner: '#A7F3D0', center: '#FEF08A'},
  {petal: '#FDE047', inner: '#FEF9C3', center: '#0369A1'},
];

// Dynamic Blue & Yellow-Gold background palettes per stage/page (NO RED)
const PAGE_BG_PALETTES: Array<{
  inner: [number, number, number];
  outer: [number, number, number];
}> = [
  // 0: Cobalt Sapphire Blue
  {inner: [18, 56, 138], outer: [5, 14, 42]},
  // 1: Golden Amber & Royal Blue
  {inner: [94, 68, 8], outer: [8, 23, 62]},
  // 2: Deep Ocean Cyan-Blue
  {inner: [12, 68, 128], outer: [4, 16, 44]},
  // 3: Warm Sun-Yellow & Deep Blue
  {inner: [104, 74, 10], outer: [10, 24, 58]},
  // 4: Electric Sapphire Blue
  {inner: [16, 62, 148], outer: [5, 16, 46]},
  // 5: Goldenrod & Indigo Blue
  {inner: [92, 66, 8], outer: [7, 20, 56]},
  // 6 (Letter): Royal Blue & Gold
  {inner: [22, 58, 136], outer: [6, 15, 42]},
];

function buildGarden(): GardenFlower[] {
  const flowers: GardenFlower[] = [];
  const total = 26;
  for (let i = 0; i < total; i++) {
    const palette = FLOWER_PALETTES[i % FLOWER_PALETTES.length];
    const layer = i % 3;
    const spread = (i + 0.3 + Math.random() * 0.4) / total;
    flowers.push({
      xRatio: Math.max(0.03, Math.min(0.97, spread)),
      baseYOffset: layer * 12 + Math.random() * 10,
      stemHeight:
        layer === 0
          ? 84 + Math.random() * 48
          : layer === 1
            ? 62 + Math.random() * 38
            : 44 + Math.random() * 28,
      curve: (Math.random() - 0.5) * 26,
      petalCount: 6 + (i % 4) * 2,
      radius: layer === 0 ? 15 + Math.random() * 7 : 12 + Math.random() * 6,
      petalColor: palette.petal,
      innerColor: palette.inner,
      centerColor: palette.center,
      delay: 0.15 + Math.random() * 0.85,
      swayOffset: Math.random() * Math.PI * 2,
      layer,
    });
  }
  return flowers.sort((a, b) => a.layer - b.layer);
}

export function CelebrationCanvas({
  stage,
  pageIndex,
  burstKey,
  muted,
}: CelebrationCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<CelebrationStage>(stage);
  const pageIndexRef = useRef<number>(pageIndex);
  const mutedRef = useRef<boolean>(muted);
  const triggerLaunchRef = useRef<((tx?: number, ty?: number) => void) | null>(
    null,
  );

  stageRef.current = stage;
  pageIndexRef.current = pageIndex;
  mutedRef.current = muted;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const stars: Star[] = Array.from({length: 65}, () => ({
      x: Math.random(),
      y: Math.random() * 0.78,
      r: 0.6 + Math.random() * 1.3,
      phase: Math.random() * Math.PI * 2,
      speed: 0.8 + Math.random() * 1.6,
    }));

    const particles: BlastParticle[] = [];
    const shockwaves: Shockwave[] = [];
    const rockets: Rocket[] = [];
    const garden = buildGarden();

    let explosionStartTime = 0;
    let flashAlpha = 0;
    let nextAutoRocketTime = 0;
    let currentInner: [number, number, number] = [14, 40, 104];
    let currentOuter: [number, number, number] = [5, 13, 38];

    const spawnFireworkExplosion = (
      x: number,
      y: number,
      baseColor: string,
      scale = 1,
    ) => {
      playFireworkBurst(mutedRef.current);
      const count = prefersReducedMotion ? 18 : Math.floor(48 * scale);
      const secondaryColor =
        FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];

      shockwaves.push({
        x,
        y,
        radius: 4,
        maxRadius: 58 * scale,
        alpha: 0.5,
        color: baseColor,
        lineWidth: 2,
      });

      for (let i = 0; i < count; i++) {
        if (particles.length > 150) particles.shift();
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
        const speed = (1.6 + Math.random() * 4.8) * scale;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 1.8 + Math.random() * 2.2,
          color: i % 3 === 0 ? secondaryColor : baseColor,
          alpha: 1,
          decay: 0.014 + Math.random() * 0.012,
          gravity: 0.055,
          drag: 0.962,
          twinkle: true,
        });
      }
    };

    const launchRocket = (
      startX?: number,
      targetX?: number,
      targetY?: number,
      scale = 1,
    ) => {
      const sx = startX ?? width * (0.14 + Math.random() * 0.72);
      const sy = height - 20;
      const tx = targetX ?? sx + (Math.random() - 0.5) * 120;
      const ty = targetY ?? height * (0.12 + Math.random() * 0.25);
      const dy = sy - ty;
      const travelFrames = 32;
      const vx = (tx - sx) / travelFrames;
      const vy = -dy / travelFrames - 0.12 * travelFrames * 0.5;
      const color =
        FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];

      playRocketLaunch(mutedRef.current);
      rockets.push({
        x: sx,
        y: sy,
        vx,
        vy,
        targetY: ty,
        color,
        trail: [],
        scale,
      });
    };

    triggerLaunchRef.current = (tx?: number, ty?: number) => {
      const x = tx ?? width * (0.2 + Math.random() * 0.6);
      const y = ty ?? height * (0.14 + Math.random() * 0.26);
      launchRocket(x + (Math.random() - 0.5) * 80, x, y, 1.05);
    };

    const triggerBombBlast = () => {
      const cx = width * 0.5;
      const cy = height * 0.5;
      explosionStartTime = performance.now();
      flashAlpha = 0.85;

      shockwaves.push(
        {
          x: cx,
          y: cy,
          radius: 12,
          maxRadius: Math.max(width, height) * 0.52,
          alpha: 0.95,
          color: '#FEF08A',
          lineWidth: 5,
        },
        {
          x: cx,
          y: cy,
          radius: 6,
          maxRadius: Math.max(width, height) * 0.36,
          alpha: 0.85,
          color: '#38BDF8',
          lineWidth: 3.5,
        },
      );

      const blastCount = prefersReducedMotion ? 45 : 110;
      for (let i = 0; i < blastCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 2.6 + Math.random() * 10.5;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.4,
          size: 2.2 + Math.random() * 3.4,
          color: FIREWORK_COLORS[i % FIREWORK_COLORS.length],
          alpha: 1,
          decay: 0.011 + Math.random() * 0.01,
          gravity: 0.1,
          drag: 0.96,
          twinkle: true,
        });
      }

      nextAutoRocketTime = performance.now() + 650;
    };

    if (stageRef.current !== 'idle' && burstKey > 0) {
      triggerBombBlast();
    }

    const drawLaserBeams = (timeSec: number) => {
      if (prefersReducedMotion) return;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      const beams = [
        {
          ox: width * 0.08,
          oy: 0,
          baseAngle: Math.PI * 0.34,
          swing: 0.28,
          speed: 1.35,
          spread: 0.085,
          color: 'rgba(56, 189, 248, 0.22)',
        },
        {
          ox: width * 0.28,
          oy: 0,
          baseAngle: Math.PI * 0.44,
          swing: 0.22,
          speed: 1.7,
          spread: 0.075,
          color: 'rgba(250, 204, 21, 0.20)',
        },
        {
          ox: width * 0.72,
          oy: 0,
          baseAngle: Math.PI * 0.56,
          swing: 0.22,
          speed: -1.6,
          spread: 0.075,
          color: 'rgba(250, 204, 21, 0.20)',
        },
        {
          ox: width * 0.92,
          oy: 0,
          baseAngle: Math.PI * 0.66,
          swing: 0.28,
          speed: -1.3,
          spread: 0.085,
          color: 'rgba(96, 165, 250, 0.22)',
        },
        {
          ox: width * 0.12,
          oy: height,
          baseAngle: -Math.PI * 0.36,
          swing: 0.2,
          speed: 1.45,
          spread: 0.07,
          color: 'rgba(56, 189, 248, 0.16)',
        },
        {
          ox: width * 0.88,
          oy: height,
          baseAngle: -Math.PI * 0.64,
          swing: 0.2,
          speed: -1.45,
          spread: 0.07,
          color: 'rgba(253, 224, 71, 0.16)',
        },
      ];

      const beamLen = Math.hypot(width, height) * 1.1;

      for (const b of beams) {
        const angle = b.baseAngle + Math.sin(timeSec * b.speed) * b.swing;
        const a1 = angle - b.spread;
        const a2 = angle + b.spread;
        const x1 = b.ox + Math.cos(a1) * beamLen;
        const y1 = b.oy + Math.sin(a1) * beamLen;
        const x2 = b.ox + Math.cos(a2) * beamLen;
        const y2 = b.oy + Math.sin(a2) * beamLen;

        const grad = ctx.createLinearGradient(
          b.ox,
          b.oy,
          b.ox + Math.cos(angle) * beamLen * 0.85,
          b.oy + Math.sin(angle) * beamLen * 0.85,
        );
        grad.addColorStop(0, b.color);
        grad.addColorStop(0.65, b.color.replace(/0\.\d+\)$/, '0.06)'));
        grad.addColorStop(1, 'transparent');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(b.ox, b.oy);
        ctx.lineTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    };

    const drawFlower = (
      flower: GardenFlower,
      elapsedSec: number,
      timeSec: number,
    ) => {
      const bloomRaw = Math.max(
        0,
        Math.min(1, (elapsedSec - flower.delay) / 0.85),
      );
      if (bloomRaw <= 0) return;

      const grow = 1 - Math.pow(1 - bloomRaw, 3);
      const headProgress = Math.max(0, Math.min(1, (bloomRaw - 0.35) / 0.65));
      const headScale =
        headProgress <= 0
          ? 0
          : 1 -
            Math.pow(1 - headProgress, 3) *
              Math.cos(headProgress * Math.PI * 1.2);

      const baseX = flower.xRatio * width;
      const baseY = height - flower.baseYOffset;
      const sway = prefersReducedMotion
        ? 0
        : Math.sin(timeSec * 1.4 + flower.swayOffset) * 6 * grow;

      const tipX = baseX + flower.curve * grow + sway;
      const tipY = baseY - flower.stemHeight * grow;
      const ctrlX = baseX + flower.curve * 0.45 + sway * 0.45;
      const ctrlY = baseY - flower.stemHeight * 0.52 * grow;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(baseX, baseY);
      ctx.quadraticCurveTo(ctrlX, ctrlY, tipX, tipY);
      ctx.strokeStyle = flower.layer === 0 ? '#166534' : '#15803D';
      ctx.lineWidth = flower.layer === 0 ? 2.8 : 2.2;
      ctx.lineCap = 'round';
      ctx.stroke();

      if (headScale > 0.02) {
        ctx.translate(tipX, tipY);
        ctx.rotate(sway * 0.02);
        const r = flower.radius * Math.max(0, headScale);

        ctx.fillStyle = flower.petalColor;
        for (let p = 0; p < flower.petalCount; p++) {
          const ang = (Math.PI * 2 * p) / flower.petalCount;
          ctx.save();
          ctx.rotate(ang);
          ctx.beginPath();
          ctx.ellipse(r * 0.6, 0, r * 0.52, r * 0.32, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        ctx.fillStyle = flower.innerColor;
        for (let p = 0; p < flower.petalCount; p++) {
          const ang =
            (Math.PI * 2 * p) / flower.petalCount + Math.PI / flower.petalCount;
          ctx.save();
          ctx.rotate(ang);
          ctx.beginPath();
          ctx.ellipse(r * 0.36, 0, r * 0.32, r * 0.2, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        ctx.fillStyle = flower.centerColor;
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.26, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    let rafId = 0;
    const render = (now: number) => {
      const timeSec = now * 0.001;
      const currentStage = stageRef.current;

      // Smoothly transition Blue / Yellow-Gold background per page
      const targetIdx =
        currentStage === 'idle' || currentStage === 'exploding'
          ? 0
          : currentStage === 'letter'
            ? 6
            : pageIndexRef.current % PAGE_BG_PALETTES.length;
      const targetPal = PAGE_BG_PALETTES[targetIdx];

      for (let c = 0; c < 3; c++) {
        currentInner[c] += (targetPal.inner[c] - currentInner[c]) * 0.055;
        currentOuter[c] += (targetPal.outer[c] - currentOuter[c]) * 0.055;
      }

      const bgGrad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.4,
        30,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.85,
      );
      bgGrad.addColorStop(
        0,
        `rgb(${Math.round(currentInner[0])},${Math.round(currentInner[1])},${Math.round(currentInner[2])})`,
      );
      bgGrad.addColorStop(
        1,
        `rgb(${Math.round(currentOuter[0])},${Math.round(currentOuter[1])},${Math.round(currentOuter[2])})`,
      );
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Sweeping Stage Laser Lights (Blue, Cyan, Yellow-Gold)
      if (currentStage === 'photos' || currentStage === 'letter') {
        drawLaserBeams(timeSec);
      }

      // Twinkling Stars
      for (const s of stars) {
        const twinkle = prefersReducedMotion
          ? 0.65
          : 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(timeSec * s.speed + s.phase));
        ctx.fillStyle = `rgba(254, 240, 138, ${twinkle * 0.65})`;
        ctx.beginPath();
        ctx.arc(s.x * width, s.y * height, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (currentStage !== 'idle' && explosionStartTime > 0) {
        const elapsedMs = now - explosionStartTime;
        const elapsedSec = elapsedMs * 0.001;

        if (
          (currentStage === 'photos' || currentStage === 'letter') &&
          now >= nextAutoRocketTime
        ) {
          launchRocket(
            width * (0.15 + Math.random() * 0.7),
            width * (0.15 + Math.random() * 0.7),
            height * (0.1 + Math.random() * 0.22),
            currentStage === 'letter' ? 1.0 : 0.8,
          );
          nextAutoRocketTime =
            now + (currentStage === 'letter' ? 1150 : 1850);
        }

        // Blooming flower meadow below
        const meadowGrow = Math.min(1, elapsedSec / 0.7);
        if (meadowGrow > 0) {
          ctx.save();
          ctx.globalAlpha = meadowGrow;
          const hillTop = height - 36;
          const hillGrad = ctx.createLinearGradient(0, hillTop - 36, 0, height);
          hillGrad.addColorStop(0, '#0B2B26');
          hillGrad.addColorStop(1, '#041412');
          ctx.fillStyle = hillGrad;
          ctx.beginPath();
          ctx.moveTo(0, height);
          ctx.lineTo(0, hillTop);
          ctx.quadraticCurveTo(width * 0.5, hillTop - 18, width, hillTop - 14);
          ctx.lineTo(width, height);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }

        for (const flower of garden) {
          drawFlower(flower, elapsedSec, timeSec);
        }
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({x: r.x, y: r.y});
        if (r.trail.length > 10) r.trail.shift();
        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.12;

        for (let t = 0; t < r.trail.length; t++) {
          const pt = r.trail[t];
          const ratio = (t + 1) / r.trail.length;
          ctx.fillStyle = `rgba(254, 240, 138, ${ratio * 0.65})`;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, ratio * 2.4, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = '#FEF9C3';
        ctx.beginPath();
        ctx.arc(r.x, r.y, 3, 0, Math.PI * 2);
        ctx.fill();

        if (r.y <= r.targetY || r.vy >= -0.4) {
          spawnFireworkExplosion(r.x, r.y, r.color, r.scale);
          rockets.splice(i, 1);
        }
      }

      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        sw.radius += (sw.maxRadius - sw.radius) * 0.14 + 3;
        sw.alpha *= 0.91;
        ctx.save();
        ctx.strokeStyle = sw.color;
        ctx.globalAlpha = Math.max(0, sw.alpha);
        ctx.lineWidth = sw.lineWidth;
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
        if (sw.alpha <= 0.02 || sw.radius >= sw.maxRadius) {
          shockwaves.splice(i, 1);
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.vx *= p.drag;
        p.vy *= p.drag;
        p.vy += p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha <= 0.01) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (flashAlpha > 0.01) {
        ctx.fillStyle = `rgba(254, 249, 195, ${flashAlpha})`;
        ctx.fillRect(0, 0, width, height);
        flashAlpha *= 0.84;
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [burstKey]);

  const handleSkyClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (stageRef.current !== 'photos' && stageRef.current !== 'letter') return;
    triggerLaunchRef.current?.(e.clientX, e.clientY);
  };

  return (
    <canvas
      ref={canvasRef}
      onClick={handleSkyClick}
      aria-hidden="true"
      className={`fixed inset-0 h-full w-full ${
        stage === 'photos' || stage === 'letter'
          ? 'cursor-crosshair'
          : 'pointer-events-none'
      }`}
    />
  );
}
