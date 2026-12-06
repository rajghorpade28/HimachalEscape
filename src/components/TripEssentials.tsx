import { motion } from 'framer-motion';
import { CalendarRange, Home, ShieldAlert, TrainFront } from 'lucide-react';
import { TRIP_ESSENTIALS } from '../data/itineraryData';

export default function TripEssentials() {
  return (
    <section
      id="essentials"
      className="py-20 sm:py-24 bg-gradient-to-b from-[#081322] via-[#091824] to-[#0B1C1E]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="space-y-2 max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-[#101E33]/80 border border-white/[0.08] px-3.5 py-1 text-xs text-[#BAE6FD]">
            <CalendarRange size={13} className="text-[#F59E0B]" aria-hidden="true" />
            <span className="font-heading uppercase tracking-[0.2em]">
              Field Notes & Transit
            </span>
          </div>
          <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-white">
            Trip Essentials
          </h2>
          <p className="text-sm sm:text-base text-[#CBD5E1]">
            Key travel dates, outbound and return rail arrival details, and practical
            mountain reminders at a glance.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl bg-[#091322]/85 border border-white/[0.07] p-6 space-y-4 shadow-[0_20px_50px_rgba(0,0,0,0.4)] hover:-translate-y-1 transition-transform"
          >
            <div className="w-10 h-10 rounded-2xl bg-[#163C32] flex items-center justify-center text-[#FBBF24]">
              <TrainFront size={19} aria-hidden="true" />
            </div>
            <div>
              <p className="font-heading text-[10px] uppercase tracking-[0.2em] text-[#7CD4FD]">
                Departure & Travel Dates
              </p>
              <h3 className="font-editorial text-2xl font-semibold text-white mt-1">
                {TRIP_ESSENTIALS.datesSummary}
              </h3>
            </div>
            <ul className="space-y-2.5 text-sm text-[#CBD5E1]">
              {TRIP_ESSENTIALS.departureDetails.map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#F59E0B] shrink-0" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="rounded-3xl bg-[#091322]/85 border border-white/[0.07] p-6 space-y-4 shadow-[0_20px_50px_rgba(0,0,0,0.4)] hover:-translate-y-1 transition-transform"
          >
            <div className="w-10 h-10 rounded-2xl bg-[#F59E0B]/15 flex items-center justify-center text-[#FBBF24]">
              <Home size={19} aria-hidden="true" />
            </div>
            <div>
              <p className="font-heading text-[10px] uppercase tracking-[0.2em] text-[#FBBF24]">
                Return Train & Arrival
              </p>
              <h3 className="font-editorial text-2xl font-semibold text-white mt-1">
                Bandra Terminus (BDTS) · 9:15 AM
              </h3>
            </div>
            <ul className="space-y-2.5 text-sm text-[#CBD5E1]">
              {TRIP_ESSENTIALS.returnDetails.map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#7CD4FD] shrink-0" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="rounded-3xl bg-[#091322]/85 border border-white/[0.07] p-6 space-y-4 shadow-[0_20px_50px_rgba(0,0,0,0.4)] hover:-translate-y-1 transition-transform"
          >
            <div className="w-10 h-10 rounded-2xl bg-[#101E33] flex items-center justify-center text-[#BAE6FD]">
              <ShieldAlert size={19} aria-hidden="true" />
            </div>
            <div>
              <p className="font-heading text-[10px] uppercase tracking-[0.2em] text-[#7CD4FD]">
                Expedition Advisory
              </p>
              <h3 className="font-editorial text-2xl font-semibold text-white mt-1">
                Important Reminders
              </h3>
            </div>
            <ul className="space-y-2.5 text-sm text-[#CBD5E1]">
              {TRIP_ESSENTIALS.reminders.map((tip) => (
                <li key={tip} className="flex items-start gap-2.5">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#F59E0B] shrink-0" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
