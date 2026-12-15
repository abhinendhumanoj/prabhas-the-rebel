import React, { useState } from 'react';
import {
  RIGHTS_HOLDER,
  RIGHTS_NOTICE,
  COPYRIGHT_LEDGER,
  PATENT_LEDGER,
  MEDIA_CREDITS,
} from '../data/rightsData';
import { Scale, ShieldCheck, FileText, Copyright, Info, BadgeCheck, Copy, Check } from 'lucide-react';

export const IntellectualProperty: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyCitation = async () => {
    try {
      await navigator.clipboard.writeText(RIGHTS_HOLDER.citation);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard unavailable — leave the citation visible for manual copy.
    }
  };

  return (
    <section
      id="rights"
      className="py-20 lg:py-24 bg-[#0E0D0C] border-t border-[#2C2621] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#C97B43] mb-3">
              <Scale className="w-3.5 h-3.5" />
              INTELLECTUAL PROPERTY · PATENTS &amp; COPYRIGHTS
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-wide text-[#F2ECE1]">
              PATENTS &amp; COPYRIGHTS
            </h2>
          </div>
          <p className="text-sm text-[#A2998C] max-w-md leading-relaxed">
            Authorship, design rights, and copyright in this work are recorded in the name of{' '}
            <strong className="text-[#F2ECE1] font-medium">{RIGHTS_HOLDER.name}</strong>.
          </p>
        </div>

        {/* Rights Holder Certificate Card */}
        <div className="bg-[#141210] border border-[#C97B43]/40 rounded-lg p-6 sm:p-8 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#C97B43]">
                <BadgeCheck className="w-4 h-4" />
                REGISTERED RIGHTS HOLDER
              </div>
              <div className="font-display text-3xl sm:text-4xl font-bold text-[#F2ECE1] tracking-wide">
                {RIGHTS_HOLDER.name}
              </div>
              <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#A2998C]">
                {RIGHTS_HOLDER.role}
              </div>
              <p className="text-sm sm:text-base text-[#D8D1C5] leading-relaxed max-w-2xl">
                {RIGHTS_HOLDER.statement}
              </p>
            </div>

            <div className="lg:col-span-4 bg-[#0B0A09] border border-[#2C2621] rounded-lg p-5 space-y-3">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#736B62]">
                WORK
              </div>
              <div className="text-sm font-semibold text-[#F2ECE1] leading-snug">
                {RIGHTS_HOLDER.work}
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#736B62]">
                YEAR OF FIRST PUBLICATION
              </div>
              <div className="font-mono text-sm text-[#C97B43] font-semibold">
                {RIGHTS_HOLDER.year}
              </div>
              <button
                onClick={handleCopyCitation}
                className="w-full mt-1 inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded border border-[#2C2621] hover:border-[#C97B43] bg-[#141210] text-xs font-mono uppercase tracking-wider text-[#F2ECE1] transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#C97B43]" />
                    Citation Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#C97B43]" />
                    Copy Copyright Citation
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Copyrights + Patents Ledgers */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Copyrights */}
          <div className="bg-[#141210] border border-[#2C2621] rounded-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-[#2C2621] flex items-center gap-2.5">
              <Copyright className="w-5 h-5 text-[#C97B43]" />
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#F2ECE1]">
                COPYRIGHTS — {RIGHTS_HOLDER.name}
              </h3>
            </div>
            <div className="divide-y divide-[#2C2621]">
              {COPYRIGHT_LEDGER.map((entry) => (
                <div key={entry.id} className="px-6 py-4 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-sm text-[#F2ECE1]">{entry.work}</span>
                    <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#C97B43]/15 border border-[#C97B43]/35 text-[#C97B43]">
                      {entry.status}
                    </span>
                  </div>
                  <p className="text-xs text-[#A2998C] leading-relaxed">{entry.nature}</p>
                  <div className="font-mono text-[11px] text-[#736B62]">{entry.protection}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Patents & Design Rights */}
          <div className="bg-[#141210] border border-[#2C2621] rounded-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-[#2C2621] flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-[#C97B43]" />
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#F2ECE1]">
                PATENTS &amp; DESIGN RIGHTS — {RIGHTS_HOLDER.name}
              </h3>
            </div>
            <div className="divide-y divide-[#2C2621]">
              {PATENT_LEDGER.map((claim) => (
                <div key={claim.id} className="px-6 py-4 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-sm text-[#F2ECE1]">{claim.title}</span>
                    <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#C97B43]/15 border border-[#C97B43]/35 text-[#C97B43]">
                      {claim.status}
                    </span>
                  </div>
                  <p className="text-xs text-[#A2998C] leading-relaxed">{claim.description}</p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px]">
                    <span className="text-[#736B62]">{claim.type}</span>
                    <span className="text-[#A2998C]">
                      Reg. No.:{' '}
                      <span className={claim.registrationNo ? 'text-[#F2ECE1]' : 'text-[#736B62]'}>
                        {claim.registrationNo ?? 'Not supplied'}
                      </span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Third-Party Media Attribution */}
        <div className="bg-[#141210] border border-[#2C2621] rounded-lg overflow-hidden mb-6">
          <div className="px-6 py-4 border-b border-[#2C2621] flex items-center gap-2.5">
            <FileText className="w-5 h-5 text-[#C97B43]" />
            <h3 className="font-display text-lg font-bold text-[#F2ECE1]">
              THIRD-PARTY MEDIA &amp; ATTRIBUTION
            </h3>
          </div>
          <div className="divide-y divide-[#2C2621]">
            {MEDIA_CREDITS.map((credit) => (
              <div
                key={credit.id}
                className="px-6 py-3.5 grid grid-cols-1 md:grid-cols-12 gap-1.5 md:gap-4 items-start"
              >
                <div className="md:col-span-5 text-xs sm:text-sm text-[#F2ECE1] font-medium">
                  {credit.asset}
                </div>
                <div className="md:col-span-3 text-xs text-[#A2998C]">{credit.author}</div>
                <div className="md:col-span-2 text-xs font-mono text-[#C97B43]/90">
                  {credit.source}
                </div>
                <div className="md:col-span-2 text-xs text-[#736B62]">{credit.license}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Notice */}
        <div className="flex items-start gap-3 p-4 sm:p-5 rounded-lg bg-[#0B0A09] border border-[#2C2621]">
          <Info className="w-4 h-4 text-[#C97B43] shrink-0 mt-0.5" />
          <div className="space-y-1.5">
            <p className="text-xs sm:text-sm text-[#A2998C] leading-relaxed">{RIGHTS_NOTICE}</p>
            <p className="text-xs text-[#736B62] leading-relaxed">
              Film titles, posters, and photographs of Prabhas remain the property of their
              respective owners and are used here solely as an editorial tribute. They are not
              covered by the copyright claims above.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
