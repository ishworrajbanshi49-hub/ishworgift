import {Download, RotateCcw, Volume2, VolumeX} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import {
  CelebrationCanvas,
  type CelebrationStage,
} from './components/CelebrationCanvas';
import {GiftBox} from './components/GiftBox';
import {playBombExplosion, playGardenBloom} from './utils/soundEffects';
import {buildStandaloneHtml} from './utils/standaloneHtml';

export default function App() {
  const [stage, setStage] = useState<CelebrationStage>('idle');
  const [burstKey, setBurstKey] = useState(0);
  const [muted, setMuted] = useState(false);
  const [shaking, setShaking] = useState(false);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const handleOpenGift = () => {
    if (stage !== 'idle') return;
    clearTimers();
    setBurstKey((prev) => prev + 1);
    setStage('exploding');
    setShaking(true);

    playBombExplosion(muted);

    const bloomTimer = window.setTimeout(() => {
      playGardenBloom(muted);
    }, 260);

    const shakeTimer = window.setTimeout(() => {
      setShaking(false);
    }, 460);

    const finaleTimer = window.setTimeout(() => {
      setStage('finale');
    }, 440);

    timersRef.current.push(bloomTimer, shakeTimer, finaleTimer);
  };

  const handleReplay = () => {
    clearTimers();
    setShaking(false);
    setStage('idle');
  };

  const handleDownloadHtml = () => {
    const html = buildStandaloneHtml();
    const blob = new Blob([html], {type: 'text/html;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'index.html';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className={`relative min-h-[100dvh] w-full overflow-hidden bg-[#080B14] text-[#F8F5EE] ${
        shaking ? 'animate-screen-shake' : ''
      }`}
    >
      <CelebrationCanvas stage={stage} burstKey={burstKey} muted={muted} />

      {/* Quiet top-right utility controls */}
      <div className="fixed top-4 right-4 z-30 flex items-center gap-2.5">
        {stage === 'finale' && (
          <>
            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#FFE29A]/25 bg-[#0E1323]/80 px-4 py-2 text-xs sm:text-sm font-medium text-[#F8F5EE] backdrop-blur-md transition-colors hover:bg-[#19223D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4 text-[#FFE29A]" aria-hidden="true" />
              <span>Replay</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadHtml}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#FFE29A]/35 bg-[#0E1323]/80 px-4 py-2 text-xs sm:text-sm font-medium text-[#FFE29A] backdrop-blur-md transition-colors hover:bg-[#19223D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download HTML</span>
            </button>
          </>
        )}

        <button
          type="button"
          onClick={() => setMuted((prev) => !prev)}
          aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 bg-[#0E1323]/75 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#E5E0D5] backdrop-blur-md transition-colors hover:bg-[#19223D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451] whitespace-nowrap shrink-0 cursor-pointer"
        >
          {muted ? (
            <VolumeX className="h-4 w-4 text-white/70" aria-hidden="true" />
          ) : (
            <Volume2 className="h-4 w-4 text-[#FFE29A]" aria-hidden="true" />
          )}
          <span>{muted ? 'Muted' : 'Sound'}</span>
        </button>
      </div>

      {/* Main Centered Stage */}
      <main className="relative z-20 flex min-h-[100dvh] w-full flex-col items-center justify-center px-6 py-10 pointer-events-none">
        {stage !== 'finale' && (
          <div className="pointer-events-auto flex flex-col items-center">
            <GiftBox onOpen={handleOpenGift} isExploding={stage === 'exploding'} />
          </div>
        )}

        {stage === 'finale' && (
          <div className="animate-name-reveal flex max-w-4xl flex-col items-center text-center mb-[12vh]">
            <h1 className="font-display text-balance text-3xl sm:text-5xl md:text-6xl font-extrabold leading-[1.18] tracking-[0.1em] bg-gradient-to-b from-[#FFF9E6] via-[#F5C451] to-[#D99422] bg-clip-text text-transparent drop-shadow-[0_6px_28px_rgba(245,196,81,0.42)]">
              ISSW ORISSO RAJAPANSS RAJBANSHI
            </h1>
          </div>
        )}
      </main>
    </div>
  );
}
