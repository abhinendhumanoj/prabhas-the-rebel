import React, { useState } from 'react';
import { AUTOBIOGRAPHY_CHAPTERS, PERSONAL_DOSSIER } from '../data/prabhasData';
import { BookOpen, MapPin, ChevronLeft, ChevronRight, Layers, Sparkles, Camera } from 'lucide-react';

export const AutobiographySection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [readAllMode, setReadAllMode] = useState(false);

  const activeChapter = AUTOBIOGRAPHY_CHAPTERS[activeIndex];

  return (
    <section
      id="autobiography"
      className="py-20 lg:py-28 bg-[#0E0D0C] border-t border-b border-[#2C2621] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-8 border-b border-[#2C2621]">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#C97B43] mb-3">
              <BookOpen className="w-3.5 h-3.5" />
              FIRST-PERSON AUTOBIOGRAPHY · 1979 TO PRESENT
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-wide text-[#F2ECE1]">
              IN MY OWN WORDS: JOURNEY OF A KING
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setReadAllMode(!readAllMode)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded text-xs font-mono uppercase tracking-[0.14em] border transition-all cursor-pointer ${
                readAllMode
                  ? 'bg-[#C97B43] text-[#0B0A09] border-[#C97B43] font-semibold'
                  : 'bg-[#141210] text-[#F2ECE1] border-[#2C2621] hover:border-[#C97B43]/60'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              {readAllMode ? 'Chapter Focus View' : 'Read Full Memoir Uncut'}
            </button>
          </div>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Navigator + Real Era Photo + Personal Ledger */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            {/* Authentic Era Photograph / Poster */}
            <div className="relative rounded-lg overflow-hidden border border-[#2C2621] bg-[#141210]">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#0B0A09]">
                <img
                  src={activeChapter.chapterImage}
                  alt={activeChapter.chapterImageCaption}
                  className="w-full h-full object-cover object-top transition-opacity duration-500"
                />
              </div>
              <div className="p-4 border-t border-[#2C2621] bg-[#141210]">
                <div className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] text-[#C97B43] uppercase">
                  <Camera className="w-3 h-3" />
                  {activeChapter.numeral} · {activeChapter.span}
                </div>
                <div className="font-display text-sm font-semibold text-[#F2ECE1] mt-1">
                  {activeChapter.milestoneTag}
                </div>
                <p className="text-xs text-[#A2998C] mt-1 leading-relaxed">
                  {activeChapter.chapterImageCaption}
                </p>
              </div>
            </div>

            {/* Chapter Selector List */}
            {!readAllMode && (
              <div className="bg-[#141210] border border-[#2C2621] rounded-lg p-2 space-y-1">
                {AUTOBIOGRAPHY_CHAPTERS.map((chap, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={chap.id}
                      onClick={() => setActiveIndex(idx)}
                      className={`w-full text-left px-3.5 py-3 rounded transition-all cursor-pointer flex items-center justify-between gap-3 ${
                        isActive
                          ? 'bg-[#1C1916] border border-[#C97B43]/45 text-[#F2ECE1]'
                          : 'text-[#A2998C] hover:text-[#F2ECE1] hover:bg-[#1C1916]/50 border border-transparent'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] tracking-[0.16em] text-[#C97B43]">
                          {chap.numeral} · {chap.span}
                        </div>
                        <div className="text-sm font-medium truncate mt-0.5">{chap.title}</div>
                      </div>
                      <span
                        className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                          isActive ? 'bg-[#C97B43]' : 'bg-[#2C2621]'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            )}

            {/* Biographical Fact Ledger */}
            <div className="bg-[#141210] border border-[#2C2621] rounded-lg p-5 space-y-3.5">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#C97B43] border-b border-[#2C2621] pb-2.5">
                <Sparkles className="w-3.5 h-3.5" />
                BIOGRAPHICAL LEDGER
              </div>
              <div className="space-y-2.5 text-xs">
                <div>
                  <span className="font-mono uppercase text-[#736B62] block">Full Name</span>
                  <span className="text-[#F2ECE1] font-medium">{PERSONAL_DOSSIER.fullName}</span>
                </div>
                <div>
                  <span className="font-mono uppercase text-[#736B62] block">Born</span>
                  <span className="text-[#F2ECE1]">{PERSONAL_DOSSIER.born}</span>
                </div>
                <div>
                  <span className="font-mono uppercase text-[#736B62] block">Ancestral Roots</span>
                  <span className="text-[#A2998C]">{PERSONAL_DOSSIER.roots}</span>
                </div>
                <div>
                  <span className="font-mono uppercase text-[#736B62] block">Education &amp; Training</span>
                  <span className="text-[#A2998C]">{PERSONAL_DOSSIER.education}</span>
                </div>
                <div>
                  <span className="font-mono uppercase text-[#736B62] block">Lineage</span>
                  <span className="text-[#A2998C]">{PERSONAL_DOSSIER.lineage}</span>
                </div>
                <div>
                  <span className="font-mono uppercase text-[#736B62] block">Philanthropy &amp; Integrity</span>
                  <span className="text-[#A2998C]">{PERSONAL_DOSSIER.philanthropy}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Memoir Essay Content */}
          <div className="lg:col-span-8">
            {!readAllMode ? (
              <article className="bg-[#141210] border border-[#2C2621] rounded-lg p-6 sm:p-10">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-5 border-b border-[#2C2621]">
                  <div className="flex items-center gap-3">
                    <span className="px-2.5 py-1 rounded bg-[#C97B43]/15 border border-[#C97B43]/35 font-mono text-xs text-[#C97B43]">
                      {activeChapter.numeral}
                    </span>
                    <span className="font-mono text-xs text-[#A2998C]">{activeChapter.span}</span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#736B62]">
                    <MapPin className="w-3.5 h-3.5 text-[#C97B43]" />
                    {activeChapter.location}
                  </div>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#F2ECE1] leading-snug mb-3">
                  {activeChapter.title}
                </h3>
                <p className="font-editorial italic text-base sm:text-lg text-[#C97B43]/90 mb-8">
                  {activeChapter.subtitle}
                </p>

                {/* Highlight Quote */}
                <blockquote className="my-8 pl-5 border-l-2 border-[#C97B43] bg-[#0B0A09]/50 py-4 pr-4 rounded-r">
                  <p className="font-editorial italic text-lg sm:text-xl text-[#F2ECE1] leading-relaxed">
                    {activeChapter.quote}
                  </p>
                </blockquote>

                {/* Narrative Paragraphs */}
                <div className="space-y-6 text-[#D8D1C5] text-base sm:text-[17px] leading-[1.78]">
                  {activeChapter.paragraphs.map((para, i) => (
                    <p
                      key={i}
                      className={
                        i === 0
                          ? 'first-letter:font-display first-letter:text-5xl first-letter:font-bold first-letter:text-[#C97B43] first-letter:float-left first-letter:mr-3 first-letter:leading-[0.88]'
                          : ''
                      }
                    >
                      {para}
                    </p>
                  ))}
                </div>

                {/* Chapter Footer Pagination */}
                <div className="mt-10 pt-6 border-t border-[#2C2621] flex items-center justify-between gap-4">
                  <button
                    onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
                    disabled={activeIndex === 0}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded border border-[#2C2621] bg-[#0B0A09] text-xs font-mono uppercase tracking-wider text-[#F2ECE1] disabled:opacity-35 hover:border-[#C97B43] transition-colors cursor-pointer disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="w-4 h-4 text-[#C97B43]" />
                    Previous Chapter
                  </button>

                  <span className="font-mono text-xs text-[#736B62]">
                    {activeIndex + 1} / {AUTOBIOGRAPHY_CHAPTERS.length}
                  </span>

                  <button
                    onClick={() =>
                      setActiveIndex((prev) =>
                        Math.min(AUTOBIOGRAPHY_CHAPTERS.length - 1, prev + 1)
                      )
                    }
                    disabled={activeIndex === AUTOBIOGRAPHY_CHAPTERS.length - 1}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded border border-[#2C2621] bg-[#0B0A09] text-xs font-mono uppercase tracking-wider text-[#F2ECE1] disabled:opacity-35 hover:border-[#C97B43] transition-colors cursor-pointer disabled:cursor-not-allowed"
                  >
                    Next Chapter
                    <ChevronRight className="w-4 h-4 text-[#C97B43]" />
                  </button>
                </div>
              </article>
            ) : (
              /* Full Uncut Continuous Memoir Mode */
              <div className="space-y-8">
                {AUTOBIOGRAPHY_CHAPTERS.map((chap) => (
                  <article
                    key={chap.id}
                    className="bg-[#141210] border border-[#2C2621] rounded-lg p-6 sm:p-9"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-4 border-b border-[#2C2621]">
                      <div className="flex items-center gap-3">
                        <span className="px-2.5 py-1 rounded bg-[#C97B43]/15 border border-[#C97B43]/35 font-mono text-xs text-[#C97B43]">
                          {chap.numeral}
                        </span>
                        <span className="font-mono text-xs text-[#A2998C]">{chap.span}</span>
                      </div>
                      <span className="font-mono text-xs text-[#736B62] flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#C97B43]" />
                        {chap.location}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start mb-5">
                      <div className="md:col-span-4 rounded overflow-hidden border border-[#2C2621] bg-[#0B0A09]">
                        <img
                          src={chap.chapterImage}
                          alt={chap.chapterImageCaption}
                          className="w-full aspect-[4/3] object-cover object-top"
                        />
                      </div>
                      <div className="md:col-span-8">
                        <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F2ECE1] mb-2">
                          {chap.title}
                        </h3>
                        <p className="font-editorial italic text-base text-[#C97B43]/90">
                          {chap.subtitle}
                        </p>
                        <blockquote className="mt-4 pl-4 border-l-2 border-[#C97B43] bg-[#0B0A09]/40 py-2.5 pr-3 rounded-r">
                          <p className="font-editorial italic text-sm sm:text-base text-[#F2ECE1]">
                            {chap.quote}
                          </p>
                        </blockquote>
                      </div>
                    </div>

                    <div className="space-y-4 text-[#D8D1C5] text-base leading-[1.75]">
                      {chap.paragraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
