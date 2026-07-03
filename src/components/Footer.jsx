import { motion } from 'framer-motion';
import logoImg from '../assets/logo.png';

const quickLinks = [
  { label: 'The Problem', href: '#problem' },
  { label: 'Features', href: '#features' },
  { label: 'Dashboard', href: '#dashboard' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

const cities = ['Lahore', 'Karachi', 'Islamabad'];

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="bg-slate-900 text-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {/* ── Brand Column ── */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 items-center justify-center rounded-lg bg-white/95 px-1.5 py-0.5 shadow-md shadow-forest-500/30">
                <img src={logoImg} alt="SahulatKaar Logo" className="h-full w-auto object-contain" />
              </div>
              <span className="flex flex-col leading-none">
                <span className="font-black text-base tracking-tight text-white">
                  Sahulat<span className="text-forest-400 font-extrabold">Kaar</span>
                </span>
                <span className="text-[7.5px] uppercase tracking-wider text-slate-400 mt-0.5">
                  Your Digital Shopkeeper
                </span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400 max-w-xs">
              AI-powered inventory &amp; customer management built for Pakistan's retail bazaars.
            </p>
          </div>

          {/* ── Quick Links Column ── */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-500">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors duration-200 hover:text-forest-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Geographic Tags Column ── */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-500">
              Serving In
            </h4>
            <div className="flex flex-wrap gap-2">
              {cities.map((city) => (
                <span
                  key={city}
                  className="inline-flex items-center rounded-full bg-slate-800 px-3.5 py-1.5 text-xs font-medium text-slate-300 ring-1 ring-slate-700/60"
                >
                  {city}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ── Divider + Copyright ── */}
        <div className="mt-12 border-t border-slate-800 pt-6 text-center">
          <p className="text-xs text-slate-500">
            &copy; 2026 SahulatKaar AI. All rights reserved.
          </p>
        </div>
      </div>
    </motion.footer>
  );
}
