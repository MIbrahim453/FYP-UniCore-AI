import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, CirclePlay } from 'lucide-react';
import HeroVisual3D from './HeroVisual3D';
import usePrefersReducedMotion from '../../../hooks/usePrefersReducedMotion';
import { HERO_HIGHLIGHTS, MODULE_TICKER } from '../../../constants/landingContent';

export default function HeroSection() {
  const scopeRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    if (reducedMotion || !scopeRef.current) return undefined;
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'power2.out', duration: 0.52 } })
        .from('[data-hero="text"]', { y: 18, opacity: 0, stagger: 0.07 })
        .from('[data-hero="visual"]', { scale: 0.96, opacity: 0, duration: 0.65 }, '-=0.38');
    }, scopeRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="home" ref={scopeRef} aria-labelledby="hero-title" className="scroll-mt-[68px]">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 pb-12 pt-10 sm:gap-12 sm:px-6 sm:pb-16 sm:pt-12 lg:grid-cols-[1.02fr_1fr] lg:px-8 lg:pb-24 lg:pt-16">
        <div>
          <p
            data-hero="text"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/90 px-3.5 py-1.5 text-xs font-semibold text-ink shadow-hairline"
          >
            <span className="size-2 rounded-full bg-ai" aria-hidden="true" />
            AI-powered university management
          </p>

          <h1
            id="hero-title"
            data-hero="text"
            className="mt-6 text-[34px] font-bold leading-[1.08] tracking-[-0.75px] text-ink min-[400px]:text-[40px] sm:text-5xl sm:leading-[1.06] sm:tracking-[-1px] lg:text-[60px]"
          >
            Every faculty.
            <br />
            Every department.
            <br />
            <span className="text-primary">One intelligent core.</span>
          </h1>

          <p data-hero="text" className="mt-5 max-w-xl text-base leading-7 text-ink-muted sm:text-[17px]">
            UniCore centralises academic and administrative operations across faculties and departments — combining
            role-aware governance, AI-assisted lecturer allocation, and traceable human approvals.
          </p>

          <div data-hero="text" className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#features"
              className="inline-flex items-center justify-center gap-2 rounded-btn bg-primary px-5 py-3 text-sm font-semibold text-on-primary transition-opacity duration-100 ease-out hover:opacity-90"
            >
              Explore features
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#solution"
              className="inline-flex items-center justify-center gap-2 rounded-btn border border-line bg-surface/90 px-5 py-3 text-sm font-semibold text-ink transition-colors duration-100 ease-out hover:bg-surface-elevated"
            >
              <CirclePlay className="size-4 text-primary" aria-hidden="true" />
              See how allocation works
            </a>
          </div>

          <ul data-hero="text" className="mt-9 flex flex-col gap-3 border-t border-line/80 pt-5 sm:flex-row sm:flex-wrap sm:gap-x-6">
            {HERO_HIGHLIGHTS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex items-start gap-2 text-[13px] text-ink-muted sm:items-center">
                <Icon className="mt-0.5 size-4 shrink-0 text-primary sm:mt-0" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-ink">{title}</strong> — {text}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div data-hero="visual">
          <HeroVisual3D />
        </div>
      </div>

      {/* Continuously moving single-row module carousel below the hero */}
      <div
        className="uc-marquee relative overflow-hidden border-y border-line/80 bg-surface/80 py-3.5 backdrop-blur-sm"
        aria-label="UniCore platform modules"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-surface to-transparent sm:w-24"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-surface to-transparent sm:w-24"
        />

        <div className="uc-marquee-track">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1 ? 'true' : undefined}
              className="flex shrink-0 items-center gap-3 pr-3"
            >
              {MODULE_TICKER.map((item) => (
                <span
                  key={`${copy}-${item}`}
                  className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-sm border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-ink shadow-hairline"
                >
                  <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
