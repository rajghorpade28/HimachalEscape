import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Compass, MapPin, Navigation, RotateCcw } from 'lucide-react';
import { TRIP_META } from '../data/itineraryData';
import AtmosphericParticles from './AtmosphericParticles';
import AuthorSignature from './AuthorSignature';
import ScenicImage from './ScenicImage';
import TripCountdown from './TripCountdown';

interface HeroSectionProps {
  onOpenDay: (dayNumber: number) => void;
}

export default function HeroSection({ onOpenDay }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Layered parallax: mountain backdrop glides slower while foreground drifts upward cleanly
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.14]);
  const ridgeY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.15]);

  const scrollToTimeline = () => {
    const target = document.getElementById('timeline');
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#050B16]"
    >
      {/* Layer 0: Parallax Himalayan Snow Peaks */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <ScenicImage
          src={TRIP_META.heroImage}
          alt="Snow-covered Himalayan mountain ridge at cold blue-hour light"
          fallbackGradient="from-[#050B16] via-[#0F233A] to-[#163C32]"
          className="w-full h-full"
          loading="eager"
        />
      </motion.div>

      {/* Layer 1: Cold Blue-Hour & Warm Alpenglow Lighting Washes */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[2] bg-gradient-to-b from-[#050B16]/75 via-[#091322]/40 to-[#050B16]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[2] bg-[radial-gradient(ellipse_at_50%_28%,rgba(124,212,253,0.16),transparent_58%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[2] bg-[radial-gradient(ellipse_at_80%_60%,rgba(245,158,11,0.14),transparent_52%)]"
      />

      {/* Layer 2: Drifting Alpine Clouds & Atmospheric Mist */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[4] overflow-hidden">
        <div className="animate-cloud-slow absolute -top-8 -left-24 w-[65%] h-64 rounded-full bg-[#BAE6FD]/[0.07] blur-[72px]" />
        <div className="animate-cloud-reverse absolute top-1/4 -right-24 w-[60%] h-72 rounded-full bg-[#7CD4FD]/[0.08] blur-[80px]" />
        <div className="animate-cloud-slow absolute bottom-16 left-1/4 w-[55%] h-48 rounded-full bg-[#F8FAFC]/[0.05] blur-[65px]" />
      </div>

      {/* Layer 3: Gentle Snowfall, Bokeh Orbs, Icy Bubbles & Peak Sparkles */}
      <AtmosphericParticles variant="hero-snow" className="z-10" />

      {/* Layer 4: Foreground Parallax Mountain Ridge & Ground Fog Transition */}
      <motion.div
        style={{ y: ridgeY }}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 z-[12]"
      >
        <svg
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="w-full h-24 sm:h-36 block opacity-90"
        >
          <defs>
            <linearGradient id="heroMist" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#091322" stopOpacity="0.1" />
              <stop offset="55%" stopColor="#050B16" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#050B16" stopOpacity="1" />
            </linearGradient>
          </defs>
          <path
            d="M0 118 L180 58 L350 96 L560 32 L780 94 L980 42 L1190 88 L1340 52 L1440 84 L1440 160 L0 160 Z"
            fill="url(#heroMist)"
          />
        </svg>
      </motion.div>

      {/* Top Spacer for Floating Navigation */}
      <div className="h-20 relative z-20" />

      {/* Layer 5: Cinematic Typography & Focal Controls */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-20 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 flex flex-col items-center text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2.5 rounded-full bg-[#091322]/65 backdrop-blur-md border border-[#7CD4FD]/25 px-5 py-1.5 mb-7 shadow-lg"
        >
          <Compass size={14} className="text-[#F59E0B]" aria-hidden="true" />
          <span className="font-heading text-[11px] sm:text-xs tracking-[0.26em] text-[#E8F0F8] font-medium uppercase">
            {TRIP_META.dateDisplay}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="font-editorial text-5xl sm:text-7xl md:text-8xl lg:text-[6.25rem] font-semibold tracking-[0.03em] text-white leading-[0.95] drop-shadow-[0_14px_40px_rgba(0,0,0,0.75)]"
        >
          {TRIP_META.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.16 }}
          className="mt-5 font-heading text-xs sm:text-sm md:text-base tracking-[0.28em] uppercase text-[#FBBF24] font-semibold"
        >
          {TRIP_META.heroTagline}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22 }}
          className="mt-2 font-editorial italic text-xl sm:text-2xl text-[#E2E8F0]/90"
        >
          {TRIP_META.subtitle}
        </motion.p>

        {/* Author Signature */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-4"
        >
          <AuthorSignature variant="hero" />
        </motion.div>

        {/* Animated Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.28 }}
          className="mt-8"
        >
          <TripCountdown onOpenDay={onOpenDay} />
        </motion.div>

        {/* Primary CTA + Elegant Animated Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.34 }}
          className="mt-8 flex flex-col items-center gap-5"
        >
          <button
            type="button"
            onClick={scrollToTimeline}
            className="group relative inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#F97316] text-[#050B16] px-8 py-3.5 font-heading text-sm sm:text-base font-bold tracking-wide shadow-[0_14px_38px_rgba(245,158,11,0.36)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_18px_46px_rgba(249,115,22,0.48)] active:scale-[0.98] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>Explore Journey</span>
            <ArrowDown
              size={18}
              className="animate-float-cue transition-transform group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </button>

          {/* Subtle Mouse / Hairline Scroll Cue */}
          <button
            type="button"
            onClick={scrollToTimeline}
            aria-label="Scroll down to journey timeline"
            className="hidden sm:flex flex-col items-center gap-1.5 text-[10px] font-heading uppercase tracking-[0.22em] text-[#94A3B8] hover:text-white transition-colors cursor-pointer"
          >
            <span className="w-5 h-8 rounded-full border border-white/25 flex items-start justify-center p-1">
              <span className="w-1 h-2 rounded-full bg-[#7CD4FD] animate-float-cue" />
            </span>
          </button>
        </motion.div>
      </motion.div>

      {/* Subtle Floating Trip Overview Glass Ribbon */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.42 }}
        className="relative z-20 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-7 pt-3"
      >
        <div className="rounded-2xl bg-[#091322]/65 backdrop-blur-xl border border-white/[0.08] px-5 py-4 sm:px-7 sm:py-4 shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-3 flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#163C32]/90 flex items-center justify-center text-[#7CD4FD] shrink-0">
                <MapPin size={15} aria-hidden="true" />
              </div>
              <div>
                <p className="font-heading text-[10px] uppercase tracking-[0.2em] text-[#94A3B8]">
                  Starting Point
                </p>
                <p className="text-sm sm:text-base font-semibold text-white">
                  {TRIP_META.overview.startingPoint}
                </p>
              </div>
            </div>

            <div className="md:col-span-6 flex items-center gap-3 md:border-x md:border-white/[0.08] md:px-5">
              <div className="w-8 h-8 rounded-xl bg-[#F59E0B]/15 flex items-center justify-center text-[#FBBF24] shrink-0">
                <Navigation size={15} aria-hidden="true" />
              </div>
              <div>
                <p className="font-heading text-[10px] uppercase tracking-[0.2em] text-[#FBBF24]">
                  Main Destinations
                </p>
                <p className="text-sm text-[#E2E8F0] leading-snug">
                  {TRIP_META.overview.mainDestinations}
                </p>
              </div>
            </div>

            <div className="md:col-span-3 flex items-center gap-3 md:justify-end">
              <div className="w-8 h-8 rounded-xl bg-[#163C32]/90 flex items-center justify-center text-[#7CD4FD] shrink-0">
                <RotateCcw size={15} aria-hidden="true" />
              </div>
              <div>
                <p className="font-heading text-[10px] uppercase tracking-[0.2em] text-[#94A3B8]">
                  Return
                </p>
                <p className="text-sm sm:text-base font-semibold text-white">
                  {TRIP_META.overview.returnPoint}
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
