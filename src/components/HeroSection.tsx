import React from 'react';
import { ArrowDownRight, BookOpen, Crown, Heart } from 'lucide-react';
import { navigateToSection } from '../utils/route';

interface HeroSectionProps {
  onSelectFilmById: (id: string) => void;
}

const EMBERS = [
  { left: '12%', bottom: '18%', size: '3px', duration: '6.5s', delay: '0s' },
  { left: '28%', bottom: '10%', size: '2px', duration: '8s', delay: '1.4s' },
  { left: '46%', bottom: '22%', size: '3px', duration: '7s', delay: '0.6s' },
  { left: '61%', bottom: '12%', size: '4px', duration: '5.5s', delay: '2.2s' },
  { left: '74%', bottom: '25%', size: '2px', duration: '7.5s', delay: '0.9s' },
  { left: '85%', bottom: '15%', size: '3px', duration: '6s', delay: '1.9s' },
  { left: '92%', bottom: '28%', size: '2px', duration: '8.5s', delay: '3.1s' },
];

const HERO_CROWN_POSTERS = [
  {
    id: 'baahubali-2',
    title: 'Baahubali 2',
    stat: '₹1,810 Cr',
    img: '/images/posters/baahubali-2.jpg',
  },
  {
    id: 'kalki-2898',
    title: 'Kalki 2898 AD',
    stat: '₹1,100+ Cr',
    img: '/images/posters/kalki-2898.jpg',
  },
  {
    id: 'salaar-1',
    title: 'Salaar Pt. 1',
    stat: '₹705+ Cr',
    img: '/images/posters/salaar-1.jpg',
  },
  {
    id: 'baahubali-1',
    title: 'Baahubali 1',
    stat: '₹650 Cr',
    img: '/images/posters/baahubali-1.jpg',
  },
  {
    id: 'saaho',
    title: 'Saaho',
    stat: '₹439 Cr',
    img: '/images/posters/saaho.jpg',
  },
  {
    id: 'mirchi',
    title: 'Mirchi',
    stat: 'Nandi Winner',
    img: '/images/posters/mirchi.jpg',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onSelectFilmById }) => {
  const scrollTo = (sectionId: string) => {
    navigateToSection(sectionId);
  };

  return (
    <section
      id="top"
      className="relative min-h-[94vh] lg:min-h-screen flex flex-col justify-between overflow-hidden bg-[#0B0A09] pt-24 pb-8"
    >
      {/* Salaar Chiaroscuro Backdrop */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/salaar-hero.jpg"
          alt="Atmospheric charcoal and bronze Salaar theme background"
          className="w-full h-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0A09] via-[#0B0A09]/88 to-[#0B0A09]/65" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A09] via-transparent to-[#0B0A09]/75" />
        <div className="absolute inset-0 film-grain pointer-events-none" />
      </div>

      {/* Subtle Rising Embers */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {EMBERS.map((e, idx) => (
          <span
            key={idx}
            className="ember-particle absolute rounded-full bg-[#E2945B] blur-[0.5px]"
            style={{
              left: e.left,
              bottom: e.bottom,
              width: e.size,
              height: e.size,
              animationDuration: e.duration,
              animationDelay: e.delay,
            }}
          />
        ))}
      </div>

      {/* Main Split Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto py-8 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Narrative */}
          <div className="lg:col-span-7">
            {/* Seal Eyebrow */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded border border-[#C97B43]/40 bg-[#141210]/90 backdrop-blur-sm mb-6">
              <Crown className="w-3.5 h-3.5 text-[#C97B43]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C97B43] font-medium">
                SALAAR NOIR EDITION · THE KING OF INDIAN BOX OFFICE
              </span>
            </div>

            {/* Monumental Title */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[62px] font-bold tracking-[0.02em] leading-[1.06] text-[#F2ECE1] mb-5">
              BORN TO STAND TALL.
              <span className="block text-[#C97B43] mt-1">CROWNED AS A KING.</span>
            </h1>

            {/* Subtitle / Thesis */}
            <p className="font-editorial italic text-lg sm:text-xl text-[#F2ECE1]/92 leading-relaxed mb-4">
              “A shy Bhimavaram boy forged through rain, sweat, and silence—who broke every ceiling in Indian cinema and won eternal love as everyone’s ‘Darling’.”
            </p>
            <p className="text-sm sm:text-base text-[#A2998C] leading-relaxed max-w-2xl mb-8">
              Explore the full autobiography, real behind-the-scenes photographs, and all{' '}
              <strong className="text-[#F2ECE1] font-medium">31 films</strong> of{' '}
              <strong className="text-[#F2ECE1] font-medium">Uppalapati Prabhas Raju</strong>—celebrating
              the record-shattering empire of <em>Baahubali 1 &amp; 2</em>, <em>Kalki 2898 AD</em>,{' '}
              <em>Salaar: Ceasefire</em>, <em>Saaho</em>, <em>Mirchi</em>, and <em>Chatrapathi</em>,
              alongside the fan devotion that turned every release into a festival.
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3.5">
              <button
                onClick={() => scrollTo('royal-crowns')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded bg-[#C97B43] hover:bg-[#E2945B] text-[#0B0A09] font-semibold text-sm tracking-wide transition-all shadow-[0_0_28px_rgba(201,123,67,0.28)] cursor-pointer"
              >
                <Crown className="w-4 h-4" />
                Explore Record-Breaking Films
              </button>

              <button
                onClick={() => scrollTo('fan-kingdom')}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded bg-[#141210]/90 hover:bg-[#1C1916] text-[#F2ECE1] border border-[#8E2920]/70 hover:border-[#C97B43] font-medium text-sm tracking-wide transition-all cursor-pointer"
              >
                <Heart className="w-4 h-4 text-[#C97B43]" />
                Eternal Fan Love
              </button>

              <button
                onClick={() => scrollTo('autobiography')}
                className="inline-flex items-center gap-2 px-4 py-3.5 text-xs font-mono uppercase tracking-[0.14em] text-[#A2998C] hover:text-[#F2ECE1] transition-colors cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#C97B43]" />
                Read Memoir
                <ArrowDownRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right Real Prabhas Portrait + All-Time Record Poster Wall */}
          <div className="lg:col-span-5 space-y-4">
            {/* Real Portrait Feature Card */}
            <div className="relative rounded-lg overflow-hidden border border-[#C97B43]/40 bg-[#141210] flex items-center gap-4 p-3.5 backdrop-blur-md">
              <div className="w-20 h-24 sm:w-24 sm:h-28 rounded overflow-hidden border border-[#2C2621] shrink-0">
                <img
                  src="/images/real/prabhas-mami-festival.jpg"
                  alt="Prabhas real portrait at MAMI Film Festival"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="min-w-0">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C97B43]">
                  THE SOVEREIGN · REAL ARCHIVE
                </div>
                <div className="font-display text-lg sm:text-xl font-bold text-[#F2ECE1] mt-0.5">
                  Rebel Star Prabhas
                </div>
                <p className="text-xs text-[#A2998C] mt-1 leading-relaxed">
                  Only Indian actor with two ₹1,000+ Cr epics and five ₹100+ Cr global Day 1 openings.
                </p>
              </div>
            </div>

            {/* 6 Actual Movie Posters Crown Wall */}
            <div className="bg-[#141210]/85 border border-[#2C2621] rounded-lg p-3.5 backdrop-blur-md">
              <div className="flex items-center justify-between mb-2.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C97B43]">
                  CROWN JEWEL FILMOGRAPHY · REAL POSTERS
                </span>
                <span className="font-mono text-[10px] text-[#736B62]">CLICK TO INSPECT</span>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {HERO_CROWN_POSTERS.map((poster) => (
                  <button
                    key={poster.id}
                    onClick={() => onSelectFilmById(poster.id)}
                    className="group relative rounded overflow-hidden border border-[#2C2621] hover:border-[#C97B43] transition-all aspect-[2/3] bg-[#0B0A09] cursor-pointer text-left"
                  >
                    <img
                      src={poster.img}
                      alt={`${poster.title} official theatrical poster`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A09] via-[#0B0A09]/25 to-transparent" />
                    <div className="absolute bottom-1.5 left-1.5 right-1.5">
                      <span className="block font-mono text-[9px] text-[#C97B43] font-semibold leading-tight">
                        {poster.stat}
                      </span>
                      <span className="block text-[10px] font-semibold text-[#F2ECE1] truncate">
                        {poster.title}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Telemetry Bar */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 border border-[#2C2621] bg-[#141210]/90 backdrop-blur-md rounded-md divide-y lg:divide-y-0 lg:divide-x divide-[#2C2621]">
          <div className="p-4 sm:p-5">
            <div className="font-mono text-xl sm:text-2xl font-semibold text-[#F2ECE1] tabular-nums">
              ₹1,810 Cr
            </div>
            <div className="text-xs text-[#A2998C] mt-1 tracking-wide">
              Baahubali 2 · First ₹1,000+ Cr Indian Film
            </div>
          </div>
          <div className="p-4 sm:p-5 border-l border-[#2C2621] lg:border-l-0">
            <div className="font-mono text-xl sm:text-2xl font-semibold text-[#C97B43] tabular-nums">
              ₹1,100+ Cr
            </div>
            <div className="text-xs text-[#A2998C] mt-1 tracking-wide">
              Kalki 2898 AD · 2nd Global ₹1,000+ Cr Titan
            </div>
          </div>
          <div className="p-4 sm:p-5">
            <div className="font-mono text-xl sm:text-2xl font-semibold text-[#F2ECE1] tabular-nums">
              ₹705+ Cr
            </div>
            <div className="text-xs text-[#A2998C] mt-1 tracking-wide">
              Salaar Pt. 1 · Highest Indian "A"-Rated Opener
            </div>
          </div>
          <div className="p-4 sm:p-5 border-l border-[#2C2621] lg:border-l-0">
            <div className="font-mono text-xl sm:text-2xl font-semibold text-[#F2ECE1] tabular-nums">
              5 × ₹100 Cr+
            </div>
            <div className="text-xs text-[#A2998C] mt-1 tracking-wide">
              Worldwide Day 1 Openings (All-Time Record)
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
