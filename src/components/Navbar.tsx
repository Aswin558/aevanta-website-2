import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { getWhatsAppUrlForPath, STUDIO_EMAIL } from '../data/portfolio';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const NAV_LINKS = [
  { label: 'Commercials', href: '/commercials', isRoute: true },
  { label: 'Real Estate', href: '/real-estate', isRoute: true },
  { label: 'Contact', href: '#contact', isRoute: false }
];

export const Navbar: React.FC<NavbarProps> = ({ currentPath, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    isRoute: boolean
  ) => {
    if (isRoute) {
      e.preventDefault();
      setMobileMenuOpen(false);
      onNavigate(href);
    } else if (href.startsWith('#')) {
      e.preventDefault();
      setMobileMenuOpen(false);
      const targetId = href.slice(1);
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        onNavigate('/real-estate#contact');
      }
    }
  };

  const isCommercialsRoute = currentPath === '/commercials' || currentPath.startsWith('/commercials/');
  const whatsappUrl = getWhatsAppUrlForPath(currentPath);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        scrolled || mobileMenuOpen
          ? isCommercialsRoute
            ? 'bg-[#0b0b0b]/92 backdrop-blur-md border-b border-[#f3efe6]/10'
            : 'bg-black/90 backdrop-blur-md border-b border-white/12'
          : 'bg-gradient-to-b from-black/80 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark (Home link, whitespace-nowrap shrink-0) */}
        <a
          href="/"
          onClick={(e) => handleNavClick(e, '/', true)}
          className={`font-display text-2xl md:text-3xl font-black tracking-tight uppercase transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 ${
            isCommercialsRoute
              ? 'text-[#f3efe6] hover:text-[#c9a46a] focus-visible:outline-[#c9a46a]'
              : 'text-white hover:text-white/80 focus-visible:outline-[#2563EB]'
          }`}
        >
          AEVANTA
        </a>

        {/* Zone 2: Commercials | Real Estate | Contact */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8 font-mono-num text-xs uppercase tracking-wider text-white/75"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.isRoute &&
              (currentPath === link.href || currentPath.startsWith(`${link.href}/`));
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href, link.isRoute)}
                aria-current={isActive ? 'page' : undefined}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 ${
                  isCommercialsRoute
                    ? isActive
                      ? 'text-[#f3efe6] border-b-2 border-[#c9a46a] focus-visible:outline-[#c9a46a]'
                      : 'text-[#f3efe6]/70 hover:text-[#f3efe6] focus-visible:outline-[#c9a46a]'
                    : isActive
                    ? 'text-white border-b-2 border-[#2563EB] focus-visible:outline-[#2563EB]'
                    : 'hover:text-white focus-visible:outline-[#2563EB]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden md:inline-flex items-center justify-center px-5 py-2.5 font-mono-num text-xs uppercase tracking-wider font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${
              isCommercialsRoute
                ? 'text-[#0b0b0b] bg-[#c9a46a] hover:bg-[#d8b67d] focus-visible:outline-[#f3efe6]'
                : 'text-white bg-[#2563EB] hover:bg-[#1D4ED8] focus-visible:outline-white'
            }`}
          >
            Start a Project
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`md:hidden inline-flex items-center justify-center w-11 h-11 border transition-colors ${
              isCommercialsRoute
                ? 'text-[#f3efe6] border-[#f3efe6]/15 bg-[#151412] hover:bg-[#c9a46a] hover:text-[#0b0b0b]'
                : 'text-white border-white/15 bg-[#1F1F23] hover:bg-[#2563EB]'
            }`}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className={`md:hidden border-b px-5 pt-4 pb-8 ${
            isCommercialsRoute
              ? 'bg-[#0b0b0b] border-[#f3efe6]/15'
              : 'bg-black border-white/15'
          }`}
        >
          <div className="flex flex-col space-y-2">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.isRoute &&
                (currentPath === link.href || currentPath.startsWith(`${link.href}/`));
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href, link.isRoute)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-3 font-mono-num text-sm uppercase tracking-wider border-b border-white/10 transition-colors whitespace-nowrap ${
                    isActive
                      ? isCommercialsRoute
                        ? 'text-[#c9a46a] font-semibold'
                        : 'text-[#2563EB] font-semibold'
                      : 'text-white/85 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <div className="pt-4 flex flex-col gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className={`w-full inline-flex items-center justify-center px-5 py-3.5 font-mono-num text-xs uppercase tracking-wider font-medium whitespace-nowrap ${
                  isCommercialsRoute
                    ? 'text-[#0b0b0b] bg-[#c9a46a]'
                    : 'text-white bg-[#2563EB]'
                }`}
              >
                WhatsApp · +91 7401543641
              </a>
              <a
                href={`mailto:${STUDIO_EMAIL}`}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center px-5 py-3 font-mono-num text-xs uppercase tracking-wider text-white/80 bg-[#1F1F23] whitespace-nowrap"
              >
                {STUDIO_EMAIL}
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
};
