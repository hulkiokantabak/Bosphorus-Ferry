import { useState, useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../utils/motion';

interface IntroScreenProps {
  onComplete: () => void;
}

export default function IntroScreen({ onComplete }: IntroScreenProps) {
  // Reduced-motion players see the full title card immediately (no animated
  // build-up) and move on quickly, instead of waiting out a 7.5s sequence
  // whose animations have been disabled anyway.
  const reduceMotion = prefersReducedMotion();
  const [phase, setPhase] = useState<'dark' | 'creator' | 'title' | 'tagline' | 'fade'>(
    reduceMotion ? 'tagline' : 'dark'
  );
  const skipButton = useRef<HTMLButtonElement>(null);
  useEffect(() => { skipButton.current?.focus(); }, []);

  useEffect(() => {
    if (reduceMotion) {
      const timer = setTimeout(() => onComplete(), 1600);
      return () => clearTimeout(timer);
    }
    const timers = [
      setTimeout(() => setPhase('creator'), 600),
      setTimeout(() => setPhase('title'), 2400),
      setTimeout(() => setPhase('tagline'), 4200),
      setTimeout(() => setPhase('fade'), 6500),
      setTimeout(() => onComplete(), 7500),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete, reduceMotion]);

  return (
    <div
      className="fixed inset-0 flex flex-col items-center z-50 select-none"
      style={{
        backgroundColor: 'var(--bg-primary)',
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') onComplete();
      }}
    >
      <div className="flex-1 flex items-center" style={{ transition: 'opacity 1s ease-in-out', opacity: phase === 'fade' ? 0 : 1 }}>
      <div className="text-center px-6">

        {/* Creator credit — stays visible once shown */}
        {phase !== 'dark' && (
          <p
            className="slow-fade text-xs uppercase tracking-widest mb-8"
            style={{
              fontFamily: "'Inter', sans-serif",
              color: 'var(--accent-gold-dim)',
              letterSpacing: '0.25em',
            }}
          >
            Hulki Okan Tabak presents
          </p>
        )}

        {/* Game title */}
        {(phase === 'title' || phase === 'tagline' || phase === 'fade') && (
          <>
            <p
              className="type-in text-xs uppercase mb-6"
              style={{
                fontFamily: "'Inter', sans-serif",
                color: 'var(--accent-gold-dim)',
                letterSpacing: '0.3em',
              }}
            >
              An Istanbul Mystery
            </p>
            <h1
              className="slow-fade text-5xl md:text-7xl font-bold mb-4"
              style={{
                fontFamily: "'Lora', Georgia, serif",
                color: 'var(--text-primary)',
              }}
            >
              Bosphorus Ferry
            </h1>
          </>
        )}

        {/* Tagline */}
        {(phase === 'tagline' || phase === 'fade') && (
          <>
            <div
              className="slow-fade w-16 h-px mx-auto mb-6"
              style={{ backgroundColor: 'var(--accent-gold-dim)' }}
            />
            <p
              className="slow-fade text-lg italic"
              style={{
                fontFamily: "'Lora', Georgia, serif",
                color: 'var(--text-secondary)',
                animationDelay: '0.3s',
                opacity: 0,
              }}
            >
              Your sister didn't drown.
            </p>
          </>
        )}

      </div>
      </div>
      <button ref={skipButton} onClick={onComplete} className="min-h-11 px-4 my-4 text-sm underline underline-offset-4" style={{color:'var(--text-primary)'}}>Skip intro</button>
    </div>
  );
}
