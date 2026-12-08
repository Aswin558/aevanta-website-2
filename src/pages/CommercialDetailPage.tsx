import React, { useRef, useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Play,
  Pause,
  Volume2,
  VolumeX,
  MessageCircle,
  Mail
} from 'lucide-react';
import { CommercialProject, COMMERCIAL_PROJECTS } from '../data/commercials';
import { WHATSAPP_COMMERCIAL_URL, WHATSAPP_DISPLAY_NUMBER, STUDIO_EMAIL } from '../data/portfolio';

interface CommercialDetailPageProps {
  project: CommercialProject;
  onNavigate: (path: string) => void;
}

export const CommercialDetailPage: React.FC<CommercialDetailPageProps> = ({
  project,
  onNavigate
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);

  // Determine the next project in sequence (orrin -> car -> nomly -> orrin)
  const currentIndex = COMMERCIAL_PROJECTS.findIndex((p) => p.id === project.id);
  const nextProject =
    COMMERCIAL_PROJECTS[(currentIndex + 1) % COMMERCIAL_PROJECTS.length] ||
    COMMERCIAL_PROJECTS[0];

  // Reset and auto-start video when project changes or detail page opens
  useEffect(() => {
    let isCancelled = false;
    setHasStarted(false);
    setIsPlaying(false);
    setIsMuted(false);

    const vid = videoRef.current;
    if (!vid) return;

    vid.pause();
    vid.currentTime = 0;
    vid.muted = false;
    vid.volume = 1;
    vid.load();

    // Attempt unmuted playback first (works when arriving via in-app click from /commercials)
    const startPlayback = async () => {
      try {
        await vid.play();
        if (!isCancelled) {
          setHasStarted(true);
          setIsPlaying(true);
          setIsMuted(vid.muted);
        }
      } catch {
        // Fallback: if direct URL load blocks unmuted autoplay, show the Play Film with Sound overlay ready for 1 tap
        if (!isCancelled) {
          setHasStarted(false);
          setIsPlaying(false);
        }
      }
    };

    startPlayback();

    return () => {
      isCancelled = true;
      vid.pause();
    };
  }, [project.id, project.videoSrc]);

  const handlePlayWithAudio = async () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = false;
    vid.volume = volume > 0 ? volume : 1.0;
    setIsMuted(false);
    setHasStarted(true);
    try {
      await vid.play();
      setIsPlaying(true);
    } catch {
      // Fallback: start muted if browser enforces strict policy, then allow unmute
      try {
        vid.muted = true;
        setIsMuted(true);
        await vid.play();
        setIsPlaying(true);
      } catch {
        // Native controls remain active
      }
    }
  };

  const togglePlayPause = async () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      setHasStarted(true);
      try {
        await vid.play();
        setIsPlaying(true);
      } catch {
        // Fallback to native controls
      }
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    if (!vid.muted && vid.volume === 0) {
      vid.volume = 1;
      setVolume(1);
    }
    setIsMuted(vid.muted);
  };

  const handleVolumeSlider = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVol = parseFloat(e.target.value);
    setVolume(newVol);
    const vid = videoRef.current;
    if (vid) {
      vid.volume = newVol;
      vid.muted = newVol === 0;
      setIsMuted(newVol === 0);
    }
  };

  const handleRouteLeave = (e: React.MouseEvent<HTMLAnchorElement>, targetPath: string) => {
    e.preventDefault();
    const vid = videoRef.current;
    if (vid) {
      vid.pause();
    }
    onNavigate(targetPath);
  };

  return (
    <div className="min-h-screen w-full bg-[#0b0b0b] text-[#f3efe6] font-sans relative selection:bg-[#c9a46a]/30 selection:text-[#f3efe6]">
      {/* Subtle Film Grain Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 film-grain opacity-80"
      />

      {/* Ambient Warm Cinema Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full bg-[#c9a46a]/[0.05] blur-[150px]"
      />

      <main className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 pt-24 sm:pt-32 pb-24">
        {/* Top Bar: Back to Commercials + Next Project */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#c9a46a]/20">
          <a
            href="/commercials"
            onClick={(e) => handleRouteLeave(e, '/commercials')}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#c9a46a] hover:text-[#f3efe6] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Commercials</span>
          </a>

          <a
            href={nextProject.detailUrl}
            onClick={(e) => handleRouteLeave(e, nextProject.detailUrl)}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#f3efe6]/70 hover:text-[#c9a46a] transition-colors"
          >
            <span>Next project: {nextProject.title}</span>
            <ArrowRight className="w-4 h-4 text-[#c9a46a]" />
          </a>
        </div>

        {/* Title, Brand & Logline Header */}
        <header className="mt-8 sm:mt-10">
          <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#c9a46a] mb-3">
            <span>{project.brand}</span>
            <span aria-hidden="true" className="text-[#f3efe6]/30">
              ·
            </span>
            <span className="font-mono-num text-[#f3efe6]/75">{project.duration}</span>
          </div>

          <h1
            className="font-serif-cinema font-semibold text-[#f3efe6] tracking-tight leading-[1.05]"
            style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4.5rem)' }}
          >
            {project.displayTitle}
          </h1>

          <p className="mt-4 text-base sm:text-xl text-[#f3efe6]/80 max-w-3xl leading-relaxed">
            {project.logline}
          </p>
        </header>

        {/* Large Video Player with Sound Controls */}
        <section aria-label="Commercial Screening Player" className="mt-8 sm:mt-10">
          <div className="relative w-full aspect-video bg-black border border-[#c9a46a]/30 overflow-hidden shadow-2xl">
            <video
              key={project.id}
              ref={videoRef}
              src={project.videoSrc}
              poster={project.posterSrc}
              controls
              playsInline
              preload="auto"
              onPlay={() => {
                setHasStarted(true);
                setIsPlaying(true);
              }}
              onPlaying={() => {
                setHasStarted(true);
                setIsPlaying(true);
              }}
              onPause={() => setIsPlaying(false)}
              onVolumeChange={(e) => {
                setIsMuted(e.currentTarget.muted);
                setVolume(e.currentTarget.volume);
              }}
              className="w-full h-full object-contain bg-black"
            />

            {/* Initial Screening Overlay with Audio Start */}
            {!hasStarted && (
              <div
                onClick={handlePlayWithAudio}
                className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/45 hover:bg-black/30 transition-colors cursor-pointer p-6"
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePlayWithAudio();
                  }}
                  className="inline-flex items-center gap-3 px-7 py-4 bg-[#c9a46a] hover:bg-[#d6b47c] text-[#0b0b0b] text-xs uppercase tracking-[0.2em] font-semibold shadow-2xl transition-transform duration-200 hover:scale-105 cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Play Film with Sound</span>
                </button>
              </div>
            )}
          </div>

          {/* Dedicated Sound & Playback Control Bar */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-4 px-4 py-3 bg-[#11100e] border border-[#c9a46a]/20">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={togglePlayPause}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#f3efe6] hover:text-[#c9a46a] transition-colors cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-4 h-4 text-[#c9a46a]" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 text-[#c9a46a]" />
                    <span>Play</span>
                  </>
                )}
              </button>

              <span aria-hidden="true" className="text-[#f3efe6]/20">
                |
              </span>

              <button
                type="button"
                onClick={toggleMute}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#f3efe6] hover:text-[#c9a46a] transition-colors cursor-pointer"
              >
                {isMuted ? (
                  <>
                    <VolumeX className="w-4 h-4 text-[#c9a46a]" />
                    <span>Sound Muted (Click to Unmute)</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-4 h-4 text-[#c9a46a]" />
                    <span>Sound On</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center gap-3">
              <label
                htmlFor="commercial-volume"
                className="text-[11px] uppercase tracking-[0.18em] text-[#f3efe6]/60"
              >
                Volume
              </label>
              <input
                id="commercial-volume"
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={isMuted ? 0 : volume}
                onChange={handleVolumeSlider}
                className="w-24 sm:w-32 accent-[#c9a46a] cursor-pointer"
              />
            </div>
          </div>
        </section>

        {/* Complete Film Credits & Specifications:
            Title, Brand, Length, Format, Logline, Genre, Role */}
        <section
          aria-label="Project Credits and Specifications"
          className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 border-b border-[#c9a46a]/20"
        >
          {/* Left Column: Logline & Role */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-[#c9a46a] mb-3">
                Logline
              </div>
              <p className="font-serif-cinema text-2xl sm:text-3xl text-[#f3efe6] leading-snug">
                “{project.logline}”
              </p>
            </div>

            <div className="p-6 bg-[#11100e] border border-[#c9a46a]/20">
              <div className="text-xs uppercase tracking-[0.2em] text-[#c9a46a] mb-2">
                AEVANTA Role &amp; Craft
              </div>
              <p className="text-base text-[#f3efe6]/90 leading-relaxed">{project.role}</p>
            </div>
          </div>

          {/* Right Column: Structured Metadata Table (Title, Brand, Length, Format, Genre, Role) */}
          <div className="lg:col-span-6 bg-[#11100e] border border-[#c9a46a]/20 p-6 sm:p-8">
            <div className="text-xs uppercase tracking-[0.2em] text-[#c9a46a] mb-5">
              Production Dossier
            </div>
            <dl className="divide-y divide-[#f3efe6]/10 text-sm">
              <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-[#f3efe6]/55 uppercase tracking-wider text-xs">Title</dt>
                <dd className="text-[#f3efe6] font-medium sm:text-right">{project.title}</dd>
              </div>
              <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-[#f3efe6]/55 uppercase tracking-wider text-xs">Brand</dt>
                <dd className="text-[#f3efe6] sm:text-right">{project.brand}</dd>
              </div>
              <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-[#f3efe6]/55 uppercase tracking-wider text-xs">Length</dt>
                <dd className="text-[#f3efe6] font-mono-num sm:text-right">
                  {project.duration}
                </dd>
              </div>
              <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-[#f3efe6]/55 uppercase tracking-wider text-xs">Format</dt>
                <dd className="text-[#f3efe6] sm:text-right">{project.format}</dd>
              </div>
              <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-[#f3efe6]/55 uppercase tracking-wider text-xs">Genre</dt>
                <dd className="text-[#f3efe6] sm:text-right">{project.genre}</dd>
              </div>
              <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-[#f3efe6]/55 uppercase tracking-wider text-xs">Role</dt>
                <dd className="text-[#c9a46a] sm:text-right">{project.role}</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Bottom Navigation: Back to Commercials & Next Project */}
        <section
          aria-label="Project Navigation"
          className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-6 pb-16 border-b border-[#c9a46a]/20"
        >
          <a
            href="/commercials"
            onClick={(e) => handleRouteLeave(e, '/commercials')}
            className="inline-flex items-center gap-3 px-6 py-4 bg-[#11100e] border border-[#c9a46a]/25 hover:border-[#c9a46a] text-xs uppercase tracking-[0.2em] text-[#f3efe6] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#c9a46a]" />
            <span>Back to Commercials</span>
          </a>

          <a
            href={nextProject.detailUrl}
            onClick={(e) => handleRouteLeave(e, nextProject.detailUrl)}
            className="group flex items-center justify-between sm:justify-end gap-6 px-6 py-4 bg-[#11100e] border border-[#c9a46a]/25 hover:border-[#c9a46a] transition-colors"
          >
            <div className="text-left sm:text-right">
              <div className="text-[11px] uppercase tracking-[0.2em] text-[#c9a46a]">
                Next Project
              </div>
              <div className="font-serif-cinema text-xl font-semibold text-[#f3efe6] group-hover:text-[#c9a46a] transition-colors">
                {nextProject.displayTitle} ({nextProject.duration})
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-[#c9a46a] group-hover:translate-x-1 transition-transform shrink-0" />
          </a>
        </section>

        {/* Required CTA: "Want a film like this for your brand? → Contact" */}
        <section aria-label="Brand Film Inquiry CTA" className="mt-14 sm:mt-16">
          <div className="p-8 sm:p-12 bg-[#11100e] border border-[#c9a46a]/35 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <div className="text-xs uppercase tracking-[0.22em] text-[#c9a46a] mb-2">
                AEVANTA Commercial Production
              </div>
              <h2
                className="font-serif-cinema font-semibold text-[#f3efe6] leading-tight"
                style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)' }}
              >
                Want a film like this for your brand?
              </h2>
            </div>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById('contact');
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="inline-flex items-center gap-3 px-7 py-4 bg-[#c9a46a] hover:bg-[#d6b47c] text-[#0b0b0b] text-xs uppercase tracking-[0.2em] font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <span>Want a film like this for your brand? → Contact</span>
            </a>
          </div>
        </section>
      </main>

      {/* Contact Footer (#contact) */}
      <footer
        id="contact"
        className="relative z-10 border-t border-[#c9a46a]/20 bg-[#080808] py-16"
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <span className="font-serif-cinema text-2xl font-semibold text-[#f3efe6]">
              AEVANTA
            </span>
            <p className="text-sm text-[#f3efe6]/65 mt-1">
              Story-driven TV-style spec ads, made with AI and finished like real productions.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={WHATSAPP_COMMERCIAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#c9a46a] hover:bg-[#d6b47c] text-[#0b0b0b] text-xs uppercase tracking-widest font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp · {WHATSAPP_DISPLAY_NUMBER}</span>
            </a>
            <a
              href={`mailto:${STUDIO_EMAIL}`}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-[#c9a46a]/35 hover:border-[#c9a46a] text-[#f3efe6] text-xs uppercase tracking-widest transition-colors"
            >
              <Mail className="w-4 h-4 text-[#c9a46a]" />
              <span>{STUDIO_EMAIL}</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};
