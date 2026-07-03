import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Lock, CheckCircle } from 'lucide-react';

const calloutBadges = [
  {
    label: 'AI Verified',
    position: 'top-4 -right-4 md:top-6 md:-right-12',
    delay: 0.6,
    color: 'bg-emerald-600',
  },
  {
    label: 'Auto-Tracked',
    position: 'top-1/2 -left-4 md:-left-14',
    delay: 0.9,
    color: 'bg-blue-600',
  },
  {
    label: 'Revenue Up',
    position: 'bottom-4 -right-4 md:bottom-8 md:-right-10',
    delay: 1.2,
    color: 'bg-violet-600',
  },
];

export default function DashboardSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section id="dashboard" className="py-24 px-6 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-sm font-semibold tracking-wide mb-4">
            Merchant Command Control
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Inside the Control Room
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            A real-time command center that gives you total visibility into
            every negotiation, order, and revenue metric — all on one screen.
          </p>
        </div>

        {/* Dashboard Mockup */}
        <div
          ref={sectionRef}
          className="relative max-w-5xl mx-auto"
          style={{ perspective: '1200px' }}
        >
          <motion.div
            initial={{ rotateX: 8, rotateY: -5 }}
            whileInView={{ rotateX: 3, rotateY: -2 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            viewport={{ once: true }}
          >
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-2xl border border-slate-200">
              {/* Header Bar */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-pulse absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
                  </span>
                  <span className="font-bold text-slate-900 text-lg">
                    SahulatKaar Merchant Dashboard
                  </span>
                </div>
                <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">
                  Live Console Sync
                </span>
              </div>

              {/* 3-Column Metric Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                {/* Success Rate */}
                <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
                  <p className="text-sm text-slate-500 mb-1">Success Rate</p>
                  <p className="text-3xl font-bold text-slate-900 mb-2">
                    89.2%
                  </p>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-semibold">
                    <CheckCircle className="inline w-3 h-3 mr-1 -mt-0.5" />
                    Top Performance
                  </span>
                </div>

                {/* Live Order Tracking */}
                <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
                  <p className="text-sm text-slate-500 mb-1">
                    Live Order Tracking
                  </p>
                  <p className="text-3xl font-bold text-slate-900 mb-2">
                    14 Active
                  </p>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold">
                    In Progress
                  </span>
                </div>

                {/* Revenue Metrics */}
                <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
                  <p className="text-sm text-slate-500 mb-1">Revenue Metrics</p>
                  <p className="text-3xl font-bold text-slate-900 mb-2">
                    ₨ 345K+
                  </p>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-700/10 text-emerald-700 text-xs font-semibold">
                    +18.4%
                  </span>
                </div>
              </div>

              {/* Floor Price Guardrail */}
              <div className="bg-amber-50/60 border border-amber-200 rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Lock className="w-4 h-4 text-amber-700" />
                  <span className="text-sm font-bold text-amber-800">
                    Floor Price Guardrail
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="flex-1">
                    <p className="text-xs text-slate-500 mb-0.5">Product</p>
                    <p className="font-semibold text-slate-900">
                      Standard Winter Leather Jacket
                    </p>
                  </div>
                  <div className="flex items-center gap-6">
                    <div>
                      <p className="text-xs text-slate-500 mb-0.5">
                        Retail Price
                      </p>
                      <p className="font-bold text-slate-900">₨ 3,500</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div>
                        <p className="text-xs text-slate-500 mb-0.5">
                          Locked Floor Price
                        </p>
                        <p className="font-bold text-red-600 flex items-center gap-1.5">
                          <Lock className="w-3.5 h-3.5" />
                          ₨ 3,000
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Animated Callout Badges */}
          {calloutBadges.map((badge) => (
            <motion.div
              key={badge.label}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={
                isInView
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.6 }
              }
              transition={{
                delay: badge.delay,
                duration: 0.5,
                type: 'spring',
                stiffness: 200,
                damping: 15,
              }}
              className={`absolute ${badge.position} ${badge.color} text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg pointer-events-none z-10`}
            >
              {badge.label}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
