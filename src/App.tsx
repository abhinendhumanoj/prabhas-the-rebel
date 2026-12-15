import { useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { RoyalRecordShowcase } from './components/RoyalRecordShowcase';
import { KingAndFanEmpire } from './components/KingAndFanEmpire';
import { AutobiographySection } from './components/AutobiographySection';
import { FilmographyArchive } from './components/FilmographyArchive';
import { RecordsAndAwards } from './components/RecordsAndAwards';
import { IntellectualProperty } from './components/IntellectualProperty';
import { UpcomingSlateAndFooter } from './components/UpcomingSlateAndFooter';
import { FilmModal } from './components/FilmModal';
import { FILMOGRAPHY, FilmEntry } from './data/prabhasData';
import { useRouteSync } from './utils/route';

export default function App() {
  const [selectedFilm, setSelectedFilm] = useState<FilmEntry | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  // Keeps "Prabhas - The Rebel - abhinendhumanoj" in the URL at all times.
  useRouteSync();

  const handleSelectFilmById = (id: string) => {
    const found = FILMOGRAPHY.find((f) => f.id === id);
    if (found) setSelectedFilm(found);
  };

  const selectedIndex = selectedFilm
    ? FILMOGRAPHY.findIndex((f) => f.id === selectedFilm.id)
    : -1;

  const handleStepFilm = (direction: 'prev' | 'next') => {
    if (selectedIndex === -1) return;
    const nextIndex =
      direction === 'prev' ? selectedIndex - 1 : selectedIndex + 1;
    if (nextIndex >= 0 && nextIndex < FILMOGRAPHY.length) {
      setSelectedFilm(FILMOGRAPHY[nextIndex]);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0A09] text-[#F2ECE1] font-sans">
      <Navbar
        onOpenSearch={() => {
          searchInputRef.current?.focus();
        }}
      />

      <main>
        <HeroSection onSelectFilmById={handleSelectFilmById} />
        <RoyalRecordShowcase onSelectFilmById={handleSelectFilmById} />
        <KingAndFanEmpire />
        <AutobiographySection />
        <FilmographyArchive
          onSelectFilm={(film) => setSelectedFilm(film)}
          searchInputRef={searchInputRef}
        />
        <RecordsAndAwards />
        <IntellectualProperty />
        <UpcomingSlateAndFooter
          onSelectFilm={(film) => setSelectedFilm(film)}
        />
      </main>

      <FilmModal
        film={selectedFilm}
        onClose={() => setSelectedFilm(null)}
        onStep={handleStepFilm}
        hasPrev={selectedIndex > 0}
        hasNext={selectedIndex >= 0 && selectedIndex < FILMOGRAPHY.length - 1}
      />
    </div>
  );
}
