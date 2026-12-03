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
