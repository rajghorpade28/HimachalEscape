import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CalendarClock, CheckCircle2, Compass } from 'lucide-react';
import { ITINERARY_DAYS, TRIP_META } from '../data/itineraryData';

interface TripCountdownProps {
  onOpenDay?: (dayNumber: number) => void;
}

type CountdownPhase =
  | {
      mode: 'before';
      days: number;
      hours: number;
      minutes: number;
      seconds: number;
    }
  | {
      mode: 'during';
      tripDay: number;
      destination: string;
    }
  | {
      mode: 'after';
    };

function computeTripPhase(now: Date): CountdownPhase {
  const start = new Date(TRIP_META.startDateISO);
  const end = new Date(TRIP_META.endDateISO);

  if (now.getTime() < start.getTime()) {
    const diff = start.getTime() - now.getTime();
    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return { mode: 'before', days, hours, minutes, seconds };
  }

  if (now.getTime() <= end.getTime()) {
    const elapsedDays = Math.floor((now.getTime() - start.getTime()) / 86400000);
    const tripDay = Math.min(11, Math.max(1, elapsedDays + 1));
    const dayEntry = ITINERARY_DAYS.find((d) => d.day === tripDay) ?? ITINERARY_DAYS[0];
    return {
      mode: 'during',
      tripDay,
      destination: dayEntry.routeTitle,
    };
  }

  return { mode: 'after' };
}

function AnimatedDigit({ value, label }: { value: number; label: string }) {
  const padded = String(value).padStart(2, '0');

  return (
    <div className="relative min-w-[54px] sm:min-w-[62px] rounded-xl bg-[#050B16]/75 border border-white/10 px-2.5 py-2 text-center overflow-hidden shadow-inner">
      <div className="h-6 sm:h-7 flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={padded}
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="font-heading text-lg sm:text-xl font-semibold text-white tabular-nums block leading-none"
          >
            {padded}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="font-heading text-[9px] uppercase tracking-[0.18em] text-[#7CD4FD]/80 mt-1 block">
        {label}
      </span>
    </div>
  );
}

export default function TripCountdown({ onOpenDay }: TripCountdownProps) {
  const [phase, setPhase] = useState<CountdownPhase>(() => computeTripPhase(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => {
      setPhase(computeTripPhase(new Date()));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  if (phase.mode === 'during') {
    return (
      <div className="inline-flex flex-wrap items-center gap-3.5 rounded-2xl bg-[#091322]/80 backdrop-blur-xl border border-[#F59E0B]/40 px-5 py-3 shadow-[0_18px_45px_rgba(0,0,0,0.45)]">
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F59E0B] opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#F59E0B]" />
        </span>
        <div className="text-left">
          <p className="font-heading text-[10px] uppercase tracking-[0.2em] text-[#FBBF24]">
            Journey In Progress
          </p>
          <p className="text-sm font-semibold text-white">
            Day {String(phase.tripDay).padStart(2, '0')} of 11 · {phase.destination}
          </p>
        </div>
        {onOpenDay && (
          <button
            type="button"
            onClick={() => onOpenDay(phase.tripDay)}
            className="ml-1 inline-flex items-center gap-1 rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#F97316] hover:brightness-110 px-3.5 py-1.5 text-xs font-semibold text-[#050B16] transition-all cursor-pointer"
          >
            <span>Today&apos;s Plan</span>
            <ArrowUpRight size={14} />
          </button>
        )}
      </div>
    );
  }

  if (phase.mode === 'after') {
    return (
      <div className="inline-flex items-center gap-3 rounded-2xl bg-[#091322]/75 backdrop-blur-xl border border-[#7CD4FD]/25 px-5 py-3 shadow-xl">
        <CheckCircle2 size={18} className="text-[#F59E0B] shrink-0" />
        <div className="text-left">
          <p className="font-heading text-[10px] uppercase tracking-[0.2em] text-[#7CD4FD]">
            Expedition Archive
          </p>
          <p className="text-sm font-medium text-white">
            11 Days Completed · Memories of December 2026
          </p>
        </div>
      </div>
    );
  }

  const blocks = [
    { label: 'Days', value: phase.days },
    { label: 'Hours', value: phase.hours },
    { label: 'Mins', value: phase.minutes },
    { label: 'Secs', value: phase.seconds },
  ];

  return (
    <div
      className="inline-flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-5 rounded-2xl bg-[#091322]/65 backdrop-blur-xl border border-white/[0.1] px-4 py-3 sm:px-5 sm:py-3.5 shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
      aria-label="Countdown to 18 December 2026 departure"
    >
      <div className="flex items-center gap-2.5 text-left">
        <div className="w-9 h-9 rounded-xl bg-[#F59E0B]/15 border border-[#F59E0B]/30 flex items-center justify-center text-[#FBBF24] shrink-0">
          {phase.days <= 14 ? <Compass size={16} /> : <CalendarClock size={16} />}
        </div>
        <div>
          <p className="font-heading text-[10px] uppercase tracking-[0.2em] text-[#BAE6FD]">
            Departure Countdown
          </p>
          <p className="text-xs text-[#CBD5E1]">18 Dec 2026 · Mumbai</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {blocks.map((block) => (
          <AnimatedDigit key={block.label} value={block.value} label={block.label} />
        ))}
      </div>
    </div>
  );
}
