import {useEffect, useRef} from 'react';
import {playFireworkBurst, playRocketLaunch} from '../utils/soundEffects';

export type CelebrationStage = 'idle' | 'exploding' | 'finale';

interface CelebrationCanvasProps {
  stage: CelebrationStage;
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

const FIREWORK_COLORS = [
  '#F5C451',
  '#FF6B8B',
  '#4EE2C0',
  '#FFB347',
  '#FF4D6D',
  '#7BDFF2',
  '#FFE699',
  '#C77DFF',
];

const FLOWER_PALETTES = [
  {petal: '#FF4D6D', inner: '#FF8FA3', center: '#FFE066'},
  {petal: '#F59E0B', inner: '#FCD34D', center: '#78350F'},
  {petal: '#FB7185', inner: '#FECDD3', center: '#FDE047'},
  {petal: '#E11D48', inner: '#FDA4AF', center: '#FBBF24'},
  {petal: '#F472B6', inner: '#FBCFE8', center: '#FEF08A'},
  {petal: '#A855F7', inner: '#E9D5FF', center: '#FDE047'},
  {petal: '#F97316', inner: '#FED7AA', center: '#7C2D12'},
];

function buildGarden(): GardenFlower[] {
  const flowers: GardenFlower[] = [];
  const total = 34;
  for (let i = 0; i < total; i++) {
    const palette = FLOWER_PALETTES[i % FLOWER_PALETTES.length];
    const layer = i % 3;
    const spread = (i + 0.3 + Math.random() * 0.4) / total;
    flowers.push({
      xRatio: Math.max(0.02, Math.min(0.98, spread)),
      baseYOffset: layer * 14 + Math.random() * 12,
      stemHeight:
        layer === 0
          ? 92 + Math.random() * 58
          : layer === 1
            ? 68 + Math.random() * 45
            : 48 + Math.random() * 34,
      curve: (Math.random() - 0.5) * 32,
      petalCount: 6 + (i % 5) * 2,
      radius:
        layer === 0
          ? 16 + Math.random() * 9
          : layer === 1
            ? 14 + Math.random() * 8
            : 12 + Math.random() * 7,
      petalColor: palette.petal,
      innerColor: palette.inner,
      centerColor: palette.center,
      delay: 0.15 + Math.random() * 0.95,
      swayOffset: Math.random() * Math.PI * 2,
      layer,
    });
  }
  return flowers.sort((a, b) => a.layer - b.layer);
}

export function CelebrationCanvas({
  stage,
  burstKey,
  muted,
}: CelebrationCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<CelebrationStage>(stage);
  const mutedRef = useRef<boolean>(muted);
  const triggerLaunchRef = useRef<((tx?: number, ty?: number) => void) | null>(
    null,
  );

  stageRef.current = stage;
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
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const stars: Star[] = Array.from({length: 85}, () => ({
      x: Math.random(),
      y: Math.random() * 0.78,
      r: 0.6 + Math.random() * 1.4,
      phase: Math.random() * Math.PI * 2,
      speed: 0.8 + Math.random() * 1.8,
    }));

    const particles: BlastParticle[] = [];
    const shockwaves: Shockwave[] = [];
    const rockets: Rocket[] = [];
    const garden = buildGarden();

    let explosionStartTime = 0;
    let flashAlpha = 0;
    let nextAutoRocketTime = 0;
    let scheduledRockets: Array<{at: number; xRatio: number; targetYRatio: number; fired: boolean}> =
      [];

    const spawnFireworkExplosion = (
      x: number,
      y: number,
      baseColor: string,
      scale = 1,
    ) => {
      playFireworkBurst(mutedRef.current);
      const count = prefersReducedMotion ? 24 : Math.floor(72 * scale);
      const secondaryColor =
        FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];

      shockwaves.push({
        x,
        y,
        radius: 4,
        maxRadius: 65 * scale,
        alpha: 0.55,
        color: baseColor,
        lineWidth: 2,
      });

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
        const speed = (1.6 + Math.random() * 5.2) * scale;
        const useSecondary = i % 3 === 0;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 1.8 + Math.random() * 2.4,
          color: useSecondary ? secondaryColor : baseColor,
          alpha: 1,
          decay: 0.011 + Math.random() * 0.012,
          gravity: 0.055,
          drag: 0.965,
          twinkle: true,
        });
      }

      // Inner gold core burst
      const innerCount = prefersReducedMotion ? 10 : 20;
      for (let i = 0; i < innerCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (0.6 + Math.random() * 2.1) * scale;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 2 + Math.random() * 1.8,
          color: '#FFF6D6',
          alpha: 1,
          decay: 0.018 + Math.random() * 0.014,
          gravity: 0.04,
          drag: 0.95,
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
      const sy = height - 24;
      const tx = targetX ?? sx + (Math.random() - 0.5) * 140;
      const ty = targetY ?? height * (0.14 + Math.random() * 0.28);
      const dy = sy - ty;
      const travelFrames = 32 + Math.random() * 14;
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
      const y = ty ?? height * (0.15 + Math.random() * 0.28);
      launchRocket(x + (Math.random() - 0.5) * 90, x, y, 1.08);
    };

    const triggerBombBlast = () => {
      const cx = width * 0.5;
      const cy = height * 0.5;
      explosionStartTime = performance.now();
      flashAlpha = 0.85;

      // Double bomb shockwave
      shockwaves.push(
        {
          x: cx,
          y: cy,
          radius: 12,
          maxRadius: Math.max(width, height) * 0.52,
          alpha: 0.95,
          color: '#FFE29A',
          lineWidth: 5,
        },
        {
          x: cx,
          y: cy,
          radius: 6,
          maxRadius: Math.max(width, height) * 0.36,
          alpha: 0.85,
          color: '#FF5D73',
          lineWidth: 3.5,
        },
      );

      // Massive radial bomb burst
      const blastCount = prefersReducedMotion ? 55 : 150;
      for (let i = 0; i < blastCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 2.8 + Math.random() * 11.5;
        const color =
          FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.5,
          size: 2.2 + Math.random() * 3.8,
          color,
          alpha: 1,
          decay: 0.009 + Math.random() * 0.01,
          gravity: 0.11,
          drag: 0.96,
          twinkle: true,
        });
      }

      // Drifting celebratory flower petals bursting from the box
      const petalCount = prefersReducedMotion ? 20 : 54;
      const petalColors = ['#FF4D6D', '#FF8FA3', '#FCD34D', '#F472B6', '#FB7185'];
      for (let i = 0; i < petalCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1.8 + Math.random() * 7.2;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2.2,
          size: 5 + Math.random() * 5,
          color: petalColors[i % petalColors.length],
          alpha: 0.95,
          decay: 0.0045 + Math.random() * 0.004,
          gravity: 0.032,
          drag: 0.982,
          isPetal: true,
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.12,
        });
      }

      // Choreographed initial rocket salvo for ISSW ORISSO RAJAPANSS RAJBANSHI
      scheduledRockets = [
        {at: 320, xRatio: 0.22, targetYRatio: 0.24, fired: false},
        {at: 480, xRatio: 0.78, targetYRatio: 0.23, fired: false},
        {at: 680, xRatio: 0.5, targetYRatio: 0.17, fired: false},
        {at: 920, xRatio: 0.34, targetYRatio: 0.2, fired: false},
        {at: 1120, xRatio: 0.66, targetYRatio: 0.2, fired: false},
        {at: 1380, xRatio: 0.16, targetYRatio: 0.3, fired: false},
        {at: 1520, xRatio: 0.84, targetYRatio: 0.29, fired: false},
      ];
      nextAutoRocketTime = performance.now() + 1950;
    };

    if (stageRef.current !== 'idle' && burstKey > 0) {
      triggerBombBlast();
    }

    const drawFlower = (
      flower: GardenFlower,
      elapsedSec: number,
      timeSec: number,
    ) => {
      const bloomRaw = Math.max(0, Math.min(1, (elapsedSec - flower.delay) / 0.85));
      if (bloomRaw <= 0) return;

      // Smooth spring-like ease out
      const grow =
        bloomRaw < 1
          ? 1 - Math.pow(1 - bloomRaw, 3)
          : 1;
      const headProgress = Math.max(0, Math.min(1, (bloomRaw - 0.35) / 0.65));
      const headScale =
        headProgress <= 0
          ? 0
          : 1 - Math.pow(1 - headProgress, 3) * Math.cos(headProgress * Math.PI * 1.2);

      const baseX = flower.xRatio * width;
      const baseY = height - flower.baseYOffset;
      const sway = prefersReducedMotion
        ? 0
        : Math.sin(timeSec * 1.45 + flower.swayOffset) * 7 * grow;

      const tipX = baseX + flower.curve * grow + sway;
      const tipY = baseY - flower.stemHeight * grow;
      const ctrlX = baseX + flower.curve * 0.45 + sway * 0.45;
      const ctrlY = baseY - flower.stemHeight * 0.52 * grow;

      // Stem
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(baseX, baseY);
      ctx.quadraticCurveTo(ctrlX, ctrlY, tipX, tipY);
      ctx.strokeStyle = flower.layer === 0 ? '#1F7A4C' : '#2CA064';
      ctx.lineWidth = flower.layer === 0 ? 3.2 : 2.4;
      ctx.lineCap = 'round';
      ctx.stroke();

      // Leaves along stem
      if (grow > 0.45) {
        const leafAlpha = Math.min(1, (grow - 0.45) * 2);
        const midX = (baseX + tipX) * 0.5 + flower.curve * 0.15;
        const midY = (baseY + tipY) * 0.52;
        ctx.globalAlpha = leafAlpha;
        ctx.fillStyle = '#2B9D62';

        ctx.save();
        ctx.translate(midX, midY);
        ctx.rotate(-0.65 + sway * 0.015);
        ctx.beginPath();
        ctx.ellipse(9 * grow, 0, 10 * grow, 4.2 * grow, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.save();
        ctx.translate(midX, midY + 9);
        ctx.rotate(2.45 + sway * 0.015);
        ctx.beginPath();
        ctx.ellipse(8 * grow, 0, 9 * grow, 3.8 * grow, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Blossom head
      if (headScale > 0.02) {
        ctx.translate(tipX, tipY);
        ctx.rotate(sway * 0.02);
        const r = flower.radius * Math.max(0, headScale);

        // Soft bloom halo
        const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 1.9);
        glow.addColorStop(0, `${flower.petalColor}44`);
        glow.addColorStop(1, 'transparent');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(0, 0, r * 1.9, 0, Math.PI * 2);
        ctx.fill();

        // Outer petals
        ctx.fillStyle = flower.petalColor;
        for (let p = 0; p < flower.petalCount; p++) {
          const ang = (Math.PI * 2 * p) / flower.petalCount;
          ctx.save();
          ctx.rotate(ang);
          ctx.beginPath();
          ctx.ellipse(r * 0.62, 0, r * 0.55, r * 0.34, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Inner petals
        ctx.fillStyle = flower.innerColor;
        for (let p = 0; p < flower.petalCount; p++) {
          const ang =
            (Math.PI * 2 * p) / flower.petalCount + Math.PI / flower.petalCount;
          ctx.save();
          ctx.rotate(ang);
          ctx.beginPath();
          ctx.ellipse(r * 0.38, 0, r * 0.34, r * 0.22, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Center pollen disc
        ctx.fillStyle = flower.centerColor;
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.28, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    let rafId = 0;
    const render = (now: number) => {
      const timeSec = now * 0.001;
      ctx.clearRect(0, 0, width, height);

      // Subtle atmospheric night gradient
      const bgGrad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.42,
        40,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.82,
      );
      bgGrad.addColorStop(0, '#141B33');
      bgGrad.addColorStop(0.55, '#0B0F1D');
      bgGrad.addColorStop(1, '#060811');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Twinkling stars
      for (const s of stars) {
        const twinkle = prefersReducedMotion
          ? 0.65
          : 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(timeSec * s.speed + s.phase));
        ctx.fillStyle = `rgba(255, 244, 214, ${twinkle * 0.72})`;
        ctx.beginPath();
        ctx.arc(s.x * width, s.y * height, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      const currentStage = stageRef.current;
      if (currentStage !== 'idle' && explosionStartTime > 0) {
        const elapsedMs = now - explosionStartTime;
        const elapsedSec = elapsedMs * 0.001;

        // Fire scheduled rockets
        for (const item of scheduledRockets) {
          if (!item.fired && elapsedMs >= item.at) {
            item.fired = true;
            launchRocket(
              width * item.xRatio + (Math.random() - 0.5) * 40,
              width * item.xRatio,
              height * item.targetYRatio,
              1.05,
            );
          }
        }

        // Continuous celebratory rockets in finale
        if (currentStage === 'finale' && now >= nextAutoRocketTime) {
          const burstCount = Math.random() > 0.6 ? 2 : 1;
          for (let b = 0; b < burstCount; b++) {
            launchRocket(
              width * (0.14 + Math.random() * 0.72),
              width * (0.16 + Math.random() * 0.68),
              height * (0.12 + Math.random() * 0.28),
              0.92 + Math.random() * 0.25,
            );
          }
          nextAutoRocketTime = now + (prefersReducedMotion ? 2100 : 880 + Math.random() * 620);
        }

        // Rolling dark botanical meadow hill behind flowers
        const meadowGrow = Math.min(1, elapsedSec / 0.7);
        if (meadowGrow > 0) {
          ctx.save();
          ctx.globalAlpha = meadowGrow;
          const hillTop = height - 42;
          const hillGrad = ctx.createLinearGradient(0, hillTop - 40, 0, height);
          hillGrad.addColorStop(0, '#0F2B1D');
          hillGrad.addColorStop(1, '#07150E');
          ctx.fillStyle = hillGrad;
          ctx.beginPath();
          ctx.moveTo(0, height);
          ctx.lineTo(0, hillTop);
          ctx.quadraticCurveTo(width * 0.25, hillTop - 28, width * 0.5, hillTop - 6);
          ctx.quadraticCurveTo(width * 0.78, hillTop + 14, width, hillTop - 22);
          ctx.lineTo(width, height);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }

        // Blooming flower garden
        for (const flower of garden) {
          drawFlower(flower, elapsedSec, timeSec);
        }

        // Gently emit occasional floating petals from the garden
        if (!prefersReducedMotion && elapsedSec > 1.2 && Math.random() < 0.14) {
          const petalColors = ['#FF8FA3', '#FCD34D', '#FBCFE8', '#FDA4AF'];
          particles.push({
            x: Math.random() * width,
            y: height - 30 - Math.random() * 60,
            vx: (Math.random() - 0.3) * 1.1,
            vy: -0.6 - Math.random() * 1.1,
            size: 4 + Math.random() * 3.5,
            color: petalColors[Math.floor(Math.random() * petalColors.length)],
            alpha: 0.75,
            decay: 0.0035,
            gravity: -0.004,
            drag: 0.992,
            isPetal: true,
            rotation: Math.random() * Math.PI * 2,
            rotSpeed: (Math.random() - 0.5) * 0.06,
          });
        }
      }

      // Rockets ascending
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({x: r.x, y: r.y});
        if (r.trail.length > 14) r.trail.shift();

        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.12;

        // Glowing rocket trail
        for (let t = 0; t < r.trail.length; t++) {
          const pt = r.trail[t];
          const ratio = (t + 1) / r.trail.length;
          ctx.fillStyle = `rgba(255, 226, 154, ${ratio * 0.65})`;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, ratio * 2.6, 0, Math.PI * 2);
          ctx.fill();
        }

        // Rocket head
        ctx.fillStyle = '#FFF9E6';
        ctx.beginPath();
        ctx.arc(r.x, r.y, 3.2, 0, Math.PI * 2);
        ctx.fill();

        if (r.y <= r.targetY || r.vy >= -0.4) {
          spawnFireworkExplosion(r.x, r.y, r.color, r.scale);
          rockets.splice(i, 1);
        }
      }

      // Shockwaves
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        sw.radius += (sw.maxRadius - sw.radius) * 0.14 + 3;
        sw.alpha *= 0.92;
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

      // Particles & floating petals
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
        const flicker = p.twinkle ? 0.65 + 0.35 * Math.random() : 1;
        ctx.globalAlpha = Math.max(0, p.alpha * flicker);
        ctx.fillStyle = p.color;

        if (p.isPetal) {
          p.rotation = (p.rotation ?? 0) + (p.rotSpeed ?? 0.03);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.56, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Bomb flash overlay
      if (flashAlpha > 0.01) {
        ctx.fillStyle = `rgba(255, 240, 200, ${flashAlpha})`;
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
    if (stageRef.current !== 'finale') return;
    triggerLaunchRef.current?.(e.clientX, e.clientY);
  };

  return (
    <canvas
      ref={canvasRef}
      onClick={handleSkyClick}
      aria-hidden="true"
      className={`fixed inset-0 h-full w-full ${
        stage === 'finale' ? 'cursor-crosshair' : 'pointer-events-none'
      }`}
    />
  );
}
