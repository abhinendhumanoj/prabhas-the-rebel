import React, { useState } from 'react';
import { ROYAL_BLOCKBUSTERS } from '../data/prabhasData';
import { Crown, Flame, ArrowUpRight, Quote, Camera } from 'lucide-react';

interface RoyalRecordShowcaseProps {
  onSelectFilmById: (id: string) => void;
}

export const RoyalRecordShowcase: React.FC<RoyalRecordShowcaseProps> = ({
  onSelectFilmById,
}) => {
  const [activeId, setActiveId] = useState(ROYAL_BLOCKBUSTERS[0].id);
  const current =
    ROYAL_BLOCKBUSTERS.find((item) => item.id === activeId) || ROYAL_BLOCKBUSTERS[0];

  return (
    <section
      id="royal-crowns"
      className="relative py-20 lg:py-28 bg-[#0E0D0C] border-t border-b border-[#2C2621] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#C97B43] mb-3">
              <Crown className="w-3.5 h-3.5" />
              SOVEREIGN RECORD ARCHIVE · ALL HIGHEST-GROSSING TITLES
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-wide text-[#F2ECE1]">
              SIX CROWNS THAT REWROTE CINEMA HISTORY
            </h2>
          </div>
          <p className="text-sm text-[#A2998C] max-w-md leading-relaxed">
            From Mahishmati’s ₹1,810 Crore throne and Kashi’s futuristic sci-fi epic to Khansaar’s
            ceasefire and coastal Andhra’s classic blockbusters—select each crown below.
          </p>
        </div>

        {/* 6 Film Crown Switcher Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
          {ROYAL_BLOCKBUSTERS.map((item) => {
            const isActive = item.id === activeId;
            return (
              <button
                key={item.id}
                onClick={() => setActiveId(item.id)}
                className={`group rounded-lg p-2.5 border text-left transition-all cursor-pointer flex items-center gap-3 ${
                  isActive
                    ? 'bg-[#1C1916] border-[#C97B43] shadow-[0_0_20px_rgba(201,123,67,0.16)]'
                    : 'bg-[#141210] border-[#2C2621] hover:border-[#C97B43]/50'
                }`}
              >
                <img
                  src={item.posterImage}
                  alt={item.title}
                  className="w-10 h-14 object-cover rounded border border-[#2C2621] shrink-0"
                />
                <div className="min-w-0">
                  <div className="font-mono text-[10px] text-[#C97B43] font-semibold truncate">
                    {item.worldwideGross}
                  </div>
                  <div className="text-xs font-bold text-[#F2ECE1] truncate mt-0.5">
                    {item.title}
                  </div>
                  <div className="font-mono text-[10px] text-[#736B62]">{item.year}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Main Split Feature */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Visual Plate: Real Poster + Real Prabhas Photo from that Era */}
          <div className="lg:col-span-6 bg-[#141210] border border-[#2C2621] rounded-lg p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="grid grid-cols-12 gap-4 items-stretch">
              {/* Actual Theatrical Poster */}
              <div className="col-span-5 relative rounded overflow-hidden border border-[#C97B43]/40 bg-[#0B0A09] aspect-[2/3]">
                <img
                  src={current.posterImage}
                  alt={`${current.title} official poster`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-[#0B0A09]/85 border border-[#C97B43]/40 font-mono text-[9px] text-[#C97B43] uppercase">
                  OFFICIAL POSTER
                </div>
              </div>

              {/* Real Prabhas Photograph from Era */}
              <div className="col-span-7 relative rounded overflow-hidden border border-[#2C2621] bg-[#0B0A09] flex flex-col">
                <div className="relative flex-1 min-h-[210px]">
                  <img
                    src={current.realPhotoImage}
                    alt={current.realPhotoCaption}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A09] via-transparent to-transparent" />
                  <div className="absolute top-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#8E2920]/90 font-mono text-[9px] text-[#F2ECE1] uppercase">
                    <Camera className="w-2.5 h-2.5" />
                    REAL ARCHIVE PHOTO
                  </div>
                </div>
                <div className="p-3 bg-[#0B0A09] border-t border-[#2C2621]">
                  <p className="text-[11px] text-[#A2998C] leading-snug">
                    {current.realPhotoCaption}
                  </p>
                </div>
              </div>
            </div>

            {/* Quote + Action Footer */}
            <div className="pt-4 border-t border-[#2C2621] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-2.5">
                <Quote className="w-4 h-4 text-[#C97B43] shrink-0 mt-1" />
                <p className="font-editorial italic text-sm sm:text-base text-[#F2ECE1]">
                  {current.quote}
                </p>
              </div>
              <button
                onClick={() => onSelectFilmById(current.filmId)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded bg-[#C97B43] hover:bg-[#E2945B] text-[#0B0A09] text-xs font-mono font-semibold uppercase tracking-wider transition-colors cursor-pointer shrink-0 self-start sm:self-auto"
              >
                Full Film Dossier
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right Record Analysis & Milestones */}
          <div className="lg:col-span-6 flex flex-col justify-between bg-[#141210] border border-[#2C2621] rounded-lg p-6 sm:p-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-[#C97B43]">
                <Flame className="w-3.5 h-3.5" />
                {current.badge}
              </div>

              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F2ECE1] leading-tight">
                  {current.title}
                </h3>
                <div className="text-xs font-mono text-[#736B62] mt-1">
                  PORTRAYING: <span className="text-[#F2ECE1]">{current.role}</span> · DIR.{' '}
                  <span className="text-[#F2ECE1]">{current.director}</span>
                </div>
              </div>

              <p className="font-editorial italic text-base sm:text-lg text-[#C97B43]/90">
                {current.headline}
              </p>
              <p className="text-sm sm:text-base text-[#A2998C] leading-relaxed">
                {current.description}
              </p>
            </div>

            {/* Records Grid */}
            <div className="grid grid-cols-2 gap-3 mt-8 pt-6 border-t border-[#2C2621]">
              {current.recordsBroken.map((rec) => (
                <div
                  key={rec.label}
                  className="p-3.5 rounded bg-[#0B0A09]/80 border border-[#2C2621]"
                >
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#736B62]">
                    {rec.label}
                  </div>
                  <div className="text-sm sm:text-base font-semibold text-[#F2ECE1] mt-1">
                    {rec.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
