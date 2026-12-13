interface GiftBoxProps {
  onOpen: () => void;
  isExploding: boolean;
}

export function GiftBox({onOpen, isExploding}: GiftBoxProps) {
  return (
    <button
      type="button"
      onClick={onOpen}
      disabled={isExploding}
      aria-label="Open Surprise Gift"
      className={`group relative flex flex-col items-center justify-center rounded-3xl p-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] focus-visible:ring-offset-4 focus-visible:ring-offset-[#050D24] transition-transform duration-300 ${
        isExploding
          ? 'animate-gift-wobble pointer-events-none'
          : 'animate-gift-breathe cursor-pointer hover:scale-[1.03] active:scale-[0.98]'
      }`}
    >
      {/* Royal Blue & Gold Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-14 rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.24)_0%,rgba(37,99,235,0.28)_48%,transparent_74%)] blur-xl opacity-90 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="relative flex flex-col items-center select-none">
        {/* Crowned 24K Gold Bow */}
        <div
          aria-hidden="true"
          className={`relative z-20 -mb-2.5 flex items-end justify-center transition-all duration-500 ${
            isExploding ? '-translate-y-12 -rotate-12 opacity-0' : ''
          }`}
        >
          <div className="h-12 w-16 -mr-2.5 rounded-tl-[30px] rounded-tr-[16px] rounded-bl-[26px] rounded-br-[6px] border-2 border-[#FEF08A] bg-gradient-to-br from-[#FEF08A] via-[#FACC15] to-[#B45309] shadow-lg -rotate-12" />
          <div className="z-10 h-7 w-8 rounded-xl border-2 border-[#FEF9C3] bg-gradient-to-b from-[#FEF08A] to-[#CA8A04] shadow-md" />
          <div className="h-12 w-16 -ml-2.5 rounded-tr-[30px] rounded-tl-[16px] rounded-br-[26px] rounded-bl-[6px] border-2 border-[#FEF08A] bg-gradient-to-bl from-[#FEF08A] via-[#FACC15] to-[#B45309] shadow-lg rotate-12" />
        </div>

        {/* Gift Box Lid (Royal Sapphire Blue + Gold Trim) */}
        <div
          className={`relative z-20 flex h-17 w-[296px] sm:w-[374px] items-center justify-center overflow-hidden rounded-xl border-2 border-[#FDE047]/65 bg-gradient-to-b from-[#1D4ED8] via-[#1E3A8A] to-[#172554] shadow-[0_16px_36px_rgba(0,0,0,0.65)] transition-all duration-500 ${
            isExploding ? '-translate-y-24 -rotate-6 scale-110 opacity-0' : ''
          }`}
        >
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-1/2 w-11 -translate-x-1/2 bg-gradient-to-r from-[#CA8A04] via-[#FEF08A] to-[#B45309] opacity-95"
          />
          <div className="relative z-10 rounded-lg border border-[#FEF08A]/75 bg-[#08122E]/95 px-5 py-1.5 shadow-inner backdrop-blur-sm">
            <span className="font-display block text-xs sm:text-sm font-bold tracking-[0.18em] text-[#FEF08A] whitespace-nowrap">
              ATHLETE MARKETING
            </span>
          </div>
        </div>

        {/* Gift Box Body (Deep Cobalt Sapphire + Gold Ribbons) */}
        <div
          className={`relative z-10 -mt-1 flex h-[228px] w-[274px] sm:h-[258px] sm:w-[342px] flex-col items-center justify-center overflow-hidden rounded-b-2xl border-x-2 border-b-2 border-[#FDE047]/45 bg-gradient-to-b from-[#1E3A8A] via-[#172554] to-[#0B1437] shadow-[0_30px_70px_rgba(0,0,0,0.82)] transition-all duration-300 ${
            isExploding ? 'scale-105 brightness-125' : ''
          }`}
        >
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-black/55 to-transparent"
          />

          {/* Metallic Gold Cross Ribbons */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-1/2 w-11 -translate-x-1/2 bg-gradient-to-r from-[#B45309] via-[#FEF08A] to-[#A16207] shadow-md"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-1/2 h-10 -translate-y-1/2 bg-gradient-to-b from-[#FEF08A] via-[#EAB308] to-[#A16207] opacity-95 shadow-md"
          />

          {/* Sweeping Laser Sheen */}
          <div
            aria-hidden="true"
            className="animate-shimmer-sweep pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-white/25 to-transparent"
          />

          {/* Center Embossed Plaque: Surprise Gift */}
          <div className="relative z-10 flex flex-col items-center rounded-xl border-2 border-[#FEF08A]/85 bg-gradient-to-b from-[#07112E]/95 to-[#04091B]/95 px-8 py-5 shadow-[0_14px_32px_rgba(0,0,0,0.75)]">
            <span className="font-display text-2xl sm:text-3xl font-extrabold tracking-[0.08em] text-[#FEF08A] drop-shadow-[0_2px_14px_rgba(250,204,21,0.45)]">
              Surprise Gift
            </span>
            <span className="mt-2 text-xs sm:text-sm font-semibold tracking-wider text-[#93C5FD]">
              Tap to Open Surprise
            </span>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="mt-5 h-5 w-64 sm:w-76 rounded-full bg-black/75 blur-md"
        />
      </div>
    </button>
  );
}
