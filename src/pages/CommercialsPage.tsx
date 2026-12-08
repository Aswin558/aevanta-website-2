import React, { useRef, useState } from 'react';
import { ArrowUpRight, Check, Film, MessageCircle, Mail, Play } from 'lucide-react';
import {
  COMMERCIAL_PROJECTS,
  CommercialProject,
  COMMERCIAL_PACKAGES,
  COMMERCIAL_ADD_ONS,
  getCommercialPackageWhatsAppUrl,
  getCommercialPackageMailtoUrl
} from '../data/commercials';
import { WHATSAPP_COMMERCIAL_URL, WHATSAPP_DISPLAY_NUMBER, STUDIO_EMAIL } from '../data/portfolio';

interface CommercialsPageProps {
  onNavigate: (path: string) => void;
}

interface CommercialCardProps {
  project: CommercialProject;
  featured?: boolean;
  onNavigate: (path: string) => void;
}

const CommercialCard: React.FC<CommercialCardProps> = ({
  project,
  featured = false,
  onNavigate
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [posterError, setPosterError] = useState(false);

  const handleMouseEnter = () => {
    setIsHovering(true);
    const vid = videoRef.current;
    if (vid) {
      vid.muted = true;
      const playPromise = vid.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsVideoPlaying(true);
          })
          .catch(() => {
            setIsVideoPlaying(false);
          });
      }
    }
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    setIsVideoPlaying(false);
    const vid = videoRef.current;
    if (vid) {
      vid.pause();
      try {
        vid.currentTime = 0;
      } catch {
        // Ignore if metadata not loaded yet
      }
    }
  };

  const handleCardClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Allow modified clicks (Cmd/Ctrl+click) to work normally, otherwise navigate in-app
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    const vid = videoRef.current;
    if (vid) {
      vid.pause();
    }
    onNavigate(project.detailUrl);
  };

  return (
    <a
      href={project.detailUrl}
      onClick={handleCardClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleMouseEnter}
      onBlur={handleMouseLeave}
      aria-label={`${project.displayTitle} — ${project.tag} (${project.duration}). Watch commercial film.`}
      className="group block bg-[#11100e] border border-[#c9a46a]/20 hover:border-[#c9a46a]/65 transition-colors duration-300 overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c9a46a]"
    >
      {/* Letterboxed Video Thumbnail Stage */}
      <div className="relative w-full aspect-video bg-black overflow-hidden">
        {/* Top Letterbox Cinema Bar */}
        <div
          aria-hidden="true"
          className={`
            absolute top-0 left-0 right-0 bg-black z-20 pointer-events-none
            border-b border-[#c9a46a]/15
            ${featured ? 'h-5 sm:h-7 md:h-9' : 'h-3.5 sm:h-5'}
          `}
        />

        {/* Bottom Letterbox Cinema Bar */}
        <div
          aria-hidden="true"
          className={`
            absolute bottom-0 left-0 right-0 bg-black z-20 pointer-events-none
            border-t border-[#c9a46a]/15
            ${featured ? 'h-5 sm:h-7 md:h-9' : 'h-3.5 sm:h-5'}
          `}
        />

        {/* Muted Hover Preview Video */}
        <video
          ref={videoRef}
          src={project.videoSrc}
          poster={project.posterSrc}
          muted
          loop
          playsInline
          preload="metadata"
          tabIndex={-1}
          aria-hidden="true"
          onPlaying={() => setIsVideoPlaying(true)}
          onPause={() => setIsVideoPlaying(false)}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />

        {/* High-Resolution Poster Overlay (Fades out smoothly only when hover video is actively playing) */}
        {!posterError ? (
          <img
            src={project.posterSrc}
            alt={project.displayTitle}
            referrerPolicy="no-referrer"
            loading={featured ? 'eager' : 'lazy'}
            onError={() => setPosterError(true)}
            className={`
              absolute inset-0 w-full h-full object-cover
              transition-opacity duration-500 ease-out
              ${isHovering && isVideoPlaying ? 'opacity-0' : 'opacity-100'}
            `}
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0b0b0b] p-6 text-center">
            <Film className="w-8 h-8 text-[#c9a46a] mb-2" />
            <span className="font-serif-cinema text-lg text-[#f3efe6]">
              {project.displayTitle}
            </span>
          </div>
        )}

        {/* Measured Warm Cinema Vignette */}
        <div
          aria-hidden="true"
          className="
            absolute inset-0 z-10 pointer-events-none
            bg-gradient-to-t from-[#0b0b0b]/80 via-transparent to-[#0b0b0b]/40
            opacity-80 group-hover:opacity-45 transition-opacity duration-300
          "
        />

        {/* Center Play Prompt on Hover / Mobile */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-20 pointer-events-none flex items-center justify-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#0b0b0b]/85 border border-[#c9a46a]/50 text-[#f3efe6] text-[11px] uppercase tracking-[0.2em] opacity-90 sm:opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Play className="w-3.5 h-3.5 text-[#c9a46a] fill-[#c9a46a]" />
            <span>Watch Film</span>
          </div>
        </div>

        {/* Top-Right Hover Status / Duration Overlay inside the Active Picture Area */}
        <div
          className={`
            absolute right-4 z-20 pointer-events-none
            flex items-center gap-2 px-2.5 py-1
            bg-[#0b0b0b]/85 border border-[#c9a46a]/30
            text-[11px] tracking-widest uppercase text-[#f3efe6]/90 font-mono-num
            ${featured ? 'top-7 sm:top-10 md:top-12' : 'top-5 sm:top-7'}
          `}
        >
          <span>{isHovering && isVideoPlaying ? 'Previewing' : project.duration}</span>
        </div>
      </div>

      {/* Editorial Card Metadata Footer */}
      <div className={`p-6 sm:p-8 ${featured ? 'md:p-10' : ''} bg-[#11100e]`}>
        {/* Unboxed Editorial Metadata Line: Spec Ad Tag · Brand · Duration */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs tracking-[0.18em] uppercase text-[#c9a46a]">
          <div className="flex items-center gap-2.5">
            <span className="font-semibold text-[#c9a46a]">{project.tag}</span>
            <span aria-hidden="true" className="text-[#f3efe6]/30">
              ·
            </span>
            <span className="text-[#f3efe6]/65">{project.brand}</span>
          </div>
          <span className="font-mono-num text-[#f3efe6]/60">{project.duration}</span>
        </div>

        {/* Title + Detail Link Indicator */}
        <div className="mt-3 flex items-baseline justify-between gap-4">
          <h2
            className={`font-serif-cinema font-semibold tracking-tight text-[#f3efe6] group-hover:text-[#c9a46a] transition-colors ${
              featured ? 'text-2xl sm:text-3xl md:text-4xl' : 'text-2xl sm:text-3xl'
            }`}
          >
            {project.displayTitle}
          </h2>

          <span className="inline-flex items-center gap-1 text-xs uppercase tracking-widest text-[#c9a46a] shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
            <span className="hidden sm:inline">Watch Film</span>
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>

        {/* One-Line Logline */}
        <p
          className={`mt-2.5 text-[#f3efe6]/75 font-sans leading-relaxed ${
            featured ? 'text-base md:text-lg max-w-3xl' : 'text-sm sm:text-base'
          }`}
        >
          {project.logline}
        </p>
      </div>
    </a>
  );
};

export const CommercialsPage: React.FC<CommercialsPageProps> = ({ onNavigate }) => {
  const featuredProject =
    COMMERCIAL_PROJECTS.find((p) => p.id === 'orrin') || COMMERCIAL_PROJECTS[0];
  const gridProjects = COMMERCIAL_PROJECTS.filter((p) => p.id !== featuredProject.id);

  return (
    <div className="min-h-screen w-full bg-[#0b0b0b] text-[#f3efe6] font-sans relative selection:bg-[#c9a46a]/30 selection:text-[#f3efe6]">
      {/* Subtle Film Grain Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 film-grain opacity-80"
      />

      {/* Ambient Warm Gold Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[340px] rounded-full bg-[#c9a46a]/[0.05] blur-[140px]"
      />

      <main className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 pt-28 sm:pt-36 pb-24">
        {/* =========================================================
            1. EDITORIAL SERIF HEADER
        ========================================================= */}
        <header className="pb-12 sm:pb-16 border-b border-[#c9a46a]/20">
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-[#c9a46a] mb-4">
            <span>AEVANTA Originals</span>
            <span aria-hidden="true" className="text-[#f3efe6]/30">
              ·
            </span>
            <span>Narrative Spec Archive</span>
          </div>

          <h1
            className="font-serif-cinema font-semibold text-[#f3efe6] tracking-tight leading-[1.04]"
            style={{ fontSize: 'clamp(2.75rem, 6vw, 5.25rem)' }}
          >
            Commercials
          </h1>

          <p className="mt-5 text-base sm:text-lg md:text-xl text-[#f3efe6]/75 max-w-2xl leading-relaxed font-normal">
            Story-driven TV-style spec ads, made with AI and finished like real productions.
          </p>

          <a
            href="#pricing"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="mt-8 inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#c9a46a] hover:bg-[#d6b47c] text-[#0b0b0b] text-xs uppercase tracking-widest font-semibold transition-colors"
          >
            <span>View Packages · From $800</span>
            <ArrowUpRight className="w-4 h-4 rotate-90" />
          </a>
        </header>

        {/* =========================================================
            2. FEATURED LARGE CARD ON TOP — ORRIN "Borrowed Time"
        ========================================================= */}
        <section aria-label="Featured Commercial" className="mt-12 sm:mt-16">
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#f3efe6]/55 mb-5">
            <span>Featured Production · 01</span>
            <span className="text-[#c9a46a]">Hover to Preview · Click to Watch Film</span>
          </div>

          <CommercialCard project={featuredProject} featured onNavigate={onNavigate} />
        </section>

        {/* =========================================================
            3. SECONDARY 2-COLUMN GRID — CAR AD & NOMLY
        ========================================================= */}
        <section aria-label="More Commercials" className="mt-12 sm:mt-16">
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#f3efe6]/55 mb-5">
            <span>Selected Spec Spots · 02 — 03</span>
            <span>2.39:1 Widescreen</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10">
            {gridProjects.map((project) => (
              <CommercialCard key={project.id} project={project} onNavigate={onNavigate} />
            ))}
          </div>
        </section>

        {/* =========================================================
            4. COMMERCIAL PACKAGES & PRICING (USD)
        ========================================================= */}
        <section
          id="pricing"
          aria-label="Commercial Packages"
          className="mt-20 sm:mt-28 pt-12 sm:pt-16 border-t border-[#c9a46a]/20 scroll-mt-24"
        >
          <div className="flex flex-wrap items-end justify-between gap-6 mb-10 sm:mb-14">
            <div>
              <div className="text-xs uppercase tracking-[0.22em] text-[#c9a46a] mb-3">
                Packages &amp; Pricing · USD
              </div>
              <h2
                className="font-serif-cinema font-semibold text-[#f3efe6] leading-[1.06]"
                style={{ fontSize: 'clamp(2rem, 4.2vw, 3.5rem)' }}
              >
                One shoot-free production. Every format you need.
              </h2>
            </div>
            <p className="max-w-md text-sm sm:text-base text-[#f3efe6]/70 leading-relaxed">
              Every package is built around a 30-second hero commercial, cut down for Reels, 21:9
              cinema and 6-second quick ads, delivered in 48 hours. For brands and agencies in the US,
              UK, UAE and worldwide.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
            {COMMERCIAL_PACKAGES.map((pkg) => (
              <article
                key={pkg.id}
                className={`relative flex flex-col p-7 sm:p-9 bg-[#11100e] border transition-colors ${
                  pkg.recommended
                    ? 'border-[#c9a46a] shadow-[0_0_60px_-20px_rgba(201,164,106,0.45)]'
                    : 'border-[#c9a46a]/20 hover:border-[#c9a46a]/55'
                }`}
              >
                {pkg.recommended && (
                  <div className="absolute -top-3 left-7 px-3 py-1 bg-[#c9a46a] text-[#0b0b0b] text-[10px] uppercase tracking-[0.2em] font-semibold">
                    Most Popular
                  </div>
                )}

                <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#c9a46a]">
                  <span>{pkg.name}</span>
                  <span className="font-mono-num text-[#f3efe6]/55">{pkg.delivery}</span>
                </div>

                <div className="mt-5 flex items-baseline gap-2">
                  {pkg.priceNote && (
                    <span className="text-sm uppercase tracking-widest text-[#f3efe6]/55">
                      {pkg.priceNote}
                    </span>
                  )}
                  <span className="font-serif-cinema font-semibold text-5xl sm:text-6xl text-[#f3efe6]">
                    {pkg.price}
                  </span>
                </div>
                <div className="mt-2 text-sm text-[#f3efe6]/65">{pkg.summary}</div>

                <ul className="mt-7 space-y-3 flex-1">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex gap-3 text-sm sm:text-[15px] text-[#f3efe6]/85 leading-snug">
                      <Check className="w-4 h-4 mt-0.5 text-[#c9a46a] shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-col gap-3">
                  <a
                    href={getCommercialPackageWhatsAppUrl(pkg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs uppercase tracking-widest font-semibold transition-colors ${
                      pkg.recommended
                        ? 'bg-[#c9a46a] hover:bg-[#d6b47c] text-[#0b0b0b]'
                        : 'border border-[#c9a46a]/45 hover:border-[#c9a46a] text-[#f3efe6]'
                    }`}
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span className="whitespace-nowrap">Select {pkg.name}</span>
                  </a>
                  <a
                    href={getCommercialPackageMailtoUrl(pkg)}
                    className="inline-flex items-center justify-center gap-2 text-[11px] uppercase tracking-widest text-[#f3efe6]/55 hover:text-[#c9a46a] transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Inquire via email</span>
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Add-ons */}
          <div className="mt-10 sm:mt-12 p-6 sm:p-8 border border-[#c9a46a]/20 bg-[#0e0d0b]">
            <div className="text-xs uppercase tracking-[0.22em] text-[#c9a46a] mb-5">
              Add to any package
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {COMMERCIAL_ADD_ONS.map((addOn) => (
                <div
                  key={addOn.label}
                  className="flex items-baseline justify-between gap-3 pb-3 border-b border-[#c9a46a]/12"
                >
                  <span className="text-sm text-[#f3efe6]/80">{addOn.label}</span>
                  <span className="font-mono-num text-sm text-[#f3efe6]">{addOn.price}</span>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-6 text-xs text-[#f3efe6]/45 leading-relaxed max-w-3xl">
            *Prices in USD. Delivery times count from script approval; each round of changes is
            returned within 24 hours. Every project starts with a short brief. Client
            provides logo, product images and brand guidelines. No real people's faces or voices are
            used without the rights to them.
          </p>
        </section>
      </main>

      {/* =========================================================
          4. CONTACT & FOOTER (#contact) — Dark Editorial Cinema Style
      ========================================================= */}
      <footer
        id="contact"
        className="relative z-10 border-t border-[#c9a46a]/20 bg-[#080808] py-16 sm:py-24"
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pb-14 border-b border-[#c9a46a]/15">
            <div className="lg:col-span-7">
              <div className="text-xs uppercase tracking-[0.22em] text-[#c9a46a] mb-3">
                Commission a Commercial
              </div>
              <h2
                className="font-serif-cinema font-semibold text-[#f3efe6] leading-[1.08] text-balance"
                style={{ fontSize: 'clamp(2rem, 4.2vw, 3.5rem)' }}
              >
                Bring narrative cinema to your next brand campaign.
              </h2>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-4 lg:justify-end">
              <a
                href={WHATSAPP_COMMERCIAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#c9a46a] hover:bg-[#d6b47c] text-[#0b0b0b] text-xs uppercase tracking-widest font-semibold transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>WhatsApp · {WHATSAPP_DISPLAY_NUMBER}</span>
              </a>

              <a
                href={`mailto:${STUDIO_EMAIL}`}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 border border-[#c9a46a]/35 hover:border-[#c9a46a] text-[#f3efe6] text-xs uppercase tracking-widest transition-colors whitespace-nowrap"
              >
                <Mail className="w-4 h-4 text-[#c9a46a] shrink-0" />
                <span>{STUDIO_EMAIL}</span>
              </a>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#f3efe6]/50">
            <div>
              <span className="text-[#f3efe6] font-semibold tracking-wider">AEVANTA</span>
              <span className="mx-2">·</span>
              <span>AI-Powered Advertising &amp; Film Studio Founded by Aswin</span>
            </div>
            <div>© {new Date().getFullYear()} AEVANTA.IN</div>
          </div>
        </div>
      </footer>
    </div>
  );
};
