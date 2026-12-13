import {Download, RotateCcw, Volume2, VolumeX} from 'lucide-react';
import {useCallback, useEffect, useRef, useState} from 'react';
import {
  CelebrationCanvas,
  type CelebrationStage,
} from './components/CelebrationCanvas';
import {
  CinematicPages,
  PHOTO_SLIDES,
  TOTAL_CINEMATIC_PAGES,
} from './components/CinematicPages';
import {CongratulationLetter} from './components/CongratulationLetter';
import {GiftBox} from './components/GiftBox';
import {
  playBeatHit,
  playBombExplosion,
  playSlideChime,
  setMusicMuted,
  setMusicTheme,
  speakFemaleIntro,
  startHindiCelebrationMusic,
  stopHindiCelebrationMusic,
  stopSpeech,
  unlockSpeechOnClick,
} from './utils/soundEffects';
import {buildStandaloneHtml} from './utils/standaloneHtml';

async function imageUrlToDataUrl(url: string): Promise<string> {
  try {
    const res = await fetch(url);
    const blob = await res.blob();
    return await new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () =>
        resolve(typeof reader.result === 'string' ? reader.result : url);
      reader.onerror = () => resolve(url);
      reader.readAsDataURL(blob);
    });
  } catch {
    return url;
  }
}

export default function App() {
  const [stage, setStage] = useState<CelebrationStage>('idle');
  const [burstKey, setBurstKey] = useState(0);
  const [pageIndex, setPageIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [muted, setMuted] = useState(false);
  const [shaking, setShaking] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  };

  useEffect(() => {
    return () => {
      clearTimers();
      stopHindiCelebrationMusic();
      stopSpeech();
    };
  }, []);

  // Switch music theme per page & speak letter finale
  useEffect(() => {
    if (stage === 'photos') {
      const themeMap = [0, 0, 1, 2, 3, 4];
      setMusicTheme(themeMap[pageIndex] ?? 0);
    } else if (stage === 'letter') {
      setMusicTheme(4);
      speakFemaleIntro(
        'ईश्वर राजबंशी को एथलीट मार्केटिंग के सीईओ बनने पर दिल से बहुत-बहुत बधाई। आपकी मेहनत ने आज हर दिल जीत लिया है।',
        muted,
      );
    }
  }, [stage, pageIndex, muted]);

  const handleToggleMute = () => {
    setMuted((prev) => {
      const next = !prev;
      setMusicMuted(next);
      return next;
    });
  };

  const handleBeat = useCallback(
    (pitch?: number) => {
      playBeatHit(muted, pitch);
    },
    [muted],
  );

  const handleOpenGift = () => {
    if (stage !== 'idle') return;
    clearTimers();
    unlockSpeechOnClick();
    setBurstKey((prev) => prev + 1);
    setPageIndex(0);
    setIsPaused(false);
    setStage('exploding');
    setShaking(true);

    playBombExplosion(muted);

    const musicTimer = window.setTimeout(() => {
      startHindiCelebrationMusic(muted, 0);
    }, 340);

    const shakeTimer = window.setTimeout(() => {
      setShaking(false);
    }, 440);

    const showTimer = window.setTimeout(() => {
      playSlideChime(muted);
      setStage('photos');
    }, 760);

    timersRef.current.push(musicTimer, shakeTimer, showTimer);
  };

  const handleNextPage = useCallback(() => {
    setPageIndex((prev) => {
      if (prev + 1 < TOTAL_CINEMATIC_PAGES) {
        playSlideChime(muted);
        return prev + 1;
      }
      playSlideChime(muted);
      setStage('letter');
      return prev;
    });
  }, [muted]);

  const handlePrevPage = useCallback(() => {
    setPageIndex((prev) => {
      if (prev > 0) {
        playSlideChime(muted);
        return prev - 1;
      }
      return 0;
    });
  }, [muted]);

  const handleReplay = () => {
    clearTimers();
    stopHindiCelebrationMusic();
    stopSpeech();
    setShaking(false);
    setPageIndex(0);
    setIsPaused(false);
    setStage('idle');
  };

  const handleViewJourneyAgain = () => {
    setPageIndex(0);
    setIsPaused(false);
    playSlideChime(muted);
    setStage('photos');
  };

  const handleDownloadHtml = async () => {
    if (downloading) return;
    setDownloading(true);
    try {
      const embeddedSources = await Promise.all(
        PHOTO_SLIDES.map((s) => imageUrlToDataUrl(s.src)),
      );
      const html = buildStandaloneHtml(embeddedSources);
      const blob = new Blob([html], {type: 'text/html;charset=utf-8'});
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'index.html';
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div
      className={`relative min-h-[100dvh] w-full overflow-x-hidden bg-[#050D24] text-[#F8F5EE] ${
        shaking ? 'animate-screen-shake' : ''
      }`}
    >
      <CelebrationCanvas
        stage={stage}
        pageIndex={pageIndex}
        burstKey={burstKey}
        muted={muted}
      />

      {/* Touch-friendly utility controls for Smartboards, iPhone & Android */}
      <div className="fixed top-4 right-4 z-30 flex flex-wrap items-center justify-end gap-2">
        {(stage === 'photos' || stage === 'letter') && (
          <>
            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#FACC15]/30 bg-[#071535]/85 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#F8F5EE] backdrop-blur-md transition-colors hover:bg-[#102966] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4 text-[#FACC15]" aria-hidden="true" />
              <span>Replay</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadHtml}
              disabled={downloading}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#38BDF8]/40 bg-[#071535]/85 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#FEF08A] backdrop-blur-md transition-colors hover:bg-[#102966] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{downloading ? 'Preparing...' : 'Download HTML'}</span>
            </button>
          </>
        )}

        <button
          type="button"
          onClick={handleToggleMute}
          aria-label={muted ? 'Unmute audio and voice' : 'Mute audio and voice'}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/20 bg-[#071535]/80 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#E5E0D5] backdrop-blur-md transition-colors hover:bg-[#102966] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] whitespace-nowrap shrink-0 cursor-pointer"
        >
          {muted ? (
            <VolumeX className="h-4 w-4 text-white/70" aria-hidden="true" />
          ) : (
            <Volume2 className="h-4 w-4 text-[#FACC15]" aria-hidden="true" />
          )}
          <span>{muted ? 'Muted' : 'Audio'}</span>
        </button>
      </div>

      {/* Main Centered Stage */}
      <main className="relative z-20 flex min-h-[100dvh] w-full flex-col items-center justify-center px-3 sm:px-6 pt-16 pb-10">
        {(stage === 'idle' || stage === 'exploding') && (
          <div className="flex flex-col items-center">
            <GiftBox
              onOpen={handleOpenGift}
              isExploding={stage === 'exploding'}
            />
          </div>
        )}

        {stage === 'photos' && (
          <CinematicPages
            pageIndex={pageIndex}
            isPaused={isPaused}
            muted={muted}
            onNext={handleNextPage}
            onPrev={handlePrevPage}
            onTogglePause={() => setIsPaused((p) => !p)}
            onSelectPage={(idx) => {
              playSlideChime(muted);
              setPageIndex(idx);
            }}
            onBeat={handleBeat}
          />
        )}

        {stage === 'letter' && (
          <CongratulationLetter onViewJourney={handleViewJourneyAgain} />
        )}
      </main>
    </div>
  );
}
