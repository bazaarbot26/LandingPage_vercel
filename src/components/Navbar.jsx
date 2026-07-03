import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import logoImg from '../assets/logo.png';

const navLinks = [
  { label: 'The Problem', href: '#problem' },
  { label: 'Features', href: '#features' },
  { label: 'Dashboard', href: '#dashboard' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`sticky top-0 z-50 w-full transition-all duration-300 border-b ${
        scrolled
          ? 'bg-white/80 backdrop-blur-xl border-slate-200/60 shadow-lg shadow-slate-900/5'
          : 'bg-white/40 backdrop-blur-md border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* ── Logo ── */}
        <a href="#" className="flex items-center gap-2.5 group bg-forest-900/90 backdrop-blur-md py-1.5 px-3.5 rounded-xl border border-forest-800/40 shadow-md shadow-forest-900/10">
          <div className="flex h-8 items-center justify-center rounded-lg bg-white/95 px-1 py-0.5 shadow-md shadow-forest-500/30 transition-transform duration-300 group-hover:scale-105">
            <img src={logoImg} alt="SahulatKaar Logo" className="h-full w-auto object-contain" />
          </div>
          <span className="flex flex-col leading-none">
            <span className="font-black text-sm tracking-tight text-white">
              Sahulat<span className="text-forest-400 font-extrabold">Kaar</span>
            </span>
            <span className="text-[7px] uppercase tracking-wider text-slate-400 mt-0.5">
              Your Digital Shopkeeper
            </span>
          </span>
        </a>

        {/* ── Desktop Nav Links ── */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative px-3.5 py-2 text-sm font-medium text-slate-600 rounded-lg transition-colors duration-200 hover:text-forest-600 hover:bg-forest-50"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* ── Mobile Hamburger ── */}
        <button
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden flex items-center justify-center h-10 w-10 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* ── Mobile Dropdown ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden border-t border-slate-200/60 bg-white/90 backdrop-blur-xl"
          >
            <ul className="flex flex-col gap-1 px-4 py-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-forest-50 hover:text-forest-600"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
