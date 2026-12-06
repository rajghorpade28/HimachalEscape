import { Feather } from 'lucide-react';
import { TRIP_META } from '../data/itineraryData';

interface AuthorSignatureProps {
  variant?: 'hero' | 'footer';
}

/** Displays a refined editorial author signature tailored for hero or footer placement. */
export default function AuthorSignature({ variant = 'hero' }: AuthorSignatureProps) {
  const isFooter = variant === 'footer';

  return (
    <div
      className={`inline-flex flex-col items-center ${
        isFooter ? 'gap-1.5 pt-1' : 'gap-1'
      }`}
    >
      <div className="inline-flex items-center gap-3">
        <span
          aria-hidden="true"
          className={`h-px bg-gradient-to-r from-transparent via-[#F59E0B]/60 to-[#FBBF24]/90 ${
            isFooter ? 'w-7 sm:w-16' : 'w-6 sm:w-12'
          }`}
        />

        <span
          className={`inline-flex items-center gap-2 ${
            isFooter
              ? 'px-2 py-0.5'
              : 'rounded-full px-3.5 py-1 bg-[#091322]/55 border border-[#F59E0B]/25 backdrop-blur-sm shadow-[0_8px_24px_rgba(0,0,0,0.35)]'
          }`}
        >
          <Feather
            size={isFooter ? 15 : 13}
            className="text-[#F59E0B] shrink-0"
            aria-hidden="true"
          />
          <span
            className={`font-signature font-semibold tracking-wide whitespace-nowrap text-[#FDE68A] drop-shadow-[0_2px_14px_rgba(245,158,11,0.3)] leading-none py-0.5 ${
              isFooter ? 'text-2xl sm:text-[2rem]' : 'text-lg sm:text-xl'
            }`}
          >
            {TRIP_META.signature}
          </span>
        </span>

        <span
          aria-hidden="true"
          className={`h-px bg-gradient-to-l from-transparent via-[#F59E0B]/60 to-[#FBBF24]/90 ${
            isFooter ? 'w-7 sm:w-16' : 'w-6 sm:w-12'
          }`}
        />
      </div>

      {isFooter && (
        <svg
          viewBox="0 0 180 12"
          fill="none"
          aria-hidden="true"
          className="w-40 sm:w-48 h-3 text-[#F59E0B]/70"
        >
          <path
            d="M4 8.5C46 2.5 112 1.5 176 6.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      )}
    </div>
  );
}
