import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Luggage, Plus, RotateCcw, Sparkles, Trash2 } from 'lucide-react';
import { DEFAULT_PACKING_LIST } from '../data/itineraryData';

interface PackingItem {
  id: string;
  category: string;
  label: string;
  essential?: boolean;
  checked: boolean;
  custom?: boolean;
}

const STORAGE_KEY = 'himalayan-escape-packing-v2';

function buildInitialPackingItems(): PackingItem[] {
  return DEFAULT_PACKING_LIST.flatMap((group) =>
    group.items.map((item) => ({
      id: item.id,
      category: group.category,
      label: item.label,
      essential: item.essential,
      checked: false,
      custom: false,
    }))
  );
}

function loadPackingItems(): PackingItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('himalayan-escape-packing-v1');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Ignore storage errors
  }
  return buildInitialPackingItems();
}

export default function PackingChecklist() {
  const [items, setItems] = useState<PackingItem[]>(loadPackingItems);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [newItemLabel, setNewItemLabel] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage errors
    }
  }, [items]);

  const categories = ['All', ...Array.from(new Set(items.map((i) => i.category)))];

  const checkedCount = items.filter((i) => i.checked).length;
  const totalCount = items.length;
  const percent = totalCount > 0 ? Math.round((checkedCount / totalCount) * 100) : 0;

  const visibleItems =
    activeCategory === 'All'
      ? items
      : items.filter((i) => i.category === activeCategory);

  const toggleItem = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  const addItem = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newItemLabel.trim();
    if (!trimmed) return;
    const category =
      activeCategory === 'All' ? 'Clothes & Winter Wear' : activeCategory;
    setItems((prev) => [
      {
        id: `custom-${Date.now()}`,
        category,
        label: trimmed,
        checked: false,
        custom: true,
      },
      ...prev,
    ]);
    setNewItemLabel('');
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const resetChecklist = () => {
    setItems(buildInitialPackingItems());
    setActiveCategory('All');
  };

  return (
    <section
      id="packing"
      className="py-20 sm:py-24 bg-gradient-to-b from-[#050B16] to-[#081322]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl bg-[#091322]/85 backdrop-blur-xl border border-white/[0.07] p-6 sm:p-8 shadow-[0_24px_70px_rgba(0,0,0,0.45)] space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#163C32]/85 px-3.5 py-1 text-xs text-[#BAE6FD]">
                <Luggage size={13} className="text-[#F59E0B]" aria-hidden="true" />
                <span className="font-heading uppercase tracking-[0.2em]">
                  Expedition Gear Check
                </span>
              </div>
              <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-white">
                Packing Checklist
              </h2>
              <p className="text-sm text-[#CBD5E1] max-w-xl">
                Organized for Solang snow slopes, cold Parvati evenings, Golden Temple
                etiquette, and rail transit. Progress saves automatically in your browser.
              </p>
            </div>

            <div className="rounded-2xl bg-[#101E33]/90 border border-[#F59E0B]/30 px-6 py-4 text-center min-w-[164px] shrink-0">
              <span className="font-heading text-[10px] uppercase tracking-[0.2em] text-[#FBBF24] block">
                Packed
              </span>
              <span className="font-editorial text-4xl font-semibold text-white block leading-tight">
                {percent}%
              </span>
              <span className="font-heading text-[11px] text-[#7CD4FD] block">
                {checkedCount} of {totalCount} ready
              </span>
            </div>
          </div>

          <div className="h-2 w-full rounded-full bg-white/[0.07] overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#163C32] via-[#7CD4FD] to-[#F59E0B]"
              animate={{ width: `${percent}%` }}
              transition={{ type: 'spring', stiffness: 180, damping: 24 }}
            />
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-1">
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Packing categories"
            >
              {categories.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-full px-3.5 py-1.5 font-heading text-xs font-medium transition-all cursor-pointer ${
                      active
                        ? 'bg-gradient-to-r from-[#F59E0B] to-[#F97316] text-[#050B16] font-bold shadow'
                        : 'bg-[#101E33]/75 text-[#CBD5E1] hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={resetChecklist}
              className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8] hover:text-[#FBBF24] transition-colors self-start lg:self-auto cursor-pointer"
            >
              <RotateCcw size={13} aria-hidden="true" />
              <span>Reset List</span>
            </button>
          </div>

          <form onSubmit={addItem} className="flex flex-col sm:flex-row gap-2.5">
            <label htmlFor="new-packing-item" className="sr-only">
              Add custom packing item
            </label>
            <input
              id="new-packing-item"
              type="text"
              value={newItemLabel}
              onChange={(e) => setNewItemLabel(e.target.value)}
              placeholder="Add custom gear (e.g., Hand warmers, Polaroid film)..."
              className="flex-1 rounded-2xl bg-[#050B16]/85 border border-white/[0.1] px-4 py-2.5 text-sm text-white placeholder:text-[#94A3B8]/65 focus:outline-none focus:border-[#F59E0B]"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 rounded-2xl bg-[#163C32] hover:bg-[#1F4F42] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer"
            >
              <Plus size={15} aria-hidden="true" />
              <span>Add Gear</span>
            </button>
          </form>
        </motion.div>

        {/* Animated Checkbox Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {visibleItems.map((item) => (
            <motion.div
              key={item.id}
              layout
              className={`group flex items-center justify-between gap-3 rounded-2xl px-4 py-3.5 transition-all ${
                item.checked
                  ? 'bg-[#163C32]/45 text-[#94A3B8]'
                  : 'bg-[#091322]/85 hover:bg-[#101E33]/90 text-white'
              }`}
              style={{
                boxShadow: item.checked
                  ? '0 0 0 1px rgba(31, 79, 66, 0.7)'
                  : '0 0 0 1px rgba(255, 255, 255, 0.06)',
              }}
            >
              <button
                type="button"
                role="checkbox"
                aria-checked={item.checked}
                onClick={() => toggleItem(item.id)}
                className="flex-1 flex items-center gap-3.5 text-left cursor-pointer focus:outline-none"
              >
                <motion.span
                  animate={{ scale: item.checked ? [1, 1.16, 1] : 1 }}
                  transition={{ duration: 0.22 }}
                  className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                    item.checked
                      ? 'bg-[#F59E0B] border-[#F59E0B] text-[#050B16]'
                      : 'border-[#7CD4FD]/45 bg-[#050B16]/80 group-hover:border-[#F59E0B]'
                  }`}
                >
                  {item.checked && (
                    <svg
                      viewBox="0 0 16 16"
                      className="w-3.5 h-3.5"
                      fill="none"
                      aria-hidden="true"
                    >
                      <motion.path
                        d="M3.5 8.5L6.5 11.5L12.5 4.5"
                        stroke="#050B16"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.22 }}
                      />
                    </svg>
                  )}
                </motion.span>

                <div className="min-w-0">
                  <span
                    className={`text-sm block leading-snug ${
                      item.checked ? 'line-through opacity-65' : ''
                    }`}
                  >
                    {item.label}
                  </span>
                  <span className="font-heading text-[10px] text-[#94A3B8] flex items-center gap-1.5 mt-0.5">
                    <span>{item.category}</span>
                    {item.essential && (
                      <span className="inline-flex items-center gap-0.5 text-[#FBBF24]">
                        · <Sparkles size={9} aria-hidden="true" /> Essential
                      </span>
                    )}
                  </span>
                </div>
              </button>

              {item.custom && (
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  aria-label={`Remove ${item.label}`}
                  className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#F59E0B] hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <Trash2 size={14} aria-hidden="true" />
                </button>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
