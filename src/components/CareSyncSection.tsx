import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, PauseCircle, Shield } from 'lucide-react';
import {
  ALL_CARESYNC_PERMISSIONS,
  CARESYNC_MODES,
  type CareSyncMode,
} from '../data/pillpalData';

export function CareSyncSection() {
  const [selectedMode, setSelectedMode] = useState<CareSyncMode['id']>('monitor');
  const activeMode =
    CARESYNC_MODES.find((m) => m.id === selectedMode) ?? CARESYNC_MODES[1];

  return (
    <section id="caresync" className="py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="font-editorial text-4xl font-bold text-[#00796B] sm:text-5xl">
            chapter 03.
          </span>
          <p className="mt-2 text-sm font-semibold text-[#0B2A3C]">
            CareSync Access Modes &amp; Granular Permissions
          </p>
        </motion.div>

        <div className="luminous-teal-band mt-10 rounded-[2rem] p-6 shadow-xl shadow-[#005F54]/15 sm:p-8 lg:p-10">
          <div className="grid items-start gap-6 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-5">
              <p className="text-xs font-semibold tracking-wider text-[#E0F2EF] uppercase">
                Select an Access Mode
              </p>
              {CARESYNC_MODES.map((mode) => {
                const active = mode.id === selectedMode;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setSelectedMode(mode.id)}
                    className={`flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-left transition ${
                      active
                        ? 'bg-white text-[#0B2A3C] shadow-lg'
                        : 'bg-white/15 text-white hover:bg-white/25'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-bold">{mode.label}</p>
                      <p
                        className={`text-xs ${
                          active ? 'text-[#5A6A70]' : 'text-[#E0F2EF]/85'
                        }`}
                      >
                        {mode.tagline}
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                        active
                          ? 'bg-[#00796B] text-white'
                          : 'bg-white/20 text-white'
                      }`}
                    >
                      {mode.permissions.length}/8
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMode.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                  className="rounded-3xl bg-white p-6 shadow-lg"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EAF5F2] pb-4">
                    <div className="flex items-center gap-2">
                      <Shield className="h-5 w-5 text-[#00796B]" />
                      <h3 className="text-lg font-bold text-[#0B2A3C]">
                        {activeMode.label} Mode
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E0F2EF] px-3 py-1 text-xs font-semibold text-[#005F54]">
                      <PauseCircle className="h-3.5 w-3.5" />
                      Pausable Anytime
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#5A6A70]">
                    {activeMode.description}
                  </p>

                  <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                    {ALL_CARESYNC_PERMISSIONS.map((perm) => {
                      const granted = activeMode.permissions.includes(perm);
                      return (
                        <div
                          key={perm}
                          className={`flex items-center gap-2.5 rounded-full border px-3.5 py-2 text-xs font-medium transition ${
                            granted
                              ? 'border-[#2E9B6F]/35 bg-[#E3F4EC]/80 text-[#0B2A3C]'
                              : 'border-[#EAF5F2] bg-[#F6FAFA] text-[#5A6A70]/50 line-through'
                          }`}
                        >
                          <span
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                              granted
                                ? 'bg-[#2E9B6F] text-white'
                                : 'bg-[#C9D8D6] text-white'
                            }`}
                          >
                            <Check className="h-2.5 w-2.5" />
                          </span>
                          <span>{perm}</span>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
