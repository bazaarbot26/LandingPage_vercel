import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Smartphone, Zap } from 'lucide-react';

const problemBullets = [
  'Capped at 20-30 manual sales chats per day before exhaustion',
  'High drop-off rates due to delayed response times',
  'Bargaining mistakes leak margins and cause pricing confusion',
];

const solutionBullets = [
  'Handles hundreds of concurrent negotiations 24/7 without fatigue',
  'Instant response speed under 4.8 seconds eliminates drop-offs',
  'Floor prices strictly respected by deterministic logic gates',
];

export default function BeforeAfterSection() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  const cardVariantsLeft = {
    hidden: { opacity: 0, x: -40 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } 
    },
  };

  const cardVariantsRight = {
    hidden: { opacity: 0, x: 40 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 } 
    },
  };

  return (
    <section
      id="problem"
      className="py-24 px-6 bg-slate-50/50 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* ── Section Header ── */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-red-50 text-red-600 text-sm font-semibold tracking-wide mb-4">
            Before vs After
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">
            Manual Hustle vs. Autonomous Scale
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg leading-relaxed">
            See how moving from manual typing to AI-powered autopilot transforms your operational throughput and customer satisfaction.
          </p>
        </div>

        {/* ── Side-by-Side Comparison Grid ── */}
        <div
          ref={containerRef}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch"
        >
          {/* ── Left Card: Problem (Manual Typing Bottleneck) ── */}
          <motion.div
            variants={cardVariantsLeft}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="flex flex-col justify-between bg-gradient-to-b from-red-50/30 via-white to-white border border-red-100 rounded-3xl p-8 md:p-10 shadow-premium hover:shadow-md transition-all duration-300"
          >
            <div>
              {/* Pill & Badge */}
              <div className="flex justify-between items-center mb-6">
                <span className="inline-block rounded-md bg-red-100 px-3 py-1 text-[11px] font-bold tracking-widest text-red-700 uppercase">
                  The Problem
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 border border-red-200 px-3 py-1 text-xs font-semibold text-red-600 uppercase">
                  Merchant Scale Bottleneck
                </span>
              </div>

              {/* Icon */}
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 border border-red-100">
                <Smartphone className="h-7 w-7 text-red-600" />
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Manual Typing Bottleneck
              </h3>

              {/* Description */}
              <p className="text-gray-600 leading-relaxed mb-8">
                Merchants capped at 20-30 manual chats per day lose potential
                revenue to fatigue, slow replies, and inconsistent pricing — the
                human bottleneck that keeps WhatsApp commerce small.
              </p>

              {/* Bullet points */}
              <ul className="space-y-4 mb-8">
                {problemBullets.map((text) => (
                  <li key={text} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600 text-sm font-bold border border-red-100">
                      ✕
                    </span>
                    <span className="text-gray-700 text-sm md:text-base leading-snug">
                      {text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Result footer */}
            <div className="rounded-2xl bg-red-50 px-5 py-4 border border-red-200">
              <p className="text-xs md:text-sm font-bold tracking-wide text-red-700 uppercase text-center">
                Result: Stagnant Revenue &amp; Tired Merchants
              </p>
            </div>
          </motion.div>

          {/* ── Right Card: Solution (SahulatKaar Autopilot) ── */}
          <motion.div
            variants={cardVariantsRight}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="flex flex-col justify-between bg-gradient-to-b from-forest-50/30 via-white to-white border border-forest-200 rounded-3xl p-8 md:p-10 shadow-premium-lg hover:shadow-glow transition-all duration-300 relative overflow-hidden"
          >
            {/* Active Indicator Pulse */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-100/30 rounded-full blur-2xl -mr-16 -mt-16" />

            <div>
              {/* Pill & Badge */}
              <div className="flex justify-between items-center mb-6 relative z-10">
                <span className="inline-block rounded-md bg-emerald-100 px-3 py-1 text-[11px] font-bold tracking-widest text-emerald-700 uppercase">
                  The Solution
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-forest-50 border border-forest-200 px-3 py-1 text-xs font-semibold text-forest-700 uppercase">
                  SahulatKaar Autopilot
                </span>
              </div>

              {/* Icon */}
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-forest-50 border border-forest-100 relative z-10">
                <Zap className="h-7 w-7 text-forest-500 animate-pulse" />
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-gray-900 mb-3 relative z-10">
                Massively Parallel Autopilot
              </h3>

              {/* Description */}
              <p className="text-gray-600 leading-relaxed mb-8 relative z-10">
                SahulatKaar handles hundreds of concurrent negotiations 24/7 —
                responding in seconds, enforcing floor prices, and closing deals
                while merchants sleep.
              </p>

              {/* Bullet points */}
              <ul className="space-y-4 mb-8 relative z-10">
                {solutionBullets.map((text) => (
                  <li key={text} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-forest-50 text-forest-600 text-sm font-bold border border-forest-200">
                      ✓
                    </span>
                    <span className="text-gray-700 text-sm md:text-base leading-snug">
                      {text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Result footer */}
            <div className="rounded-2xl bg-forest-500 px-5 py-4 border border-forest-600 relative z-10 shadow-sm">
              <p className="text-xs md:text-sm font-bold tracking-wide text-white uppercase text-center">
                Result: Scale Automated WhatsApp Revenue 24/7
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

