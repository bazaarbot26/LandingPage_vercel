import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import FloatingScene from './FloatingScene';
import PhoneSimulator from './PhoneSimulator';

/* ─── Count-Up Sub-Component ─── */
function CountUp({ target, suffix = '', prefix = '', decimals = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const duration = 2000; // ms
    let start = null;
    let rafId;

    const step = (timestamp) => {
      if (!start) start = timestamp;
      const elapsed = timestamp - start;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(eased * target);

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setCurrent(target);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target]);

  const display = decimals > 0 ? current.toFixed(decimals) : Math.floor(current).toLocaleString();

  return (
    <span ref={ref}>
      {prefix}{display}{suffix}
    </span>
  );
}

/* ─── Animation Variants ─── */
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.1,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const metricFade = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

/* ─── Hero Section ─── */
export default function HeroSection() {
  return (
    <section className="relative px-6 py-20 lg:py-28 overflow-hidden min-h-screen flex flex-col justify-center bg-white">
      {/* 3D Background */}
      <div className="absolute inset-0 -z-10">
        <FloatingScene />
      </div>

      {/* Content Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
        {/* Left Column – Text */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-6"
        >
          {/* Pill Badge */}
          <motion.div variants={fadeUp}>
            <span className="inline-flex items-center gap-2 rounded-full border border-forest-200 bg-forest-50 px-4 py-1.5 text-sm font-medium text-forest-700">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-pulse rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
              </span>
              WhatsApp-First AI Commerce
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            variants={fadeUp}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-gray-900"
          >
            Your AI Shopkeeper on WhatsApp —{' '}
            <span className="text-forest-500">
              Negotiating in Roman Urdu, 24/7
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={fadeUp}
            className="max-w-lg text-lg text-gray-500 leading-relaxed"
          >
            SahulatKaar handles customer negotiations, collects orders, and
            protects your margins around the clock. No manual typing. No lost
            sales.
          </motion.p>

          {/* Tagline */}
          <motion.div
            variants={fadeUp}
            className="flex items-center gap-2.5 text-forest-600 font-bold text-xs tracking-wider uppercase bg-forest-50 border border-forest-100 rounded-xl px-4 py-2 self-start shadow-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-forest-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-forest-500" />
            </span>
            Never Miss A Sale On WhatsApp Again
          </motion.div>
        </motion.div>

        {/* Right Column – Phone */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="flex justify-center lg:justify-end"
        >
          <PhoneSimulator />
        </motion.div>
      </div>

      {/* ─── Trust Metrics Banner ─── */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        className="max-w-7xl mx-auto mt-20 w-full"
      >
        <div className="bg-gradient-to-r from-forest-500 to-forest-700 rounded-3xl p-8 text-white text-center">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {/* Stat 1 */}
            <motion.div variants={metricFade}>
              <p className="text-3xl sm:text-4xl font-extrabold">
                <CountUp target={1} prefix="₨ " suffix="M+" />
              </p>
              <p className="mt-2 text-xs font-bold uppercase tracking-wider text-forest-100">
                Automated Revenue
              </p>
            </motion.div>

            {/* Stat 2 */}
            <motion.div variants={metricFade}>
              <p className="text-3xl sm:text-4xl font-extrabold">
                <CountUp target={4.8} suffix="s" decimals={1} />
              </p>
              <p className="mt-2 text-xs font-bold uppercase tracking-wider text-forest-100">
                Response Speed
              </p>
            </motion.div>

            {/* Stat 3 */}
            <motion.div variants={metricFade}>
              <p className="text-3xl sm:text-4xl font-extrabold">
                <CountUp target={2500} suffix="+" />
              </p>
              <p className="mt-2 text-xs font-bold uppercase tracking-wider text-forest-100">
                Completed Negotiations
              </p>
            </motion.div>
          </div>

          {/* Disclaimer */}
          <div className="mt-8 pt-6 border-t border-white/10 text-xs font-medium tracking-wide text-forest-100/70">
            *Disclaimer: This is expected by SahulatKaar in its first year.
          </div>
        </div>
      </motion.div>
    </section>
  );
}
