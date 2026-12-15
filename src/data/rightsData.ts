export interface CopyrightEntry {
  id: string;
  work: string;
  nature: string;
  protection: string;
  status: string;
}

export interface PatentClaim {
  id: string;
  title: string;
  type: string;
  description: string;
  registrationNo: string | null;
  status: string;
}

export interface MediaCredit {
  id: string;
  asset: string;
  author: string;
  license: string;
  source: string;
}

export const RIGHTS_HOLDER = {
  name: 'Abhinendhu Manoj',
  role: 'Creator · Designer · Sole Rights Holder',
  work: 'PRABHAS — Journey of a King (Salaar Edition)',
  year: '2026',
  statement:
    'All original design, source code, layout, and editorial writing in this work are created by and attributed to Abhinendhu Manoj.',
  citation:
    '© 2026 Abhinendhu Manoj — "PRABHAS · Journey of a King (Salaar Edition)". All rights reserved.',
};

export const RIGHTS_NOTICE =
  'This page records claims of authorship and ownership in the name of Abhinendhu Manoj. Copyright in original work arises automatically on creation. It is not proof of a granted patent: official patent or design registration numbers are displayed only when supplied by the rights holder.';

export const COPYRIGHT_LEDGER: CopyrightEntry[] = [
  {
    id: 'cr-1',
    work: 'Website Design & Visual Theme',
    nature:
      'Original UI/UX layout and the "Salaar Noir" obsidian-and-ember art direction, including typography and component system',
    protection: 'Copyright — original artistic work',
    status: 'Owned by Abhinendhu Manoj',
  },
  {
    id: 'cr-2',
    work: 'Autobiography & Editorial Text',
    nature:
      'Five-chapter first-person narrative, 31 film dossiers, box office analyses, and fan tributes written for this work',
    protection: 'Copyright — literary work',
    status: 'Owned by Abhinendhu Manoj',
  },
  {
    id: 'cr-3',
    work: 'Source Code & Interactive Systems',
    nature:
      'React + TypeScript components, data models, era filtering, search, box office chart, and photo lightbox',
    protection: 'Copyright — computer program',
    status: 'Owned by Abhinendhu Manoj',
  },
  {
    id: 'cr-4',
    work: 'Generated Theme Artwork',
    nature:
      'Original illustrations produced specifically for this project (hero backdrop and fan-kingdom scene)',
    protection: 'Copyright — artistic work',
    status: 'Owned by Abhinendhu Manoj',
  },
  {
    id: 'cr-5',
    work: 'Compilation & Arrangement',
    nature:
      'Selection, verification, and arrangement of the filmography, records, honours, and media credits',
    protection: 'Copyright — compilation',
    status: 'Owned by Abhinendhu Manoj',
  },
];

export const PATENT_LEDGER: PatentClaim[] = [
  {
    id: 'pt-1',
    title: 'Salaar Noir Theme for Celebrity Archives',
    type: 'Design / UI Patent (Claimed)',
    description:
      'A dark chiaroscuro visual system that pairs forged-bronze accents with an archival dossier layout for long-form film biographies.',
    registrationNo: null,
    status: 'Claimed by Abhinendhu Manoj',
  },
  {
    id: 'pt-2',
    title: 'Royal Crown Record Showcase',
    type: 'Design / UI Patent (Claimed)',
    description:
      'An interactive record comparison layout that pairs each highest-grossing film poster with an era photograph and milestone ledger.',
    registrationNo: null,
    status: 'Claimed by Abhinendhu Manoj',
  },
  {
    id: 'pt-3',
    title: '31-Film Poster Dossier Archive',
    type: 'Design / UI Patent (Claimed)',
    description:
      'A filmography system combining era filters, live search, landmark toggles, and poster-led dossiers with keyboard navigation.',
    registrationNo: null,
    status: 'Claimed by Abhinendhu Manoj',
  },
  {
    id: 'pt-4',
    title: 'Box Office Telemetry with Poster Thumbnails',
    type: 'Design / UI Patent (Claimed)',
    description:
      'A dual-metric box office chart that switches between lifetime gross and opening day while surfacing a poster-linked telemetry panel.',
    registrationNo: null,
    status: 'Claimed by Abhinendhu Manoj',
  },
  {
    id: 'pt-5',
    title: 'Fan Kingdom Lightbox Chronicle',
    type: 'Design / UI Patent (Claimed)',
    description:
      'A chronological real-photograph gallery with an in-place lightbox viewer presenting a star’s journey and fan devotion together.',
    registrationNo: null,
    status: 'Claimed by Abhinendhu Manoj',
  },
];

export const MEDIA_CREDITS: MediaCredit[] = [
  {
    id: 'mc-1',
    asset: '28 theatrical release posters (all films)',
    author: 'Respective production houses and distributors',
    license: 'Non-free promotional artwork used for editorial reference',
    source: 'Wikipedia (en.wikipedia.org)',
  },
  {
    id: 'mc-2',
    asset: 'Prabhas at San Diego Comic-Con 2023 (portrait and stage)',
    author: 'Gage Skidmore',
    license: 'As listed on Wikimedia Commons (CC BY-SA)',
    source: 'Wikimedia Commons',
  },
  {
    id: 'mc-3',
    asset: 'Baahubali With Prabhas — on-set crown fitting',
    author: 'Sabu Cyril',
    license: 'As listed on Wikimedia Commons (CC BY-SA)',
    source: 'Wikimedia Commons',
  },
  {
    id: 'mc-4',
    asset: 'Prabhas at Saaho pre-release event (cropped)',
    author: 'Bollywood Hungama',
    license: 'As listed on Wikimedia Commons (CC BY)',
    source: 'Wikimedia Commons',
  },
  {
    id: 'mc-5',
    asset: 'Rajamouli filming Prabhas and Sathyaraj for Baahubali 2 (cropped)',
    author: 'Bollywood Hungama',
    license: 'As listed on Wikimedia Commons (CC BY)',
    source: 'Wikimedia Commons',
  },
  {
    id: 'mc-6',
    asset: 'Prabhas calling on the Prime Minister, New Delhi, 26 July 2015',
    author: 'Government of India (as listed on Wikimedia Commons)',
    license: 'As listed on Wikimedia Commons',
    source: 'Wikimedia Commons',
  },
  {
    id: 'mc-7',
    asset: 'Prabhas at MAMI 18th Mumbai Film Festival; Prabhas 2009; Saaho song shoot in Austria; Madame Tussauds Bangkok; Baahubali sets at Ramoji Film City',
    author: 'Individual photographers as credited on each file page',
    license: 'As listed on Wikimedia Commons',
    source: 'Wikimedia Commons',
  },
];
