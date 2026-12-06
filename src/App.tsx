import { useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import DayDetailModal from './components/DayDetailModal';
import DestinationsShowcase from './components/DestinationsShowcase';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import JourneyTimeline from './components/JourneyTimeline';
import PackingChecklist from './components/PackingChecklist';
import RouteOverview from './components/RouteOverview';
import TopNav from './components/TopNav';
import TripEssentials from './components/TripEssentials';
import { ITINERARY_DAYS } from './data/itineraryData';

export default function App() {
  const [selectedDay, setSelectedDay] = useState<number>(5);
  const [expandedDay, setExpandedDay] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<'trail' | 'grid'>('trail');

  const handleOpenDay = (dayNumber: number) => {
    setSelectedDay(dayNumber);
    setExpandedDay(dayNumber);
  };

  const handleJumpToAllDays = () => {
    setViewMode('grid');
    const el = document.getElementById('timeline');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const modalDay =
    expandedDay !== null
      ? ITINERARY_DAYS.find((d) => d.day === expandedDay) ?? null
      : null;

  return (
    <div className="min-h-screen bg-[#050B16] text-[#F8FAFC]">
      <TopNav
        selectedDay={selectedDay}
        onJumpToAllDays={handleJumpToAllDays}
      />

      <main>
        <HeroSection onOpenDay={handleOpenDay} />

        <JourneyTimeline
          selectedDay={selectedDay}
          onSelectDay={setSelectedDay}
          onOpenDay={handleOpenDay}
          viewMode={viewMode}
          onChangeViewMode={setViewMode}
        />

        <DestinationsShowcase onOpenDay={handleOpenDay} />

        <RouteOverview onOpenDay={handleOpenDay} />

        <PackingChecklist />

        <TripEssentials />
      </main>

      <Footer />

      <DayDetailModal
        day={modalDay}
        onClose={() => setExpandedDay(null)}
        onSelectDay={(dayNum) => {
          setSelectedDay(dayNum);
          setExpandedDay(dayNum);
        }}
      />

      <Analytics />
    </div>
  );
}
