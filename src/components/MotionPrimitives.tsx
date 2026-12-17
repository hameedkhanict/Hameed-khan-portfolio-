import { useEffect, useRef, useState, type ReactNode } from 'react';

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  yOffset?: number;
}

export function ScrollReveal({
  children,
  className = '',
  delayMs = 0,
  yOffset = 22,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (visible) return;
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible
          ? 'translate3d(0, 0, 0)'
          : `translate3d(0, ${yOffset}px, 0)`,
        transition: `opacity 600ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms, transform 650ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms`,
        willChange: visible ? 'auto' : 'opacity, transform',
      }}
    >
      {children}
    </div>
  );
}

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTiltDeg?: number;
}

export function TiltCard({
  children,
  className = '',
  maxTiltDeg = 6,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tiltStyle, setTiltStyle] = useState({
    rotateX: 0,
    rotateY: 0,
    glowX: 50,
    glowY: 50,
    hovering: false,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;

    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotateY = (px - 0.5) * maxTiltDeg * 2;
    const rotateX = (0.5 - py) * maxTiltDeg * 2;

    setTiltStyle({
      rotateX,
      rotateY,
      glowX: px * 100,
      glowY: py * 100,
      hovering: true,
    });
  };

  const handlePointerLeave = () => {
    setTiltStyle({
      rotateX: 0,
      rotateY: 0,
      glowX: 50,
      glowY: 50,
      hovering: false,
    });
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`animated-gradient-border relative overflow-hidden rounded-2xl bg-[#11111B]/75 backdrop-blur-md transition-shadow duration-200 ${
        tiltStyle.hovering
          ? 'shadow-[0_18px_48px_rgba(139,92,246,0.16)]'
          : 'shadow-[0_8px_28px_rgba(0,0,0,0.35)]'
      } ${className}`}
      style={{
        transform: `perspective(900px) rotateX(${tiltStyle.rotateX.toFixed(2)}deg) rotateY(${tiltStyle.rotateY.toFixed(2)}deg) translate3d(0, ${tiltStyle.hovering ? '-3px' : '0px'}, 0)`,
        transition: tiltStyle.hovering
          ? 'transform 120ms ease-out, box-shadow 200ms ease-out'
          : 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 250ms ease-out',
      }}
    >
      {/* Dynamic pointer-tracked subtle sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          opacity: tiltStyle.hovering ? 1 : 0,
          background: `radial-gradient(280px circle at ${tiltStyle.glowX}% ${tiltStyle.glowY}%, rgba(139, 92, 246, 0.14), rgba(59, 130, 246, 0.06) 45%, transparent 75%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

interface ParallaxAccentProps {
  children: ReactNode;
  speed?: number;
  className?: string;
}

export function ParallaxAccent({
  children,
  speed = 0.06,
  className = '',
}: ParallaxAccentProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.innerWidth < 768) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const rect = node.getBoundingClientRect();
      const viewportCenter = window.innerHeight * 0.5;
      const offset = (rect.top + rect.height * 0.5 - viewportCenter) * speed;
      node.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [speed]);

  return (
    <div ref={ref} className={className} style={{ willChange: 'transform' }}>
      {children}
    </div>
  );
}

interface AnimatedCounterProps {
  value: number | null;
  suffix?: string;
  placeholder: string;
}

export function AnimatedCounter({
  value,
  suffix = '',
  placeholder,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState<number>(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (value === null) return;
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value);
      setStarted(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [value]);

  useEffect(() => {
    if (!started || value === null) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value);
      return;
    }

    const duration = 900;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(eased * value));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [started, value]);

  if (value === null) {
    return (
      <span ref={ref} className="tabular-nums">
        {placeholder}
      </span>
    );
  }

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

export function SectionDivider() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto flex w-full max-w-7xl items-center px-4 sm:px-6 lg:px-8"
    >
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/[0.1] to-white/[0.08]" />
      <div className="mx-4 flex items-center gap-2">
        <span className="h-1.5 w-1.5 rotate-45 bg-[#8B5CF6]/70" />
        <span className="h-2 w-2 rotate-45 border border-[#3B82F6]/60 bg-[#08080D]" />
        <span className="h-1.5 w-1.5 rotate-45 bg-[#3B82F6]/70" />
      </div>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-white/[0.1] to-white/[0.08]" />
    </div>
  );
}
