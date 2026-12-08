import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { EclatLotusMark } from './BrandIcons';

interface NavbarProps {
  onOpenBooking: () => void;
  savedCount: number;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Transformations', href: '#transformations' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About', href: '#about' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking, savedCount }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setActiveHash(href);
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-[#12080B]/88 backdrop-blur-xl border-b border-[#F3CEC0]/12 py-3'
          : 'bg-gradient-to-b from-[#12080B]/85 to-transparent py-4 md:py-5'
      }`}
    >
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-10">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={() => handleLinkClick('#home')}
          className="group inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E593A2] rounded-md"
        >
          <EclatLotusMark className="h-5 w-7 text-[#E593A2] transition-transform duration-200 group-hover:scale-105" />
          <span className="font-editorial text-2xl font-medium tracking-[0.14em] text-[#F7EAE4]">
            ÉCLAT
          </span>
        </a>

        {/* Zone 2: 5 Concise Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 lg:gap-9"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeHash === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleLinkClick(link.href)}
                className={`relative py-1 text-sm tracking-[0.02em] whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E593A2] rounded-sm ${
                  isActive
                    ? 'text-[#F7EAE4] font-medium'
                    : 'text-[#D6C1BA] hover:text-[#F7EAE4]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#E593A2] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action (+ Mobile Menu Button on small screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBooking}
            className="rose-cta inline-flex min-h-[40px] items-center justify-center rounded-full px-5 py-2 text-xs sm:text-sm font-semibold tracking-[0.02em] whitespace-nowrap shrink-0 transition-transform duration-200 active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7EAE4]"
          >
            {savedCount > 0 ? `Book Now (${savedCount})` : 'Book Now'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F3CEC0]/20 bg-[#241117]/80 text-[#F7EAE4] transition-colors hover:border-[#E593A2]/50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E593A2]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#F3CEC0]/12 bg-[#160A0E]/96 backdrop-blur-xl px-6 py-5">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleLinkClick(link.href)}
                className="flex min-h-[44px] items-center justify-between border-b border-[#F3CEC0]/8 text-base text-[#F7EAE4] transition-colors hover:text-[#E593A2]"
              >
                <span>{link.label}</span>
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
