import { motion } from 'framer-motion';
import { ArrowUp, Mountain } from 'lucide-react';
import { TRIP_META } from '../data/itineraryData';
import AtmosphericParticles from './AtmosphericParticles';
import AuthorSignature from './AuthorSignature';
import ScenicImage from './ScenicImage';

export default function Footer() {
  return (
    <footer className="relative min-h-[460px] flex items-center justify-center bg-[#050B16] text-white overflow-hidden">
      {/* Mountain Sunset / Sunrise Scenic Backdrop */}
      <div className="absolute inset-0 z-0">
        <ScenicImage
          src="/images/dest-manali-valley.jpg"
          alt="Himalayan peaks glowing at twilight sunrise"
          fallbackGradient="from-[#0B1C1E] via-[#2B1F2E] to-[#9A4318]"
          className="w-full h-full scale-[1.03] opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0B1C1E] via-[#091322]/65 to-[#050B16]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_75%,rgba(245,158,11,0.24),transparent_62%)]"
        />
      </div>

      <AtmosphericParticles variant="golden" className="z-10 opacity-75" />

      {/* Layered Mountain Silhouette Ridge */}
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 w-full h-24 sm:h-32 z-10"
      >
        <path
          d="M0 120 L180 62 L350 98 L560 36 L750 88 L960 28 L1150 84 L1320 46 L1440 96 L1440 160 L0 160 Z"
          fill="#050B16"
          fillOpacity="0.92"
        />
      </svg>

      {/* Closing Editorial Quote with Subtle Reveal Animation */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-6"
      >
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#091322]/80 border border-[#F59E0B]/35 text-[#FBBF24] shadow-lg">
          <Mountain size={20} aria-hidden="true" />
        </div>

        <blockquote className="font-editorial italic text-3xl sm:text-5xl md:text-[3.25rem] text-[#F8FAFC] leading-snug drop-shadow-md">
          &ldquo;{TRIP_META.footerQuoteLine1}
          <br />
          {TRIP_META.footerQuoteLine2}&rdquo;
        </blockquote>

        <AuthorSignature variant="footer" />

        <div className="space-y-1 pt-1">
          <p className="font-heading text-xs sm:text-sm tracking-[0.28em] uppercase text-[#FBBF24] font-semibold">
            {TRIP_META.footerBrand}
          </p>
          <p className="font-heading text-[11px] tracking-[0.24em] uppercase text-[#BAE6FD]/80">
            {TRIP_META.footerDate}
          </p>
        </div>

        <div className="pt-4">
          <a
            href="#hero"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#091322]/80 backdrop-blur-md hover:border-[#F59E0B]/70 px-6 py-2.5 font-heading text-xs font-medium text-[#E2E8F0] hover:text-white transition-all hover:-translate-y-0.5"
          >
            <ArrowUp size={14} className="text-[#F59E0B]" aria-hidden="true" />
            <span>Back to Summit</span>
          </a>
        </div>
      </motion.div>
    </footer>
  );
}
