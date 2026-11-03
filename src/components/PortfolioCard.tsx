import React, { useState } from 'react';
import { Play, Film } from 'lucide-react';
import { PortfolioProject } from '../data/portfolio';

interface PortfolioCardProps {
  project: PortfolioProject;
  onOpen: (project: PortfolioProject) => void;
  className?: string;
}

export const PortfolioCard: React.FC<PortfolioCardProps> = ({
  project,
  onOpen,
  className = ''
}) => {
  const [posterError, setPosterError] = useState(false);
  const isVertical = project.aspectRatio === '9:16';

  return (
    <article
      className={`editorial-panel group relative flex flex-col justify-between overflow-hidden cursor-pointer ${className}`}
      onClick={() => onOpen(project)}
    >
      {/* Thumbnail Stage */}
      <div
        className={`relative w-full overflow-hidden bg-[#09080D] ${
          isVertical ? 'aspect-[9/16] max-h-[540px]' : 'aspect-video'
        }`}
      >
        {/* Native HTML5 Video Thumbnail with preload="metadata" and poster */}
        <video
          src={project.videoSrc}
          poster={project.posterSrc}
          preload="metadata"
          playsInline
          muted
          tabIndex={-1}
          aria-hidden="true"
          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />

        {/* High-res poster image overlay ensuring immediate visual availability */}
        {!posterError ? (
          <img
            src={project.posterSrc}
            alt={project.title}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setPosterError(true)}
            className="
              absolute inset-0 w-full h-full object-cover
              transition-transform duration-300 ease-out group-hover:scale-[1.03]
            "
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#17101F] via-[#09080D] to-[#5425A5]/30 p-6 text-center">
            <Film className="w-8 h-8 text-[#E52B91] mb-2" />
            <span className="font-display text-sm font-bold text-[#F4F0F5]">
              {project.title}
            </span>
          </div>
        )}

        {/* Measured Contrast Scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#09080D] via-[#09080D]/25 to-transparent opacity-85 group-hover:opacity-70 transition-opacity duration-200" />

        {/* Subtle Halftone Corner Overlay on Hover */}
        <div className="
          pointer-events-none absolute top-0 right-0 w-32 h-32 halftone-surface opacity-0
          group-hover:opacity-100 transition-opacity duration-200
        " />

        {/* Interactive Play Button Trigger */}
        <div className="absolute inset-0 flex items-center justify-center p-6">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpen(project);
            }}
            aria-label={`Play ${project.title}`}
            className="
              inline-flex items-center gap-2.5 px-5 py-3
              bg-[#09080D]/90 group-hover:bg-[#E52B91]
              text-[#F4F0F5] border border-[#F4F0F5]/25 group-hover:border-[#E52B91]
              diagonal-cut chromatic-btn transition-colors duration-200
              focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#426BFF]
            "
          >
            <Play className="w-4 h-4 fill-current text-[#E52B91] group-hover:text-[#F4F0F5] transition-colors" />
            <span className="font-display text-xs font-bold tracking-wider uppercase whitespace-nowrap">
              Watch Film
            </span>
          </button>
        </div>
      </div>

      {/* Editorial Card Footer — Zero-Pill Unboxed Metadata */}
      <div className="p-6 md:p-7 flex flex-col justify-between gap-2 bg-[#17101F] border-t border-[#F4F0F5]/10">
        <div className="flex items-center gap-2 text-xs text-[#F4F0F5]/60 font-mono-num">
          <span className="text-[#E52B91] font-semibold">{project.index}</span>
          <span aria-hidden="true">·</span>
          <span className="font-sans text-[#F4F0F5]/70">{project.category}</span>
          <span aria-hidden="true">·</span>
          <span>{project.duration}</span>
        </div>

        <div className="flex items-baseline justify-between gap-4 mt-1">
          <h3 className="font-display text-xl md:text-2xl font-bold text-[#F4F0F5] group-hover:text-[#E52B91] transition-colors">
            {project.title}
          </h3>
        </div>

        <p className="text-sm text-[#F4F0F5]/65 leading-relaxed mt-1">
          {project.description}
        </p>
      </div>
    </article>
  );
};
