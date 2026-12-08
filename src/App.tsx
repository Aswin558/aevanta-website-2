import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { RealEstatePage } from './pages/RealEstatePage';
import { CommercialsPage } from './pages/CommercialsPage';
import { CommercialDetailPage } from './pages/CommercialDetailPage';
import { COMMERCIAL_PROJECTS } from './data/commercials';

function normalizePath(pathname: string): string {
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = useCallback((target: string) => {
    const [pathPart, hashPart] = target.split('#');
    const normalized = normalizePath(pathPart || '/');

    if (window.location.pathname !== normalized) {
      window.history.pushState(null, '', normalized + (hashPart ? `#${hashPart}` : ''));
      setCurrentPath(normalized);
    }

    if (hashPart) {
      window.setTimeout(() => {
        const el = document.getElementById(hashPart);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const isCommercialsRoute =
    currentPath === '/commercials' || currentPath.startsWith('/commercials/');

  const matchedCommercialDetail = currentPath.startsWith('/commercials/')
    ? COMMERCIAL_PROJECTS.find(
        (proj) => `/commercials/${proj.slug}` === currentPath || proj.detailUrl === currentPath
      )
    : undefined;

  // Give every page its own browser-tab title and description.
  useEffect(() => {
    let title = 'AEVANTA · Cinematic AI Commercials & Property Films';
    let description =
      'AEVANTA makes cinematic AI commercials for brands and agencies, and property films for real estate. Worldwide, delivered in 48 hours.';
    if (matchedCommercialDetail) {
      title = `${matchedCommercialDetail.displayTitle} · AEVANTA Commercials`;
      description = matchedCommercialDetail.logline;
    } else if (isCommercialsRoute) {
      title = 'AEVANTA · Cinematic AI Commercials for Brands & Agencies';
      description =
        'Cinematic 30-second AI commercials with Reels, 21:9 and 6-second cutdowns. Delivered in 48 hours. Packages from $800 for brands and agencies worldwide.';
    } else if (currentPath === '/real-estate') {
      title = 'AEVANTA · Real Estate Film Production';
      description =
        'Cinematic property films that make listings stand out. Packages from $199, delivered in 24–48 hours.';
    }
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [currentPath, isCommercialsRoute, matchedCommercialDetail]);

  return (
    <div
      id="top"
      className={`min-h-screen w-full max-w-[100vw] overflow-x-hidden flex flex-col relative ${
        isCommercialsRoute
          ? 'bg-[#0b0b0b] text-[#f3efe6] selection:bg-[#c9a46a] selection:text-[#0b0b0b]'
          : 'bg-black text-white selection:bg-[#2563EB] selection:text-white'
      }`}
    >
      {/* Top Navigation on Every Page: AEVANTA logo (home) | Commercials | Real Estate | Contact */}
      <Navbar currentPath={currentPath} onNavigate={handleNavigate} />

      {matchedCommercialDetail ? (
        <CommercialDetailPage
          project={matchedCommercialDetail}
          onNavigate={handleNavigate}
        />
      ) : isCommercialsRoute ? (
        <CommercialsPage onNavigate={handleNavigate} />
      ) : currentPath === '/real-estate' ? (
        <RealEstatePage />
      ) : (
        <HomePage onNavigate={handleNavigate} />
      )}
    </div>
  );
}
