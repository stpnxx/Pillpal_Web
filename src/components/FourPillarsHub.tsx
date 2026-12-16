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

const PILLARS = [
  {
    id: 'schedule',
    num: '1',
    icon: CalendarClock,
    title: 'Medication & Schedule Engine',
    short: 'Daily, selected weekdays, custom intervals & PRN safety limits.',
    details:
      'Supports 13 medication forms with structured strength and dose units. Generates patient-timezone schedules across daily, weekday, custom hourly/daily/weekly rules, plus as-needed (PRN) max-daily and minimum-interval limits.',
    highlights: ['Timezone-aware horizon', 'PRN interval guards', 'Atomic schedule saves'],
  },
  {
    id: 'logging',
    num: '2',
    icon: ClipboardCheck,
    title: 'Audited Dose Logging',
    short: 'On-time, late, skipped, missed tracking with full correction trail.',
    details:
      'Every scheduled or PRN dose log is timestamped and preserved. Corrections record an audited entry and automatically reconcile inventory without overwriting original history.',
    highlights: ['Immutable audit trail', 'Note editing', 'Auto missed-dose checks'],
  },
  {
    id: 'caresync',
    num: '3',
    icon: Users,
    title: 'CareSync Caregiver Network',
    short: 'Invitation-based sharing with 3 access modes & instant pause.',
    details:
      'Care recipients invite family or caregivers via secure codes and control 8 individual permissions. Every caregiver action is attributed by actor name and role.',
    highlights: ['3 access modes', 'Pausable with auto-resume', 'FCM push alerts'],
  },
  {
    id: 'inventory',
    num: '4',
    icon: PackageCheck,
    title: 'Inventory, Refills & Expenses',
    short: 'Live remaining stock, refill alerts, and PHP expense tracking.',
    details:
      'Doses automatically deduct from remaining stock via a ledgered adjustment system. Low-stock thresholds trigger refill alerts and link seamlessly to PHP expense records.',
    highlights: ['Ledgered stock adjustments', 'Refill thresholds', 'PHP expense records'],
  },
];

type DoseStatus = 'upcoming' | 'taken';

const DEMO_DOSES = [
  { id: 'metformin', name: 'Metformin 500 mg', dose: '1 tablet · With breakfast', time: '08:00 AM', initial: 'taken' as DoseStatus },
  { id: 'amlodipine', name: 'Amlodipine 5 mg', dose: '1 tablet · Midday', time: '12:30 PM', initial: 'upcoming' as DoseStatus },
  { id: 'vitd', name: 'Vitamin D3 1000 IU', dose: '1 capsule · After dinner', time: '08:00 PM', initial: 'upcoming' as DoseStatus },
];

export function FourPillarsHub() {
  const [selected, setSelected] = useState(PILLARS[0].id);
  const [doses, setDoses] = useState<Record<string, DoseStatus>>(() =>
    Object.fromEntries(DEMO_DOSES.map((d) => [d.id, d.initial]))
  );

  const activePillar = PILLARS.find((p) => p.id === selected) ?? PILLARS[0];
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
            4-Pillar Architecture &amp; Interactive Dose Preview
          </p>
        </motion.div>

        {/* Clean numbered 2x2 interactive grid (exact numbered card feel from reference) */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            const active = pillar.id === selected;
            return (
              <motion.button
                key={pillar.id}
                type="button"
                whileHover={{ y: -3 }}
                onClick={() => setSelected(pillar.id)}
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
                  {pillar.num}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#0B2A3C]">
                      {pillar.title}
                    </h3>
                    <Icon className="h-4 w-4 shrink-0 text-[#00796B]" />
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#5A6A70]">
                    {pillar.short}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Active Pillar Spec + Interactive Dose Simulator */}
        <div id="simulator" className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="rounded-3xl border border-white/90 bg-white p-6 shadow-md lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePillar.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                <span className="inline-block rounded-full bg-[#E0F2EF] px-3 py-1 text-[11px] font-bold text-[#005F54]">
                  Pillar 0{activePillar.num} Details
                </span>
                <h3 className="mt-3 text-xl font-bold text-[#0B2A3C]">
                  {activePillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5A6A70]">
                  {activePillar.details}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {activePillar.highlights.map((h) => (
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
