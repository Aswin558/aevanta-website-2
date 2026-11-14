import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  X,
  Play,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  RotateCcw,
  Loader2,
  Volume2,
  VolumeX
} from 'lucide-react';
import { PortfolioProject } from '../data/portfolio';

interface VideoLightboxProps {
  project: PortfolioProject | null;
  projects: PortfolioProject[];
  onClose: () => void;
  onSelectProject: (project: PortfolioProject) => void;
}

export const VideoLightbox: React.FC<VideoLightboxProps> = ({
  project,
  projects,
  onClose,
  onSelectProject
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [hasStarted, setHasStarted] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const resetVideoElement = useCallback(() => {
    const vid = videoRef.current;
    if (vid) {
      try {
        vid.pause();
        vid.currentTime = 0;
      } catch {
        // Ignore reset errors on unmounted media
      }
    }
  }, []);

  // Support mobile hardware/gesture Back button (popstate) to close the player cleanly
  useEffect(() => {
    if (!project) return;

    const stateKey = { aevantaLightbox: true };
    window.history.pushState(stateKey, '');

    const handlePopState = () => {
      resetVideoElement();
      onClose();
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [project, onClose, resetVideoElement]);

  // Reset and start playback with audio whenever project changes
  useEffect(() => {
    if (!project) return;

    setIsLoading(true);
    setHasStarted(false);
    setIsMuted(false);
    setErrorMsg(null);

    const vid = videoRef.current;
    if (vid) {
      vid.pause();
      vid.currentTime = 0;
      vid.muted = false;
      vid.volume = 1.0;
      vid.load();

      // Attempt immediate unmuted playback from the user's click gesture
      const playPromise = vid.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setHasStarted(true);
            setIsLoading(false);
            setIsMuted(vid.muted);
          })
          .catch(() => {
            // If browser requires an explicit tap inside the modal for unmuted audio,
            // keep the prominent "Play with Audio" button visible.
            setHasStarted(false);
            setIsLoading(false);
          });
      }
    }

    const safetyTimer = window.setTimeout(() => {
      setIsLoading(false);
    }, 5000);

    return () => {
      window.clearTimeout(safetyTimer);
      resetVideoElement();
    };
  }, [project, resetVideoElement]);

  // Keyboard navigation (ESC to close, Left/Right arrows to switch films)
  useEffect(() => {
    if (!project) return;

    const currentIndex = projects.findIndex((p) => p.id === project.id);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        resetVideoElement();
        onClose();
      } else if (e.key === 'ArrowRight' && projects.length > 1) {
        const nextIndex = (currentIndex + 1) % projects.length;
        resetVideoElement();
        onSelectProject(projects[nextIndex]);
      } else if (e.key === 'ArrowLeft' && projects.length > 1) {
        const prevIndex = (currentIndex - 1 + projects.length) % projects.length;
        resetVideoElement();
        onSelectProject(projects[prevIndex]);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, projects, onClose, onSelectProject, resetVideoElement]);

  if (!project) return null;

  const totalCount = String(projects.length).padStart(2, '0');
  const currentIndex = projects.findIndex((p) => p.id === project.id);
  const prevProject = projects[(currentIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  const handleClose = () => {
    resetVideoElement();
    onClose();
  };

  const handleUserStartPlayback = async () => {
    const vid = videoRef.current;
    if (!vid) return;

    setErrorMsg(null);
    vid.muted = false;
    vid.volume = 1.0;
    setIsMuted(false);
    setHasStarted(true);

    try {
      await vid.play();
      setIsLoading(false);
    } catch {
      setIsLoading(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  const handleRetry = () => {
    const vid = videoRef.current;
    setErrorMsg(null);
    setIsLoading(true);
    setHasStarted(false);
    if (vid) {
      vid.muted = false;
      vid.volume = 1.0;
      vid.load();
      vid.play()
        .then(() => {
          setHasStarted(true);
          setIsLoading(false);
        })
        .catch(() => {
          setIsLoading(false);
        });
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-project-title"
      className="fixed inset-0 z-50 w-full max-w-[100vw] h-[100dvh] flex flex-col justify-between bg-black overflow-x-hidden overflow-y-auto"
      onClick={handleClose}
    >
      {/* Top Navigation Bar — Strictly Contained within 100vw with Left Back Button & Right Close Button */}
      <div
        className="w-full max-w-full flex items-center justify-between gap-2 px-3 py-3 sm:px-6 sm:py-4 bg-[#0A0A0C] border-b border-white/15 shrink-0"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Prominent Left Back Button (Never Clips on Mobile) */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Go back to website"
          className="inline-flex items-center gap-1.5 px-3 py-2 sm:px-4 sm:py-2 font-mono-num text-xs uppercase tracking-wider font-medium bg-[#2563EB] hover:bg-[#1D4ED8] text-white transition-colors shrink-0 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span>Back</span>
        </button>

        {/* Center Counter & Audio Toggle */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 font-mono-num text-xs uppercase tracking-wider text-white/80">
          <span className="truncate">
            FILM {project.index} / {totalCount}
          </span>
          <span aria-hidden="true" className="text-white/30">
            ·
          </span>
          <span className="shrink-0">{project.duration}</span>
          {hasStarted && (
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
              className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#1F1F23] hover:bg-[#2563EB] text-white text-[11px] transition-colors shrink-0 cursor-pointer"
            >
              {isMuted ? (
                <>
                  <VolumeX className="w-3.5 h-3.5 text-red-400" />
                  <span>Unmute</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span className="hidden sm:inline">Audio On</span>
                </>
              )}
            </button>
          )}
        </div>

        {/* Right Close Icon Button */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close video player"
          className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 bg-[#1F1F23] hover:bg-[#2563EB] text-white transition-colors shrink-0 cursor-pointer"
        >
          <X className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      </div>

      {/* Center Video Screening Stage — Strictly Contained within Mobile & Desktop Viewports */}
      <div
        className="w-full max-w-full flex-1 min-h-0 flex flex-col items-center justify-center px-2 py-3 sm:px-6 sm:py-4 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative w-full max-w-5xl aspect-video max-h-[62dvh] sm:max-h-[70dvh] bg-black border border-white/15 overflow-hidden flex items-center justify-center">
          <video
            key={project.id}
            ref={videoRef}
            src={project.videoSrc}
            poster={project.posterSrc}
            controls
            playsInline
            preload="auto"
            onLoadStart={() => setIsLoading(true)}
            onLoadedMetadata={() => setIsLoading(false)}
            onLoadedData={() => setIsLoading(false)}
            onCanPlay={() => setIsLoading(false)}
            onWaiting={() => setIsLoading(true)}
            onVolumeChange={(e) => setIsMuted(e.currentTarget.muted)}
            onPlaying={() => {
              setIsLoading(false);
              setHasStarted(true);
              setErrorMsg(null);
            }}
            onError={() => {
              setIsLoading(false);
              setErrorMsg('Unable to load video stream. Please tap Retry below.');
            }}
            className="w-full h-full max-w-full max-h-full object-contain bg-black"
          >
            <source src={project.videoSrc} type="video/mp4" />
            Your browser does not support HTML5 video playback.
          </video>

          {/* Poster & User-Initiated Play With Audio Trigger */}
          {!hasStarted && !errorMsg && (
            <div
              onClick={handleUserStartPlayback}
              className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/50 hover:bg-black/35 transition-colors p-4 cursor-pointer"
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleUserStartPlayback();
                }}
                aria-label={`Play ${project.title} with audio`}
                className="inline-flex items-center gap-2.5 px-5 py-3 sm:px-6 sm:py-3.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-mono-num text-xs uppercase tracking-wider font-medium shadow-2xl transition-colors cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current shrink-0" />
                <span>Tap to Play with Audio</span>
              </button>
            </div>
          )}

          {/* Loading Indicator */}
          {isLoading && !errorMsg && (
            <div
              aria-live="polite"
              className="pointer-events-none absolute top-3 right-3 z-20 inline-flex items-center gap-2 px-3 py-1.5 bg-black/90 border border-white/15 font-mono-num text-[11px] uppercase text-white/85"
            >
              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#2563EB] shrink-0" />
              <span>Loading...</span>
            </div>
          )}

          {/* Error Recovery State */}
          {errorMsg && (
            <div
              role="alert"
              className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/95 p-4 text-center"
            >
              <AlertCircle className="w-8 h-8 text-[#2563EB] mb-2" />
              <p className="text-xs sm:text-sm text-white max-w-sm mb-4">{errorMsg}</p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleRetry}
                  className="inline-flex items-center gap-2 px-4 py-2 font-mono-num text-xs uppercase bg-[#2563EB] text-white cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Retry</span>
                </button>
                <a
                  href={project.videoSrc}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 font-mono-num text-xs uppercase bg-[#1F1F23] text-white hover:bg-[#2563EB]"
                >
                  <span>Open MP4</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Controls & Info Bar — Fully Contained for Mobile & Desktop */}
      <div
        className="w-full max-w-full px-3 py-3 sm:px-6 sm:py-4 bg-[#0A0A0C] border-t border-white/15 shrink-0"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="min-w-0">
            <h3
              id="lightbox-project-title"
              className="font-display text-sm sm:text-lg font-bold uppercase tracking-tight text-white line-clamp-1"
            >
              {project.title}
            </h3>
            <p className="text-xs text-white/60 line-clamp-2 mt-0.5">{project.description}</p>
          </div>

          <div className="grid grid-cols-3 sm:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                resetVideoElement();
                onSelectProject(prevProject);
              }}
              className="inline-flex items-center justify-center gap-1 px-3 py-2.5 font-mono-num text-[11px] sm:text-xs uppercase tracking-wider bg-[#1F1F23] hover:bg-[#2563EB] text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5 shrink-0" />
              <span>Prev</span>
            </button>

            <button
              type="button"
              onClick={handleClose}
              className="sm:hidden inline-flex items-center justify-center gap-1 px-3 py-2.5 font-mono-num text-[11px] uppercase tracking-wider bg-[#2563EB] text-white font-medium cursor-pointer"
            >
              <span>Close</span>
            </button>

            <button
              type="button"
              onClick={() => {
                resetVideoElement();
                onSelectProject(nextProject);
              }}
              className="inline-flex items-center justify-center gap-1 px-3 py-2.5 font-mono-num text-[11px] sm:text-xs uppercase tracking-wider bg-[#1F1F23] hover:bg-[#2563EB] text-white transition-colors cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight className="w-3.5 h-3.5 shrink-0" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
