import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bandage,
  Droplets,
  FlaskConical,
  Pill,
  Sparkles,
  Syringe,
  Wind,
} from 'lucide-react';
import { MEDICATION_FORMS, type MedicationFormItem } from '../data/pillpalData';

type Filter = 'all' | MedicationFormItem['category'];

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All Forms (13)' },
  { id: 'oral', label: 'Oral' },
  { id: 'liquid', label: 'Liquid' },
  { id: 'topical', label: 'Topical' },
  { id: 'specialized', label: 'Specialized' },
];

function iconForForm(name: string) {
  switch (name) {
    case 'Syrup':
    case 'Suspension':
      return FlaskConical;
    case 'Drops':
      return Droplets;
    case 'Injection':
      return Syringe;
    case 'Inhaler':
      return Wind;
    case 'Patch':
    case 'Cream':
    case 'Ointment':
      return Bandage;
    case 'Other':
      return Sparkles;
    default:
      return Pill;
  }
}

export function MedicationFormsSection() {
  const [filter, setFilter] = useState<Filter>('all');

  const items =
    filter === 'all'
      ? MEDICATION_FORMS
      : MEDICATION_FORMS.filter((item) => item.category === filter);

  return (
    <section id="forms" className="soft-aqua-wash py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="text-center">
          <span className="font-editorial text-4xl font-bold text-[#00796B] sm:text-5xl">
            chapter 04.
          </span>
          <p className="mt-2 text-sm font-semibold text-[#0B2A3C]">
            13 Supported Medication Forms
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-[#00796B] text-white shadow-sm'
                      : 'border border-white bg-white/80 text-[#5A6A70] hover:border-[#00796B] hover:text-[#00796B]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5"
        >
          <AnimatePresence mode="popLayout">
            {items.map((form) => {
              const Icon = iconForForm(form.name);
              return (
                <motion.div
                  layout
                  key={form.name}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.2 }}
                  whileHover={{ y: -3 }}
                  className="group rounded-3xl border border-white/90 bg-white/90 p-4 text-center shadow-sm transition-shadow hover:border-[#00796B]/40 hover:shadow-md"
                >
                  <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E0F2EF] text-[#00796B] transition group-hover:bg-[#00796B] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-sm font-bold text-[#0B2A3C]">
                    {form.name}
                  </h3>
                  <p className="mt-0.5 text-[11px] font-semibold text-[#00796B]">
                    {form.unitHint}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5A6A70]">
                    {form.summary}
                  </p>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
