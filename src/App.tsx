import React, { useState, useMemo } from 'react';
import { ArrowUpRight, MessageCircle, Play } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { PortfolioCard } from './components/PortfolioCard';
import { VideoLightbox } from './components/VideoLightbox';
import {
  PORTFOLIO_PROJECTS,
  STUDIO_SERVICES,
  WHATSAPP_CTA_URL,
  WHATSAPP_DISPLAY_NUMBER,
  BRAND_LOGO_PATH,
  PortfolioProject
} from './data/portfolio';

type FilterType = 'all' | 'commercial' | 'ugc';

export default function App() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [logoError, setLogoError] = useState(false);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((project) => project.filterKey === activeFilter);
  }, [activeFilter]);

  const jewelleryProject = PORTFOLIO_PROJECTS.find((p) => p.id === 'jewellery')!;
  const fizzyProject = PORTFOLIO_PROJECTS.find((p) => p.id === 'fizzyup-orange')!;
  const headphonesProject = PORTFOLIO_PROJECTS.find((p) => p.id === 'headphones')!;
  const mayaProject = PORTFOLIO_PROJECTS.find((p) => p.id === 'maya-skincare')!;
  const faceSerumProject = PORTFOLIO_PROJECTS.find((p) => p.id === 'face-serum-ugc')!;

  return (
    <div className="min-h-screen bg-[#09080D] text-[#F4F0F5] flex flex-col relative selection:bg-[#E52B91]/30 selection:text-[#F4F0F5]">
      {/* Top Navigation */}
      <Navbar />

      <main className="flex-1">
        {/* =========================================================
            B. HERO SECTION
        ========================================================= */}
        <section
          id="home"
          className="relative min-h-[88vh] flex items-center pt-28 pb-20 md:py-36 overflow-hidden border-b border-[#F4F0F5]/10"
        >
          {/* Controlled Atmospheric Light & Subtle Halftone Texture */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-[#5425A5]/20 blur-[130px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/3 right-0 w-[420px] h-[420px] rounded-full bg-[#E52B91]/12 blur-[140px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-20 right-10 w-64 h-64 halftone-surface opacity-45 hidden lg:block"
          />

          <div className="max-w-7xl mx-auto px-6 md:px-10 w-full relative z-10">
            <div className="max-w-4xl">
              {/* Quiet Editorial Kicker (Unboxed Text) */}
              <div className="flex items-center gap-3 text-xs md:text-sm tracking-widest uppercase text-[#F4F0F5]/70 font-medium mb-6">
                <span className="text-[#E52B91] font-semibold">AEVANTA</span>
                <span aria-hidden="true">·</span>
                <span>AI-Powered Advertising Studio</span>
              </div>

              {/* Dominant Display Headline */}
              <h1
                className="font-display font-extrabold tracking-tight text-[#F4F0F5] leading-[1.03] text-balance"
                style={{ fontSize: 'clamp(2.5rem, 6vw, 5.25rem)' }}
              >
                MAKE YOUR BRAND{' '}
                <span className="bg-gradient-to-r from-[#F4F0F5] via-[#E52B91] to-[#426BFF] bg-clip-text text-transparent">
                  IMPOSSIBLE TO IGNORE.
                </span>
              </h1>

              {/* Supporting Copy */}
              <p className="mt-7 text-base md:text-xl text-[#F4F0F5]/75 max-w-2xl leading-relaxed font-normal">
                AI-powered commercials and UGC-style video ads designed to capture attention, tell
                stories and move brands forward.
              </p>

              {/* Hero CTAs */}
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#work"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm md:text-base font-display font-bold tracking-wide text-[#F4F0F5] bg-[#E52B91] hover:bg-[#E52B91]/90 diagonal-cut chromatic-btn whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#426BFF]"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Explore Our Work</span>
                </a>

                <a
                  href={WHATSAPP_CTA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 text-sm md:text-base font-display font-bold tracking-wide text-[#F4F0F5] bg-[#17101F] border border-[#F4F0F5]/20 hover:border-[#426BFF] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E52B91]"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight className="w-4 h-4 text-[#E52B91]" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            C. PORTFOLIO SECTION — SELECTED WORK
        ========================================================= */}
        <section
          id="work"
          className="py-24 md:py-32 border-b border-[#F4F0F5]/10 relative"
        >
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            {/* Section Header + Interactive Filter Controls */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
              <div>
                <div className="text-xs font-mono-num uppercase tracking-widest text-[#E52B91] mb-3">
                  01 · Portfolio Archive
                </div>
                <h2 className="font-display text-3xl md:text-5xl font-extrabold tracking-tight text-[#F4F0F5] text-balance">
                  Selected Work
                </h2>
                <p className="mt-3 text-base md:text-lg text-[#F4F0F5]/70 max-w-xl">
                  A collection of visual stories created for modern brands.
                </p>
              </div>

              {/* Functional Segmented Filter Buttons */}
              <div
                role="group"
                aria-label="Filter portfolio projects by category"
                className="inline-flex items-center p-1 bg-[#17101F] border border-[#F4F0F5]/12 self-start md:self-auto"
              >
                <button
                  type="button"
                  onClick={() => setActiveFilter('all')}
                  className={`px-4 py-2 text-xs font-display font-bold tracking-wide transition-colors whitespace-nowrap shrink-0 ${
                    activeFilter === 'all'
                      ? 'bg-[#E52B91] text-[#F4F0F5]'
                      : 'text-[#F4F0F5]/70 hover:text-[#F4F0F5]'
                  }`}
                >
                  All Work (5)
                </button>
                <button
                  type="button"
                  onClick={() => setActiveFilter('commercial')}
                  className={`px-4 py-2 text-xs font-display font-bold tracking-wide transition-colors whitespace-nowrap shrink-0 ${
                    activeFilter === 'commercial'
                      ? 'bg-[#E52B91] text-[#F4F0F5]'
                      : 'text-[#F4F0F5]/70 hover:text-[#F4F0F5]'
                  }`}
                >
                  Commercials (3)
                </button>
                <button
                  type="button"
                  onClick={() => setActiveFilter('ugc')}
                  className={`px-4 py-2 text-xs font-display font-bold tracking-wide transition-colors whitespace-nowrap shrink-0 ${
                    activeFilter === 'ugc'
                      ? 'bg-[#E52B91] text-[#F4F0F5]'
                      : 'text-[#F4F0F5]/70 hover:text-[#F4F0F5]'
                  }`}
                >
                  AI UGC Ads (2)
                </button>
              </div>
            </div>

            {/* Editorial Asymmetric Layout when viewing all 5 projects */}
            {activeFilter === 'all' ? (
              <div className="space-y-8">
                {/* Row 1: Wide Commercials Column (8 cols) + Vertical Social Commercial Column (4 cols) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                  <div className="lg:col-span-8 flex flex-col gap-8">
                    <PortfolioCard
                      project={jewelleryProject}
                      onOpen={setSelectedProject}
                    />
                    <PortfolioCard
                      project={headphonesProject}
                      onOpen={setSelectedProject}
                    />
                  </div>

                  <div className="lg:col-span-4 flex flex-col gap-8 justify-between">
                    <PortfolioCard
                      project={fizzyProject}
                      onOpen={setSelectedProject}
                      className="flex-1"
                    />

                    {/* Restrained Editorial Studio Callout Panel */}
                    <div className="p-7 bg-[#17101F] border border-[#F4F0F5]/10 relative overflow-hidden">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute top-0 right-0 w-24 h-24 halftone-purple opacity-60"
                      />
                      <div className="text-xs font-mono-num text-[#426BFF] uppercase tracking-wider mb-2">
                        Multi-Format Delivery
                      </div>
                      <h3 className="font-display text-xl font-bold text-[#F4F0F5] text-balance">
                        Built for 16:9 Cinema &amp; 9:16 Social Feeds.
                      </h3>
                      <p className="mt-2.5 text-sm text-[#F4F0F5]/70 leading-relaxed">
                        Every campaign is framed and paced for the platform where your audience
                        watches—from widescreen product launches to vertical social reels.
                      </p>
                      <div className="mt-5 pt-4 border-t border-[#F4F0F5]/10">
                        <a
                          href={WHATSAPP_CTA_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-xs font-display font-bold uppercase tracking-wider text-[#E52B91] hover:text-[#F4F0F5] transition-colors whitespace-nowrap"
                        >
                          <span>Discuss a Project</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Row 2: Two AI UGC Video Advertisements Side-by-Side */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <PortfolioCard
                    project={mayaProject}
                    onOpen={setSelectedProject}
                  />
                  <PortfolioCard
                    project={faceSerumProject}
                    onOpen={setSelectedProject}
                  />
                </div>
              </div>
            ) : (
              /* Filtered View Grid */
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                {filteredProjects.map((project) => (
                  <PortfolioCard
                    key={project.id}
                    project={project}
                    onOpen={setSelectedProject}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* =========================================================
            E. SERVICES SECTION
        ========================================================= */}
        <section
          id="services"
          className="py-24 md:py-32 border-b border-[#F4F0F5]/10 bg-[#09080D] relative"
        >
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="max-w-2xl mb-16">
              <div className="text-xs font-mono-num uppercase tracking-widest text-[#E52B91] mb-3">
                02 · Capabilities
              </div>
              <h2 className="font-display text-3xl md:text-5xl font-extrabold tracking-tight text-[#F4F0F5] text-balance">
                Services
              </h2>
              <p className="mt-3 text-base md:text-lg text-[#F4F0F5]/70">
                Focused creative production tailored for modern brand storytelling.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {STUDIO_SERVICES.map((service) => (
                <div
                  key={service.index}
                  className="editorial-panel p-8 md:p-9 flex flex-col justify-between relative overflow-hidden"
                >
                  {/* Top Subtle Gradient Bar */}
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#5425A5] via-[#E52B91] to-[#426BFF] opacity-75" />

                  <div>
                    <span className="font-mono-num text-sm font-semibold text-[#E52B91]">
                      {service.index}
                    </span>
                    <h3 className="font-display text-2xl font-bold text-[#F4F0F5] mt-4 text-balance">
                      {service.title}
                    </h3>
                    <p className="mt-4 text-base text-[#F4F0F5]/75 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-8 pt-5 border-t border-[#F4F0F5]/10 text-xs text-[#F4F0F5]/55">
                    {service.formats}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================
            F. ABOUT SECTION
        ========================================================= */}
        <section
          id="about"
          className="py-24 md:py-32 border-b border-[#F4F0F5]/10 bg-[#17101F]/40 relative overflow-hidden"
        >
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* Left Column: Studio Narrative & Founder */}
              <div className="lg:col-span-7">
                <div className="text-xs font-mono-num uppercase tracking-widest text-[#E52B91] mb-3">
                  03 · About AEVANTA
                </div>
                <h2 className="font-display text-3xl md:text-5xl font-extrabold tracking-tight text-[#F4F0F5] leading-tight text-balance">
                  A DIFFERENT WAY TO CREATE.
                </h2>

                <p className="mt-6 text-base md:text-xl text-[#F4F0F5]/80 leading-relaxed max-w-2xl">
                  AEVANTA is an independent AI-powered advertising studio exploring new ways to
                  create compelling visual experiences for modern brands. We combine creative
                  direction, AI-assisted production and thoughtful editing to turn product stories
                  into engaging advertisements.
                </p>

                {/* Unboxed Editorial Founder Attribution */}
                <div className="mt-10 pt-8 border-t border-[#F4F0F5]/12 flex flex-wrap items-center gap-x-8 gap-y-4">
                  <div>
                    <div className="text-xs uppercase tracking-widest text-[#F4F0F5]/55">
                      Founder
                    </div>
                    <div className="font-display text-2xl font-bold text-[#F4F0F5] mt-1">
                      Aswin
                    </div>
                  </div>

                  <span aria-hidden="true" className="text-[#F4F0F5]/20 text-2xl hidden sm:inline">
                    /
                  </span>

                  <div>
                    <div className="text-xs uppercase tracking-widest text-[#F4F0F5]/55">
                      Positioning
                    </div>
                    <div className="font-display text-lg font-semibold text-[#F4F0F5]/90 mt-1">
                      AI-Powered Advertising Studio
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Official AEVANTA Studio Identity Frame */}
              <div className="lg:col-span-5">
                <div className="editorial-panel p-3 bg-[#17101F] relative">
                  {!logoError ? (
                    <img
                      src={BRAND_LOGO_PATH}
                      alt="AEVANTA — AI-Powered Advertising Studio"
                      referrerPolicy="no-referrer"
                      onError={() => setLogoError(true)}
                      className="w-full h-auto object-cover border border-[#F4F0F5]/10"
                    />
                  ) : (
                    <div className="aspect-video flex flex-col items-center justify-center bg-[#09080D] p-8 text-center">
                      <span className="font-display text-3xl font-extrabold tracking-tight text-[#F4F0F5]">
                        AEVANTA
                      </span>
                      <span className="text-xs text-[#E52B91] mt-2 uppercase tracking-widest">
                        Visuals That Move Brands Forward.
                      </span>
                    </div>
                  )}
                  <div className="px-2 pt-3 pb-1 flex items-center justify-between text-xs text-[#F4F0F5]/60">
                    <span>AEVANTA Studio Identity</span>
                    <span aria-hidden="true">·</span>
                    <span>Visuals That Move Brands Forward.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            G. CONTACT SECTION
        ========================================================= */}
        <section
          id="contact"
          className="py-24 md:py-36 relative overflow-hidden bg-[#09080D]"
        >
          {/* Controlled Radial Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[640px] h-[320px] rounded-full bg-[#5425A5]/20 blur-[140px]"
          />

          <div className="max-w-5xl mx-auto px-6 md:px-10 relative z-10">
            <div className="editorial-panel p-8 sm:p-12 md:p-16 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 w-48 h-48 halftone-surface opacity-45"
              />

              <div className="text-xs font-mono-num uppercase tracking-widest text-[#E52B91] mb-4">
                04 · Direct Inquiry
              </div>

              <h2
                className="font-display font-extrabold tracking-tight text-[#F4F0F5] leading-[1.06] text-balance max-w-3xl"
                style={{ fontSize: 'clamp(2rem, 4.5vw, 3.75rem)' }}
              >
                HAVE A PRODUCT THAT DESERVES ATTENTION?
              </h2>

              <p className="mt-4 text-lg md:text-2xl text-[#F4F0F5]/80 font-normal">
                Let&apos;s create something worth watching.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-6">
                <a
                  href={WHATSAPP_CTA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 text-base font-display font-bold tracking-wide text-[#F4F0F5] bg-[#E52B91] hover:bg-[#E52B91]/90 diagonal-cut chromatic-btn whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#426BFF]"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Start a Conversation</span>
                </a>

                <div className="flex flex-col">
                  <span className="text-xs uppercase tracking-widest text-[#F4F0F5]/55">
                    WhatsApp Direct
                  </span>
                  <a
                    href={WHATSAPP_CTA_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-num text-base md:text-lg font-semibold text-[#F4F0F5] hover:text-[#E52B91] transition-colors mt-0.5 whitespace-nowrap"
                  >
                    {WHATSAPP_DISPLAY_NUMBER}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* =========================================================
          H. FOOTER
      ========================================================= */}
      <footer className="border-t border-[#F4F0F5]/10 bg-[#09080D] py-14">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10 border-b border-[#F4F0F5]/10">
            <div>
              <a
                href="#home"
                className="font-display text-2xl font-extrabold tracking-tight text-[#F4F0F5] hover:text-[#E52B91] transition-colors"
              >
                AEVANTA
              </a>
              <p className="mt-1.5 text-sm text-[#F4F0F5]/65">
                Visuals That Move Brands Forward.
              </p>
            </div>

            <nav
              aria-label="Footer Navigation"
              className="flex flex-wrap items-center gap-6 md:gap-8 text-sm text-[#F4F0F5]/70"
            >
              <a href="#home" className="hover:text-[#F4F0F5] transition-colors whitespace-nowrap">
                Home
              </a>
              <a href="#work" className="hover:text-[#F4F0F5] transition-colors whitespace-nowrap">
                Work
              </a>
              <a
                href="#services"
                className="hover:text-[#F4F0F5] transition-colors whitespace-nowrap"
              >
                Services
              </a>
              <a href="#about" className="hover:text-[#F4F0F5] transition-colors whitespace-nowrap">
                About
              </a>
              <a
                href="#contact"
                className="hover:text-[#F4F0F5] transition-colors whitespace-nowrap"
              >
                Contact
              </a>
            </nav>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F4F0F5]/50">
            <p>© {new Date().getFullYear()} AEVANTA. Founded by Aswin. All rights reserved.</p>
            <a
              href={WHATSAPP_CTA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F4F0F5] transition-colors font-mono-num whitespace-nowrap"
            >
              WhatsApp · {WHATSAPP_DISPLAY_NUMBER}
            </a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Contact Button (Mobile & Desktop) */}
      <a
        href={WHATSAPP_CTA_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact AEVANTA on WhatsApp"
        className="fixed bottom-6 right-6 z-30 inline-flex items-center gap-2.5 px-4 py-3 bg-[#17101F]/95 hover:bg-[#E52B91] text-[#F4F0F5] border border-[#E52B91]/60 shadow-lg chromatic-btn transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#426BFF]"
      >
        <MessageCircle className="w-5 h-5 text-[#E52B91] group-hover:text-[#F4F0F5] shrink-0" />
        <span className="font-display text-xs font-bold tracking-wide whitespace-nowrap">
          WhatsApp Us
        </span>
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
