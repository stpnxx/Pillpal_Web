import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import type { ReleaseInfo } from '../hooks/useLatestRelease';

interface NavbarProps {
  release: ReleaseInfo;
}

const NAV_LINKS = [
  { label: 'Contents', href: '#contents' },
  { label: 'Overview', href: '#overview' },
  { label: 'Architecture', href: '#pillars' },
  { label: 'CareSync', href: '#caresync' },
  { label: 'Forms', href: '#forms' },
  { label: 'Install', href: '#install' },
];

export function Navbar({ release }: NavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="glossy-nav fixed inset-x-0 top-0 z-50 border-b border-white/80">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5 sm:px-6">
        {/* Editorial serif wordmark */}
        <a href="#cover" className="flex items-center gap-2">
          <span className="font-editorial text-2xl font-bold tracking-tight text-[#00796B]">
            pillpal
          </span>
        </a>

        {/* Clean editorial links */}
        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium tracking-wide text-[#5A6A70] transition-colors hover:text-[#00796B]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <a
            href={release.hasLiveRelease ? release.downloadUrl : '#download'}
            download={release.hasLiveRelease ? 'pillpal.apk' : undefined}
            className="hidden items-center gap-1.5 rounded-full bg-[#00796B] px-4 py-2 text-xs font-semibold tracking-wide text-white shadow-sm shadow-[#00796B]/20 transition hover:bg-[#005F54] sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download APK</span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#C9D8D6] text-[#0B2A3C] md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-[#C9D8D6]/70 bg-[#F6FAFA] px-4 py-3 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-[#0B2A3C] hover:bg-[#E0F2EF] hover:text-[#00796B]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={release.hasLiveRelease ? release.downloadUrl : '#download'}
                download={release.hasLiveRelease ? 'pillpal.apk' : undefined}
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#00796B] px-4 py-2.5 text-xs font-semibold text-white"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download APK ({release.version})</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
