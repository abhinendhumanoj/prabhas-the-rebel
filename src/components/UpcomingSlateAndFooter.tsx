import React, { useState } from 'react';
import { FILMOGRAPHY, FilmEntry } from '../data/prabhasData';
import { Compass, ArrowUpRight, ArrowUp, Link2, Check } from 'lucide-react';
import { BASE_SLUG, navigateToTop, sectionHref } from '../utils/route';

interface UpcomingSlateAndFooterProps {
  onSelectFilm: (film: FilmEntry) => void;
}

const FOOTER_LINKS = [
  { label: 'Record Crowns', section: 'royal-crowns' },
  { label: 'Fan Kingdom', section: 'fan-kingdom' },
  { label: 'Autobiography', section: 'autobiography' },
  { label: 'Filmography', section: 'filmography' },
  { label: 'Box Office', section: 'records' },
  { label: 'Patents & Rights', section: 'rights' },
];

export const UpcomingSlateAndFooter: React.FC<UpcomingSlateAndFooterProps> = ({
  onSelectFilm,
}) => {
  const upcomingFilms = FILMOGRAPHY.filter((f) => f.era === 'upcoming');
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard unavailable — the URL stays visible for manual copy.
    }
  };

  return (
    <>
      {/* Upcoming Horizon */}
      <section className="py-20 bg-[#0B0A09] border-t border-[#2C2621]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#C97B43] mb-3">
                <Compass className="w-3.5 h-3.5" />
                THE NEXT FRONTIER · 2026 &amp; BEYOND
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-wide text-[#F2ECE1]">
                THE KING’S UPCOMING SLATE
              </h2>
            </div>
            <p className="text-sm text-[#A2998C] max-w-md">
              From pre-independence warfare and uncompromising cop drama to the inevitable sequels of
              <em> Salaar</em> and <em>Kalki 2898 AD</em>.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {upcomingFilms.map((film) => (
              <button
                key={film.id}
                onClick={() => onSelectFilm(film)}
                className={`text-left rounded-lg border overflow-hidden transition-all cursor-pointer group flex flex-col justify-between ${
                  film.isSalaarTheme
                    ? 'bg-gradient-to-b from-[#231412] to-[#141210] border-[#8E2920]/70 hover:border-[#C97B43]'
                    : 'bg-[#141210] border-[#2C2621] hover:border-[#C97B43]'
                }`}
              >
                <div>
                  <div className="relative h-56 w-full overflow-hidden bg-[#0B0A09] border-b border-[#2C2621]">
                    <img
                      src={film.posterImage}
                      alt={film.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#141210] via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-[#0B0A09]/85 border border-[#C97B43]/40 font-mono text-[10px] text-[#C97B43]">
                      {film.releaseDate}
                    </span>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-bold text-[#F2ECE1] group-hover:text-[#C97B43] transition-colors">
                        {film.title}
                      </h3>
                      <ArrowUpRight className="w-4 h-4 text-[#736B62] group-hover:text-[#C97B43] shrink-0" />
                    </div>
                    <div className="text-xs text-[#A2998C] mt-1">Dir. {film.director}</div>
                    <p className="text-xs text-[#A2998C] mt-3 leading-relaxed line-clamp-3">
                      {film.synopsis}
                    </p>
                  </div>
                </div>

                <div className="px-5 py-3 border-t border-[#2C2621] font-mono text-[10px] uppercase tracking-[0.16em] text-[#736B62]">
                  ROLE: <span className="text-[#F2ECE1]">{film.role}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Footer */}
      <footer className="bg-[#080707] border-t border-[#2C2621] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-2 max-w-md">
            <div className="font-display text-lg tracking-[0.2em] font-bold text-[#F2ECE1]">
              PRABHAS · THE REBEL
            </div>
            <p className="text-xs text-[#736B62] leading-relaxed">
              A tribute archive celebrating the autobiography, real photographs, all 31 films,
              broken box office records, and the eternal love from fans—forged in the chiaroscuro
              spirit of <em>Salaar</em>.
            </p>
            <p className="pt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#C97B43]">
              © 2026 Abhinendhu Manoj · All Rights Reserved
            </p>

            {/* Branded site link */}
            <div className="pt-2 flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] text-[#A2998C] break-all">
                /#/{BASE_SLUG}
              </span>
              <button
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-[#2C2621] hover:border-[#C97B43] bg-[#141210] font-mono text-[10px] uppercase tracking-wider text-[#F2ECE1] transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3 text-[#C97B43]" />
                    Link Copied
                  </>
                ) : (
                  <>
                    <Link2 className="w-3 h-3 text-[#C97B43]" />
                    Copy Site Link
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-mono uppercase tracking-wider text-[#A2998C]">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.section}
                href={sectionHref(link.section)}
                className="hover:text-[#C97B43] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={navigateToTop}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded border border-[#2C2621] bg-[#141210] text-[#F2ECE1] hover:border-[#C97B43] transition-colors cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5 text-[#C97B43]" />
              Top
            </button>
          </div>
        </div>
      </footer>
    </>
  );
};
