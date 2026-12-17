const MARQUEE_PHRASES = [
  'FULL-STACK DEVELOPMENT',
  'WEB DESIGN',
  'CREATIVE SOLUTIONS',
  'DIGITAL EXPERIENCES',
  'MODERN TECHNOLOGY',
];

interface MarqueeStripProps {
  className?: string;
}

function MarqueeSequence({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div
      aria-hidden={duplicate}
      className="flex shrink-0 items-center"
    >
      {MARQUEE_PHRASES.map((phrase, idx) => (
        <span
          key={`${duplicate ? 'dup' : 'main'}-${idx}`}
          className="inline-flex items-center whitespace-nowrap"
        >
          <span
            className={`font-display text-sm sm:text-base md:text-lg font-semibold tracking-wider transition-colors ${
              idx % 2 === 0
                ? 'text-[#F8FAFC]/90'
                : 'bg-gradient-to-r from-[#A78BFA] to-[#60A5FA] bg-clip-text text-transparent'
            }`}
          >
            {phrase}
          </span>
          <span
            aria-hidden="true"
            className="mx-5 sm:mx-7 text-base sm:text-lg bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(139,92,246,0.55)]"
          >
            ✦
          </span>
        </span>
      ))}
    </div>
  );
}

export function MarqueeStrip({ className = '' }: MarqueeStripProps) {
  return (
    <div
      aria-label="Core expertise highlights"
      className={`marquee-wrapper relative z-10 w-full overflow-hidden border-y border-white/[0.08] bg-[#11111B]/55 py-4 backdrop-blur-sm select-none ${className}`}
    >
      {/* Subtle purple-to-blue edge fades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28 bg-gradient-to-r from-[#08080D] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28 bg-gradient-to-l from-[#08080D] to-transparent"
      />

      {/* Ambient center glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          background:
            'radial-gradient(ellipse 60% 100% at 50% 50%, rgba(139, 92, 246, 0.12), rgba(59, 130, 246, 0.06) 55%, transparent 80%)',
        }}
      />

      {/* Seamless double-track left-to-right loop */}
      <div className="marquee-track-ltr relative z-0">
        <MarqueeSequence />
        <MarqueeSequence duplicate />
        <MarqueeSequence duplicate />
        <MarqueeSequence duplicate />
      </div>
    </div>
  );
}
