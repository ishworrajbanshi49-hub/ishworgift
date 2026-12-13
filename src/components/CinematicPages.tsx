import {ChevronLeft, ChevronRight, Pause, Play} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import {speakFemaleIntro, stopSpeech} from '../utils/soundEffects';

export interface PhotoSlideData {
  src: string;
  alt: string;
  objectPosition: string;
  direction: 'left' | 'right';
  chapterTitle: string;
  story: string;
  detail: string;
  speechText: string;
}

export const PHOTO_SLIDES: PhotoSlideData[] = [
  {
    src: './assets/aistudio/149C2570-EA46-4413-8EEB-A02B5D1F0B67_f47b20cb.PNG',
    alt: 'Ishwor Rajbanshi in executive suit — Age 18, CEO of Athlete Marketing',
    objectPosition: '50% 18%',
    direction: 'left',
    chapterTitle: 'खामोश संघर्ष और बिना सोए गुज़री रातें',
    story:
      'इस काले सूट के पीछे वे अनगिनत रातें छिपी हैं जब पूरी दुनिया सो रही थी, और अठारह साल का ईश्वर राजबंशी अकेले अपने सपनों की जंग लड़ रहा था। संसाधन कम थे, रास्ते कठिन थे, लेकिन दिल में सिर्फ एक ही ज़िद थी—हार नहीं माननी है।',
    detail:
      'हर आँसू, हर ठोकर और हर खामोश कुर्बानी ने मिलकर इन्हें Athlete Marketing के CEO की कुर्सी तक पहुँचाया।',
    speechText:
      'इस सूट के पीछे वह खामोश संघर्ष है जब पूरी दुनिया सो रही थी, और अठारह साल के ईश्वर राजबंशी अपने सपनों के लिए अकेले लड़ रहे थे।',
  },
  {
    src: './assets/aistudio/957928202_1191149593387187_6584609705725227360_n_fe725847.jpeg',
    alt: 'Ishwor Rajbanshi smiling — Age 18, CEO of Athlete Marketing',
    objectPosition: '54% 26%',
    direction: 'right',
    chapterTitle: 'जब हर दरवाज़ा बंद था, तब खुद रास्ता बनाया',
    story:
      'जब लोगों ने कहा कि उम्र अभी बहुत छोटी है और यह सफर नामुमकिन है, तब ईश्वर ने मुस्कुराकर हर ताने को अपनी ताकत बना लिया। हर असफलता से सीखा और Athlete Marketing के लिए दिन-रात एक कर दिया।',
    detail:
      'जहाँ दुनिया ने रुकावटें देखीं, वहीं ईश्वर राजबंशी ने अठारह की उम्र में इतिहास लिखने का मौका देखा।',
    speechText:
      'जब लोगों ने कहा कि उम्र अभी बहुत छोटी है, तब ईश्वर राजबंशी ने हर मुश्किल को मुस्कुराकर अपनी ताकत बना लिया।',
  },
  {
    src: './assets/aistudio/IMG_0061_87e8c8ee.jpeg',
    alt: 'Ishwor Rajbanshi with achievement badge — CEO of Athlete Marketing',
    objectPosition: '52% 20%',
    direction: 'left',
    chapterTitle: 'अठारह साल की उम्र में Athlete Marketing के CEO',
    story:
      'आज वही बरसों की मेहनत रंग लाई है। अठारह साल की उम्र में ईश्वर राजबंशी Athlete Marketing के Chief Executive Officer बनकर गर्व से खड़े हैं—यह साबित करते हुए कि सच्चा जुनून उम्र का मोहताज नहीं होता।',
    detail:
      'यह जीत सिर्फ एक इंसान की नहीं, बल्कि हर उस सपने की जीत है जिसे टूटने से पहले मेहनत ने संभाल लिया।',
    speechText:
      'आज वही मेहनत रंग लाई है। अठारह साल की उम्र में ईश्वर राजबंशी एथलीट मार्केटिंग के सीईओ बनकर सबके लिए प्रेरणा बन गए हैं।',
  },
];

export const TOTAL_CINEMATIC_PAGES = 6;

const PAGE_DURATIONS_MS = [4000, 4000, 4000, 4000, 4000, 4000];

export const PAGE_SPEECH_SCRIPTS: string[] = [
  'नमस्ते। आज हम आपको अठारह साल के ईश्वर राजबंशी की कहानी सुनाने जा रहे हैं, जो अपनी मेहनत से एथलीट मार्केटिंग के सीईओ बने।',
  'बधाई हो ईश्वर राजबंशी! आज आपकी सालों की मेहनत और त्याग ने इतिहास रच दिया है।',
  PHOTO_SLIDES[0].speechText,
  PHOTO_SLIDES[1].speechText,
  PHOTO_SLIDES[2].speechText,
  'सच्ची मेहनत और अटूट विश्वास के आगे कोई भी उम्र छोटी नहीं होती। ईश्वर राजबंशी की कहानी इसकी जीती-जागती मिसाल है।',
];

interface CinematicPagesProps {
  pageIndex: number;
  isPaused: boolean;
  muted: boolean;
  onNext: () => void;
  onPrev: () => void;
  onTogglePause: () => void;
  onSelectPage: (idx: number) => void;
  onBeat: (pitch?: number) => void;
}

const CONGRATS_LETTERS = 'Congratulations'.split('');
const CEO_LETTERS = ['C', 'E', 'O'];

export function CinematicPages({
  pageIndex,
  isPaused,
  muted,
  onNext,
  onPrev,
  onTogglePause,
  onSelectPage,
  onBeat,
}: CinematicPagesProps) {
  const [progress, setProgress] = useState(0);
  const durationMs = PAGE_DURATIONS_MS[pageIndex] ?? 4000;
  const minTimeDoneRef = useRef(false);
  const speechDoneRef = useRef(false);
  const advancedRef = useRef(false);
  const onNextRef = useRef(onNext);
  onNextRef.current = onNext;

  useEffect(() => {
    const timers: number[] = [];
    if (pageIndex === 0) {
      CEO_LETTERS.forEach((_, idx) => {
        timers.push(
          window.setTimeout(() => onBeat(220 + idx * 55), 140 + idx * 250),
        );
      });
    } else if (pageIndex === 1) {
      CONGRATS_LETTERS.forEach((_, idx) => {
        if (idx % 2 === 0) {
          timers.push(
            window.setTimeout(() => onBeat(260 + (idx % 5) * 30), 100 + idx * 70),
          );
        }
      });
    }
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [pageIndex, onBeat]);

  useEffect(() => {
    setProgress(0);
    minTimeDoneRef.current = false;
    speechDoneRef.current = false;
    advancedRef.current = false;

    if (isPaused) {
      stopSpeech();
      return;
    }

    const tryAdvance = () => {
      if (
        !advancedRef.current &&
        minTimeDoneRef.current &&
        speechDoneRef.current
      ) {
        advancedRef.current = true;
        onNextRef.current();
      }
    };

    const script = PAGE_SPEECH_SCRIPTS[pageIndex] ?? '';
    speakFemaleIntro(script, muted, () => {
      speechDoneRef.current = true;
      tryAdvance();
    });

    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const rawPct = Math.min(100, (elapsed / durationMs) * 100);
      if (rawPct >= 100) {
        minTimeDoneRef.current = true;
        setProgress(speechDoneRef.current ? 100 : 96);
        tryAdvance();
        if (!advancedRef.current) {
          rafId = requestAnimationFrame(tick);
        }
        return;
      }
      setProgress(rawPct);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      stopSpeech();
    };
  }, [pageIndex, isPaused, muted, durationMs]);

  const isGoldTheme = pageIndex % 2 === 1;
  const cardSurface = isGoldTheme
    ? 'border-[#FACC15]/45 bg-[#1B1405]/86'
    : 'border-[#60A5FA]/40 bg-[#071535]/88';

  const renderPageContent = () => {
    if (pageIndex === 0) {
      return (
        <div
          key="page-ceo"
          className={`animate-slide-left flex flex-col items-center justify-center rounded-2xl border ${cardSurface} px-6 py-12 sm:px-12 sm:py-16 text-center shadow-[0_24px_70px_rgba(0,0,0,0.72)] backdrop-blur-md`}
        >
          <p className="text-xs sm:text-sm font-semibold tracking-[0.16em] text-[#38BDF8]">
            संघर्ष से सफलता की कहानी
          </p>

          <div
            aria-label="C E O"
            className="mt-5 flex items-center justify-center gap-4 sm:gap-8"
          >
            {CEO_LETTERS.map((letter, idx) => (
              <span
                key={letter}
                style={{animationDelay: `${120 + idx * 250}ms`}}
                className="animate-ceo-pop font-display text-6xl sm:text-8xl md:text-9xl font-extrabold tracking-widest bg-gradient-to-b from-[#FEF9C3] via-[#FACC15] to-[#CA8A04] bg-clip-text text-transparent drop-shadow-[0_8px_28px_rgba(250,204,21,0.45)]"
              >
                {letter}
              </span>
            ))}
          </div>

          <div
            style={{animationDelay: '950ms'}}
            className="animate-rise-bottom mt-8 flex flex-col items-center"
          >
            <h1 className="font-display text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-[0.12em] text-[#EFF6FF] text-balance">
              Athlete Marketing
            </h1>
            <p className="mt-3 text-sm sm:text-lg font-medium text-[#BAE6FD]">
              Ishwor Rajbanshi · उम्र १८ वर्ष · एक प्रेरणादायक सफर
            </p>
          </div>
        </div>
      );
    }

    if (pageIndex === 1) {
      return (
        <div
          key="page-congrats"
          className={`animate-slide-right flex flex-col items-center justify-center rounded-2xl border ${cardSurface} px-5 py-12 sm:px-12 sm:py-16 text-center shadow-[0_24px_70px_rgba(0,0,0,0.72)] backdrop-blur-md`}
        >
          <p className="text-xs sm:text-sm font-semibold tracking-[0.14em] text-[#FACC15]">
            आँसुओं और मेहनत से लिखी गई कामयाबी
          </p>

          <h1
            aria-label="Congratulations"
            className="font-display mt-6 flex flex-wrap items-center justify-center gap-x-[2px] sm:gap-x-1 text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-wider"
          >
            {CONGRATS_LETTERS.map((ch, idx) => (
              <span
                key={`${ch}-${idx}`}
                style={{animationDelay: `${90 + idx * 70}ms`}}
                className="animate-letter-in bg-gradient-to-b from-[#FEF9C3] via-[#FACC15] to-[#38BDF8] bg-clip-text text-transparent"
              >
                {ch}
              </span>
            ))}
          </h1>

          <div
            style={{animationDelay: '1220ms'}}
            className="animate-rise-bottom mt-6 max-w-2xl"
          >
            <p className="text-base sm:text-xl font-semibold text-[#FEF08A]">
              Ishwor Rajbanshi — CEO, Athlete Marketing
            </p>
            <p className="mt-2 text-xs sm:text-base text-[#DBEAFE]">
              जिन्होंने अंधेरी रातों में भी हार नहीं मानी, आज वही १८ साल की
              उम्र में सफलता की रोशनी बन गए हैं।
            </p>
          </div>
        </div>
      );
    }

    if (pageIndex >= 2 && pageIndex <= 4) {
      const slideIdx = pageIndex - 2;
      const slide = PHOTO_SLIDES[slideIdx];
      const slideAnim =
        slide.direction === 'left'
          ? 'animate-slide-left'
          : 'animate-slide-right';

      return (
        <div
          key={`photo-${slideIdx}`}
          className={`${slideAnim} grid grid-cols-1 lg:grid-cols-12 items-stretch overflow-hidden rounded-2xl border ${cardSurface} shadow-[0_24px_70px_rgba(0,0,0,0.74)] backdrop-blur-md`}
        >
          <div className="relative lg:col-span-6 h-[330px] sm:h-[420px] lg:h-[500px] overflow-hidden bg-[#040B1E]">
            <img
              src={slide.src}
              alt={slide.alt}
              referrerPolicy="no-referrer"
              style={{objectPosition: slide.objectPosition}}
              className="animate-photo-cinematic h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="animate-shimmer-sweep pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-[#38BDF8]/25 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050D24]/85 via-transparent to-black/10 lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#050D24]/65"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center p-6 sm:p-8 lg:p-10 text-left">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold text-[#FACC15]">
              <span>अध्याय 0{slideIdx + 1} / 03</span>
              <span aria-hidden="true">·</span>
              <span>CEO — Athlete Marketing</span>
              <span aria-hidden="true">·</span>
              <span>उम्र १८ वर्ष</span>
            </div>

            <h1 className="font-display mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-wide text-[#FFFBEB] text-balance">
              Ishwor Rajbanshi
            </h1>

            <p className="mt-1.5 text-sm sm:text-base font-semibold text-[#38BDF8]">
              Chief Executive Officer · Athlete Marketing (१८ वर्ष)
            </p>

            <div className="my-5 h-px w-full bg-[#FACC15]/20" />

            <h2 className="text-base sm:text-lg font-bold text-[#FEF08A]">
              {slide.chapterTitle}
            </h2>

            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#EFF6FF]">
              {slide.story}
            </p>

            <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#CBD5E1]">
              {slide.detail}
            </p>
          </div>
        </div>
      );
    }

    return (
      <div
        key="page-milestone"
        className={`animate-slide-right flex flex-col items-center justify-center rounded-2xl border ${cardSurface} px-6 py-10 sm:px-12 sm:py-14 text-center shadow-[0_24px_70px_rgba(0,0,0,0.72)] backdrop-blur-md`}
      >
        <p className="text-xs sm:text-sm font-semibold tracking-[0.16em] text-[#FACC15]">
          हर संघर्ष सफल हुआ
        </p>

        <h1 className="font-display mt-3 text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-wide text-[#FFFBEB] text-balance">
          संघर्ष से शिखर तक का सफर
        </h1>

        <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#E2E8F0]">
          कुछ भी आसानी से नहीं मिला—हर कदम पर त्याग था और हर रात एक नई परीक्षा
          थी। लेकिन सच्ची लगन और मेहनत ने{' '}
          <strong className="text-[#38BDF8]">Ishwor Rajbanshi</strong> को मात्र{' '}
          <strong className="text-[#FACC15]">१८ वर्ष की उम्र में</strong>{' '}
          <strong className="text-[#FACC15]">Athlete Marketing</strong> का{' '}
          <strong className="text-[#38BDF8]">CEO</strong> बना दिया।
        </p>

        <div className="mt-8 grid w-full max-w-2xl grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-xl border border-[#38BDF8]/30 bg-[#0A1E4A]/70 px-4 py-4">
            <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#FEF08A]">
              १८ वर्ष
            </div>
            <div className="mt-1 text-xs text-[#BAE6FD]">युवा नेतृत्व</div>
          </div>
          <div className="rounded-xl border border-[#FACC15]/35 bg-[#0A1E4A]/70 px-4 py-4">
            <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#FEF08A]">
              CEO
            </div>
            <div className="mt-1 text-xs text-[#BAE6FD]">Athlete Marketing</div>
          </div>
          <div className="rounded-xl border border-[#38BDF8]/30 bg-[#0A1E4A]/70 px-4 py-4">
            <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#FEF08A]">
              १००%
            </div>
            <div className="mt-1 text-xs text-[#BAE6FD]">सच्चा संघर्ष</div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section
      aria-label="Hindi Emotional Story Presentation"
      className="w-full max-w-5xl mx-auto px-3 sm:px-6"
    >
      {renderPageContent()}

      <div className="mt-4 rounded-xl border border-[#60A5FA]/20 bg-[#06112C]/85 px-4 py-3 backdrop-blur-md">
        <div
          aria-hidden="true"
          className="h-1.5 w-full overflow-hidden rounded-full bg-white/10"
        >
          <div
            className="h-full bg-gradient-to-r from-[#38BDF8] via-[#60A5FA] to-[#FACC15] transition-none"
            style={{width: `${progress}%`}}
          />
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {Array.from({length: TOTAL_CINEMATIC_PAGES}, (_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => onSelectPage(idx)}
                aria-label={`Go to page ${idx + 1}`}
                className={`min-h-[40px] min-w-[40px] rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  idx === pageIndex
                    ? 'bg-[#FACC15] text-[#09122B]'
                    : 'bg-white/10 text-[#E2E8F0] hover:bg-white/20'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous page"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[#F8F5EE] hover:bg-white/15 cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onTogglePause}
              aria-label={isPaused ? 'Resume show' : 'Pause show'}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3.5 text-xs font-semibold text-[#F8F5EE] hover:bg-white/15 cursor-pointer whitespace-nowrap"
            >
              {isPaused ? (
                <>
                  <Play className="h-4 w-4 text-[#FACC15]" aria-hidden="true" />
                  <span>Resume</span>
                </>
              ) : (
                <>
                  <Pause className="h-4 w-4 text-[#FACC15]" aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next page"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#FACC15]/40 bg-[#FACC15]/15 text-[#FEF08A] hover:bg-[#FACC15]/25 cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
