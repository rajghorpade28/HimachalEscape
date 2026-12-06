import { motion } from 'framer-motion';
import { ArrowUpRight, CalendarDays, Route } from 'lucide-react';
import { ITINERARY_DAYS, type ItineraryDay } from '../data/itineraryData';
import DayIcon from './DayIcon';
import ScenicImage from './ScenicImage';

interface AllDaysGridProps {
  selectedDay: number;
  onOpenDay: (dayNumber: number) => void;
}

export default function AllDaysGrid({ selectedDay, onOpenDay }: AllDaysGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {ITINERARY_DAYS.map((day: ItineraryDay, idx: number) => {
        const isSelected = day.day === selectedDay;
        return (
          <motion.article
            key={day.day}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.4, delay: Math.min(idx * 0.035, 0.25) }}
            onClick={() => onOpenDay(day.day)}
            className="group relative cursor-pointer rounded-3xl overflow-hidden bg-[#091322]/90 backdrop-blur-md transition-all duration-300 flex flex-col justify-between shadow-2xl hover:-translate-y-1.5"
            style={{
              boxShadow: isSelected
                ? `0 22px 50px rgba(0,0,0,0.6), 0 0 0 1px ${day.theme.accentHex}`
                : '0 20px 45px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,255,255,0.07)',
            }}
          >
            {/* Ambient mood gradient */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-75"
              style={{ background: day.theme.ambientGradient }}
            />

            <div className="relative z-10">
              {/* Cinematic Photo Banner */}
              <div className="relative h-52 overflow-hidden">
                <ScenicImage
                  src={day.image}
                  alt={`${day.routeTitle} — ${day.date}`}
                  fallbackGradient={day.fallbackGradient}
                  className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#091322] via-[#091322]/25 to-transparent"
                />

                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#050B16]/80 backdrop-blur-md px-3 py-1 font-heading text-[11px] font-semibold"
                    style={{ color: day.theme.accentHex }}
                  >
                    <CalendarDays size={11} aria-hidden="true" />
                    DAY {day.dayPadded} · {day.shortDate}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#091322]/80 backdrop-blur-md px-2.5 py-1 text-[11px] font-medium text-[#E8F0F8]">
                    <DayIcon
                      name={day.icon}
                      size={12}
                      style={{ color: day.theme.accentHex }}
                    />
                    {day.category}
                  </span>
                </div>

                <div className="absolute bottom-3 left-5 right-5">
                  <p className="font-heading text-[10px] uppercase tracking-[0.18em] text-[#CBD5E1]/85 mb-0.5">
                    {day.theme.moodLabel}
                  </p>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-white leading-tight">
                    {day.routeTitle}
                  </h3>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 space-y-4">
                <p className="font-editorial italic text-lg text-[#E2E8F0] leading-snug">
                  &ldquo;{day.tagline}&rdquo;
                </p>

                <ul className="space-y-2">
                  {day.activities.map((activity) => (
                    <li
                      key={activity}
                      className="flex items-start gap-2.5 text-sm text-[#CBD5E1]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: day.theme.accentHex }}
                      />
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer Strip */}
            <div className="relative z-10 px-5 py-3.5 bg-[#050B16]/45 flex items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 text-[#94A3B8] truncate">
                <Route
                  size={13}
                  style={{ color: day.theme.accentHex }}
                  className="shrink-0"
                  aria-hidden="true"
                />
                <span className="truncate">{day.travelMode}</span>
              </span>
              <span
                className="inline-flex items-center gap-1 font-semibold group-hover:translate-x-0.5 transition-transform shrink-0"
                style={{ color: day.theme.accentHex }}
              >
                <span>Expand</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </span>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}
