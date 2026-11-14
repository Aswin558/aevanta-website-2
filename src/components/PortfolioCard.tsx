import React, { useState, useRef } from 'react';
import { Play, Building2 } from 'lucide-react';
import { PortfolioProject } from '../data/portfolio';

interface PortfolioCardProps {
  project: PortfolioProject;
  totalCount: number;
  onOpen: (project: PortfolioProject) => void;
}

export const PortfolioCard: React.FC<PortfolioCardProps> = ({
  project,
  totalCount,
  onOpen
}) => {
  const [posterError, setPosterError] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const hoverVideoRef = useRef<HTMLVideoElement | null>(null);

  const formattedTotal = String(totalCount).padStart(2, '0');

  const handleMouseEnter = () => {
    setIsHovering(true);
    const vid = hoverVideoRef.current;
    if (vid) {
      vid.play().catch(() => {
        // Ignore hover preview block if browser disallows
      });
    }
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    const vid = hoverVideoRef.current;
    if (vid) {
      vid.pause();
      vid.currentTime = 0;
    }
  };

  return (
    <article
      className="cinema-card group flex flex-col justify-between overflow-hidden cursor-pointer w-full max-w-full"
      onClick={() => onOpen(project)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* 16:9 Cinema Frame */}
      <div className="relative w-full aspect-video bg-black overflow-hidden">
        {/* Native HTML5 Video with preload="metadata" and hover preview */}
        <video
          ref={hoverVideoRef}
          src={project.videoSrc}
          poster={project.posterSrc}
          preload="metadata"
          playsInline
          muted
          loop
          tabIndex={-1}
          aria-hidden="true"
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />

        {/* High-res poster image layer until hovered */}
        {!posterError ? (
          <img
            src={project.posterSrc}
            alt={project.title}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setPosterError(true)}
            className={`
              absolute inset-0 w-full h-full object-cover
              transition-opacity duration-300
              ${isHovering ? 'opacity-0' : 'opacity-100'}
            `}
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0A0A0C] p-6 text-center">
            <Building2 className="w-8 h-8 text-[#2563EB] mb-2" />
            <span className="font-display text-sm font-bold uppercase text-white">
              {project.title}
            </span>
          </div>
        )}

        {/* Scanline & Contrast Scrim */}
        <div className="absolute inset-0 cinema-scrim opacity-75 group-hover:opacity-55 transition-opacity duration-200" />

        {/* Top Meta Overlay (Unboxed Text) */}
        <div className="
          absolute top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4
          flex items-center justify-between
          font-mono-num text-[11px] sm:text-xs uppercase tracking-wider text-white/90
          pointer-events-none
        ">
          <div className="flex items-center gap-2 bg-black/65 px-2 py-0.5 border border-white/10">
            <span className="inline-block w-1.5 h-1.5 bg-white" />
            <span>
              FILM {project.index} / {formattedTotal}
            </span>
          </div>
          <span className="bg-black/65 px-2 py-0.5 border border-white/10">{project.duration}</span>
        </div>

        {/* Center Play Trigger */}
        <div className="absolute inset-0 flex items-center justify-center p-4">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpen(project);
            }}
            aria-label={`Play ${project.title} with audio`}
            className="
              inline-flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-2.5
              bg-black/85 group-hover:bg-[#2563EB]
              text-white border border-white/25 group-hover:border-[#2563EB]
              font-mono-num text-[11px] sm:text-xs uppercase tracking-wider
              transition-colors duration-200 cursor-pointer
              focus-visible:outline-2 focus-visible:outline-white
            "
          >
            <Play className="w-3.5 h-3.5 fill-current shrink-0" />
            <span className="whitespace-nowrap">Play with Audio</span>
          </button>
        </div>
      </div>

      {/* Editorial Metadata Footer */}
      <div className="p-5 sm:p-6 bg-[#0A0A0C] border-t border-white/12 flex flex-col justify-between gap-4 flex-1">
        <div>
          <div className="flex flex-wrap items-center gap-1.5 font-mono-num text-[11px] uppercase tracking-wider text-white/55">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.location}</span>
          </div>

          <h3 className="font-display text-lg sm:text-xl font-extrabold uppercase tracking-tight text-white mt-2 group-hover:text-[#2563EB] transition-colors leading-snug">
            {project.title}
          </h3>

          <p className="text-xs sm:text-sm text-white/65 leading-relaxed mt-2">
            {project.description}
          </p>
        </div>

        <div className="pt-3.5 border-t border-white/10 flex items-center justify-between gap-2 font-mono-num text-[11px] uppercase tracking-wider text-white/60">
          <span className="truncate">{project.deliverable}</span>
          <span className="text-white group-hover:text-[#2563EB] transition-colors shrink-0">
            Play →
          </span>
        </div>
      </div>
    </article>
  );
};
