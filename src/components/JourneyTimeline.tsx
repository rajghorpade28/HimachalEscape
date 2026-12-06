import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  LayoutGrid,
  MapPin,
  Route,
  Sparkles,
} from 'lucide-react';
import {
  ITINERARY_DAYS,
  type DayCategoryKind,
  type ItineraryDay,
} from '../data/itineraryData';
import AllDaysGrid from './AllDaysGrid';
import AtmosphericParticles from './AtmosphericParticles';
import DayIcon from './DayIcon';
import ScenicImage from './ScenicImage';

interface JourneyTimelineProps {
  selectedDay: number;
  onSelectDay: (dayNumber: number) => void;
  onOpenDay: (dayNumber: number) => void;
  viewMode: 'trail' | 'grid';
  onChangeViewMode: (mode: 'trail' | 'grid') => void;
}

interface Point {
  x: number;
  y: number;
}

const SERPENTINE_ROWS: {
  direction: 'ltr' | 'rtl';
  items: { day: number; col: number; offsetClass: string }[];
}[] = [
  {
    direction: 'ltr',
    items: [
      { day: 1, col: 0, offsetClass: 'md:translate-y-8' },
      { day: 2, col: 1, offsetClass: 'md:translate-y-2' },
      { day: 3, col: 2, offsetClass: 'md:-translate-y-3' },
      { day: 4, col: 3, offsetClass: 'md:translate-y-1' },
    ],
  },
  {
    direction: 'rtl',
    items: [
      { day: 8, col: 0, offsetClass: 'md:translate-y-7' },
      { day: 7, col: 1, offsetClass: 'md:translate-y-1' },
      { day: 6, col: 2, offsetClass: 'md:-translate-y-4' },
      { day: 5, col: 3, offsetClass: 'md:translate-y-2' },
    ],
  },
  {
    direction: 'ltr',
    items: [
      { day: 9, col: 0, offsetClass: 'md:translate-y-2' },
      { day: 10, col: 1, offsetClass: 'md:translate-y-6' },
      { day: 11, col: 2, offsetClass: 'md:translate-y-1' },
    ],
  },
];

/** Distinct outer ring style depending on day type (travel, adventure, sightseeing, arrival). */
function getRingTreatment(kind: DayCategoryKind): string {
  switch (kind) {
    case 'travel':
      return 'border-dashed';
    case 'adventure':
      return 'border-double border-[3px]';
    case 'sightseeing':
      return 'border-dotted border-2';
    case 'arrival':
      return 'border-solid border-2';
  }
}

/** Builds a smooth winding mountain-road SVG path connecting consecutive day coordinates. */
function buildWindingRoadPath(points: Point[], maxCount?: number): string {
  const limit = maxCount ? Math.min(maxCount, points.length) : points.length;
  if (limit < 2) return '';

  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 0; i < limit - 1; i++) {
    const p1 = points[i];
    const p2 = points[i + 1];
    const dy = Math.abs(p2.y - p1.y);
    const dx = Math.abs(p2.x - p1.x);

    if (dy > 90 && dx < 120) {
      const turnRight = i === 3;
      const bendOffset = turnRight ? 98 : -98;
      const ctrlX = (p1.x + p2.x) / 2 + bendOffset;
      d += ` C ${ctrlX.toFixed(1)} ${p1.y.toFixed(1)}, ${ctrlX.toFixed(1)} ${p2.y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
    } else {
      const midX = (p1.x + p2.x) / 2;
      d += ` C ${midX.toFixed(1)} ${p1.y.toFixed(1)}, ${midX.toFixed(1)} ${p2.y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
    }
  }
  return d;
}

export default function JourneyTimeline({
  selectedDay,
  onSelectDay,
  onOpenDay,
  viewMode,
  onChangeViewMode,
}: JourneyTimelineProps) {
  const [hoveredDay, setHoveredDay] = useState<number | null>(null);
  const canvasRef = useRef<HTMLDivElement | null>(null);
  const markerRefs = useRef<Record<number, HTMLButtonElement | null>>({});
  const [centers, setCenters] = useState<Point[]>([]);
  const [canvasSize, setCanvasSize] = useState({ width: 1100, height: 680 });

  const activeDayNumber = hoveredDay ?? selectedDay;
  const activeDay =
    ITINERARY_DAYS.find((d) => d.day === activeDayNumber) ?? ITINERARY_DAYS[0];

  const measureMarkers = useCallback(() => {
    const container = canvasRef.current;
    if (!container) return;

    const containerRect = container.getBoundingClientRect();
    if (containerRect.width === 0) return;

    const pts: Point[] = [];
    for (let dayNum = 1; dayNum <= ITINERARY_DAYS.length; dayNum++) {
      const btn = markerRefs.current[dayNum];
      if (!btn) continue;
      const r = btn.getBoundingClientRect();
      pts.push({
        x: r.left - containerRect.left + r.width / 2,
        y: r.top - containerRect.top + r.height / 2,
      });
    }

    if (pts.length === ITINERARY_DAYS.length) {
      setCanvasSize({
        width: containerRect.width,
        height: containerRect.height,
      });
      setCenters(pts);
    }
  }, []);

  useLayoutEffect(() => {
    if (viewMode !== 'trail') return;
    measureMarkers();

    const container = canvasRef.current;
    if (!container) return;

    const observer = new ResizeObserver(() => measureMarkers());
    observer.observe(container);
    window.addEventListener('resize', measureMarkers, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measureMarkers);
    };
  }, [measureMarkers, viewMode]);

  const handleMarkerMouseEnter = (dayNumber: number) => {
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      setHoveredDay(dayNumber);
      onSelectDay(dayNumber);
    }
  };

  const handleMarkerMouseLeave = () => {
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      setHoveredDay(null);
    }
  };

  const fullRoadPath = buildWindingRoadPath(centers);
  const progressRoadPath = buildWindingRoadPath(centers, activeDayNumber);

  return (
    <section
      id="timeline"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-[#050B16] via-[#091524] to-[#0A1D1B] atmosphere-grain overflow-x-clip"
    >
      {/* Subtle reactive atmosphere glow matching the currently focused destination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{ background: activeDay.theme.ambientGradient }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header & Controls */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#101E33]/80 border border-white/[0.08] px-3.5 py-1 text-xs font-medium text-[#BAE6FD]">
              <Compass
                size={13}
                style={{ color: activeDay.theme.accentHex }}
                aria-hidden="true"
              />
              <span className="font-heading uppercase tracking-[0.2em]">
                Interactive Mountain Trail
              </span>
            </div>
            <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-semibold text-white tracking-tight leading-[1.03]">
              11 Days Across the Himalayas
            </h2>
            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
              Trace the winding mountain trail from coastal rails to snowy Solang slopes,
              Parvati bonfires, and Amritsar’s golden waters. Hover any destination
              medallion to illuminate the route, or click to explore its story.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-end">
            <div
              className="inline-flex rounded-full bg-[#091322] border border-white/[0.08] p-1 shadow-inner"
              role="tablist"
              aria-label="Itinerary display mode"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'trail'}
                onClick={() => onChangeViewMode('trail')}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-heading text-xs font-semibold transition-all cursor-pointer ${
                  viewMode === 'trail'
                    ? 'bg-gradient-to-r from-[#F59E0B] to-[#F97316] text-[#050B16] shadow'
                    : 'text-[#CBD5E1] hover:text-white'
                }`}
              >
                <Route size={14} aria-hidden="true" />
                <span>Winding Trail</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'grid'}
                onClick={() => onChangeViewMode('grid')}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-heading text-xs font-semibold transition-all cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-gradient-to-r from-[#F59E0B] to-[#F97316] text-[#050B16] shadow'
                    : 'text-[#CBD5E1] hover:text-white'
                }`}
              >
                <LayoutGrid size={14} aria-hidden="true" />
                <span>Explore All Days</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Sleek Journey Progress Bar & Sequential Controls */}
        <div className="rounded-2xl bg-[#091322]/75 backdrop-blur-xl border border-white/[0.07] p-4 sm:p-5 shadow-[0_20px_50px_rgba(0,0,0,0.4)]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <span
                className="inline-flex items-center justify-center w-10 h-10 rounded-full font-heading text-xs font-bold shrink-0 transition-colors"
                style={{
                  backgroundColor: `${activeDay.theme.accentHex}22`,
                  color: activeDay.theme.accentHex,
                  boxShadow: `0 0 18px ${activeDay.theme.glowRgba}`,
                }}
              >
                {activeDay.dayPadded}
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-heading text-[11px] uppercase tracking-[0.18em] text-[#94A3B8]">
                    Journey Progress · Day {activeDay.day} of {ITINERARY_DAYS.length}
                  </p>
                  <span
                    className="hidden sm:inline-flex items-center gap-1 text-[10px] font-heading uppercase tracking-[0.14em] px-2 py-0.5 rounded-full bg-white/[0.05]"
                    style={{ color: activeDay.theme.accentHex }}
                  >
                    <Sparkles size={10} aria-hidden="true" />
                    {activeDay.theme.moodLabel}
                  </span>
                </div>
                <p className="text-sm sm:text-base font-semibold text-white mt-0.5">
                  {activeDay.routeTitle}{' '}
                  <span className="text-[#94A3B8] font-normal text-xs sm:text-sm ml-1">
                    · {activeDay.date}
                  </span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div
                className="flex flex-wrap items-center gap-1"
                role="group"
                aria-label="Quick select trip day"
              >
                {ITINERARY_DAYS.map((d) => {
                  const isCurrent = d.day === activeDayNumber;
                  const isCompleted = d.day < activeDayNumber;
                  return (
                    <button
                      key={d.day}
                      type="button"
                      onClick={() => {
                        onSelectDay(d.day);
                        onOpenDay(d.day);
                      }}
                      aria-label={`Day ${d.day}: ${d.routeTitle}`}
                      className={`w-7 h-7 rounded-full font-heading text-[11px] font-semibold transition-all cursor-pointer ${
                        isCurrent
                          ? 'text-[#050B16] scale-110 shadow-md'
                          : isCompleted
                          ? 'bg-[#163C32] text-[#BAE6FD] hover:brightness-125'
                          : 'bg-[#101E33] text-[#94A3B8] hover:text-white'
                      }`}
                      style={
                        isCurrent
                          ? {
                              backgroundColor: activeDay.theme.accentHex,
                              boxShadow: `0 0 16px ${activeDay.theme.glowRgba}`,
                            }
                          : undefined
                      }
                    >
                      {d.day}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-1.5 ml-auto sm:ml-2">
                <button
                  type="button"
                  disabled={activeDayNumber <= 1}
                  onClick={() => onSelectDay(Math.max(1, activeDayNumber - 1))}
                  aria-label="Previous day"
                  className="inline-flex items-center gap-1 rounded-full bg-[#101E33] hover:bg-[#163C32] disabled:opacity-35 disabled:pointer-events-none px-3 py-1.5 text-xs font-medium text-white transition-colors cursor-pointer"
                >
                  <ChevronLeft size={14} aria-hidden="true" />
                  <span className="hidden sm:inline">Prev</span>
                </button>
                <button
                  type="button"
                  disabled={activeDayNumber >= ITINERARY_DAYS.length}
                  onClick={() =>
                    onSelectDay(Math.min(ITINERARY_DAYS.length, activeDayNumber + 1))
                  }
                  aria-label="Next day"
                  className="inline-flex items-center gap-1 rounded-full bg-[#101E33] hover:bg-[#163C32] disabled:opacity-35 disabled:pointer-events-none px-3 py-1.5 text-xs font-medium text-white transition-colors cursor-pointer"
                >
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight size={14} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-4 h-1.5 w-full rounded-full bg-white/[0.07] overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              animate={{ width: `${(activeDayNumber / ITINERARY_DAYS.length) * 100}%` }}
              transition={{ type: 'spring', stiffness: 180, damping: 24 }}
              style={{
                background: `linear-gradient(90deg, #163C32, #7CD4FD, ${activeDay.theme.accentHex})`,
              }}
            />
          </div>
        </div>

        {/* Trail View vs Explore All Days */}
        {viewMode === 'grid' ? (
          <AllDaysGrid selectedDay={selectedDay} onOpenDay={onOpenDay} />
        ) : (
          <>
            {/* DESKTOP WINDING MOUNTAIN TRAIL */}
            <div
              ref={canvasRef}
              className="hidden md:block relative rounded-[2rem] bg-[#081220]/80 border border-white/[0.06] px-8 lg:px-14 py-16 shadow-[0_32px_90px_rgba(0,0,0,0.55)] overflow-visible"
            >
              {/* Destination-reactive atmospheric particle stage */}
              <div className="pointer-events-none absolute inset-0 rounded-[2rem] overflow-hidden">
                <AtmosphericParticles
                  key={activeDay.theme.particleVariant}
                  variant={activeDay.theme.particleVariant}
                  className="z-0 opacity-85"
                />
                <svg
                  viewBox="0 0 1200 720"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full opacity-25"
                >
                  <path
                    d="M0 590 L220 430 L380 510 L620 290 L860 460 L1050 320 L1200 430 L1200 720 L0 720 Z"
                    fill="#163C32"
                  />
                  <path
                    d="M0 640 L300 500 L520 580 L780 410 L1020 540 L1200 470 L1200 720 L0 720 Z"
                    fill="#050B16"
                  />
                </svg>
              </div>

              {/* Dynamic SVG Winding Mountain Road + Flowing Animated Dotted Trail */}
              {centers.length === ITINERARY_DAYS.length && (
                <svg
                  width={canvasSize.width}
                  height={canvasSize.height}
                  viewBox={`0 0 ${canvasSize.width} ${canvasSize.height}`}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10 overflow-visible"
                >
                  <defs>
                    <filter id="trailGlow" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="5" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Deep track shadow */}
                  <path
                    d={fullRoadPath}
                    fill="none"
                    stroke="#040812"
                    strokeWidth="16"
                    strokeLinecap="round"
                  />
                  {/* Alpine path ribbon */}
                  <path
                    d={fullRoadPath}
                    fill="none"
                    stroke="#13293D"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                  {/* Animated flowing dotted mountain route */}
                  <path
                    d={fullRoadPath}
                    fill="none"
                    stroke="rgba(186, 230, 253, 0.36)"
                    strokeWidth="2"
                    strokeDasharray="6 10"
                    strokeLinecap="round"
                    className="animate-trail-dash"
                  />

                  {/* Illuminated route path up to hovered/selected day */}
                  {progressRoadPath && (
                    <motion.path
                      d={progressRoadPath}
                      fill="none"
                      stroke={activeDay.theme.accentHex}
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      filter="url(#trailGlow)"
                      initial={false}
                      animate={{ stroke: activeDay.theme.accentHex }}
                      transition={{ duration: 0.45 }}
                    />
                  )}

                  {/* Glowing location beacons along midpoint trail joints */}
                  {centers.slice(0, -1).map((pt, idx) => {
                    const next = centers[idx + 1];
                    const mx = (pt.x + next.x) / 2;
                    const my = (pt.y + next.y) / 2;
                    const reached = idx + 1 < activeDayNumber;
                    if (Math.abs(next.y - pt.y) > 90 && Math.abs(next.x - pt.x) < 120) {
                      return null;
                    }
                    return (
                      <g key={idx}>
                        <circle
                          cx={mx}
                          cy={my}
                          r={reached ? 4.5 : 3}
                          fill={reached ? activeDay.theme.accentHex : '#7CD4FD'}
                          fillOpacity={reached ? 0.9 : 0.35}
                        />
                      </g>
                    );
                  })}
                </svg>
              )}

              {/* 3 Serpentine Rows of Circular Day Markers */}
              <div className="relative z-20 space-y-24 lg:space-y-28">
                {SERPENTINE_ROWS.map((row, rowIndex) => (
                  <div
                    key={rowIndex}
                    className="grid grid-cols-4 gap-6 lg:gap-10 items-center"
                  >
                    {row.items.map((slot) => {
                      const dayData = ITINERARY_DAYS.find((d) => d.day === slot.day)!;
                      const isHovered = hoveredDay === dayData.day;
                      const isSelected = selectedDay === dayData.day;
                      const isHighlighted = isHovered || isSelected;
                      const isVisited = dayData.day <= activeDayNumber;

                      const popAbove = rowIndex > 0;
                      const horizontalAlign =
                        slot.col === 0
                          ? 'left-0'
                          : slot.col === 3
                          ? 'right-0'
                          : 'left-1/2 -translate-x-1/2';

                      return (
                        <div
                          key={dayData.day}
                          className={`relative flex flex-col items-center ${slot.offsetClass}`}
                          onMouseEnter={() => handleMarkerMouseEnter(dayData.day)}
                          onMouseLeave={handleMarkerMouseLeave}
                        >
                          {/* Circular Destination Medallion with Spring Motion */}
                          <motion.button
                            ref={(el) => {
                              markerRefs.current[dayData.day] = el;
                            }}
                            type="button"
                            onClick={() => {
                              onSelectDay(dayData.day);
                              onOpenDay(dayData.day);
                            }}
                            animate={{
                              scale: isHighlighted ? 1.1 : 1,
                            }}
                            whileHover={{ scale: 1.12 }}
                            whileTap={{ scale: 0.96 }}
                            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                            aria-label={`Day ${dayData.day}: ${dayData.routeTitle} (${dayData.date}). Click for full itinerary.`}
                            className={`group relative w-32 h-32 lg:w-36 lg:h-36 rounded-full flex flex-col items-center justify-center p-3 text-center cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-white ${
                              isHighlighted ? 'z-30' : 'z-20'
                            }`}
                            style={{
                              boxShadow: isHighlighted
                                ? `0 0 42px ${dayData.theme.glowRgba}, 0 18px 34px rgba(0,0,0,0.6)`
                                : '0 14px 30px rgba(0,0,0,0.52)',
                            }}
                          >
                            {/* Scenic photo inside circular marker */}
                            <div className="absolute inset-0 rounded-full overflow-hidden">
                              <ScenicImage
                                src={dayData.image}
                                alt=""
                                fallbackGradient={dayData.fallbackGradient}
                                className={`w-full h-full transition-transform duration-700 ${
                                  isHighlighted ? 'scale-110' : 'scale-100'
                                }`}
                              />
                              <div
                                className={`absolute inset-0 transition-opacity duration-300 ${
                                  isHighlighted
                                    ? 'bg-gradient-to-b from-[#050B16]/50 via-[#050B16]/45 to-[#050B16]/85'
                                    : 'bg-gradient-to-b from-[#050B16]/72 via-[#050B16]/68 to-[#050B16]/92'
                                }`}
                              />
                            </div>

                            {/* Category-distinct outer ring treatment */}
                            <span
                              aria-hidden="true"
                              className={`absolute inset-0 rounded-full transition-colors duration-300 ${getRingTreatment(
                                dayData.categoryKind
                              )}`}
                              style={{
                                borderColor: isHighlighted
                                  ? dayData.theme.accentHex
                                  : isVisited
                                  ? `${dayData.theme.accentHex}99`
                                  : 'rgba(255,255,255,0.22)',
                              }}
                            />

                            {/* Soft glowing outer aura ring on active/selected */}
                            {isHighlighted && (
                              <motion.span
                                layoutId="selected-day-halo"
                                aria-hidden="true"
                                className="absolute -inset-2.5 rounded-full border border-dashed pointer-events-none"
                                style={{ borderColor: `${dayData.theme.accentHex}88` }}
                                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                              />
                            )}

                            {/* Medallion Typography & Activity Icon */}
                            <div className="relative z-10 flex flex-col items-center gap-1">
                              <span
                                className="font-heading text-[10px] font-bold tracking-[0.16em] uppercase px-2.5 py-0.5 rounded-full transition-colors"
                                style={
                                  isHighlighted
                                    ? {
                                        backgroundColor: dayData.theme.accentHex,
                                        color: '#050B16',
                                      }
                                    : {
                                        backgroundColor: 'rgba(5,11,22,0.78)',
                                        color: '#BAE6FD',
                                      }
                                }
                              >
                                DAY {dayData.dayPadded}
                              </span>

                              <DayIcon
                                name={dayData.icon}
                                size={20}
                                className="my-0.5 transition-colors"
                                style={{
                                  color: isHighlighted ? dayData.theme.accentHex : '#FFFFFF',
                                }}
                              />

                              <span className="font-heading text-[11px] lg:text-xs font-semibold text-white leading-tight line-clamp-2 max-w-[108px]">
                                {dayData.shortLabel}
                              </span>

                              <span className="font-heading text-[9px] tracking-[0.16em] text-[#CBD5E1]/90">
                                {dayData.shortDate}
                              </span>
                            </div>
                          </motion.button>

                          {/* Subtle Category & Mood Label below each circle */}
                          <span
                            className="mt-3 text-[11px] font-medium px-3 py-0.5 rounded-full transition-all"
                            style={
                              isHighlighted
                                ? {
                                    backgroundColor: `${dayData.theme.accentHex}20`,
                                    color: dayData.theme.accentHex,
                                  }
                                : {
                                    backgroundColor: 'rgba(9,19,34,0.65)',
                                    color: '#94A3B8',
                                  }
                            }
                          >
                            {dayData.category}
                          </span>

                          {/* Floating Hover Preview Card */}
                          <AnimatePresence>
                            {isHovered && (
                              <motion.div
                                initial={{
                                  opacity: 0,
                                  y: popAbove ? 12 : -12,
                                  scale: 0.94,
                                }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{
                                  opacity: 0,
                                  y: popAbove ? 8 : -8,
                                  scale: 0.95,
                                }}
                                transition={{ type: 'spring', stiffness: 340, damping: 26 }}
                                className={`pointer-events-none absolute ${horizontalAlign} ${
                                  popAbove
                                    ? 'bottom-[calc(100%+16px)]'
                                    : 'top-[calc(100%+16px)]'
                                } z-40 w-80 rounded-2xl bg-[#091322]/95 backdrop-blur-xl shadow-[0_26px_70px_rgba(0,0,0,0.8)] overflow-hidden text-left`}
                                style={{
                                  boxShadow: `0 26px 70px rgba(0,0,0,0.8), 0 0 0 1px ${dayData.theme.accentHex}70`,
                                }}
                              >
                                <div className="relative h-32 w-full overflow-hidden">
                                  <ScenicImage
                                    src={dayData.image}
                                    alt={dayData.routeTitle}
                                    fallbackGradient={dayData.fallbackGradient}
                                    className="w-full h-full"
                                  />
                                  <div className="absolute inset-0 bg-gradient-to-t from-[#091322] via-[#091322]/30 to-transparent" />
                                  <div className="absolute top-2.5 left-3 right-3 flex items-center justify-between gap-2">
                                    <span
                                      className="rounded-full px-2.5 py-0.5 font-heading text-[10px] font-bold text-[#050B16]"
                                      style={{ backgroundColor: dayData.theme.accentHex }}
                                    >
                                      DAY {dayData.dayPadded} · {dayData.date}
                                    </span>
                                  </div>
                                  <h4 className="absolute bottom-2.5 left-3.5 right-3.5 font-editorial text-2xl font-semibold text-white leading-none">
                                    {dayData.routeTitle}
                                  </h4>
                                </div>

                                <div className="p-4 space-y-2.5">
                                  <p className="text-xs italic text-[#BAE6FD]/90 leading-relaxed">
                                    {dayData.tagline}
                                  </p>

                                  <ul className="space-y-1">
                                    {dayData.activities.slice(0, 3).map((act) => (
                                      <li
                                        key={act}
                                        className="flex items-start gap-2 text-xs text-[#E2E8F0]"
                                      >
                                        <span
                                          className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                                          style={{ backgroundColor: dayData.theme.accentHex }}
                                        />
                                        <span>{act}</span>
                                      </li>
                                    ))}
                                    {dayData.activities.length > 3 && (
                                      <li className="text-[11px] font-heading text-[#94A3B8] pl-3.5">
                                        +{dayData.activities.length - 3} more activities
                                      </li>
                                    )}
                                  </ul>

                                  <div className="pt-2 border-t border-white/[0.08] flex items-center justify-between text-[11px]">
                                    <span className="text-[#94A3B8]">{dayData.theme.moodLabel}</span>
                                    <span
                                      className="font-semibold inline-flex items-center gap-1"
                                      style={{ color: dayData.theme.accentHex }}
                                    >
                                      Click to expand
                                      <ArrowUpRight size={12} />
                                    </span>
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>

            {/* MOBILE VERTICAL WINDING TIMELINE (Tap-to-expand) */}
            <div className="md:hidden relative">
              <div
                aria-hidden="true"
                className="absolute left-[37px] top-10 bottom-10 w-1.5 rounded-full bg-gradient-to-b from-[#F59E0B] via-[#7CD4FD]/60 to-[#163C32]"
              />

              <div className="space-y-5">
                {ITINERARY_DAYS.map((dayData: ItineraryDay) => {
                  const isSelected = selectedDay === dayData.day;
                  return (
                    <div key={dayData.day} className="relative flex items-center gap-3.5">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectDay(dayData.day);
                          onOpenDay(dayData.day);
                        }}
                        aria-label={`Day ${dayData.day}: ${dayData.routeTitle}. Tap to expand.`}
                        className="relative z-10 w-20 h-20 shrink-0 rounded-full overflow-hidden flex flex-col items-center justify-center border-2 transition-transform active:scale-95 cursor-pointer"
                        style={{
                          borderColor: isSelected
                            ? dayData.theme.accentHex
                            : 'rgba(124,212,253,0.45)',
                          boxShadow: isSelected
                            ? `0 0 24px ${dayData.theme.glowRgba}`
                            : undefined,
                        }}
                      >
                        <ScenicImage
                          src={dayData.image}
                          alt=""
                          fallbackGradient={dayData.fallbackGradient}
                          className="absolute inset-0 w-full h-full"
                        />
                        <div className="absolute inset-0 bg-[#050B16]/70" />
                        <div className="relative z-10 flex flex-col items-center">
                          <span
                            className="font-heading text-[9px] font-bold"
                            style={{ color: dayData.theme.accentHex }}
                          >
                            DAY {dayData.dayPadded}
                          </span>
                          <DayIcon name={dayData.icon} size={16} className="text-white my-0.5" />
                          <span className="font-heading text-[8px] text-[#E2E8F0]">
                            {dayData.shortDate}
                          </span>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          onSelectDay(dayData.day);
                          onOpenDay(dayData.day);
                        }}
                        className="flex-1 min-w-0 text-left rounded-2xl p-4 bg-[#091322]/90 transition-all active:scale-[0.99] cursor-pointer"
                        style={{
                          boxShadow: isSelected
                            ? `0 12px 30px rgba(0,0,0,0.5), 0 0 0 1px ${dayData.theme.accentHex}90`
                            : '0 8px 24px rgba(0,0,0,0.35), 0 0 0 1px rgba(255,255,255,0.07)',
                        }}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-1.5 mb-1.5">
                          <span
                            className="font-heading text-[10px] uppercase tracking-[0.12em] whitespace-nowrap"
                            style={{ color: dayData.theme.accentHex }}
                          >
                            {dayData.date}
                          </span>
                          <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#163C32]/90 text-[#BAE6FD]">
                            {dayData.category}
                          </span>
                        </div>

                        <h3 className="font-editorial text-2xl font-semibold text-white leading-tight">
                          {dayData.routeTitle}
                        </h3>

                        <p className="mt-1 text-xs text-[#CBD5E1] line-clamp-2">
                          {dayData.activities.join(' · ')}
                        </p>

                        <div className="mt-2.5 flex items-center justify-between text-[11px] text-[#94A3B8]">
                          <span>{dayData.theme.moodLabel}</span>
                          <span
                            className="inline-flex items-center gap-1 font-semibold"
                            style={{ color: dayData.theme.accentHex }}
                          >
                            Tap to view
                            <ArrowUpRight size={12} aria-hidden="true" />
                          </span>
                        </div>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Active Day Spotlight Strip beneath Winding Trail */}
            <motion.div
              key={activeDay.day}
              initial={{ opacity: 0.7, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl bg-[#091322]/85 backdrop-blur-xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-2xl"
              style={{
                boxShadow: `0 22px 55px rgba(0,0,0,0.5), 0 0 0 1px ${activeDay.theme.accentHex}38`,
              }}
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0 hidden sm:block">
                  <ScenicImage
                    src={activeDay.image}
                    alt={activeDay.routeTitle}
                    fallbackGradient={activeDay.fallbackGradient}
                    className="w-full h-full"
                  />
                </div>
                <div>
                  <div
                    className="flex flex-wrap items-center gap-2 text-xs font-heading uppercase tracking-[0.16em]"
                    style={{ color: activeDay.theme.accentHex }}
                  >
                    <MapPin size={12} aria-hidden="true" />
                    <span>
                      DAY {activeDay.dayPadded} · {activeDay.date}
                    </span>
                    <span className="text-[#94A3B8]">· {activeDay.theme.moodLabel}</span>
                  </div>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-white mt-0.5">
                    {activeDay.routeTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#CBD5E1] mt-0.5">
                    {activeDay.tagline}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenDay(activeDay.day)}
                className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-heading text-xs sm:text-sm font-bold text-[#050B16] shadow-lg transition-all hover:brightness-110 shrink-0 cursor-pointer"
                style={{
                  backgroundColor: activeDay.theme.accentHex,
                  boxShadow: `0 12px 30px ${activeDay.theme.glowRgba}`,
                }}
              >
                <span>Open Day {activeDay.dayPadded} Story</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
            </motion.div>
          </>
        )}
      </div>
    </section>
  );
}
