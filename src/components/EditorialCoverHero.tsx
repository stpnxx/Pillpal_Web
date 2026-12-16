import { motion } from 'framer-motion';
import { ArrowDown, Download } from 'lucide-react';
import type { ReleaseInfo } from '../hooks/useLatestRelease';

interface EditorialCoverHeroProps {
  release: ReleaseInfo;
}

export function EditorialCoverHero({ release }: EditorialCoverHeroProps) {
  return (
    <section
      id="cover"
      className="relative flex min-h-[94vh] flex-col items-center justify-between overflow-hidden bg-[#F1F9F8] px-4 pt-28 pb-10 text-center sm:px-6"
    >
      {/* Dreamy corner-framed glossy glass droplet background */}
      <motion.img
        src="/glass-droplets-bg.jpg"
        alt=""
        aria-hidden="true"
        initial={{ scale: 1.04, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.1, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />
      {/* Soft center veil to keep centered typography razor-sharp */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(246,250,250,0.68)_0%,rgba(246,250,250,0.22)_58%,transparent_100%)]" />

      <div className="relative z-10 my-auto flex max-w-3xl flex-col items-center py-8">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#00796B]/20 bg-white/80 px-4 py-1 text-[11px] font-semibold tracking-[0.14em] text-[#005F54] uppercase backdrop-blur-md"
        >
          Android Release {release.version} · Research Prototype
        </motion.span>

        {/* Centered Editorial Serif Display Title (exact "summer" cover style) */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="font-editorial text-7xl font-bold tracking-tight text-[#00796B] sm:text-8xl lg:text-[6.5rem] lg:leading-none"
        >
          pillpal
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16 }}
          className="mt-4 font-['Plus_Jakarta_Sans'] text-xl font-bold tracking-tight text-[#0B2A3C] sm:text-2xl lg:text-3xl"
        >
          Smart Medication Management &amp; CareSync
        </motion.p>

        {/* Signature outlined white pill tagline bar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.24 }}
          className="glass-pill-card mt-6 max-w-xl rounded-full border border-[#00796B]/35 px-6 py-3 shadow-lg shadow-[#00796B]/8 sm:px-8"
        >
          <p className="text-xs font-medium text-[#0B2A3C] sm:text-sm">
            Structured schedules, audited dose logging, refill tracking, and
            patient-controlled caregiver alerts—all in one calm Android app.
          </p>
        </motion.div>

        {/* Primary CTA + Explore */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.32 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
        >
          <motion.a
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href={release.hasLiveRelease ? release.downloadUrl : '#download'}
            download={release.hasLiveRelease ? 'pillpal.apk' : undefined}
            className="inline-flex items-center gap-2.5 rounded-full bg-[#00796B] px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-[#00796B]/25 transition hover:bg-[#005F54]"
          >
            <Download className="h-4 w-4" />
            <span>
              {release.hasLiveRelease
                ? `Download APK (${release.version})`
                : 'Download Android APK'}
            </span>
          </motion.a>

          <a
            href="#contents"
            className="glass-pill-card inline-flex items-center gap-2 rounded-full border border-[#C9D8D6] px-6 py-3.5 text-sm font-semibold text-[#0B2A3C] transition hover:border-[#00796B] hover:text-[#00796B]"
          >
            <span>Explore Contents</span>
            <ArrowDown className="h-4 w-4" />
          </a>
        </motion.div>
      </div>

      {/* Subtle centered bottom metadata (just like the reference cover) */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="relative z-10 text-xs font-medium tracking-[0.14em] text-[#5A6A70] uppercase"
      >
        2026 &nbsp;|&nbsp; PILLPAL CARE &nbsp;|&nbsp; ANDROID · SUPABASE ·
        CARESYNC
      </motion.p>
    </section>
  );
}
