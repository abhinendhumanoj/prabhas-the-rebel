import React, { useEffect } from 'react';
import { FilmEntry } from '../data/prabhasData';
import { X, Award, Calendar, UserCheck, Clapperboard, ChevronLeft, ChevronRight, Quote, Camera } from 'lucide-react';

interface FilmModalProps {
  film: FilmEntry | null;
  onClose: () => void;
  onStep: (direction: 'prev' | 'next') => void;
  hasPrev: boolean;
  hasNext: boolean;
}

export const FilmModal: React.FC<FilmModalProps> = ({
  film,
  onClose,
  onStep,
  hasPrev,
  hasNext,
}) => {
  useEffect(() => {
    if (!film) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && hasPrev) onStep('prev');
      if (e.key === 'ArrowRight' && hasNext) onStep('next');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [film, onClose, onStep, hasPrev, hasNext]);

  if (!film) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0B0A09]/88 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${film.title} Dossier`}
    >
      <div
        className="relative w-full max-w-3xl bg-[#141210] border border-[#2C2621] rounded-lg shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Seal Bar */}
        <div
          className={`px-6 py-4 border-b border-[#2C2621] flex items-center justify-between ${
            film.isSalaarTheme
              ? 'bg-gradient-to-r from-[#8E2920]/30 via-[#1C1916] to-[#141210]'
              : 'bg-[#1C1916]/60'
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs px-2 py-0.5 rounded bg-[#0B0A09] border border-[#C97B43]/40 text-[#C97B43]">
              FILM #{film.index}
            </span>
            <span className="font-mono text-xs text-[#A2998C] uppercase tracking-wider">
              {film.releaseDate} · {film.language}
            </span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close dossier"
            className="p-1.5 rounded border border-[#2C2621] bg-[#0B0A09] text-[#A2998C] hover:text-[#F2ECE1] hover:border-[#C97B43] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          {/* Header with Actual Poster */}
          <div className="flex flex-col sm:flex-row gap-6 items-start">
            <div className="w-36 sm:w-40 aspect-[2/3] rounded-md overflow-hidden border border-[#C97B43]/40 bg-[#0B0A09] shrink-0 mx-auto sm:mx-0">
              <img
                src={film.posterImage}
                alt={`${film.title} theatrical release poster`}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1 space-y-4 w-full">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#C97B43]">
                    {film.genre}
                  </span>
                  {film.isSalaarTheme && (
                    <span className="px-2 py-0.5 rounded bg-[#8E2920] text-[#F2ECE1] font-mono text-[10px] uppercase tracking-wider">
                      Salaar Universe
                    </span>
                  )}
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F2ECE1]">
                  {film.title}
                </h3>
              </div>

              {/* Core Specs Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 rounded bg-[#0B0A09] border border-[#2C2621] flex items-start gap-2.5">
                  <UserCheck className="w-4 h-4 text-[#C97B43] mt-0.5 shrink-0" />
                  <div>
                    <div className="font-mono text-[10px] uppercase text-[#736B62]">Character</div>
                    <div className="text-xs sm:text-sm font-semibold text-[#F2ECE1] mt-0.5">
                      {film.role}
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded bg-[#0B0A09] border border-[#2C2621] flex items-start gap-2.5">
                  <Clapperboard className="w-4 h-4 text-[#C97B43] mt-0.5 shrink-0" />
                  <div>
                    <div className="font-mono text-[10px] uppercase text-[#736B62]">Director</div>
                    <div className="text-xs sm:text-sm font-semibold text-[#F2ECE1] mt-0.5">
                      {film.director}
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded bg-[#0B0A09] border border-[#2C2621] flex items-start gap-2.5">
                  <Calendar className="w-4 h-4 text-[#C97B43] mt-0.5 shrink-0" />
                  <div>
                    <div className="font-mono text-[10px] uppercase text-[#736B62]">Verdict</div>
                    <div className="text-xs sm:text-sm font-semibold text-[#F2ECE1] mt-0.5">
                      {film.verdict}
                    </div>
                  </div>
                </div>

                {(film.boxOfficeWorld || film.openingDayWorld) && (
                  <div className="p-3 rounded bg-[#0B0A09] border border-[#C97B43]/35 flex items-start gap-2.5">
                    <Award className="w-4 h-4 text-[#C97B43] mt-0.5 shrink-0" />
                    <div>
                      <div className="font-mono text-[10px] uppercase text-[#C97B43]">
                        Box Office Footprint
                      </div>
                      <div className="text-xs sm:text-sm font-semibold text-[#F2ECE1] mt-0.5">
                        {film.boxOfficeWorld || film.openingDayWorld}
                      </div>
                      {film.openingDayWorld && film.boxOfficeWorld && (
                        <div className="font-mono text-[10px] text-[#A2998C] mt-0.5">
                          Day 1: {film.openingDayWorld}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Optional Real Behind-the-Scenes / Event Photo */}
          {film.realPhotoImage && (
            <div className="rounded-lg overflow-hidden border border-[#2C2621] bg-[#0B0A09]">
              <div className="px-4 py-2 border-b border-[#2C2621] flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#C97B43]">
                <Camera className="w-3.5 h-3.5" />
                REAL ARCHIVE PHOTOGRAPH FROM THIS ERA
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 items-center">
                <div className="sm:col-span-6 h-48 bg-[#0B0A09] overflow-hidden">
                  <img
                    src={film.realPhotoImage}
                    alt={film.realPhotoCaption || film.title}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="sm:col-span-6 p-4">
                  <p className="text-xs sm:text-sm text-[#D8D1C5] leading-relaxed">
                    {film.realPhotoCaption}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Synopsis */}
          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#736B62] mb-2">
              STORY SYNOPSIS
            </h4>
            <p className="text-sm sm:text-base text-[#D8D1C5] leading-relaxed">{film.synopsis}</p>
          </div>

          {/* Career Significance */}
          <div className="p-4 rounded bg-[#1C1916]/65 border border-[#2C2621]">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C97B43] mb-1.5">
              CAREER JOURNEY &amp; MILESTONE NOTE
            </h4>
            <p className="text-sm text-[#F2ECE1]/90 leading-relaxed">{film.journeyNote}</p>
          </div>

          {/* Iconic Line */}
          {film.signatureLine && (
            <div className="flex items-start gap-3 pl-4 border-l-2 border-[#C97B43]">
              <Quote className="w-4 h-4 text-[#C97B43] shrink-0 mt-1" />
              <p className="font-editorial italic text-base text-[#F2ECE1]">{film.signatureLine}</p>
            </div>
          )}

          {/* Awards */}
          {film.awards && film.awards.length > 0 && (
            <div>
              <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#736B62] mb-2">
                HONORS &amp; ACCOLADES
              </h4>
              <div className="flex flex-wrap gap-2">
                {film.awards.map((aw) => (
                  <span
                    key={aw}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#C97B43]/12 border border-[#C97B43]/35 text-xs text-[#F2ECE1]"
                  >
                    <Award className="w-3 h-3 text-[#C97B43]" />
                    {aw}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Pagination Controls */}
        <div className="px-6 py-3.5 border-t border-[#2C2621] bg-[#0B0A09] flex items-center justify-between">
          <button
            onClick={() => onStep('prev')}
            disabled={!hasPrev}
            className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#A2998C] hover:text-[#F2ECE1] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4 text-[#C97B43]" />
            Previous Film
          </button>
          <span className="font-mono text-[10px] text-[#736B62] hidden sm:inline">
            USE ← / → KEYS TO NAVIGATE
          </span>
          <button
            onClick={() => onStep('next')}
            disabled={!hasNext}
            className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#A2998C] hover:text-[#F2ECE1] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
          >
            Next Film
            <ChevronRight className="w-4 h-4 text-[#C97B43]" />
          </button>
        </div>
      </div>
    </div>
  );
};
