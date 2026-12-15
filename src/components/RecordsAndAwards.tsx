import React, { useState } from 'react';
import {
  BOX_OFFICE_CHART_DATA,
  RECORDS_LIST,
  AWARDS_LEDGER,
} from '../data/prabhasData';
import { Trophy, Award, TrendingUp, Flame } from 'lucide-react';

export const RecordsAndAwards: React.FC = () => {
  const [metricMode, setMetricMode] = useState<'lifetime' | 'opening'>('lifetime');
  const [selectedBarIndex, setSelectedBarIndex] = useState(0); // Spotlight on Baahubali 2 (₹1,810 Cr)

  const maxVal =
    metricMode === 'lifetime'
      ? Math.max(...BOX_OFFICE_CHART_DATA.map((d) => d.lifetimeWorldCr))
      : Math.max(...BOX_OFFICE_CHART_DATA.map((d) => d.openingDayCr));

  const activeMetric = BOX_OFFICE_CHART_DATA[selectedBarIndex] || BOX_OFFICE_CHART_DATA[0];

  return (
    <section
      id="records"
      className="py-20 lg:py-28 bg-[#0E0D0C] border-t border-[#2C2621] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Banner with Real Wax Statue & Record Seal */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16 pb-12 border-b border-[#2C2621]">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#C97B43]">
              <Trophy className="w-3.5 h-3.5" />
              RECORDS &amp; ACCOLADES · THE GOLD STANDARD
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-wide text-[#F2ECE1] leading-tight">
              REWRITING INDIAN BOX OFFICE HISTORY
            </h2>
            <p className="text-sm sm:text-base text-[#A2998C] leading-relaxed max-w-2xl">
              From breaking the ₹1,000 Crore barrier for Indian cinema with <em>Baahubali 2</em> to
              soaring past ₹1,100 Crore with <em>Kalki 2898 AD</em> and setting the Adult-rated
              opening day record with <em>Salaar</em>—Prabhas stands alone with five ₹100 Crore+
              worldwide opening days.
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            <div className="relative rounded-lg overflow-hidden border border-[#2C2621] aspect-[4/5] bg-[#141210]">
              <img
                src="/images/real/prabhas-madame-tussauds.jpg"
                alt="Prabhas wax statue as Amarendra Baahubali at Madame Tussauds Bangkok"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A09] via-transparent to-transparent" />
              <div className="absolute bottom-2.5 left-2.5 right-2.5">
                <span className="font-mono text-[9px] tracking-[0.14em] text-[#C97B43] uppercase block">
                  MADAME TUSSAUDS (2017)
                </span>
                <span className="text-[11px] font-semibold text-[#F2ECE1]">
                  1st South Indian Actor
                </span>
              </div>
            </div>

            <div className="relative rounded-lg overflow-hidden border border-[#2C2621] aspect-[4/5] bg-[#141210]">
              <img
                src="/images/real/prabhas-pm-meet.jpg"
                alt="Prabhas calling on Prime Minister Narendra Modi in New Delhi after Baahubali"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A09] via-transparent to-transparent" />
              <div className="absolute bottom-2.5 left-2.5 right-2.5">
                <span className="font-mono text-[9px] tracking-[0.14em] text-[#C97B43] uppercase block">
                  NEW DELHI (2015)
                </span>
                <span className="text-[11px] font-semibold text-[#F2ECE1]">
                  National Cinema Pride
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Box Office Trajectory Visualization */}
        <div className="bg-[#141210] border border-[#2C2621] rounded-lg p-6 sm:p-8 mb-16">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-[#2C2621]">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#C97B43]">
                <TrendingUp className="w-4 h-4" />
                PAN-INDIA BOX OFFICE TRAJECTORY (2015–2026)
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F2ECE1] mt-1">
                {metricMode === 'lifetime'
                  ? 'Worldwide Lifetime Gross (₹ Crore)'
                  : 'Worldwide Opening Day Gross (₹ Crore)'}
              </h3>
            </div>

            {/* Metric Toggle */}
            <div className="inline-flex rounded bg-[#0B0A09] border border-[#2C2621] p-1 self-start">
              <button
                onClick={() => setMetricMode('lifetime')}
                className={`px-3.5 py-2 rounded text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                  metricMode === 'lifetime'
                    ? 'bg-[#C97B43] text-[#0B0A09] font-semibold'
                    : 'text-[#A2998C] hover:text-[#F2ECE1]'
                }`}
              >
                Lifetime Gross
              </button>
              <button
                onClick={() => setMetricMode('opening')}
                className={`px-3.5 py-2 rounded text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                  metricMode === 'opening'
                    ? 'bg-[#C97B43] text-[#0B0A09] font-semibold'
                    : 'text-[#A2998C] hover:text-[#F2ECE1]'
                }`}
              >
                Day 1 Opening
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Horizontal Precision Bar Chart with Mini Poster Icons */}
            <div className="lg:col-span-8 space-y-3">
              {BOX_OFFICE_CHART_DATA.map((item, idx) => {
                const value =
                  metricMode === 'lifetime' ? item.lifetimeWorldCr : item.openingDayCr;
                const widthPct = Math.max(8, Math.round((value / maxVal) * 100));
                const isSelected = idx === selectedBarIndex;
                const isSalaar = item.shortTitle.includes('Salaar');

                return (
                  <button
                    key={item.title}
                    onClick={() => setSelectedBarIndex(idx)}
                    onMouseEnter={() => setSelectedBarIndex(idx)}
                    className={`w-full text-left p-2.5 rounded transition-all cursor-pointer border flex items-center gap-3 ${
                      isSelected
                        ? 'bg-[#1C1916] border-[#C97B43]/60'
                        : 'bg-transparent border-transparent hover:bg-[#1C1916]/40'
                    }`}
                  >
                    <img
                      src={item.posterImage}
                      alt={item.title}
                      className="w-8 h-11 object-cover rounded border border-[#2C2621] shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <div className="flex items-center gap-2 truncate">
                          <span className="font-mono text-[#736B62]">{item.year}</span>
                          <span
                            className={`font-semibold truncate ${
                              isSalaar ? 'text-[#E2945B]' : 'text-[#F2ECE1]'
                            }`}
                          >
                            {item.title}
                          </span>
                        </div>
                        <span className="font-mono font-semibold text-[#C97B43] tabular-nums shrink-0 ml-2">
                          ₹{value.toLocaleString()} Cr
                        </span>
                      </div>
                      <div className="h-3 w-full bg-[#0B0A09] rounded-sm overflow-hidden border border-[#2C2621]">
                        <div
                          className={`h-full transition-all duration-500 rounded-sm ${
                            isSalaar
                              ? 'bg-gradient-to-r from-[#8E2920] to-[#C97B43]'
                              : item.isHighlight
                              ? 'bg-gradient-to-r from-[#8F5328] to-[#E2945B]'
                              : 'bg-[#4E463F]'
                          }`}
                          style={{ width: `${widthPct}%` }}
                        />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Film Telemetry Panel with Poster */}
            <div className="lg:col-span-4 bg-[#0B0A09] border border-[#2C2621] rounded-lg p-6 space-y-5">
              <div className="flex items-start gap-4">
                <img
                  src={activeMetric.posterImage}
                  alt={activeMetric.title}
                  className="w-16 h-24 object-cover rounded border border-[#C97B43]/40 shrink-0"
                />
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C97B43] flex items-center gap-1.5">
                    <Flame className="w-3.5 h-3.5" />
                    FILM TELEMETRY
                  </span>
                  <h4 className="font-display text-xl font-bold text-[#F2ECE1] mt-1.5 leading-snug">
                    {activeMetric.title}
                  </h4>
                  <span className="font-mono text-xs text-[#736B62]">
                    Release Year · {activeMetric.year}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded bg-[#141210] border border-[#2C2621]">
                  <span className="font-mono text-[10px] uppercase text-[#736B62] block">
                    WORLDWIDE GROSS
                  </span>
                  <span className="font-mono text-lg font-bold text-[#F2ECE1] tabular-nums mt-1 block">
                    ₹{activeMetric.lifetimeWorldCr.toLocaleString()} Cr
                  </span>
                </div>
                <div className="p-3.5 rounded bg-[#141210] border border-[#C97B43]/40">
                  <span className="font-mono text-[10px] uppercase text-[#C97B43] block">
                    DAY 1 WORLDWIDE
                  </span>
                  <span className="font-mono text-lg font-bold text-[#C97B43] tabular-nums mt-1 block">
                    ₹{activeMetric.openingDayCr.toLocaleString()} Cr
                  </span>
                </div>
              </div>

              <div className="p-4 rounded bg-[#141210] border border-[#2C2621]">
                <span className="font-mono text-[10px] uppercase text-[#736B62] block mb-1">
                  HISTORIC BENCHMARK
                </span>
                <p className="text-sm text-[#D8D1C5] leading-relaxed">{activeMetric.note}</p>
              </div>
            </div>
          </div>
        </div>

        {/* 6 Shattered Box Office Records Grid */}
        <div className="mb-16">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C97B43] mb-6">
            BENCHMARKS SHATTERED · ALL-TIME RECORDS
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {RECORDS_LIST.map((rec) => (
              <div
                key={rec.id}
                className="bg-[#141210] border border-[#2C2621] hover:border-[#C97B43]/60 rounded-lg p-6 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="font-mono text-2xl sm:text-3xl font-bold text-[#C97B43] tabular-nums mb-2">
                    {rec.metric}
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#F2ECE1] leading-snug mb-2.5">
                    {rec.headline}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#A2998C] leading-relaxed">
                    {rec.detail}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-[#2C2621] font-mono text-[10px] uppercase tracking-[0.18em] text-[#736B62]">
                  {rec.filmRef}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Institutional & International Honors Ledger */}
        <div className="bg-[#141210] border border-[#2C2621] rounded-lg overflow-hidden">
          <div className="px-6 py-5 border-b border-[#2C2621] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Award className="w-5 h-5 text-[#C97B43]" />
              <h3 className="font-display text-xl font-bold text-[#F2ECE1]">
                HONORS, AWARDS &amp; GLOBAL RECOGNITION
              </h3>
            </div>
            <span className="font-mono text-xs text-[#736B62] hidden sm:inline">
              STATE · NATIONAL · INTERNATIONAL
            </span>
          </div>

          <div className="divide-y divide-[#2C2621]">
            {AWARDS_LEDGER.map((award, i) => (
              <div
                key={i}
                className="px-6 py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-center hover:bg-[#1C1916]/50 transition-colors"
              >
                <div className="md:col-span-1 font-mono text-xs font-semibold text-[#C97B43]">
                  {award.year}
                </div>
                <div className="md:col-span-4 font-semibold text-sm text-[#F2ECE1]">
                  {award.title}
                </div>
                <div className="md:col-span-3 text-xs font-mono text-[#C97B43]/90">
                  {award.category}
                </div>
                <div className="md:col-span-4 text-xs text-[#A2998C]">
                  <span className="text-[#F2ECE1] font-medium">{award.work}</span> —{' '}
                  {award.significance}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
