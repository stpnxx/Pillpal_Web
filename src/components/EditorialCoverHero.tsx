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

      <div className="relative z-10 my-auto flex max-w-2xl flex-col items-center py-10">
        {/* Centered Editorial Serif Display Title — pure breathing room above */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="font-editorial text-7xl font-bold tracking-tight text-[#00796B] sm:text-8xl lg:text-[6.75rem] lg:leading-none"
        >
          pillpal
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-4 font-['Plus_Jakarta_Sans'] text-lg font-semibold tracking-tight text-[#0B2A3C] sm:text-2xl"
        >
          Smart Medication &amp; Caregiver Coordination
        </motion.p>

        {/* Single-line outlined white pill tagline (airy like reference) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.18 }}
          className="glass-pill-card mt-7 rounded-full border border-[#00796B]/30 px-7 py-2.5 shadow-sm shadow-[#00796B]/5"
        >
          <p className="text-xs font-medium text-[#5A6A70] sm:text-sm">
            Gentle dose reminders, refill tracking, and CareSync sharing in one
            calm app.
          </p>
        </motion.div>

        {/* Single primary CTA + subtle text explore link */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.26 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-5"
        >
          <motion.a
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href={release.hasLiveRelease ? release.downloadUrl : '#download'}
            download={release.hasLiveRelease ? 'pillpal.apk' : undefined}
            className="inline-flex items-center gap-2.5 rounded-full bg-[#00796B] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#00796B]/20 transition hover:bg-[#005F54]"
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
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#005F54] transition hover:text-[#00796B]"
          >
            <span>Explore</span>
            <ArrowDown className="h-4 w-4" />
          </a>
        </motion.div>
      </div>

      {/* Subtle centered bottom metadata */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.35 }}
        className="relative z-10 text-[11px] font-medium tracking-[0.16em] text-[#5A6A70] uppercase"
      >
        2026 &nbsp;|&nbsp; PILLPAL &nbsp;|&nbsp; ANDROID APP · RESEARCH
        PROTOTYPE
      </motion.p>
    </section>
  );
}
