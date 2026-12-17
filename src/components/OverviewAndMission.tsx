import { motion } from 'framer-motion';
import { BellRing, CalendarClock, HeartHandshake, Sparkles } from 'lucide-react';

const HIGHLIGHTS = [
  {
    icon: CalendarClock,
    title: 'Never Miss a Dose',
    desc: 'Set simple daily, weekly, or as-needed reminders that fit your real routine.',
  },
  {
    icon: BellRing,
    title: 'One-Tap Check-Ins',
    desc: 'Mark medicines as taken in seconds, add quick notes, and fix mistakes anytime.',
  },
  {
    icon: HeartHandshake,
    title: 'Trusted Caregiver Support',
    desc: 'Share updates and low-supply alerts with licensed or personal caregivers you approve.',
  },
];

const GLASS_CARDS = [
  {
    tag: 'For You',
    title: 'Stress-Free Daily Tracking',
    body: 'See everything due today at a glance, jot down quick health notes, and get gentle reminders before your medicine runs out.',
  },
  {
    tag: 'For Caregivers',
    title: 'CareSync Caregiver Sharing',
    body: 'Invite a licensed or personal caregiver, choose exactly what they can see or help with, and pause sharing anytime you want privacy.',
  },
  {
    tag: 'Always Protected',
    title: 'Private & Reliable Alerts',
    body: 'Your medication list stays private to you and the people you approve, with timely reminders delivered straight to your phone.',
  },
];

export function OverviewAndMission() {
  return (
    <section id="overview" className="py-20">
      <div className="mx-auto max-w-5xl space-y-12 px-4 sm:px-6">
        {/* Chapter 01 centered serif divider */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="font-editorial text-4xl font-bold text-[#00796B] sm:text-5xl">
            chapter 01.
          </span>
          <p className="mt-2 text-sm font-semibold tracking-wide text-[#0B2A3C]">
            What PillPal Helps You Do
          </p>
        </motion.div>

        {/* White rounded card with 3 dashed circles */}
        <div className="rounded-[2rem] border border-[#C9D8D6]/80 bg-white p-8 shadow-lg shadow-[#00796B]/5 sm:p-10">
          <div className="mx-auto max-w-xl rounded-full bg-[#E0F2EF]/80 px-5 py-2 text-center text-xs font-semibold text-[#005F54]">
            A calm, easy-to-use companion for keeping everyday medicines on
            track
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="flex flex-col items-center rounded-3xl border border-dashed border-[#00796B]/35 bg-[#F6FAFA] p-6 text-center transition hover:border-[#00796B] hover:bg-[#EAF5F2]/60"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#00796B] shadow-sm">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-sm font-bold text-[#0B2A3C]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5A6A70]">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Luminous Teal-Aqua Glass Band — warm, everyday copy */}
        <div className="luminous-teal-band rounded-[2rem] p-8 text-white shadow-xl shadow-[#005F54]/18 sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-[#E0F2EF]">
                <Sparkles className="h-3.5 w-3.5" />
                Made for Everyday Care
              </span>
              <h2 className="mt-3 font-['Plus_Jakarta_Sans'] text-2xl font-extrabold leading-snug sm:text-3xl">
                Simple for Patients, Clear for Caregivers.
              </h2>
              <p className="mt-2.5 text-xs leading-relaxed text-[#E0F2EF]/90 sm:text-sm">
                Whether you&apos;re managing your own prescriptions or
                supporting a care recipient, PillPal keeps everything clear and
                stress-free.
              </p>
            </div>

            <div className="space-y-3 lg:col-span-8">
              {GLASS_CARDS.map((card, idx) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="rounded-2xl bg-white/95 p-4 text-[#0B2A3C] shadow-md sm:flex sm:items-center sm:gap-5 sm:p-5"
                >
                  <span className="inline-block shrink-0 rounded-full bg-[#E0F2EF] px-3 py-1 text-[11px] font-bold text-[#005F54]">
                    {card.tag}
                  </span>
                  <div className="mt-2 sm:mt-0">
                    <h3 className="text-sm font-bold text-[#0B2A3C]">
                      {card.title}
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#5A6A70]">
                      {card.body}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
