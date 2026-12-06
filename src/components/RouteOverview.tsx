import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Compass, MapPin, Mountain } from 'lucide-react';
import { ROUTE_STOPS, type RouteStop } from '../data/itineraryData';

interface RouteOverviewProps {
  onOpenDay: (dayNumber: number) => void;
}

function buildElevationCurve(stops: RouteStop[]): string {
  if (stops.length < 2) return '';
  const pts = stops.map((s) => ({ x: s.xPercent * 10, y: s.yPercent * 3.6 }));
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const mx = (p1.x + p2.x) / 2;
    d += ` C ${mx} ${p1.y}, ${mx} ${p2.y}, ${p2.x} ${p2.y}`;
  }
  return d;
}

export default function RouteOverview({ onOpenDay }: RouteOverviewProps) {
  const [activeStopId, setActiveStopId] = useState<string>('solang');
  const activeStop =
    ROUTE_STOPS.find((s) => s.id === activeStopId) ?? ROUTE_STOPS[0];

  const curvePath = buildElevationCurve(ROUTE_STOPS);
  const areaPath = `${curvePath} L ${ROUTE_STOPS[ROUTE_STOPS.length - 1].xPercent * 10} 360 L ${ROUTE_STOPS[0].xPercent * 10} 360 Z`;

  return (
    <section
      id="route"
      className="py-16 sm:py-24 bg-[#050B16]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#101E33]/80 border border-white/[0.08] px-3.5 py-1 text-xs text-[#BAE6FD]">
              <Compass size={13} className="text-[#F59E0B]" aria-hidden="true" />
              <span className="font-heading uppercase tracking-[0.2em]">
                Journey Map & Elevation
              </span>
            </div>
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-white">
              The Complete Mountain Route
            </h2>
            <p className="text-sm sm:text-base text-[#CBD5E1]">
              Trace every ascent and descent in journey order — from coastal Mumbai up to
              2,560 m at Solang Valley and across Punjab before returning home.
            </p>
          </div>

          <div className="rounded-2xl bg-[#091322]/85 border border-white/[0.07] px-4 py-3 flex items-center gap-3 self-start">
            <Mountain size={18} className="text-[#7CD4FD] shrink-0" aria-hidden="true" />
            <div>
              <p className="font-heading text-[10px] uppercase tracking-[0.18em] text-[#94A3B8]">
                Highest Point
              </p>
              <p className="text-sm font-semibold text-white">
                2,560 m · Solang Valley
              </p>
            </div>
          </div>
        </motion.div>

        {/* Animated Route Circuit SVG */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl bg-[#091322]/80 border border-white/[0.07] p-5 sm:p-8 shadow-[0_26px_70px_rgba(0,0,0,0.5)] space-y-6"
        >
          <div className="relative w-full overflow-x-auto pb-2">
            <div className="min-w-[680px]">
              <svg
                viewBox="0 0 1000 360"
                className="w-full h-auto overflow-visible"
                role="img"
                aria-label="Animated destination route map from Mumbai through Himachal and Amritsar back to Mumbai"
              >
                <defs>
                  <linearGradient id="elevationFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7CD4FD" stopOpacity="0.2" />
                    <stop offset="55%" stopColor="#163C32" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#050B16" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="routeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#F59E0B" />
                    <stop offset="55%" stopColor="#7CD4FD" />
                    <stop offset="100%" stopColor="#F97316" />
                  </linearGradient>
                </defs>

                {[90, 180, 270].map((y) => (
                  <line
                    key={y}
                    x1="20"
                    y1={y}
                    x2="980"
                    y2={y}
                    stroke="rgba(186, 230, 253, 0.08)"
                    strokeDasharray="4 6"
                  />
                ))}

                <path d={areaPath} fill="url(#elevationFill)" />

                {/* Animated drawing route path */}
                <motion.path
                  d={curvePath}
                  fill="none"
                  stroke="url(#routeGrad)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 1.5, ease: 'easeInOut' }}
                />

                {/* Animated flowing dotted overlay */}
                <path
                  d={curvePath}
                  fill="none"
                  stroke="rgba(248, 250, 252, 0.55)"
                  strokeWidth="1.5"
                  strokeDasharray="4 10"
                  className="animate-trail-dash"
                />

                {/* Pulsing Interactive Stop Markers */}
                {ROUTE_STOPS.map((stop) => {
                  const cx = stop.xPercent * 10;
                  const cy = stop.yPercent * 3.6;
                  const isActive = stop.id === activeStop.id;
                  const labelAbove = stop.yPercent < 42;

                  return (
                    <g
                      key={stop.id}
                      onClick={() => {
                        setActiveStopId(stop.id);
                        onOpenDay(stop.days[0]);
                      }}
                      onMouseEnter={() => setActiveStopId(stop.id)}
                      className="cursor-pointer"
                    >
                      {isActive && (
                        <circle
                          cx={cx}
                          cy={cy}
                          r="18"
                          fill="#F59E0B"
                          fillOpacity="0.22"
                        >
                          <animate
                            attributeName="r"
                            values="12;20;12"
                            dur="2.4s"
                            repeatCount="indefinite"
                          />
                        </circle>
                      )}
                      <circle
                        cx={cx}
                        cy={cy}
                        r={isActive ? 9 : 6}
                        fill={isActive ? '#F59E0B' : '#091322'}
                        stroke={isActive ? '#FFFFFF' : '#7CD4FD'}
                        strokeWidth="2.5"
                      />

                      <text
                        x={cx}
                        y={labelAbove ? cy - 22 : cy + 26}
                        textAnchor="middle"
                        fill={isActive ? '#FFFFFF' : '#CBD5E1'}
                        fontSize="13"
                        fontWeight={isActive ? '700' : '500'}
                        fontFamily="Space Grotesk, Manrope, sans-serif"
                      >
                        {stop.name}
                      </text>
                      <text
                        x={cx}
                        y={labelAbove ? cy - 38 : cy + 42}
                        textAnchor="middle"
                        fill="#7CD4FD"
                        fontSize="10"
                        fontFamily="Space Grotesk, sans-serif"
                      >
                        {stop.elevation}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          <div className="pt-4 border-t border-white/[0.07] flex flex-wrap items-center gap-2">
            {ROUTE_STOPS.map((stop, idx) => {
              const isActive = stop.id === activeStop.id;
              return (
                <div key={stop.id} className="inline-flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveStopId(stop.id);
                      onOpenDay(stop.days[0]);
                    }}
                    className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-r from-[#F59E0B] to-[#F97316] text-[#050B16] font-bold shadow-md'
                        : 'bg-[#101E33]/80 text-[#E2E8F0] hover:bg-[#163C32]'
                    }`}
                  >
                    <MapPin size={12} aria-hidden="true" />
                    <span>{stop.name}</span>
                    <span className="font-heading text-[10px] opacity-80">
                      D{stop.days.join('/')}
                    </span>
                  </button>
                  {idx < ROUTE_STOPS.length - 1 && (
                    <ArrowRight
                      size={13}
                      className="text-[#7CD4FD]/50 shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
