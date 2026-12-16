import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Download, ExternalLink, Info } from 'lucide-react';
import { INSTALL_STEPS } from '../data/pillpalData';
import { RELEASES_PAGE_URL, type ReleaseInfo } from '../hooks/useLatestRelease';

interface InstallAndFooterProps {
  release: ReleaseInfo;
}

export function InstallAndFooter({ release }: InstallAndFooterProps) {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <>
      <section id="install" className="py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="text-center">
            <span className="font-editorial text-4xl font-bold text-[#00796B] sm:text-5xl">
              chapter 05.
            </span>
            <p className="mt-2 text-sm font-semibold text-[#0B2A3C]">
              Android APK Installation &amp; Download
            </p>
          </div>

          {/* 3-step horizontal cards */}
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {INSTALL_STEPS.map((item, idx) => {
              const selected = activeStep === idx;
              return (
                <motion.button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  whileHover={{ y: -3 }}
                  className={`flex flex-col justify-between rounded-3xl border p-6 text-left transition ${
                    selected
                      ? 'border-[#00796B] bg-[#EAF5F2]/80 shadow-md shadow-[#00796B]/10'
                      : 'border-[#C9D8D6]/80 bg-white hover:border-[#00796B]/50'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-full font-editorial text-sm font-bold ${
                          selected
                            ? 'bg-[#00796B] text-white'
                            : 'bg-[#E0F2EF] text-[#005F54]'
                        }`}
                      >
                        {item.step}
                      </span>
                      {selected && (
                        <CheckCircle2 className="h-4 w-4 text-[#2E9B6F]" />
                      )}
                    </div>
                    <h3 className="mt-4 text-base font-bold text-[#0B2A3C]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5A6A70]">
                      {item.summary}
                    </p>
                  </div>

                  <p className="mt-4 flex items-start gap-1.5 rounded-2xl bg-white/85 p-3 text-[11px] font-medium text-[#005F54]">
                    <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00796B]" />
                    <span>{item.tip}</span>
                  </p>
                </motion.button>
              );
            })}
          </div>

          {/* Luminous Download Card */}
          <div
            id="download"
            className="luminous-teal-band mt-10 rounded-[2rem] p-8 text-center text-white shadow-xl shadow-[#005F54]/18 sm:p-10"
          >
            <span className="inline-block rounded-full bg-white/15 px-4 py-1 text-xs font-semibold text-[#E0F2EF]">
              Latest Build: {release.version}
              {release.assetSizeMb ? ` · ${release.assetSizeMb}` : ''}
            </span>
            <h3 className="mt-4 font-editorial text-3xl font-bold sm:text-4xl">
              Download PillPal for Android
            </h3>
            <p className="mx-auto mt-2.5 max-w-lg text-sm text-[#E0F2EF]/90">
              Direct signed APK download via GitHub Releases. Requires Android
              8.0 or higher.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              {release.hasLiveRelease ? (
                <motion.a
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href={release.downloadUrl}
                  download="pillpal.apk"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#005F54] shadow-lg transition hover:bg-[#E0F2EF]"
                >
                  <Download className="h-4 w-4" />
                  <span>Download pillpal.apk</span>
                </motion.a>
              ) : (
                <div className="max-w-md rounded-2xl border border-white/25 bg-white/15 px-5 py-3 text-xs leading-relaxed text-white backdrop-blur-sm">
                  <strong className="block font-semibold">
                    APK Release Not Published Yet
                  </strong>
                  Upload <code className="font-mono">pillpal.apk</code> to
                  GitHub Releases on{' '}
                  <code className="font-mono">stpnxx/Pillpal_Web</code> to
                  enable instant direct download here.
                </div>
              )}

              <a
                href={RELEASES_PAGE_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-3.5 text-xs font-semibold text-white transition hover:bg-white/20"
              >
                <span>GitHub Releases</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#C9D8D6]/70 bg-white py-10">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
          <div>
            <span className="font-editorial text-xl font-bold text-[#00796B]">
              pillpal
            </span>
            <p className="mt-1 max-w-lg text-xs text-[#5A6A70]">
              Research &amp; evaluation medication-management prototype. Does
              not provide medical advice or replace clinical care.
            </p>
          </div>
          <p className="text-xs text-[#5A6A70]">
            &copy; {new Date().getFullYear()} PillPal · Vercel + GitHub Releases
          </p>
        </div>
      </footer>
    </>
  );
}
