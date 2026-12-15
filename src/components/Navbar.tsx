import React, { useState, useEffect } from 'react';
import { Menu, X, Crown } from 'lucide-react';
import { navigateToSection, sectionHref } from '../utils/route';

interface NavbarProps {
  onOpenSearch?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenSearch }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Record Crowns', section: 'royal-crowns' },
    { label: 'Fan Kingdom', section: 'fan-kingdom' },
    { label: 'Autobiography', section: 'autobiography' },
    { label: 'All 31 Films', section: 'filmography' },
    { label: 'Box Office', section: 'records' },
  ];

  const handleSectionClick = (section: string) => {
    setMobileOpen(false);
    navigateToSection(section);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0B0A09]/94 backdrop-blur-md border-b border-[#2C2621]'
          : 'bg-gradient-to-b from-[#0B0A09]/92 via-[#0B0A09]/55 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Crest */}
        <a
          href={sectionHref('top')}
          className="flex items-center gap-3 group focus:outline-none"
        >
          <div className="w-9 h-9 rounded border border-[#C97B43]/50 bg-[#141210] overflow-hidden flex items-center justify-center group-hover:border-[#C97B43] transition-colors">
            <img
              src="/images/real/prabhas-mami-festival.jpg"
              alt="Prabhas portrait"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="leading-tight">
            <span className="block font-display text-sm sm:text-base tracking-[0.18em] text-[#F2ECE1] font-semibold">
              PRABHAS
            </span>
            <span className="block font-mono text-[10px] tracking-[0.2em] text-[#C97B43] uppercase">
              The Rebel · abhinendhumanoj
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.section}
              href={sectionHref(link.section)}
              className="text-sm font-medium text-[#A2998C] hover:text-[#F2ECE1] tracking-wide transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1px] after:bg-[#C97B43] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Action Button */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              navigateToSection('filmography');
              if (onOpenSearch) setTimeout(onOpenSearch, 450);
            }}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-mono uppercase tracking-[0.14em] bg-[#1C1916] hover:bg-[#C97B43] text-[#F2ECE1] hover:text-[#0B0A09] border border-[#C97B43]/50 rounded transition-all cursor-pointer font-medium"
          >
            <Crown className="w-3.5 h-3.5" />
            31-Film Archive
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
            className="lg:hidden p-2 rounded border border-[#2C2621] bg-[#141210] text-[#F2ECE1] hover:border-[#C97B43]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#141210] border-b border-[#2C2621] px-4 py-4 space-y-2">
          {navLinks.map((link) => (
            <button
              key={link.section}
              onClick={() => handleSectionClick(link.section)}
              className="w-full text-left px-3 py-2.5 text-sm font-medium text-[#F2ECE1] hover:bg-[#1C1916] hover:text-[#C97B43] rounded transition-colors flex items-center justify-between"
            >
              <span>{link.label}</span>
              <span className="font-mono text-[10px] text-[#736B62]">→</span>
            </button>
          ))}
        </div>
      )}
    </header>
  );
};
