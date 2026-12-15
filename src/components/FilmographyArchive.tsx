import React, { useMemo, useState } from 'react';
import { EraId, FILMOGRAPHY, FilmEntry } from '../data/prabhasData';
import { Search, LayoutGrid, GitCommitHorizontal, Award, ArrowUpRight, Star, X } from 'lucide-react';

interface FilmographyArchiveProps {
  onSelectFilm: (film: FilmEntry) => void;
  searchInputRef: React.RefObject<HTMLInputElement | null>;
}

const ERA_TABS: { id: EraId; label: string; span: string }[] = [
  { id: 'all', label: 'All Films', span: '31' },
  { id: 'early', label: 'Rise of the Rebel', span: '2002–2008' },
  { id: 'darling', label: 'Darling & Mirchi', span: '2009–2014' },
  { id: 'pan-india', label: 'Pan-India King', span: '2015–2019' },
  { id: 'khansaar-epoch', label: 'Salaar, Kalki & Today', span: '2020–2026' },
  { id: 'upcoming', label: 'Upcoming Slate', span: 'Horizon' },
];

export const FilmographyArchive: React.FC<FilmographyArchiveProps> = ({
  onSelectFilm,
  searchInputRef,
}) => {
  const [selectedEra, setSelectedEra] = useState<EraId>('all');
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'timeline'>('grid');
  const [landmarksOnly, setLandmarksOnly] = useState(false);

  const filteredFilms = useMemo(() => {
    return FILMOGRAPHY.filter((film) => {
      if (selectedEra !== 'all' && film.era !== selectedEra) return false;
      if (landmarksOnly && !film.isLandmark) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        const hay = `${film.title} ${film.role} ${film.director} ${film.year} ${film.genre}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [selectedEra, query, landmarksOnly]);

  return (
    <section
      id="filmography"
      className="py-20 lg:py-28 bg-[#0B0A09] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C97B43] mb-3">
              COMPLETE FILM JOURNEY · ACTUAL MOVIE POSTERS &amp; DOSSIERS
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-wide text-[#F2ECE1]">
              ALL 31 FILMS: FROM EESWAR TO KALKI &amp; BEYOND
            </h2>
          </div>
          <p className="text-sm text-[#A2998C] max-w-md">
            Every theatrical release with its official poster, box office verdict, director, and role
            notes. Click any movie card to open its complete dossier and behind-the-scenes photos.
          </p>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="bg-[#141210] border border-[#2C2621] rounded-lg p-4 mb-8 space-y-4">
          {/* Era Tabs */}
          <div className="flex flex-wrap gap-2">
            {ERA_TABS.map((tab) => {
              const active = selectedEra === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setSelectedEra(tab.id)}
                  className={`px-3.5 py-2 rounded text-xs font-medium transition-all cursor-pointer flex items-center gap-2 ${
                    active
                      ? 'bg-[#C97B43] text-[#0B0A09] font-semibold'
                      : 'bg-[#0B0A09] text-[#A2998C] border border-[#2C2621] hover:text-[#F2ECE1] hover:border-[#C97B43]/50'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`font-mono text-[10px] px-1.5 py-0.5 rounded ${
                      active ? 'bg-[#0B0A09]/20 text-[#0B0A09]' : 'bg-[#1C1916] text-[#736B62]'
                    }`}
                  >
                    {tab.span}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search + Controls Row */}
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between pt-2 border-t border-[#2C2621]">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#736B62] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search any movie, character (Baahubali, Deva, Karna), or director..."
                className="w-full pl-10 pr-9 py-2.5 rounded bg-[#0B0A09] border border-[#2C2621] focus:border-[#C97B43] focus:outline-none text-sm text-[#F2ECE1] placeholder:text-[#736B62]"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#736B62] hover:text-[#F2ECE1] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Landmarks toggle */}
              <button
                onClick={() => setLandmarksOnly(!landmarksOnly)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded text-xs font-mono uppercase tracking-wider border transition-colors cursor-pointer ${
                  landmarksOnly
                    ? 'bg-[#C97B43]/18 border-[#C97B43] text-[#C97B43]'
                    : 'bg-[#0B0A09] border-[#2C2621] text-[#A2998C] hover:text-[#F2ECE1]'
                }`}
              >
                <Star className={`w-3.5 h-3.5 ${landmarksOnly ? 'fill-[#C97B43]' : ''}`} />
                Record &amp; Landmark Films
              </button>

              {/* View Mode Switcher */}
              <div className="inline-flex rounded bg-[#0B0A09] border border-[#2C2621] p-0.5">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono uppercase cursor-pointer transition-colors ${
                    viewMode === 'grid'
                      ? 'bg-[#1C1916] text-[#F2ECE1]'
                      : 'text-[#736B62] hover:text-[#A2998C]'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  Poster Grid
                </button>
                <button
                  onClick={() => setViewMode('timeline')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono uppercase cursor-pointer transition-colors ${
                    viewMode === 'timeline'
                      ? 'bg-[#1C1916] text-[#F2ECE1]'
                      : 'text-[#736B62] hover:text-[#A2998C]'
                  }`}
                >
                  <GitCommitHorizontal className="w-3.5 h-3.5" />
                  Timeline
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-6 text-xs font-mono text-[#736B62]">
          <span>
            SHOWING <strong className="text-[#F2ECE1]">{filteredFilms.length}</strong> OF{' '}
            {FILMOGRAPHY.length} ARCHIVED TITLES
          </span>
          {(selectedEra !== 'all' || query || landmarksOnly) && (
            <button
              onClick={() => {
                setSelectedEra('all');
                setQuery('');
                setLandmarksOnly(false);
              }}
              className="text-[#C97B43] hover:underline cursor-pointer"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* Empty State */}
        {filteredFilms.length === 0 ? (
          <div className="py-16 text-center bg-[#141210] border border-[#2C2621] rounded-lg">
            <p className="font-display text-xl text-[#F2ECE1] mb-2">
              No films match that search in the Archive
            </p>
            <p className="text-sm text-[#A2998C] mb-5">
              Try searching for &ldquo;Baahubali&rdquo;, &ldquo;Kalki&rdquo;, &ldquo;Salaar&rdquo;,
              &ldquo;Mirchi&rdquo;, or reset filters.
            </p>
            <button
              onClick={() => {
                setSelectedEra('all');
                setQuery('');
                setLandmarksOnly(false);
              }}
              className="px-4 py-2 rounded bg-[#C97B43] text-[#0B0A09] text-xs font-mono font-semibold uppercase tracking-wider cursor-pointer"
            >
              Show All 31 Films
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          /* DOSSIER POSTER CARDS GRID */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredFilms.map((film) => (
              <article
                key={film.id}
                onClick={() => onSelectFilm(film)}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectFilm(film);
                  }
                }}
                className={`group rounded-lg border overflow-hidden flex flex-col justify-between transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#C97B43] ${
                  film.isSalaarTheme
                    ? 'bg-gradient-to-br from-[#231412] via-[#171311] to-[#11100E] border-[#8E2920]/70 hover:border-[#C97B43]'
                    : film.isLandmark
                    ? 'bg-[#141210] border-[#C97B43]/40 hover:border-[#C97B43]'
                    : 'bg-[#141210] border-[#2C2621] hover:border-[#C97B43]/60 hover:bg-[#191614]'
                }`}
              >
                {/* Top Split Row: Real Poster + Details */}
                <div className="p-4 sm:p-5 flex gap-4 items-start">
                  {/* Real Movie Poster Frame */}
                  <div className="w-24 sm:w-28 aspect-[2/3] rounded overflow-hidden border border-[#2C2621] bg-[#0B0A09] shrink-0 relative">
                    <img
                      src={film.posterImage}
                      alt={`${film.title} theatrical poster`}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-1.5 left-1.5 font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#0B0A09]/85 border border-[#C97B43]/40 text-[#C97B43]">
                      #{film.index}
                    </span>
                  </div>

                  {/* Right Details */}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5 mb-2">
                      <span className="font-mono text-xs text-[#A2998C]">{film.year}</span>
                      {film.isSalaarTheme ? (
                        <span className="font-mono text-[9px] px-1.5 py-0.5 rounded bg-[#8E2920] text-[#F2ECE1] uppercase tracking-wider">
                          Salaar
                        </span>
                      ) : film.isLandmark ? (
                        <span className="inline-flex items-center gap-1 font-mono text-[9px] px-1.5 py-0.5 rounded bg-[#C97B43]/15 border border-[#C97B43]/35 text-[#C97B43] uppercase tracking-wider">
                          <Award className="w-2.5 h-2.5" />
                          Record
                        </span>
                      ) : null}
                    </div>

                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#F2ECE1] group-hover:text-[#C97B43] transition-colors leading-snug">
                      {film.title}
                    </h3>
                    <div className="text-xs text-[#A2998C] mt-1 truncate">
                      Dir. <span className="text-[#F2ECE1]/90">{film.director}</span>
                    </div>
                    <div className="text-xs text-[#C97B43]/90 mt-1 truncate">
                      Role: <span className="text-[#F2ECE1] font-medium">{film.role}</span>
                    </div>

                    <p className="text-xs text-[#A2998C] leading-relaxed line-clamp-3 mt-2.5">
                      {film.journeyNote}
                    </p>
                  </div>
                </div>

                {/* Bottom Verdict / CTA */}
                <div className="px-4 sm:px-5 py-3 border-t border-[#2C2621] bg-[#0B0A09]/40 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <span className="block font-mono text-[11px] font-medium text-[#C97B43] truncate">
                      {film.boxOfficeWorld || film.verdict}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[#A2998C] group-hover:text-[#F2ECE1] shrink-0">
                    Dossier
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#C97B43] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          /* CHRONOLOGICAL TIMELINE VIEW WITH REAL POSTER THUMBNAILS */
          <div className="relative pl-6 sm:pl-10 border-l border-[#2C2621] space-y-5 ml-2 sm:ml-4">
            {filteredFilms.map((film) => (
              <div
                key={film.id}
                onClick={() => onSelectFilm(film)}
                className="relative group cursor-pointer"
              >
                {/* Timeline Diamond Marker */}
                <span
                  className={`absolute -left-[29px] sm:-left-[45px] top-8 w-2.5 h-2.5 rotate-45 border transition-colors ${
                    film.isSalaarTheme
                      ? 'bg-[#8E2920] border-[#C97B43]'
                      : film.isLandmark
                      ? 'bg-[#C97B43] border-[#F2ECE1]'
                      : 'bg-[#141210] border-[#736B62] group-hover:border-[#C97B43]'
                  }`}
                />

                <div
                  className={`rounded-lg border p-4 sm:p-5 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                    film.isSalaarTheme
                      ? 'bg-gradient-to-r from-[#221311] to-[#141210] border-[#8E2920]/70 hover:border-[#C97B43]'
                      : 'bg-[#141210] border-[#2C2621] hover:border-[#C97B43]/70'
                  }`}
                >
                  <div className="flex items-start gap-4 max-w-2xl">
                    <img
                      src={film.posterImage}
                      alt={film.title}
                      loading="lazy"
                      className="w-16 h-24 object-cover rounded border border-[#2C2621] shrink-0"
                    />
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-xs font-semibold text-[#C97B43]">
                          {film.releaseDate}
                        </span>
                        <span className="text-[#2C2621]">•</span>
                        <span className="font-mono text-[11px] text-[#736B62]">
                          #{film.index} · {film.director}
                        </span>
                      </div>

                      <h3 className="font-display text-xl font-bold text-[#F2ECE1] group-hover:text-[#C97B43] transition-colors">
                        {film.title}{' '}
                        <span className="font-sans text-sm font-normal text-[#A2998C]">
                          as {film.role}
                        </span>
                      </h3>
                      <p className="text-xs sm:text-sm text-[#A2998C] leading-relaxed">
                        {film.journeyNote}
                      </p>
                    </div>
                  </div>

                  <div className="flex sm:flex-col md:items-end justify-between gap-2 shrink-0 border-t md:border-t-0 pt-3 md:pt-0 border-[#2C2621]">
                    <span className="font-mono text-xs font-semibold text-[#F2ECE1]">
                      {film.boxOfficeWorld || film.verdict}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#C97B43]">
                      Inspect Dossier
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
