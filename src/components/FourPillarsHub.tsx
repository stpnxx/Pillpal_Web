import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CalendarClock,
  Check,
  CheckCircle2,
  ClipboardCheck,
  PackageCheck,
  RotateCcw,
  Users,
} from 'lucide-react';

const FEATURES = [
  {
    id: 'schedule',
    num: '1',
    icon: CalendarClock,
    title: 'Smart Medicine Schedules',
    short: 'Daily, weekly, custom intervals, and as-needed reminders.',
    details:
      'Set up tablets, capsules, syrups, inhalers, drops, and more with clear dosages. Schedule daily routines, specific weekdays, custom intervals, or as-needed medicines with safe daily limits.',
    highlights: [
      '13 medicine forms supported',
      'Flexible daily & weekly plans',
      'As-needed dose limits',
    ],
  },
  {
    id: 'logging',
    num: '2',
    icon: ClipboardCheck,
    title: 'Easy Dose Check-Ins',
    short: 'Log on-time, late, or skipped doses and fix mistakes anytime.',
    details:
      'Tap once to record each dose as taken, late, or skipped, and add quick notes whenever needed. If you tap by mistake, you can easily update the record while keeping your history clear and accurate.',
    highlights: ['One-tap logging', 'Quick dose notes', 'Easy mistake fixes'],
  },
  {
    id: 'caresync',
    num: '3',
    icon: Users,
    title: 'CareSync Caregiver Sharing',
    short: 'Invite trusted caregivers with 3 access levels and instant pause.',
    details:
      'Invite licensed or personal caregivers using a secure code and pick exactly what they can see or help manage. Pause sharing anytime and always see who added or updated each medicine.',
    highlights: ['3 access levels', 'Pause anytime', 'Clear activity history'],
  },
  {
    id: 'inventory',
    num: '4',
    icon: PackageCheck,
    title: 'Supply, Refills & Costs',
    short: 'Track remaining supply, refill reminders, and medicine expenses.',
    details:
      'PillPal automatically updates your remaining supply as you log doses, reminds you before a medicine runs low, and keeps a simple record of your refills and medication costs in PHP.',
    highlights: ['Auto supply tracking', 'Low-stock alerts', 'Simple expense log'],
  },
];

type DoseStatus = 'upcoming' | 'taken';

const DEMO_DOSES = [
  {
    id: 'metformin',
    name: 'Metformin 500 mg',
    dose: '1 tablet · With breakfast',
    time: '08:00 AM',
    initial: 'taken' as DoseStatus,
  },
  {
    id: 'amlodipine',
    name: 'Amlodipine 5 mg',
    dose: '1 tablet · Midday',
    time: '12:30 PM',
    initial: 'upcoming' as DoseStatus,
  },
  {
    id: 'vitd',
    name: 'Vitamin D3 1000 IU',
    dose: '1 capsule · After dinner',
    time: '08:00 PM',
    initial: 'upcoming' as DoseStatus,
  },
];

export function FourPillarsHub() {
  const [selected, setSelected] = useState(FEATURES[0].id);
  const [doses, setDoses] = useState<Record<string, DoseStatus>>(() =>
    Object.fromEntries(DEMO_DOSES.map((d) => [d.id, d.initial]))
  );

  const activeFeature =
    FEATURES.find((p) => p.id === selected) ?? FEATURES[0];
  const takenCount = Object.values(doses).filter((s) => s === 'taken').length;
  const pct = Math.round((takenCount / DEMO_DOSES.length) * 100);

  return (
    <section id="pillars" className="soft-aqua-wash py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="font-editorial text-4xl font-bold text-[#00796B] sm:text-5xl">
            chapter 02.
          </span>
          <p className="mt-2 text-sm font-semibold text-[#0B2A3C]">
            How PillPal Works &amp; Interactive Dose Preview
          </p>
        </motion.div>

        {/* Clean numbered 2x2 interactive grid */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            const active = feature.id === selected;
            return (
              <motion.button
                key={feature.id}
                type="button"
                whileHover={{ y: -3 }}
                onClick={() => setSelected(feature.id)}
                className={`flex items-start gap-4 rounded-3xl border p-5 text-left transition ${
                  active
                    ? 'border-[#00796B] bg-white shadow-lg shadow-[#00796B]/12'
                    : 'border-white/90 bg-white/75 hover:bg-white'
                }`}
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl font-editorial text-lg font-bold ${
                    active
                      ? 'bg-[#00796B] text-white'
                      : 'bg-[#E0F2EF] text-[#005F54]'
                  }`}
                >
                  {feature.num}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#0B2A3C]">
                      {feature.title}
                    </h3>
                    <Icon className="h-4 w-4 shrink-0 text-[#00796B]" />
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#5A6A70]">
                    {feature.short}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Active Feature Details + Interactive Dose Simulator */}
        <div id="simulator" className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="rounded-3xl border border-white/90 bg-white p-6 shadow-md lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFeature.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                <span className="inline-block rounded-full bg-[#E0F2EF] px-3 py-1 text-[11px] font-bold text-[#005F54]">
                  Feature 0{activeFeature.num}
                </span>
                <h3 className="mt-3 text-xl font-bold text-[#0B2A3C]">
                  {activeFeature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5A6A70]">
                  {activeFeature.details}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {activeFeature.highlights.map((h) => (
                    <span
                      key={h}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#F1F9F8] px-3 py-1 text-xs font-semibold text-[#005F54]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#2E9B6F]" />
                      {h}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="rounded-3xl border border-[#00796B]/20 bg-white/90 p-5 shadow-md lg:col-span-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-[#00796B]">
                  Try Interactive Logging
                </p>
                <p className="text-[11px] text-[#5A6A70]">
                  Tap a dose to update today&apos;s progress
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-editorial text-xl font-bold text-[#005F54]">
                  {pct}%
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setDoses(
                      Object.fromEntries(DEMO_DOSES.map((d) => [d.id, d.initial]))
                    )
                  }
                  title="Reset"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-[#C9D8D6] bg-[#F6FAFA] text-[#5A6A70] hover:text-[#00796B]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#E0F2EF]">
              <motion.div
                animate={{ width: `${pct}%` }}
                transition={{ type: 'spring', stiffness: 120, damping: 18 }}
                className="h-full rounded-full bg-[#00796B]"
              />
            </div>

            <div className="mt-3.5 space-y-2">
              {DEMO_DOSES.map((dose) => {
                const isTaken = doses[dose.id] === 'taken';
                return (
                  <button
                    key={dose.id}
                    type="button"
                    onClick={() =>
                      setDoses((prev) => ({
                        ...prev,
                        [dose.id]: prev[dose.id] === 'taken' ? 'upcoming' : 'taken',
                      }))
                    }
                    className={`flex w-full items-center justify-between rounded-2xl border px-3.5 py-2.5 text-left transition ${
                      isTaken
                        ? 'border-[#2E9B6F]/40 bg-[#E3F4EC]'
                        : 'border-[#EAF5F2] bg-[#F6FAFA] hover:border-[#00796B]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-full ${
                          isTaken
                            ? 'bg-[#2E9B6F] text-white'
                            : 'border border-[#C9D8D6] bg-white'
                        }`}
                      >
                        {isTaken && <Check className="h-3.5 w-3.5" />}
                      </span>
                      <div>
                        <p className="text-xs font-bold text-[#0B2A3C]">
                          {dose.name}
                        </p>
                        <p className="text-[11px] text-[#5A6A70]">{dose.dose}</p>
                      </div>
                    </div>
                    <span className="text-[11px] font-semibold text-[#005F54]">
                      {dose.time}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
