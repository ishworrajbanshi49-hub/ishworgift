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
      aria-label="Open Surprise Gift Box Surprise for ISSW ORISSO"
      className={`group relative flex flex-col items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451] focus-visible:ring-offset-4 focus-visible:ring-offset-[#080B14] rounded-2xl p-4 transition-transform duration-300 ${
        isExploding
          ? 'animate-gift-wobble pointer-events-none'
          : 'animate-gift-breathe cursor-pointer hover:scale-[1.03] active:scale-[0.98]'
      }`}
    >
      {/* Subtle warm radial stage glow behind the box */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-10 rounded-full bg-[radial-gradient(circle,rgba(245,196,81,0.16)_0%,rgba(139,30,47,0.12)_45%,transparent_72%)] blur-xl transition-opacity duration-300 group-hover:opacity-100 opacity-85"
      />

      {/* Gift Box Assembly */}
      <div className="relative flex flex-col items-center select-none">
        {/* Satin Gold Bow */}
        <div
          aria-hidden="true"
          className={`relative z-20 -mb-2 flex items-end justify-center transition-transform duration-500 ${
            isExploding ? '-translate-y-12 -rotate-12 opacity-0' : ''
          }`}
        >
          {/* Left Loop */}
          <div className="h-10 w-14 -mr-2 rounded-tl-[28px] rounded-tr-[14px] rounded-bl-[24px] rounded-br-[4px] border-2 border-[#FFE699]/80 bg-gradient-to-br from-[#FFE29A] via-[#E5A93B] to-[#9E6B12] shadow-lg -rotate-12" />
          {/* Center Knot */}
          <div className="z-10 h-6 w-7 rounded-lg border border-[#FFF2C2] bg-gradient-to-b from-[#FFE9A8] to-[#B87D16] shadow-md" />
          {/* Right Loop */}
          <div className="h-10 w-14 -ml-2 rounded-tr-[28px] rounded-tl-[14px] rounded-br-[24px] rounded-bl-[4px] border-2 border-[#FFE699]/80 bg-gradient-to-bl from-[#FFE29A] via-[#E5A93B] to-[#9E6B12] shadow-lg rotate-12" />
        </div>

        {/* Gift Box Lid */}
        <div
          className={`relative z-20 flex h-16 w-[290px] sm:w-[348px] items-center justify-center overflow-hidden rounded-xl border border-[#FFD87A]/45 bg-gradient-to-b from-[#A8243A] via-[#8B1E2F] to-[#6B1221] shadow-[0_14px_30px_rgba(0,0,0,0.55)] transition-all duration-500 ${
            isExploding ? '-translate-y-24 -rotate-6 scale-110 opacity-0' : ''
          }`}
        >
          {/* Vertical Satin Ribbon on Lid */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-1/2 w-10 -translate-x-1/2 bg-gradient-to-r from-[#C88E22] via-[#FFE29A] to-[#B67A14] opacity-90"
          />

          {/* Lid Banner: Surprise Gift Box Surprise */}
          <div className="relative z-10 mx-3 rounded-md border border-[#FFE29A]/60 bg-[#1B0A10]/90 px-4 py-1.5 shadow-inner backdrop-blur-sm">
            <span className="font-display block text-xs sm:text-sm font-bold tracking-[0.14em] text-[#FFE29A] whitespace-nowrap">
              Surprise Gift Box Surprise
            </span>
          </div>
        </div>

        {/* Gift Box Body */}
        <div
          className={`relative z-10 -mt-1 flex h-[205px] w-[268px] sm:h-[235px] sm:w-[320px] flex-col items-center justify-center overflow-hidden rounded-b-2xl border-x border-b border-[#FFD87A]/30 bg-gradient-to-b from-[#7B1728] via-[#681220] to-[#460B15] shadow-[0_28px_60px_rgba(0,0,0,0.75)] transition-all duration-300 ${
            isExploding ? 'scale-105 brightness-125' : ''
          }`}
        >
          {/* Top Lid Shadow */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-black/50 to-transparent"
          />

          {/* Cross Ribbons */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-1/2 w-10 -translate-x-1/2 bg-gradient-to-r from-[#B87F19] via-[#FFE08E] to-[#A66D10] shadow-md"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-1/2 h-9 -translate-y-1/2 bg-gradient-to-b from-[#FFE08E] via-[#D99D2D] to-[#9E6A10] opacity-95 shadow-md"
          />

          {/* Subtle Shimmer Sweep */}
          <div
            aria-hidden="true"
            className="animate-shimmer-sweep pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-transparent via-white/15 to-transparent"
          />

          {/* Embossed Gold Plaque: ISSW ORISSO */}
          <div className="relative z-10 flex flex-col items-center rounded-xl border border-[#FFE29A]/70 bg-gradient-to-b from-[#170C14]/95 to-[#0D080D]/95 px-6 py-4 shadow-[0_12px_28px_rgba(0,0,0,0.65)]">
            <span className="font-display text-xl sm:text-2xl font-extrabold tracking-[0.16em] text-[#FFE29A] drop-shadow-[0_2px_10px_rgba(245,196,81,0.35)]">
              ISSW ORISSO
            </span>
            <span className="mt-2 text-xs font-medium tracking-wider text-[#E6D5B8]/85">
              Tap to Open Gift
            </span>
          </div>
        </div>

        {/* Soft Floor Shadow */}
        <div
          aria-hidden="true"
          className="mt-5 h-5 w-64 sm:w-72 rounded-full bg-black/70 blur-md"
        />
      </div>
    </button>
  );
}
