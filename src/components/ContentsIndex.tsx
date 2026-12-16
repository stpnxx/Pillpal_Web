import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

const CONTENTS_LIST = [
  { num: '01', label: 'Platform Overview & Key Highlights', href: '#overview' },
  { num: '02', label: '4-Pillar Architecture & Live Dose Preview', href: '#pillars' },
  { num: '03', label: 'CareSync Modes & 8 Granular Permissions', href: '#caresync' },
  { num: '04', label: '13 Supported Medication Forms', href: '#forms' },
  { num: '05', label: '3-Step Android APK Install & Release', href: '#install' },
];

export function ContentsIndex() {
  return (
    <section id="contents" className="soft-aqua-wash py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid items-center gap-10 rounded-[2rem] border border-white/90 bg-white/80 p-8 shadow-xl shadow-[#00796B]/6 backdrop-blur-md sm:p-12 lg:grid-cols-12">
          {/* Left serif "contents" (exact Slide 2 layout) */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <h2 className="font-editorial text-5xl font-bold tracking-tight text-[#00796B] sm:text-6xl">
              contents
            </h2>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#5A6A70]">
              Explore how PillPal organizes daily medications, enforces privacy
              through CareSync, and deploys directly to Android.
            </p>
          </motion.div>

          {/* Right stacked pill rows */}
          <div className="space-y-3 lg:col-span-7">
            {CONTENTS_LIST.map((item, idx) => (
              <motion.a
                key={item.num}
                href={item.href}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                whileHover={{ x: 6 }}
                className="group flex items-center justify-between rounded-full border border-[#C9D8D6]/80 bg-white px-5 py-3.5 shadow-sm transition hover:border-[#00796B] hover:shadow-md"
              >
                <div className="flex items-center gap-3.5">
                  <span className="font-editorial text-base font-bold text-[#00796B]">
                    {item.num}
                  </span>
                  <span className="h-4 w-px bg-[#C9D8D6]" />
                  <span className="text-sm font-semibold text-[#0B2A3C] group-hover:text-[#005F54]">
                    {item.label}
                  </span>
                </div>
                <ChevronRight className="h-4 w-4 text-[#5A6A70] transition group-hover:translate-x-0.5 group-hover:text-[#00796B]" />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
