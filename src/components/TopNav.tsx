import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Mountain, X } from 'lucide-react';

interface TopNavProps {
  selectedDay: number;
  onJumpToAllDays: () => void;
}

const NAV_LINKS = [
  { id: 'hero', href: '#hero', label: 'Overview' },
  { id: 'timeline', href: '#timeline', label: 'Journey' },
  { id: 'destinations', href: '#destinations', label: 'Destinations' },
  { id: 'packing', href: '#packing', label: 'Packing' },
  { id: 'essentials', href: '#essentials', label: 'Essentials' },
];

export default function TopNav({ selectedDay, onJumpToAllDays }: TopNavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const sectionIds = NAV_LINKS.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'py-2.5 bg-[#050B16]/85 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_10px_35px_rgba(0,0,0,0.45)]'
          : 'py-4 bg-gradient-to-b from-[#050B16]/80 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
        <a
          href="#hero"
          className="flex items-center gap-2.5 text-white hover:opacity-90 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded-lg shrink-0"
        >
          <span className="w-8 h-8 rounded-full bg-[#163C32] border border-[#7CD4FD]/30 flex items-center justify-center text-[#FBBF24]">
            <Mountain size={16} aria-hidden="true" />
          </span>
          <span className="font-heading text-xs sm:text-sm font-semibold tracking-[0.16em] uppercase">
            Himalayan Escape
          </span>
        </a>

        {/* Desktop Active Section Indicator Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1 rounded-full bg-[#091322]/75 backdrop-blur-md border border-white/[0.08] p-1"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative px-4 py-1.5 rounded-full font-heading text-xs font-medium tracking-wide transition-colors ${
                  isActive ? 'text-[#050B16] font-semibold' : 'text-[#CBD5E1] hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#F97316]"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
          <button
            type="button"
            onClick={onJumpToAllDays}
            className="ml-1 px-3.5 py-1.5 rounded-full font-heading text-xs font-medium tracking-wide text-[#7CD4FD] hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
          >
            All 11 Days
          </button>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#timeline"
            className="inline-flex items-center gap-2 rounded-full bg-[#091322]/80 border border-white/[0.1] px-3.5 py-1.5 text-xs text-[#E2E8F0] hover:border-[#F59E0B]/60 transition-colors"
          >
            <span className="w-2 h-2 rounded-full bg-[#F59E0B]" aria-hidden="true" />
            <span className="font-heading text-[11px] tracking-[0.1em]">
              DAY {String(selectedDay).padStart(2, '0')} / 11
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#091322]/80 border border-white/[0.1] text-[#E2E8F0] hover:text-white cursor-pointer"
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18 }}
            className="lg:hidden mx-4 mt-2.5 rounded-2xl bg-[#091322]/95 backdrop-blur-xl border border-white/[0.1] p-3 shadow-2xl flex flex-wrap gap-2"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3.5 py-2 rounded-xl font-heading text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-gradient-to-r from-[#F59E0B] to-[#F97316] text-[#050B16] font-bold'
                      : 'bg-[#101E33]/80 text-[#CBD5E1] hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onJumpToAllDays();
              }}
              className="px-3.5 py-2 rounded-xl font-heading text-xs font-semibold bg-[#163C32] text-[#7CD4FD] cursor-pointer"
            >
              All 11 Days
            </button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
