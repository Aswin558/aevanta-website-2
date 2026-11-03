import React, { useEffect, useRef, useState, useCallback } from 'react';
import { X, Play, ChevronLeft, ChevronRight, AlertCircle, RotateCcw, Loader2 } from 'lucide-react';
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
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Cleanly stop and reset video playback helper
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

  // Reset state and load new video whenever active project changes
  useEffect(() => {
    if (!project) return;

    setIsLoading(true);
    setHasStarted(false);
    setIsPlaying(false);
    setErrorMsg(null);

    const vid = videoRef.current;
    if (vid) {
      vid.pause();
      vid.currentTime = 0;
      vid.load();
    }

    // Safety fallback so a loading indicator never gets stuck indefinitely
    const safetyTimer = window.setTimeout(() => {
      setIsLoading(false);
    }, 6000);

    return () => {
      window.clearTimeout(safetyTimer);
      resetVideoElement();
    };
  }, [project, resetVideoElement]);

  // Keyboard navigation (ESC to close, Left/Right arrows to switch projects)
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
    setHasStarted(true);

    try {
      await vid.play();
      setIsPlaying(true);
      setIsLoading(false);
    } catch {
      // If play promise rejects, keep native controls accessible and clear spinner
      setIsLoading(false);
      setIsPlaying(false);
    }
  };

  const handleRetry = () => {
    const vid = videoRef.current;
    setErrorMsg(null);
    setIsLoading(true);
    setHasStarted(false);
    setIsPlaying(false);
    if (vid) {
      vid.load();
    }
  };

  const isVertical = project.aspectRatio === '9:16';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#09080D]/95 backdrop-blur-lg p-4 md:p-8"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-5xl bg-[#17101F] border border-[#F4F0F5]/15 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Accent Hairline */}
        <div className="h-[2px] w-full bg-gradient-to-r from-[#5425A5] via-[#E52B91] to-[#426BFF]" />

        {/* Header Bar */}
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#F4F0F5]/10 bg-[#09080D]/60">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-[#F4F0F5]/60 font-mono-num">
              <span>{project.index}</span>
              <span aria-hidden="true">·</span>
              <span className="font-sans">{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.duration}</span>
            </div>
            <h3
              id="lightbox-project-title"
              className="font-display text-lg md:text-xl font-bold text-[#F4F0F5] truncate mt-0.5"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close video player"
            className="inline-flex items-center justify-center w-10 h-10 text-[#F4F0F5]/80 hover:text-[#F4F0F5] bg-[#09080D] border border-[#F4F0F5]/15 hover:border-[#E52B91] transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-[#E52B91]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Stage Container */}
        <div className="relative flex-1 bg-[#09080D] flex items-center justify-center overflow-hidden p-2 sm:p-4 min-h-[260px]">
          <div
            className={`relative w-full flex items-center justify-center bg-[#09080D] overflow-hidden ${
              isVertical
                ? 'max-w-[340px] sm:max-w-[380px] aspect-[9/16] max-h-[68vh]'
                : 'max-w-4xl aspect-video max-h-[68vh]'
            }`}
          >
            <video
              key={project.id}
              ref={videoRef}
              src={project.videoSrc}
              poster={project.posterSrc}
              controls
              playsInline
              preload="metadata"
              onLoadStart={() => setIsLoading(true)}
              onLoadedMetadata={() => setIsLoading(false)}
              onLoadedData={() => setIsLoading(false)}
              onCanPlay={() => setIsLoading(false)}
              onWaiting={() => setIsLoading(true)}
              onPlaying={() => {
                setIsLoading(false);
                setHasStarted(true);
                setIsPlaying(true);
                setErrorMsg(null);
              }}
              onPause={() => setIsPlaying(false)}
              onEnded={() => setIsPlaying(false)}
              onError={() => {
                setIsLoading(false);
                setIsPlaying(false);
                setErrorMsg(
                  'Unable to play this video right now. Please check your connection or retry.'
                );
              }}
              className="w-full h-full object-contain bg-[#09080D]"
            >
              <source src={project.videoSrc} type="video/mp4" />
              Your browser does not support HTML5 video playback.
            </video>

            {/* Poster & User-Initiated Play Overlay before playback begins */}
            {!hasStarted && !errorMsg && (
              <div
                onClick={handleUserStartPlayback}
                className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-gradient-to-t from-[#09080D]/80 via-[#09080D]/30 to-transparent cursor-pointer group"
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleUserStartPlayback();
                  }}
                  aria-label={`Play ${project.title}`}
                  className="inline-flex items-center gap-3 px-6 py-3.5 bg-[#E52B91] text-[#F4F0F5] font-display font-bold text-sm tracking-wide diagonal-cut chromatic-btn shadow-xl focus-visible:outline-2 focus-visible:outline-[#426BFF]"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span className="whitespace-nowrap">Play Video</span>
                </button>
              </div>
            )}

            {/* Loading Indicator */}
            {isLoading && !errorMsg && (
              <div
                aria-live="polite"
                className="pointer-events-none absolute top-4 right-4 z-20 inline-flex items-center gap-2 px-3 py-1.5 bg-[#09080D]/90 border border-[#F4F0F5]/15 text-xs text-[#F4F0F5]/85"
              >
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#E52B91]" />
                <span className="whitespace-nowrap">Loading video...</span>
              </div>
            )}

            {/* Visible Error State */}
            {errorMsg && (
              <div
                role="alert"
                className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#09080D]/95 p-6 text-center"
              >
                <AlertCircle className="w-10 h-10 text-[#E52B91] mb-3" />
                <p className="text-sm font-medium text-[#F4F0F5] max-w-md mb-4">
                  {errorMsg}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleRetry}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#E52B91] text-[#F4F0F5] diagonal-cut chromatic-btn whitespace-nowrap"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Retry Playback</span>
                  </button>
                  <a
                    href={project.videoSrc}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold border border-[#F4F0F5]/20 text-[#F4F0F5] hover:border-[#426BFF] transition-colors whitespace-nowrap"
                  >
                    <span>Open Direct MP4</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer Controls: Project Description & Next/Previous Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-3.5 border-t border-[#F4F0F5]/10 bg-[#09080D]/80">
          <p className="text-xs sm:text-sm text-[#F4F0F5]/70 line-clamp-2 max-w-xl">
            {project.description}
          </p>

          <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                resetVideoElement();
                onSelectProject(prevProject);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#F4F0F5]/85 bg-[#17101F] border border-[#F4F0F5]/15 hover:border-[#E52B91] transition-colors whitespace-nowrap shrink-0"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              onClick={() => {
                resetVideoElement();
                onSelectProject(nextProject);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#F4F0F5]/85 bg-[#17101F] border border-[#F4F0F5]/15 hover:border-[#E52B91] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Next Project</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
