import React, { useEffect, useRef, useState } from 'react';
import { Play, ArrowRight, MessageCircle, Mail } from 'lucide-react';
import { COMMERCIAL_LINKS } from '../data/commercials';
import { WHATSAPP_GENERAL_URL, WHATSAPP_DISPLAY_NUMBER, STUDIO_EMAIL } from '../data/portfolio';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

/**
 * Hero video & poster paths for ORRIN "Borrowed Time".
 * Swap HERO_ORRIN_VIDEO_SRC if hosting externally.
 */
const HERO_ORRIN_VIDEO_SRC = '/assets/videos/orrin-borrowed-time.mp4';
const HERO_ORRIN_POSTER_SRC = '/assets/posters/orrin-borrowed-time.jpg';

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);
  const commercialPreviewRef = useRef<HTMLVideoElement | null>(null);
  const realEstatePreviewRef = useRef<HTMLVideoElement | null>(null);

  const [scrollY, setScrollY] = useState(0);
  const [heroVideoReady, setHeroVideoReady] = useState(false);
  const [usePosterFallback, setUsePosterFallback] = useState(false);

  // Scroll-reveal states for sections
  const worldsSectionRef = useRef<HTMLElement | null>(null);
  const ctaSectionRef = useRef<HTMLElement | null>(null);
  const [worldsVisible, setWorldsVisible] = useState(false);
  const [ctaVisible, setCtaVisible] = useState(false);

  // Parallax & scroll tracking
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll fade-in IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target === worldsSectionRef.current) {
              setWorldsVisible(true);
            }
            if (entry.target === ctaSectionRef.current) {
              setCtaVisible(true);
            }
          }
        });
      },
      { threshold: 0.14 }
    );

    if (worldsSectionRef.current) observer.observe(worldsSectionRef.current);
    if (ctaSectionRef.current) observer.observe(ctaSectionRef.current);

    return () => observer.disconnect();
  }, []);

  // Mobile & slow-connection check: show poster image instead of video if loading is slow on mobile
  useEffect(() => {
    const isMobileViewport = window.innerWidth < 768;
    const navConn = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;

    const isSlowNetwork =
      Boolean(navConn?.saveData) ||
      navConn?.effectiveType === 'slow-2g' ||
      navConn?.effectiveType === '2g' ||
      navConn?.effectiveType === '3g';

    if (isMobileViewport && isSlowNetwork) {
      setUsePosterFallback(true);
      return;
    }

    const vid = heroVideoRef.current;
    if (!vid) return;

    let slowLoadTimer: number | undefined;
    if (isMobileViewport) {
      // If mobile video hasn't started playing within 1800ms, keep crisp poster image instead
      slowLoadTimer = window.setTimeout(() => {
        if (vid.readyState < 3) {
          setUsePosterFallback(true);
          vid.pause();
        }
      }, 1800);
    }

    vid.muted = true;
    vid.play().catch(() => {
      if (isMobileViewport) {
        setUsePosterFallback(true);
      }
    });

    return () => {
      if (slowLoadTimer) window.clearTimeout(slowLoadTimer);
    };
  }, []);

  // Slight parallax transform calculations for hero
  const parallaxVideoY = Math.min(scrollY * 0.24, 180);
  const parallaxTextY = Math.min(scrollY * 0.12, 90);
  const heroTextOpacity = Math.max(1 - scrollY / 620, 0.15);

  return (
    <div className="min-h-screen w-full bg-[#09090B] text-white flex flex-col relative overflow-x-hidden">
      {/* =========================================================
          1. FULL-SCREEN HERO — ORRIN VIDEO ON LOOP + PARALLAX
      ========================================================= */}
      <section
        aria-label="AEVANTA Hero"
        className="relative w-full min-h-[100dvh] flex items-center justify-center overflow-hidden bg-[#0b0b0b]"
      >
        {/* Parallax Media Stage */}
        <div
          className="absolute inset-0 w-full h-full will-change-transform"
          style={{
            transform: `translate3d(0, ${parallaxVideoY}px, 0) scale(1.05)`
          }}
        >
          {/* Always-present High-Res ORRIN Poster Base (instant on mobile / slow networks) */}
          <img
            src={HERO_ORRIN_POSTER_SRC}
            alt="ORRIN — Borrowed Time"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Muted Looping ORRIN Video (hidden if mobile slow-loading fallback triggers) */}
          {!usePosterFallback && (
            <video
              ref={heroVideoRef}
              src={HERO_ORRIN_VIDEO_SRC}
              poster={HERO_ORRIN_POSTER_SRC}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              onCanPlay={() => setHeroVideoReady(true)}
              onPlaying={() => setHeroVideoReady(true)}
              aria-hidden="true"
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                heroVideoReady ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}
        </div>

        {/* Dark Cinematic Overlay & Subtle Film Grain */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/55 to-[#09090B] z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 film-grain opacity-65"
        />

        {/* Hero Typography & CTA with Parallax + Fade */}
        <div
          className="relative z-20 max-w-[1280px] mx-auto px-5 sm:px-8 pt-20 pb-16 text-center flex flex-col items-center will-change-transform"
          style={{
            transform: `translate3d(0, ${parallaxTextY}px, 0)`,
            opacity: heroTextOpacity
          }}
        >
          <div className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.26em] text-[#c9a46a] mb-5">
            <span>Featured Reel · ORRIN “Borrowed Time”</span>
          </div>

          <h1
            className="font-display font-black uppercase tracking-tight text-white leading-[0.95]"
            style={{ fontSize: 'clamp(3.25rem, 9vw, 7.5rem)' }}
          >
            AEVANTA
          </h1>

          <p
            className="mt-5 font-serif-cinema italic text-[#f3efe6]/90 max-w-2xl leading-snug"
            style={{ fontSize: 'clamp(1.35rem, 2.8vw, 2.25rem)' }}
          >
            Cinematic AI films for brands and properties
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href={COMMERCIAL_LINKS.orrin}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(COMMERCIAL_LINKS.orrin);
              }}
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#c9a46a] hover:bg-[#d6b47c] text-[#0b0b0b] text-xs uppercase tracking-[0.22em] font-semibold transition-all duration-200 hover:scale-[1.03] shadow-2xl"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Watch full film</span>
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-white/50">
          <span>Scroll to Explore</span>
          <div className="w-px h-8 bg-gradient-to-b from-[#c9a46a] to-transparent" />
        </div>
      </section>

      {/* =========================================================
          2. "CHOOSE YOUR WORLD" SPLIT INTERACTIVE SECTION
             - Dark "Commercial Ads" panel -> /commercials
             - "Real Estate Films" panel in existing real estate style -> /real-estate
             - Each panel expands slightly on hover; stacked on mobile
      ========================================================= */}
      <section
        ref={worldsSectionRef}
        aria-label="Choose Your World"
        className={`relative z-20 max-w-[1440px] w-full mx-auto px-5 sm:px-8 py-20 sm:py-28 transition-all duration-1000 ease-out ${
          worldsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="text-xs uppercase tracking-[0.24em] text-white/55 font-mono-num mb-3">
            Two Distinct Production Divisions
          </div>
          <h2
            className="font-display font-bold uppercase tracking-tight text-white"
            style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)' }}
          >
            Choose your world
          </h2>
        </div>

        {/* Interactive Split Panels: Stacked on mobile, side-by-side expanding on desktop hover */}
        <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 min-h-[540px]">
          {/* PANEL A: COMMERCIAL ADS (Dark Cinematic Style: #0b0b0b, #f3efe6, #c9a46a gold, serif heading) */}
          <a
            href="/commercials"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/commercials');
            }}
            onMouseEnter={() => {
              const vid = commercialPreviewRef.current;
              if (vid && window.innerWidth >= 768) {
                vid.muted = true;
                vid.play().catch(() => {});
              }
            }}
            onMouseLeave={() => {
              const vid = commercialPreviewRef.current;
              if (vid) {
                vid.pause();
                vid.currentTime = 0;
              }
            }}
            className="group relative flex-1 lg:hover:flex-[1.22] min-h-[420px] sm:min-h-[500px] bg-[#0b0b0b] border border-[#c9a46a]/30 hover:border-[#c9a46a] overflow-hidden flex flex-col justify-between p-7 sm:p-10 md:p-12 transition-all duration-500 ease-out hover:scale-[1.01] shadow-2xl"
          >
            {/* Background Poster + Desktop Hover Video */}
            <div className="absolute inset-0 z-0 overflow-hidden">
              <img
                src="/assets/posters/orrin-borrowed-time.jpg"
                alt="Commercial Ads"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-55 group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <video
                ref={commercialPreviewRef}
                src="/assets/videos/orrin-borrowed-time.mp4"
                poster="/assets/posters/orrin-borrowed-time.jpg"
                muted
                loop
                playsInline
                preload="none"
                aria-hidden="true"
                className="hidden md:block absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-65 transition-opacity duration-500"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0b0b0b] via-[#0b0b0b]/70 to-[#0b0b0b]/40"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 film-grain opacity-75"
              />
            </div>

            {/* Top Tagline */}
            <div className="relative z-10 flex items-center justify-between text-xs uppercase tracking-[0.22em] text-[#c9a46a]">
              <span>01 · Narrative Spec &amp; Brand Cinema</span>
              <span className="font-mono-num text-[#f3efe6]/70">2.39:1</span>
            </div>

            {/* Bottom Editorial Content */}
            <div className="relative z-10 mt-auto pt-16">
              <h3
                className="font-serif-cinema font-semibold text-[#f3efe6] group-hover:text-[#c9a46a] transition-colors leading-[1.06]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
              >
                Commercial Ads
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#f3efe6]/80 max-w-md leading-relaxed font-sans">
                Story-driven TV-style ads, made with AI and finished like real productions. Packages from $800.
              </p>

              <div className="mt-7 inline-flex items-center gap-3 px-6 py-3.5 bg-[#c9a46a] text-[#0b0b0b] text-xs uppercase tracking-[0.2em] font-semibold group-hover:bg-[#d6b47c] transition-colors">
                <span>Explore Commercials</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </a>

          {/* PANEL B: REAL ESTATE FILMS (Existing Real Estate Style: #121214, #FFFFFF, #2563EB electric cobalt, Outfit bold uppercase) */}
          <a
            href="/real-estate"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/real-estate');
            }}
            onMouseEnter={() => {
              const vid = realEstatePreviewRef.current;
              if (vid && window.innerWidth >= 768) {
                vid.muted = true;
                vid.play().catch(() => {});
              }
            }}
            onMouseLeave={() => {
              const vid = realEstatePreviewRef.current;
              if (vid) {
                vid.pause();
                vid.currentTime = 0;
              }
            }}
            className="group relative flex-1 lg:hover:flex-[1.22] min-h-[420px] sm:min-h-[500px] bg-[#121214] border border-white/15 hover:border-[#2563EB] overflow-hidden flex flex-col justify-between p-7 sm:p-10 md:p-12 transition-all duration-500 ease-out hover:scale-[1.01] shadow-2xl"
          >
            {/* Background Poster + Desktop Hover Video */}
            <div className="absolute inset-0 z-0 overflow-hidden">
              <img
                src="/assets/posters/property-1.jpg"
                alt="Real Estate Films"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-55 group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <video
                ref={realEstatePreviewRef}
                src="/assets/videos/property-1.mp4"
                poster="/assets/posters/property-1.jpg"
                muted
                loop
                playsInline
                preload="none"
                aria-hidden="true"
                className="hidden md:block absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-65 transition-opacity duration-500"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/70 to-[#09090B]/40"
              />
            </div>

            {/* Top Tagline in Existing Real Estate Monospace Style */}
            <div className="relative z-10 flex items-center justify-between font-mono-num text-xs uppercase tracking-[0.2em] text-[#3B82F6]">
              <span>02 · Luxury Property Cinema</span>
              <span className="text-white/70">24–48H TURNAROUND</span>
            </div>

            {/* Bottom Architectural Content */}
            <div className="relative z-10 mt-auto pt-16">
              <h3
                className="font-display font-black uppercase tracking-tight text-white group-hover:text-[#3B82F6] transition-colors leading-[1.04]"
                style={{ fontSize: 'clamp(2rem, 3.6vw, 3.25rem)' }}
              >
                Real Estate Films
              </h3>
              <p className="mt-3 text-sm sm:text-base text-white/75 max-w-md leading-relaxed">
                Cinematic property films that make listings stand out. Packages from $199.
              </p>

              <div className="mt-7 inline-flex items-center gap-3 px-6 py-3.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-mono-num text-xs uppercase tracking-wider font-medium transition-colors">
                <span>View Property Films</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </a>
        </div>
      </section>

      {/* =========================================================
          3. CLOSING CTA & CONTACT SECTION (#contact)
             "Have a brand or property that needs a film?" + Contact button
      ========================================================= */}
      <section
        id="contact"
        ref={ctaSectionRef}
        aria-label="Contact AEVANTA"
        className={`relative z-20 border-t border-white/12 bg-[#0b0b0b] py-20 sm:py-28 transition-all duration-1000 ease-out ${
          ctaVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="max-w-[1140px] mx-auto px-5 sm:px-8 text-center flex flex-col items-center">
          <div className="text-xs uppercase tracking-[0.24em] text-[#c9a46a] mb-4">
            Start Your Production
          </div>

          <h2
            className="font-serif-cinema font-semibold text-[#f3efe6] max-w-3xl leading-[1.08]"
            style={{ fontSize: 'clamp(2.25rem, 5vw, 4rem)' }}
          >
            Have a brand or property that needs a film?
          </h2>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href={WHATSAPP_GENERAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#c9a46a] hover:bg-[#d6b47c] text-[#0b0b0b] text-xs uppercase tracking-[0.22em] font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Contact · WhatsApp {WHATSAPP_DISPLAY_NUMBER}</span>
            </a>

            <a
              href={`mailto:${STUDIO_EMAIL}`}
              className="inline-flex items-center gap-3 px-8 py-4 border border-white/25 hover:border-[#c9a46a] text-[#f3efe6] text-xs uppercase tracking-[0.22em] font-medium transition-colors"
            >
              <Mail className="w-4 h-4 text-[#c9a46a]" />
              <span>{STUDIO_EMAIL}</span>
            </a>
          </div>

          <div className="mt-16 pt-8 border-t border-white/10 w-full flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
            <div>
              <span className="text-white font-semibold tracking-wider">AEVANTA</span>
              <span className="mx-2">·</span>
              <span>Cinematic AI Films for Brands and Properties</span>
            </div>
            <div>© {new Date().getFullYear()} AEVANTA.IN</div>
          </div>
        </div>
      </section>
    </div>
  );
};
