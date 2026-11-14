import React, { useState } from 'react';
import { Play, ArrowUpRight, MessageCircle, Mail, Check } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { PortfolioCard } from './components/PortfolioCard';
import { VideoLightbox } from './components/VideoLightbox';
import {
  PORTFOLIO_PROJECTS,
  PRICING_TIERS,
  PROCESS_STEPS,
  PACKAGE_DISCLAIMER,
  WHATSAPP_CTA_URL,
  WHATSAPP_DISPLAY_NUMBER,
  STUDIO_EMAIL,
  getPackageWhatsAppUrl,
  getPackageMailtoUrl,
  PortfolioProject
} from './data/portfolio';

export default function App() {
  const [stageIndex, setStageIndex] = useState<number>(0);
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const totalFilmsCount = PORTFOLIO_PROJECTS.length;
  const formattedTotalFilms = String(totalFilmsCount).padStart(2, '0');
  const activeStageProject = PORTFOLIO_PROJECTS[stageIndex] || PORTFOLIO_PROJECTS[0];
  const nextStageIndex = (stageIndex + 1) % totalFilmsCount;
  const nextStageProject = PORTFOLIO_PROJECTS[nextStageIndex];

  return (
    <div
      id="top"
      className="min-h-screen w-full max-w-[100vw] overflow-x-hidden bg-black text-white flex flex-col relative selection:bg-[#2563EB] selection:text-white"
    >
      {/* Top 3-Zone Navigation */}
      <Navbar />

      <main className="flex-1 w-full max-w-full overflow-x-hidden">
        {/* =========================================================
            1. FULL-VIEWPORT CINEMATIC HERO
        ========================================================= */}
        <section className="relative min-h-[88svh] md:h-[100svh] min-h-[560px] w-full overflow-hidden flex flex-col justify-between bg-black border-b border-white/15">
          {/* Background Widescreen Real Estate Reel Loop */}
          <video
            key={PORTFOLIO_PROJECTS[0].videoSrc}
            src={PORTFOLIO_PROJECTS[0].videoSrc}
            poster={PORTFOLIO_PROJECTS[0].posterSrc}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover opacity-65 scale-[1.01]"
          />

          {/* Scanlines & Measured Contrast Scrim */}
          <div aria-hidden="true" className="absolute inset-0 cinema-scrim pointer-events-none" />

          {/* Top Spacer for Fixed Header */}
          <div className="h-16 md:h-20" />

          {/* Center Hero Copy */}
          <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-6 md:px-8 my-auto py-10 md:py-12">
            <div className="flex items-center gap-2.5 font-mono-num text-[11px] sm:text-xs uppercase tracking-widest text-white/85 mb-4 sm:mb-5">
              <span className="inline-block w-1.5 h-1.5 bg-[#2563EB] shrink-0" aria-hidden="true" />
              <span>REAL ESTATE FILM PRODUCTION</span>
            </div>

            <h1
              className="font-display font-black uppercase tracking-tight text-white leading-[0.98] max-w-5xl text-balance"
              style={{ fontSize: 'clamp(2.1rem, 5.8vw, 5.5rem)' }}
            >
              CINEMATIC PROPERTY FILMS THAT MAKE LISTINGS STAND OUT.
            </h1>

            <p className="mt-5 sm:mt-6 text-sm sm:text-base md:text-xl text-white/80 max-w-2xl leading-relaxed font-normal">
              AEVANTA transforms property photographs, footage and approved visual references into
              cinematic AI-enhanced real estate videos.
            </p>

            <div className="mt-8 sm:mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => setSelectedProject(PORTFOLIO_PROJECTS[0])}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-mono-num text-xs uppercase tracking-wider font-medium transition-colors cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current shrink-0" />
                <span>Watch Featured Film (With Audio)</span>
              </button>

              <a
                href="#pricing"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#1F1F23] hover:bg-white hover:text-black text-white font-mono-num text-xs uppercase tracking-wider font-medium transition-colors"
              >
                <span>View Packages · From $199</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </div>

          {/* Bottom 12-Column SpecSpot Metadata Strip */}
          <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-6 md:px-8 pb-5 pt-4 border-t border-white/15 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-end font-mono-num text-[11px] sm:text-xs uppercase tracking-wider">
            <div className="md:col-span-4 flex items-center gap-2.5 text-white">
              <span className="inline-block w-1.5 h-1.5 bg-white shrink-0" aria-hidden="true" />
              <span>REAL ESTATE FILM PRODUCTION</span>
            </div>
            <div className="md:col-span-4 text-white/60">
              <span>20–30S FILMS · ESSENTIAL / SIGNATURE / EXCLUSIVE</span>
            </div>
            <div className="md:col-span-4 md:text-right text-white/80">
              <a href="#work" className="hover:text-white transition-colors">
                SCROLL TO FILMS ({totalFilmsCount}) ↓
              </a>
            </div>
          </div>
        </section>

        {/* =========================================================
            2. SELECTED PROPERTY FILMS (#work) — 3 Real Estate Films
        ========================================================= */}
        <section id="work" className="pt-16 md:pt-28 pb-20 md:pb-24 border-b border-white/15 bg-black">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8">
            {/* SpecSpot Suptitle Row */}
            <div className="flex items-center justify-between gap-2 font-mono-num text-[11px] sm:text-xs uppercase tracking-wider pb-5 sm:pb-6 border-b border-white/15">
              <div className="flex items-center gap-2.5">
                <span className="inline-block w-1.5 h-1.5 bg-white shrink-0" aria-hidden="true" />
                <span>SELECTED PROPERTY FILMS</span>
              </div>
              <span className="text-white/55 hidden sm:inline">01 / 04</span>
              <span className="text-white/60">{totalFilmsCount} FILMS IN ARCHIVE</span>
            </div>

            {/* Interactive Full-Bleed Screening Stage */}
            <div className="mt-8 sm:mt-10 relative bg-[#0A0A0C] border border-white/15 overflow-hidden">
              <div
                onClick={() => setSelectedProject(activeStageProject)}
                className="relative aspect-video max-h-[74svh] w-full bg-black overflow-hidden cursor-pointer group"
              >
                <video
                  key={activeStageProject.videoSrc}
                  src={activeStageProject.videoSrc}
                  poster={activeStageProject.posterSrc}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover"
                />

                {/* Scanlines + Vignette Scrim */}
                <div className="absolute inset-0 cinema-scrim pointer-events-none" />

                {/* Top-Frame SpecSpot Overlay */}
                <div className="absolute top-3 left-3 right-3 md:top-6 md:left-8 md:right-8 flex items-center justify-between font-mono-num text-[11px] md:text-xs uppercase tracking-wider pointer-events-none">
                  <div className="flex items-center gap-2 bg-black/70 px-2.5 py-1 border border-white/10">
                    <span className="inline-block w-1.5 h-1.5 bg-white shrink-0" />
                    <span>FEATURED SCREENING</span>
                  </div>
                  <span className="px-2.5 py-1 bg-black/75 border border-white/15">
                    {activeStageProject.index} / {formattedTotalFilms}
                  </span>
                </div>

                {/* Center Play With Sound Button */}
                <div className="absolute inset-0 flex items-center justify-center p-4 md:p-6">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProject(activeStageProject);
                    }}
                    className="inline-flex items-center gap-2.5 px-4 py-2.5 md:px-6 md:py-3.5 bg-[#2563EB] group-hover:bg-[#1D4ED8] text-white font-mono-num text-[11px] md:text-xs uppercase tracking-wider font-medium shadow-2xl transition-transform duration-200 group-hover:scale-105 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 md:w-4 md:h-4 fill-current shrink-0" />
                    <span className="whitespace-nowrap">Play with Audio</span>
                  </button>
                </div>

                {/* Desktop-Only Bottom 12-Column Film Metadata Overlay */}
                <div className="hidden md:grid absolute left-0 right-0 bottom-0 p-8 grid-cols-12 gap-4 items-end pointer-events-none bg-gradient-to-t from-black/95 via-black/60 to-transparent">
                  <div className="col-span-6">
                    <div className="font-mono-num text-xs uppercase tracking-wider text-white/60 mb-1">
                      {activeStageProject.category}
                    </div>
                    <h2 className="font-display text-2xl lg:text-4xl font-black uppercase tracking-tight text-white">
                      {activeStageProject.title}
                    </h2>
                  </div>

                  <dl className="col-span-2 font-mono-num text-xs uppercase">
                    <dt className="text-white/50 mb-1">LOCATION</dt>
                    <dd className="text-white">{activeStageProject.location}</dd>
                  </dl>

                  <dl className="col-span-3 font-mono-num text-xs uppercase">
                    <dt className="text-white/50 mb-1">DELIVERABLE</dt>
                    <dd className="text-white">{activeStageProject.deliverable}</dd>
                  </dl>

                  <dl className="col-span-1 text-right font-mono-num text-xs uppercase">
                    <dt className="text-white/50 mb-1">TIME</dt>
                    <dd className="text-white">{activeStageProject.duration}</dd>
                  </dl>
                </div>
              </div>

              {/* Mobile-Only Film Metadata Strip (Below Video to Prevent Overlap) */}
              <div className="md:hidden p-4 sm:p-5 bg-[#0A0A0C] border-t border-white/15 space-y-3">
                <div>
                  <div className="font-mono-num text-[11px] uppercase tracking-wider text-white/55 mb-1">
                    {activeStageProject.category}
                  </div>
                  <h2 className="font-display text-lg sm:text-xl font-black uppercase tracking-tight text-white leading-snug">
                    {activeStageProject.title}
                  </h2>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/10 font-mono-num text-[11px] uppercase">
                  <div>
                    <div className="text-white/45 mb-0.5">LOCATION</div>
                    <div className="text-white">{activeStageProject.location}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-white/45 mb-0.5">TIME</div>
                    <div className="text-white">{activeStageProject.duration}</div>
                  </div>
                  <div className="col-span-2 pt-1">
                    <div className="text-white/45 mb-0.5">DELIVERABLE</div>
                    <div className="text-white">{activeStageProject.deliverable}</div>
                  </div>
                </div>
              </div>

              {/* SpecSpot Full-Width Switcher Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-white/15">
                <button
                  type="button"
                  onClick={() => setSelectedProject(activeStageProject)}
                  className="spec-bar py-3.5 px-4 font-mono-num text-xs uppercase tracking-wider text-center border-b sm:border-b-0 sm:border-r border-white/15 cursor-pointer truncate"
                >
                  ▶ Play Film {activeStageProject.index} with Audio ({activeStageProject.duration})
                </button>
                <button
                  type="button"
                  onClick={() => setStageIndex(nextStageIndex)}
                  className="spec-bar py-3.5 px-4 font-mono-num text-xs uppercase tracking-wider text-center cursor-pointer truncate"
                >
                  Next Stage Film {nextStageProject.index}: {nextStageProject.location} →
                </button>
              </div>
            </div>

            {/* 3-Film Portfolio Grid */}
            <div className="mt-12 sm:mt-16">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
                <div>
                  <h3 className="font-display text-2xl md:text-3xl font-extrabold uppercase tracking-tight text-white">
                    All Property Films ({totalFilmsCount})
                  </h3>
                  <p className="text-xs sm:text-sm text-white/60 mt-1">
                    Tap any film below to play full-screen with stereo audio.
                  </p>
                </div>
                <div className="font-mono-num text-[11px] sm:text-xs uppercase tracking-wider text-white/55">
                  H.264 1080P · STEREO AAC AUDIO
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {PORTFOLIO_PROJECTS.map((project) => (
                  <PortfolioCard
                    key={project.id}
                    project={project}
                    totalCount={totalFilmsCount}
                    onOpen={(proj) => setSelectedProject(proj)}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            3. PRICING PACKAGES (#pricing) — ESSENTIAL ($199) / SIGNATURE ($350) / EXCLUSIVE ($600)
        ========================================================= */}
        <section id="pricing" className="py-16 md:py-28 border-b border-white/15 bg-black">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8">
            {/* SpecSpot Suptitle Row */}
            <div className="flex items-center justify-between gap-2 font-mono-num text-[11px] sm:text-xs uppercase tracking-wider pb-5 sm:pb-6 border-b border-white/15">
              <div className="flex items-center gap-2.5">
                <span className="inline-block w-1.5 h-1.5 bg-white shrink-0" aria-hidden="true" />
                <span>PACKAGES &amp; PRICING</span>
              </div>
              <span className="text-white/55 hidden sm:inline">02 / 04</span>
              <span className="text-white/60">REAL ESTATE FILM PRODUCTION</span>
            </div>

            {/* Pricing Headline */}
            <div className="mt-10 sm:mt-12 max-w-3xl">
              <h2
                className="font-display font-black uppercase tracking-tight text-white leading-[1.02] text-balance"
                style={{ fontSize: 'clamp(1.85rem, 4.2vw, 3.75rem)' }}
              >
                CINEMATIC PROPERTY FILMS THAT MAKE LISTINGS STAND OUT.
              </h2>
              <p className="mt-4 text-sm sm:text-base md:text-lg text-white/70 leading-relaxed">
                AEVANTA transforms property photographs, footage and approved visual references
                into cinematic AI-enhanced real estate videos.
              </p>
            </div>

            {/* 3 Pricing Packages Grid */}
            <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 items-stretch">
              {PRICING_TIERS.map((tier) => (
                <div
                  key={tier.index}
                  className={`flex flex-col justify-between p-6 sm:p-8 bg-[#0A0A0C] border overflow-hidden transition-colors ${
                    tier.featured
                      ? 'border-[#2563EB] ring-1 ring-[#2563EB]/50'
                      : 'border-white/15 hover:border-white/35'
                  }`}
                >
                  <div>
                    {/* Plan Header */}
                    <div className="flex items-center justify-between gap-4 font-mono-num text-xs uppercase tracking-wider">
                      <span className="text-white/55">PACKAGE {tier.index}</span>
                      {tier.featured && (
                        <span className="text-[#2563EB] font-semibold">RECOMMENDED</span>
                      )}
                    </div>

                    <div className="mt-4 pb-6 border-b border-white/12 flex flex-wrap items-baseline justify-between gap-3">
                      <h3 className="font-display text-2xl md:text-3xl font-extrabold uppercase tracking-tight text-white">
                        {tier.name}
                      </h3>
                      <span className="font-display text-4xl md:text-5xl font-black tracking-tight text-white font-mono-num">
                        {tier.price}
                      </span>
                    </div>

                    {/* Key Spec Summary Line (Unboxed Text with · Separators) */}
                    <div className="py-4 border-b border-white/12 flex flex-wrap items-center gap-2 font-mono-num text-xs uppercase tracking-wider text-white/85">
                      <span>{tier.videoCount}</span>
                      <span aria-hidden="true" className="text-white/40">
                        ·
                      </span>
                      <span>{tier.durationSpec}</span>
                      <span aria-hidden="true" className="text-white/40">
                        ·
                      </span>
                      <span className="text-[#2563EB] font-semibold">{tier.revisionsSpec}</span>
                    </div>

                    {/* Feature List */}
                    <ul className="mt-6 space-y-3.5 text-sm md:text-base text-white/80">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-3">
                          <Check className="w-4 h-4 text-[#2563EB] shrink-0 mt-1" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Contained Action Buttons (WhatsApp + Email) */}
                  <div className="mt-8 pt-6 border-t border-white/12 flex flex-col gap-2.5">
                    <a
                      href={getPackageWhatsAppUrl(tier.name, tier.price)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full py-3.5 px-4 font-mono-num text-xs uppercase tracking-wider font-medium text-center flex items-center justify-center gap-2 transition-colors ${
                        tier.featured
                          ? 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white'
                          : 'spec-bar'
                      }`}
                    >
                      <span className="truncate">
                        Select {tier.name} — {tier.price}
                      </span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" />
                    </a>
                    <a
                      href={getPackageMailtoUrl(tier.name, tier.price)}
                      className="w-full py-2.5 px-4 font-mono-num text-xs uppercase tracking-wider text-center text-white/65 hover:text-white transition-colors truncate"
                    >
                      Inquire via Email · {STUDIO_EMAIL}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Compliance & Approval Note */}
            <p className="mt-8 text-xs md:text-sm text-white/55 italic max-w-4xl leading-relaxed">
              *{PACKAGE_DISCLAIMER}
            </p>
          </div>
        </section>

        {/* =========================================================
            4. OUR PROCESS (#process) — 4 Steps
        ========================================================= */}
        <section id="process" className="py-16 md:py-28 border-b border-white/15 bg-black">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8">
            {/* SpecSpot Suptitle Row */}
            <div className="flex items-center justify-between gap-2 font-mono-num text-[11px] sm:text-xs uppercase tracking-wider pb-5 sm:pb-6 border-b border-white/15">
              <div className="flex items-center gap-2.5">
                <span className="inline-block w-1.5 h-1.5 bg-white shrink-0" aria-hidden="true" />
                <span>OUR PROCESS</span>
              </div>
              <span className="text-white/55 hidden sm:inline">03 / 04</span>
              <span className="text-white/60">4-STEP PRODUCTION WORKFLOW</span>
            </div>

            <div className="mt-10 sm:mt-12 max-w-2xl">
              <h2
                className="font-display font-black uppercase tracking-tight text-white leading-[1.02]"
                style={{ fontSize: 'clamp(1.85rem, 3.8vw, 3.25rem)' }}
              >
                OUR PROCESS
              </h2>
            </div>

            <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {PROCESS_STEPS.map((step) => (
                <div
                  key={step.index}
                  className="cinema-card p-6 sm:p-8 flex flex-col justify-between gap-5"
                >
                  <span className="font-mono-num text-sm font-semibold text-[#2563EB]">
                    {step.index}
                  </span>
                  <p className="font-display text-lg md:text-xl font-bold text-white leading-snug">
                    {step.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================
            5. START YOUR PROJECT & FOOTER (#contact)
        ========================================================= */}
        <footer
          id="contact"
          className="relative min-h-[65svh] flex flex-col justify-between bg-black pt-16 md:pt-20 pb-8 overflow-hidden"
        >
          <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 md:px-8">
            {/* SpecSpot Suptitle Row */}
            <div className="flex items-center justify-between gap-2 font-mono-num text-[11px] sm:text-xs uppercase tracking-wider pb-5 sm:pb-6 border-b border-white/15">
              <div className="flex items-center gap-2.5">
                <span className="inline-block w-1.5 h-1.5 bg-white shrink-0" aria-hidden="true" />
                <span>START YOUR PROJECT</span>
              </div>
              <span className="text-white/55 hidden sm:inline">04 / 04</span>
              <span className="text-white/60">AEVANTA STUDIO</span>
            </div>

            {/* Main Contact Callout */}
            <div className="mt-10 sm:mt-14 max-w-4xl">
              <h2
                className="font-display font-black uppercase tracking-tight text-white leading-[0.98] text-balance"
                style={{ fontSize: 'clamp(2rem, 5.2vw, 4.75rem)' }}
              >
                START YOUR PROJECT
              </h2>
              <p className="mt-4 sm:mt-5 text-base sm:text-lg md:text-2xl text-white/80 max-w-2xl">
                Contact AEVANTA to discuss your next property campaign.
              </p>

              {/* Direct Contact Cards (WhatsApp + Email) */}
              <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 max-w-2xl">
                <a
                  href={WHATSAPP_CTA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cinema-card p-5 sm:p-6 flex flex-col justify-between gap-4 group overflow-hidden"
                >
                  <div className="flex items-center justify-between font-mono-num text-xs uppercase tracking-wider text-white/60">
                    <span>WHATSAPP DIRECT</span>
                    <MessageCircle className="w-4 h-4 text-[#2563EB] shrink-0" />
                  </div>
                  <div>
                    <div className="font-mono-num text-base sm:text-xl font-semibold text-white group-hover:text-[#2563EB] transition-colors">
                      {WHATSAPP_DISPLAY_NUMBER}
                    </div>
                    <div className="font-mono-num text-xs uppercase tracking-wider text-white/50 mt-1">
                      Discuss Your Property Campaign →
                    </div>
                  </div>
                </a>

                <a
                  href={`mailto:${STUDIO_EMAIL}`}
                  className="cinema-card p-5 sm:p-6 flex flex-col justify-between gap-4 group overflow-hidden"
                >
                  <div className="flex items-center justify-between font-mono-num text-xs uppercase tracking-wider text-white/60">
                    <span>STUDIO EMAIL</span>
                    <Mail className="w-4 h-4 text-[#2563EB] shrink-0" />
                  </div>
                  <div>
                    <div className="font-mono-num text-base sm:text-xl font-semibold text-white group-hover:text-[#2563EB] transition-colors truncate">
                      {STUDIO_EMAIL}
                    </div>
                    <div className="font-mono-num text-xs uppercase tracking-wider text-white/50 mt-1">
                      Send Property Photographs &amp; Brief →
                    </div>
                  </div>
                </a>
              </div>

              <p className="mt-8 text-xs text-white/50 italic max-w-2xl leading-relaxed">
                *{PACKAGE_DISCLAIMER}
              </p>
            </div>
          </div>

          {/* Bottom 12-Column SpecSpot Footer Grid + Full-Width Action Bar */}
          <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 md:px-8 mt-16 sm:mt-20 pt-8 border-t border-white/15">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-end font-mono-num text-xs uppercase tracking-wider">
              <div className="md:col-span-4 flex flex-col gap-1.5">
                <span className="font-display text-2xl font-black tracking-tight text-white">
                  AEVANTA
                </span>
                <span className="text-white/55">
                  REAL ESTATE FILM PRODUCTION · FOUNDED BY ASWIN
                </span>
                <span className="text-white/45">© {new Date().getFullYear()} AEVANTA.IN</span>
              </div>

              <div className="md:col-span-4 flex flex-col gap-1.5">
                <a
                  href={WHATSAPP_CTA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/75 hover:text-white transition-colors"
                >
                  WHATSAPP: {WHATSAPP_DISPLAY_NUMBER}
                </a>
                <a
                  href={`mailto:${STUDIO_EMAIL}`}
                  className="text-white/75 hover:text-white transition-colors"
                >
                  EMAIL: {STUDIO_EMAIL}
                </a>
              </div>

              <div className="md:col-span-4 flex flex-wrap md:justify-end gap-5 sm:gap-6 text-white/70">
                <a href="#work" className="hover:text-white transition-colors">
                  FILMS
                </a>
                <a href="#pricing" className="hover:text-white transition-colors">
                  PRICING
                </a>
                <a href="#process" className="hover:text-white transition-colors">
                  PROCESS
                </a>
                <a href="#top" className="hover:text-white transition-colors">
                  ↑ TOP
                </a>
              </div>
            </div>

            {/* Full-Width SpecSpot Footer CTA Bar */}
            <a
              href={WHATSAPP_CTA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 block w-full py-3.5 px-4 spec-bar font-mono-num text-xs uppercase tracking-widest text-center truncate"
            >
              Start Your Project · WhatsApp {WHATSAPP_DISPLAY_NUMBER}
            </a>
          </div>
        </footer>
      </main>

      {/* Floating WhatsApp Contact Button */}
      <a
        href={WHATSAPP_CTA_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with AEVANTA on WhatsApp"
        className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-30 inline-flex items-center gap-2 px-3.5 py-2.5 sm:px-4 sm:py-3 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-mono-num text-xs uppercase tracking-wider font-medium shadow-2xl transition-colors"
      >
        <MessageCircle className="w-4 h-4 shrink-0" />
        <span className="whitespace-nowrap">WhatsApp Us</span>
      </a>

      {/* Fullscreen Video Lightbox */}
      <VideoLightbox
        project={selectedProject}
        projects={PORTFOLIO_PROJECTS}
        onClose={() => setSelectedProject(null)}
        onSelectProject={(project) => setSelectedProject(project)}
      />
    </div>
  );
}
