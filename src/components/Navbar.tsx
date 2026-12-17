import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import type { ReleaseInfo } from '../hooks/useLatestRelease';

interface NavbarProps {
  release: ReleaseInfo;
}

const NAV_LINKS = [
  { id: 'contents', label: 'Contents', href: '#contents' },
  { id: 'overview', label: 'Overview', href: '#overview' },
  { id: 'pillars', label: 'How It Works', href: '#pillars' },
  { id: 'caresync', label: 'CareSync', href: '#caresync' },
  { id: 'install', label: 'Install', href: '#install' },
];

export function Navbar({ release }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id);

    const handleScroll = () => {
      if (window.scrollY < 260) {
        setActiveId('');
        return;
      }

      const scrollPosition = window.scrollY + 180;
      let current = '';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.offsetTop <= scrollPosition) {
          current = id;
        }
      }

      // If scrolled near the very bottom, highlight Install
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80
      ) {
        current = 'install';
      }

      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="glossy-nav fixed inset-x-0 top-0 z-50 border-b border-white/80">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Editorial serif wordmark */}
        <a
          href="#cover"
          onClick={() => setActiveId('')}
          className="flex items-center gap-2"
        >
          <span className="font-editorial text-2xl font-bold tracking-tight text-[#00796B]">
            pillpal
          </span>
        </a>

        {/* Clean editorial links with sliding active pill highlight */}
        <nav className="hidden items-center gap-1.5 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveId(item.id)}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors ${
                  isActive
                    ? 'font-semibold text-[#005F54]'
                    : 'text-[#5A6A70] hover:text-[#00796B]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full bg-[#E0F2EF]"
                  />
                )}
                {item.label}
              </a>
            );
          })}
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
              {NAV_LINKS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      setActiveId(item.id);
                      setOpen(false);
                    }}
                    className={`rounded-xl px-3.5 py-2 text-sm font-medium transition ${
                      isActive
                        ? 'bg-[#E0F2EF] font-semibold text-[#005F54]'
                        : 'text-[#0B2A3C] hover:bg-[#E0F2EF]/60 hover:text-[#00796B]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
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
