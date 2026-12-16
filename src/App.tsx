import { Navbar } from './components/Navbar';
import { EditorialCoverHero } from './components/EditorialCoverHero';
import { ContentsIndex } from './components/ContentsIndex';
import { OverviewAndMission } from './components/OverviewAndMission';
import { FourPillarsHub } from './components/FourPillarsHub';
import { CareSyncSection } from './components/CareSyncSection';
import { MedicationFormsSection } from './components/MedicationFormsSection';
import { InstallAndFooter } from './components/InstallAndFooter';
import { useLatestRelease } from './hooks/useLatestRelease';

export function App() {
  const release = useLatestRelease();

  return (
    <div className="min-h-screen bg-[#F6FAFA] text-[#0B2A3C]">
      <Navbar release={release} />
      <main>
        <EditorialCoverHero release={release} />
        <ContentsIndex />
        <OverviewAndMission />
        <FourPillarsHub />
        <CareSyncSection />
        <MedicationFormsSection />
        <InstallAndFooter release={release} />
      </main>
    </div>
  );
}

export default App;
