import React, { useState } from 'react';
import { FAN_LOVE_PILLARS, REAL_PHOTO_GALLERY, RealPhotoMoment } from '../data/prabhasData';
import { Heart, Camera, Crown, X, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

export const KingAndFanEmpire: React.FC = () => {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const activePhoto: RealPhotoMoment | null =
    selectedPhotoIndex !== null ? REAL_PHOTO_GALLERY[selectedPhotoIndex] : null;

  return (
    <section
      id="fan-kingdom"
      className="py-20 lg:py-28 bg-[#0B0A09] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#C97B43] mb-3">
              <Heart className="w-3.5 h-3.5 fill-[#C97B43]" />
              THE ETERNAL DEVOTION · CROWNED BY THE PEOPLE
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-wide text-[#F2ECE1] leading-tight">
              A KING WITHOUT A THRONE OF STONE—RULED BY LOVE
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#A2998C] max-w-md leading-relaxed">
            Box office numbers fade with decades, yet the devotion of Prabhas’s “Darlings”—from
            coastal Andhra villages to Tokyo theaters—turns every movie release into an unforgettable festival.
          </p>
        </div>

        {/* Hero Visual Banner: Fan Kingdom */}
        <div className="relative rounded-xl overflow-hidden border border-[#2C2621] bg-[#141210] mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Atmospheric Fan Festival Image */}
            <div className="lg:col-span-7 relative min-h-[300px] sm:min-h-[380px]">
              <img
                src="/images/fan-kingdom.jpg"
                alt="Thousands of ecstatic cinema fans celebrating with saffron flares outside a monumental theater"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A09] via-[#0B0A09]/25 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#141210]" />
              <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1.5 rounded bg-[#0B0A09]/85 border border-[#C97B43]/40 font-mono text-[10px] uppercase tracking-[0.18em] text-[#C97B43]">
                <Crown className="w-3 h-3" />
                REBEL STAR EMPIRE · GLOBAL FANDOM
              </div>
              <div className="absolute bottom-4 left-4 right-4 lg:hidden">
                <p className="font-editorial italic text-lg text-[#F2ECE1]">
                  “I don’t have fans. I have family waiting outside theaters at 4 AM.”
                </p>
              </div>
            </div>

            {/* 3 Pillars of Eternal Fan Love */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-[#141210]">
              <div className="space-y-5">
                <div className="hidden lg:block pb-4 border-b border-[#2C2621]">
                  <p className="font-editorial italic text-xl text-[#F2ECE1] leading-snug">
                    “My Darlings stand behind me in sunshine and storm. Whatever crown I wear on
                    screen belongs purely to their love.”
                  </p>
                </div>

                {FAN_LOVE_PILLARS.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="p-4 rounded-lg bg-[#0B0A09]/70 border border-[#2C2621] hover:border-[#C97B43]/50 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <h3 className="font-display text-sm sm:text-base font-bold text-[#F2ECE1]">
                        {pillar.title}
                      </h3>
                      <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-[#C97B43]/15 text-[#C97B43] shrink-0">
                        {pillar.metric}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#A2998C] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Real Photograph Gallery: Journey of a King */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#C97B43]">
                <Camera className="w-3.5 h-3.5" />
                REAL PHOTOGRAPH CHRONICLE · 2009 — 2023
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F2ECE1] mt-1">
                THROUGH THE LENS: REAL MOMENTS OF HIS JOURNEY
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#736B62]">
              <Sparkles className="w-3.5 h-3.5 text-[#C97B43]" />
              CLICK ANY PHOTO TO ENLARGE
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {REAL_PHOTO_GALLERY.map((photo, idx) => (
              <button
                key={photo.id}
                onClick={() => setSelectedPhotoIndex(idx)}
                className="group text-left rounded-lg overflow-hidden border border-[#2C2621] hover:border-[#C97B43] bg-[#141210] transition-all cursor-pointer flex flex-col"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B0A09]">
                  <img
                    src={photo.image}
                    alt={`${photo.title} (${photo.year})`}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A09] via-transparent to-transparent opacity-80" />
                  <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-[#0B0A09]/85 border border-[#C97B43]/40 font-mono text-[10px] text-[#C97B43]">
                    {photo.year} · {photo.eraTag}
                  </div>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-display text-base font-bold text-[#F2ECE1] group-hover:text-[#C97B43] transition-colors">
                      {photo.title}
                    </h4>
                    <p className="text-xs text-[#A2998C] mt-1.5 leading-relaxed line-clamp-2">
                      {photo.caption}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Photo Lightbox Modal */}
      {activePhoto && selectedPhotoIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B0A09]/92 backdrop-blur-md"
          onClick={() => setSelectedPhotoIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#141210] border border-[#2C2621] rounded-lg overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-[#2C2621] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs px-2 py-0.5 rounded bg-[#0B0A09] border border-[#C97B43]/40 text-[#C97B43]">
                  {activePhoto.year}
                </span>
                <span className="font-display text-base font-bold text-[#F2ECE1]">
                  {activePhoto.title}
                </span>
              </div>
              <button
                onClick={() => setSelectedPhotoIndex(null)}
                aria-label="Close photo"
                className="p-1.5 rounded border border-[#2C2621] bg-[#0B0A09] text-[#A2998C] hover:text-[#F2ECE1] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-[#0B0A09] flex items-center justify-center max-h-[68vh] overflow-hidden">
              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                className="max-h-[68vh] w-auto object-contain"
              />
            </div>

            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#2C2621]">
              <p className="text-sm text-[#D8D1C5]">{activePhoto.caption}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() =>
                    setSelectedPhotoIndex((prev) =>
                      prev !== null && prev > 0 ? prev - 1 : REAL_PHOTO_GALLERY.length - 1
                    )
                  }
                  className="p-2 rounded border border-[#2C2621] bg-[#0B0A09] hover:border-[#C97B43] text-[#F2ECE1] cursor-pointer"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="w-4 h-4 text-[#C97B43]" />
                </button>
                <button
                  onClick={() =>
                    setSelectedPhotoIndex((prev) =>
                      prev !== null && prev < REAL_PHOTO_GALLERY.length - 1 ? prev + 1 : 0
                    )
                  }
                  className="p-2 rounded border border-[#2C2621] bg-[#0B0A09] hover:border-[#C97B43] text-[#F2ECE1] cursor-pointer"
                  aria-label="Next photo"
                >
                  <ChevronRight className="w-4 h-4 text-[#C97B43]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
