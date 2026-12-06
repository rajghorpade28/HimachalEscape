import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Compass,
  MapPin,
  Mountain,
  Route,
  Sparkles,
  X,
} from 'lucide-react';
import { ITINERARY_DAYS, type ItineraryDay } from '../data/itineraryData';
import AtmosphericParticles from './AtmosphericParticles';
import DayIcon, { ActivityStepIcon } from './DayIcon';
import ScenicImage from './ScenicImage';

interface DayDetailModalProps {
  day: ItineraryDay | null;
  onClose: () => void;
  onSelectDay: (dayNumber: number) => void;
}

export default function DayDetailModal({
  day,
  onClose,
  onSelectDay,
}: DayDetailModalProps) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!day) return;
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'auto' });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && day.day > 1) {
        onSelectDay(day.day - 1);
      } else if (e.key === 'ArrowRight' && day.day < ITINERARY_DAYS.length) {
        onSelectDay(day.day + 1);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [day, onClose, onSelectDay]);

  return (
    <AnimatePresence>
      {day && (
        <motion.div
          key="day-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="expanded-day-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-6 bg-[#030710]/85 backdrop-blur-lg"
        >
          <motion.article
            key={day.day}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ type: 'spring', stiffness: 280, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[92dvh] sm:max-h-[90dvh] flex flex-col rounded-3xl bg-[#091322] border border-white/[0.1] shadow-[0_36px_110px_rgba(0,0,0,0.85)] overflow-hidden"
          >
            {/* Ambient destination color wash */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-90"
              style={{ background: day.theme.ambientGradient }}
            />

            {/* Pinned Close (Cross) Button — stays accessible while scrolling on phones */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close day itinerary"
              className="absolute top-3.5 right-3.5 sm:top-5 sm:right-5 z-30 inline-flex items-center justify-center gap-1.5 min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 rounded-full bg-[#050B16]/85 hover:bg-[#101E33] active:scale-95 text-white border border-white/25 px-2.5 sm:px-3.5 sm:py-1.5 text-xs font-semibold backdrop-blur-md shadow-[0_8px_24px_rgba(0,0,0,0.6)] transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <X size={20} className="sm:w-4 sm:h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Close</span>
            </button>

            <div
              ref={scrollContainerRef}
              className="relative z-10 flex-1 overflow-y-auto overscroll-contain"
            >
              {/* Large Destination Photograph Header with Contextual Atmosphere */}
              <div className="relative h-56 sm:h-76 w-full overflow-hidden">
                <ScenicImage
                  src={day.image}
                  alt={`${day.routeTitle} — ${day.date}`}
                  fallbackGradient={day.fallbackGradient}
                  className="w-full h-full scale-[1.02]"
                  loading="eager"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#091322] via-[#091322]/40 to-[#050B16]/45"
                />

                {/* Destination-specific particles (snow in Solang, embers in Kasol, gold in Amritsar) */}
                <AtmosphericParticles
                  variant={day.theme.particleVariant}
                  className="z-10"
                />

                {/* Top elevation badge inside photo header */}
                <div className="relative z-20 flex items-center p-4 sm:p-5 pr-16 sm:pr-28">
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#050B16]/75 backdrop-blur-md border border-white/10 px-3.5 py-1.5 max-w-full min-w-0">
                    <Mountain
                      size={13}
                      className="shrink-0"
                      style={{ color: day.theme.accentHex }}
                      aria-hidden="true"
                    />
                    <span className="font-heading text-[11px] uppercase tracking-[0.16em] text-[#E2E8F0] truncate">
                      {day.elevation} · {day.theme.moodLabel}
                    </span>
                  </div>
                </div>

              {/* Day number, date & destination title anchored over lower photo */}
              <div className="absolute z-20 bottom-5 left-5 right-5 sm:left-8 sm:right-8">
                <div className="flex flex-wrap items-center gap-2 mb-2.5">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full text-[#050B16] px-3.5 py-1 font-heading text-[11px] font-bold tracking-[0.14em] uppercase shadow"
                    style={{ backgroundColor: day.theme.accentHex }}
                  >
                    <CalendarDays size={12} aria-hidden="true" />
                    DAY {day.dayPadded} | {day.date.toUpperCase()}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#091322]/85 border border-white/15 text-[#E8F0F8] px-3 py-1 text-xs font-medium backdrop-blur-sm">
                    <DayIcon
                      name={day.icon}
                      size={13}
                      style={{ color: day.theme.accentHex }}
                    />
                    {day.category}
                  </span>
                </div>

                <h2
                  id="expanded-day-title"
                  className="font-editorial text-3xl sm:text-5xl font-semibold text-white tracking-wide leading-none drop-shadow-md"
                >
                  {day.routeTitle.toUpperCase()}
                </h2>
              </div>
            </div>

            {/* Body Content */}
            <div className="relative z-10 p-5 sm:p-8 space-y-6">
              {/* Tagline & Travel Mode */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/[0.08]">
                <p className="font-editorial italic text-xl sm:text-2xl text-[#E2E8F0] leading-snug">
                  &ldquo;{day.tagline}&rdquo;
                </p>

                <div className="inline-flex items-center gap-2 rounded-full bg-[#101E33]/90 border border-white/[0.08] px-4 py-2 text-xs text-[#CBD5E1] shrink-0 self-start">
                  <Route
                    size={14}
                    style={{ color: day.theme.accentHex }}
                    className="shrink-0"
                    aria-hidden="true"
                  />
                  <span>{day.travelMode}</span>
                </div>
              </div>

              {/* Small Visual Timeline of the Day's Activities */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-heading text-xs uppercase tracking-[0.2em] text-[#94A3B8] flex items-center gap-2">
                    <Compass
                      size={14}
                      style={{ color: day.theme.accentHex }}
                      aria-hidden="true"
                    />
                    Day {day.dayPadded} Activity Flow
                  </h3>
                  <span className="font-heading text-[11px] text-[#94A3B8] inline-flex items-center gap-1">
                    <Sparkles
                      size={11}
                      style={{ color: day.theme.accentHex }}
                      aria-hidden="true"
                    />
                    {day.activities.length}{' '}
                    {day.activities.length === 1 ? 'Highlight' : 'Highlights'}
                  </span>
                </div>

                <div className="relative pl-5 space-y-3">
                  {/* Connecting vertical trail spine inside activity flow */}
                  <div
                    aria-hidden="true"
                    className="absolute left-[19px] top-4 bottom-4 w-px"
                    style={{
                      background: `linear-gradient(to bottom, ${day.theme.accentHex}, rgba(148,163,184,0.2))`,
                    }}
                  />

                  <ol className="space-y-3">
                    {day.activities.map((activity, idx) => (
                      <motion.li
                        key={activity}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.24, delay: idx * 0.045 }}
                        className="relative flex items-center gap-3.5"
                      >
                        <span
                          className="relative z-10 -ml-5 w-8 h-8 rounded-full flex items-center justify-center border shrink-0 bg-[#091322]"
                          style={{
                            borderColor: `${day.theme.accentHex}88`,
                            color: day.theme.accentHex,
                            boxShadow: `0 0 14px ${day.theme.glowRgba}`,
                          }}
                        >
                          <ActivityStepIcon activity={activity} size={14} />
                        </span>

                        <div className="flex-1 rounded-2xl bg-[#101E33]/55 hover:bg-[#101E33]/90 transition-colors px-4 py-2.5 flex items-center justify-between gap-3">
                          <span className="text-sm sm:text-[15px] text-[#F8FAFC] leading-snug">
                            {activity}
                          </span>
                          <span className="font-heading text-[10px] tracking-[0.16em] text-[#94A3B8] shrink-0">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                        </div>
                      </motion.li>
                    ))}
                  </ol>
                </div>
              </div>

              {/* Progress Indicator & Prev / Next Day Navigation */}
              <div className="pt-5 border-t border-white/[0.08] flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-heading text-[11px] uppercase tracking-[0.16em] text-[#94A3B8] flex items-center gap-1.5">
                    <MapPin
                      size={12}
                      style={{ color: day.theme.accentHex }}
                      aria-hidden="true"
                    />
                    Day {day.day} of {ITINERARY_DAYS.length}
                  </span>

                  <div
                    className="flex items-center gap-1.5"
                    role="group"
                    aria-label="Jump to day"
                  >
                    {ITINERARY_DAYS.map((item) => {
                      const active = item.day === day.day;
                      return (
                        <button
                          key={item.day}
                          type="button"
                          onClick={() => onSelectDay(item.day)}
                          aria-label={`Jump to Day ${item.day}: ${item.routeTitle}`}
                          aria-current={active ? 'step' : undefined}
                          className="h-2 rounded-full transition-all cursor-pointer"
                          style={{
                            width: active ? '24px' : '8px',
                            backgroundColor: active
                              ? day.theme.accentHex
                              : 'rgba(255,255,255,0.2)',
                          }}
                        />
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <button
                    type="button"
                    disabled={day.day === 1}
                    onClick={() => onSelectDay(day.day - 1)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#101E33] hover:bg-[#163C32] disabled:opacity-35 disabled:pointer-events-none px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer"
                  >
                    <ChevronLeft size={16} aria-hidden="true" />
                    <span>Previous Day</span>
                  </button>

                  <button
                    type="button"
                    disabled={day.day === ITINERARY_DAYS.length}
                    onClick={() => onSelectDay(day.day + 1)}
                    className="inline-flex items-center gap-2 rounded-full disabled:opacity-35 disabled:pointer-events-none px-5 py-2.5 text-xs sm:text-sm font-bold text-[#050B16] shadow-lg transition-all hover:brightness-110 cursor-pointer"
                    style={{
                      backgroundColor: day.theme.accentHex,
                      boxShadow: `0 10px 26px ${day.theme.glowRgba}`,
                    }}
                  >
                    <span>Next Day</span>
                    <ChevronRight size={16} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
