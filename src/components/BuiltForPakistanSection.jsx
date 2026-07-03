import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Smartphone, Database, Building2 } from 'lucide-react';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function BuiltForPakistanSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true });

  return (
    <section className="py-24 px-6 bg-slate-50">
      <div ref={sectionRef} className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-sm font-medium text-slate-700 mb-6">
            <Building2 className="w-4 h-4 text-forest-500" />
            Built for Pakistan
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Tailored for Pakistani Merchant Realities
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto leading-relaxed">
            From cash collection workflows to multi-tenant security, every feature is designed for how Pakistani businesses actually operate.
          </p>
        </div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
        >
          {/* Card 1: Zero-Code Integration */}
          <motion.div
            variants={cardVariants}
            className="bg-white/70 backdrop-blur-sm border border-slate-200 rounded-3xl p-8 hover:shadow-lg transition-all"
          >
            <div className="w-12 h-12 rounded-2xl bg-forest-50 border border-forest-100 flex items-center justify-center mb-5">
              <Smartphone className="w-6 h-6 text-forest-500" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">
              Zero-Code WhatsApp Integration
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Connect your WhatsApp Business API in one click. Our Guided Meta Setup wizard handles all technical configurations. If you can log into Facebook, you can configure SahulatKaar. No developers needed.
            </p>
          </motion.div>

          {/* Card 2: Multi-Tenant Privacy */}
          <motion.div
            variants={cardVariants}
            className="bg-white/70 backdrop-blur-sm border border-slate-200 rounded-3xl p-8 hover:shadow-lg transition-all"
          >
            <div className="w-12 h-12 rounded-2xl bg-forest-50 border border-forest-100 flex items-center justify-center mb-5">
              <Database className="w-6 h-6 text-forest-500" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">
              The &ldquo;Isolation Law&rdquo; Guarantee
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Your business intelligence is entirely yours. Strict PostgreSQL Row Level Security ensures all catalogs, floor prices, and customer data are scoped by a unique business_id. Business A can never see Business B&apos;s data. Period.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
