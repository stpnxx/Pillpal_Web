import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Download,
  ExternalLink,
  Github,
  Info,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { INSTALL_STEPS } from '../data/pillpalData';
import { RELEASES_PAGE_URL, type ReleaseInfo } from '../hooks/useLatestRelease';

interface InstallAndFooterProps {
  release: ReleaseInfo;
}

export function InstallAndFooter({ release }: InstallAndFooterProps) {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <>
      <section id="install" className="soft-aqua-wash py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="text-center">
            <span className="font-editorial text-4xl font-bold text-[#00796B] sm:text-5xl">
              chapter 04.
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
                      ? 'border-[#00796B] bg-white shadow-md shadow-[#00796B]/10'
                      : 'border-white/90 bg-white/80 hover:bg-white'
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

                  <p className="mt-4 flex items-start gap-1.5 rounded-2xl bg-[#F6FAFA] p-3 text-[11px] font-medium text-[#005F54]">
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
              Direct Android APK download. Requires Android 8.0 or higher.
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

      {/* Sleek Floating Rounded Dark Footer (inspired by Bienes reference) */}
      <footer className="bg-[#F6FAFA] px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-6xl rounded-[2rem] bg-[#101918] px-8 py-12 text-[#E8F0EE] shadow-2xl shadow-[#0B2A3C]/15 sm:px-12 sm:py-14">
          <div className="grid gap-10 md:grid-cols-12">
            {/* Left column: Brand + Bio + 4 Circular Icon Buttons */}
            <div className="md:col-span-5">
              <a
                href="#cover"
                className="font-editorial text-2xl font-bold tracking-tight text-white"
              >
                pillpal<sup className="ml-0.5 font-sans text-[10px] font-medium text-[#4DB6AC]">TM</sup>
              </a>
              <p className="mt-4 max-w-xs text-xs leading-relaxed text-[#B7C9C8]">
                A calm medication management and CareSync companion built for
                research and evaluation—helping patients and families stay in
                sync every day.
              </p>

              {/* Circular white icon buttons (exact visual accent from reference) */}
              <div className="mt-6 flex items-center gap-3">
                <a
                  href={release.hasLiveRelease ? release.downloadUrl : '#download'}
                  download={release.hasLiveRelease ? 'pillpal.apk' : undefined}
                  aria-label="Download APK"
                  title="Download pillpal.apk"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#101918] transition hover:scale-105 hover:bg-[#4DB6AC]"
                >
                  <Download className="h-4 w-4" />
                </a>
                <a
                  href={RELEASES_PAGE_URL}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Releases"
                  title="GitHub Releases"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#101918] transition hover:scale-105 hover:bg-[#4DB6AC]"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href="#caresync"
                  aria-label="CareSync Privacy"
                  title="CareSync Privacy"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#101918] transition hover:scale-105 hover:bg-[#4DB6AC]"
                >
                  <ShieldCheck className="h-4 w-4" />
                </a>
                <a
                  href="mailto:stephanieacostales@iskolarngbayan.pup.edu.ph"
                  aria-label="Contact"
                  title="Contact"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#101918] transition hover:scale-105 hover:bg-[#4DB6AC]"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Middle column: Quick Links */}
            <div className="md:col-span-3 md:col-start-7">
              <h3 className="text-xs font-semibold tracking-wide text-white">
                Quick links
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-[#B7C9C8]">
                <li>
                  <a href="#cover" className="transition hover:text-[#4DB6AC]">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#overview" className="transition hover:text-[#4DB6AC]">
                    Overview
                  </a>
                </li>
                <li>
                  <a href="#pillars" className="transition hover:text-[#4DB6AC]">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#caresync" className="transition hover:text-[#4DB6AC]">
                    CareSync
                  </a>
                </li>
                <li>
                  <a href="#install" className="transition hover:text-[#4DB6AC]">
                    Install Guide
                  </a>
                </li>
              </ul>
            </div>

            {/* Right column: Release & Contact */}
            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold tracking-wide text-white">
                Release &amp; Contact
              </h3>
              <div className="mt-4 space-y-3 text-xs leading-relaxed text-[#B7C9C8]">
                <p>
                  Android APK · {release.version}
                  {release.assetSizeMb ? ` (${release.assetSizeMb})` : ''}
                  <br />
                  Requires Android 8.0+
                </p>
                <p>
                  <a
                    href="mailto:stephanieacostales@iskolarngbayan.pup.edu.ph"
                    className="break-all transition hover:text-[#4DB6AC]"
                  >
                    stephanieacostales@iskolarngbayan.pup.edu.ph
                  </a>
                </p>
                <p className="text-[11px] text-[#B7C9C8]/75">
                  Research prototype only — does not provide medical advice.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-white/10 pt-6 text-[11px] text-[#B7C9C8]/70 sm:flex sm:items-center sm:justify-between">
            <p>&copy; {new Date().getFullYear()} PillPal. All rights reserved.</p>
            <p className="mt-1 sm:mt-0">Hosted on Vercel · Releases via GitHub</p>
          </div>
        </div>
      </footer>
    </>
  );
}
