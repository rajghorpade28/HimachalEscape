import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Compass, Flame, Mountain, Snowflake, Sparkles } from 'lucide-react';
import { DESTINATION_CHAPTERS, type DestinationChapter } from '../data/itineraryData';
import AtmosphericParticles from './AtmosphericParticles';
import ScenicImage from './ScenicImage';

interface DestinationsShowcaseProps {
  onOpenDay: (dayNumber: number) => void;
}

function getMoodBadgeIcon(chapter: DestinationChapter) {
  if (chapter.particleVariant === 'embers') {
    return <Flame size={12} aria-hidden="true" />;
  }
  if (chapter.particleVariant === 'alpine-blizzard' || chapter.particleVariant === 'hero-snow') {
    return <Snowflake size={12} aria-hidden="true" />;
  }
  if (chapter.particleVariant === 'golden') {
    return <Sparkles size={12} aria-hidden="true" />;
  }
  return <Mountain size={12} aria-hidden="true" />;
}

export default function DestinationsShowcase({
  onOpenDay,
}: DestinationsShowcaseProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section
      id="destinations"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-[#0A1D1B] via-[#081523] to-[#050B16] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#101E33]/80 border border-white/[0.08] px-3.5 py-1 text-xs font-medium text-[#BAE6FD]">
              <Compass size={13} className="text-[#F59E0B]" aria-hidden="true" />
              <span className="font-heading uppercase tracking-[0.2em]">
                Chapters of the North
              </span>
            </div>
            <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-semibold text-white leading-[1.03]">
              Distinct Worlds, One Journey
            </h2>
            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
              Every stop brings its own palette and atmosphere — from Chandigarh&apos;s
              serene lake and Kullu rapids to snowy Solang peaks, glowing Kasol campfires,
              and Amritsar&apos;s warm golden waters.
            </p>
          </div>
        </motion.div>

        {/* Asymmetric Editorial Destination Cards */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {DESTINATION_CHAPTERS.map((chapter, idx) => {
            const colSpan =
              idx === 0
                ? 'md:col-span-5'
                : idx === 1
                ? 'md:col-span-7'
                : idx === 2
                ? 'md:col-span-7'
                : idx === 3
                ? 'md:col-span-5'
                : idx === 4
                ? 'md:col-span-6'
                : 'md:col-span-6';

            const isHovered = hoveredId === chapter.id;
            const alwaysShowAmbient =
              chapter.id === 'solang' ||
              chapter.id === 'kasol-manikaran' ||
              chapter.id === 'amritsar';

            return (
              <motion.article
                key={chapter.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: Math.min(idx * 0.06, 0.28) }}
                onMouseEnter={() => setHoveredId(chapter.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => onOpenDay(chapter.primaryDay)}
                className={`${colSpan} group relative min-h-[340px] sm:min-h-[380px] rounded-3xl overflow-hidden cursor-pointer flex flex-col justify-end shadow-[0_24px_65px_rgba(0,0,0,0.55)] transition-transform duration-300 hover:-translate-y-1`}
                style={{
                  boxShadow: isHovered
                    ? `0 28px 70px rgba(0,0,0,0.7), 0 0 0 1px ${chapter.accentHex}88`
                    : '0 22px 55px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.07)',
                }}
              >
                {/* Destination Photography with Slow Hover Zoom */}
                <ScenicImage
                  src={chapter.image}
                  alt={`${chapter.name} — ${chapter.moodTitle}`}
                  fallbackGradient={chapter.fallbackGradient}
                  className="absolute inset-0 w-full h-full transition-transform duration-700 group-hover:scale-105"
                />

                {/* Cinematic Depth & Destination Mood Lighting Overlays */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#050B16] via-[#050B16]/55 to-[#050B16]/20"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-65 transition-opacity duration-500 group-hover:opacity-95"
                  style={{
                    background: `radial-gradient(circle at 80% 20%, ${chapter.accentHex}29, transparent 60%)`,
                  }}
                />

                {/* Selective Atmospheric Particles (Snow/Bubbles in Solang/Manali, Embers in Kasol, Gold in Amritsar) */}
                {(alwaysShowAmbient || isHovered) && (
                  <AtmosphericParticles
                    variant={chapter.particleVariant}
                    className="z-10"
                  />
                )}

                {/* Top Metadata Bar */}
                <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#050B16]/75 backdrop-blur-md px-3 py-1 font-heading text-[11px] font-semibold"
                    style={{ color: chapter.accentHex }}
                  >
                    {getMoodBadgeIcon(chapter)}
                    <span>{chapter.moodTitle}</span>
                  </span>

                  <span className="rounded-full bg-[#050B16]/75 backdrop-blur-md px-3 py-1 font-heading text-[11px] text-[#E2E8F0]">
                    {chapter.daysLabel} · {chapter.elevation}
                  </span>
                </div>

                {/* Editorial Content Footer */}
                <div className="relative z-20 p-6 sm:p-8 space-y-3">
                  <p className="font-heading text-[11px] uppercase tracking-[0.22em] text-[#CBD5E1]/90">
                    {chapter.regionTag}
                  </p>
                  <h3 className="font-editorial text-3xl sm:text-4xl font-semibold text-white leading-none">
                    {chapter.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#E2E8F0]/90 max-w-xl leading-relaxed">
                    {chapter.description}
                  </p>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {chapter.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-white/[0.08] backdrop-blur-sm px-2.5 py-1 text-[11px] text-[#F8FAFC]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <span
                      className="inline-flex items-center gap-1 font-heading text-xs font-semibold transition-transform group-hover:translate-x-1"
                      style={{ color: chapter.accentHex }}
                    >
                      <span>View Day {String(chapter.primaryDay).padStart(2, '0')}</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
