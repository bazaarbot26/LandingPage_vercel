import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { RefreshCw, Lock, Truck, FileText } from 'lucide-react';

const pillars = [
  {
    icon: RefreshCw,
    title: 'One-Click Catalog Sync',
    description:
      "Connects to Meta's API to pull your WhatsApp Business catalog instantly. No manual re-uploading.",
  },
  {
    icon: Lock,
    title: 'Floor Price Guardrail',
    description:
      "The AI is strictly bound by deterministic logic. It will never sell below the merchant's secret minimum price.",
  },
  {
    icon: Truck,
    title: 'Automated Order Pipeline',
    description:
      'Collects customer name, phone, address. Handles Cash on Delivery or Advance Bank Transfer verifications.',
  },
  {
    icon: FileText,
    title: 'Instant PDF Invoices',
    description:
      'Generates professional WeasyPrint PDF receipts directly in WhatsApp chats.',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export default function FourPillarsSection() {
  const gridRef = useRef(null);
  const isInView = useInView(gridRef, { once: true, margin: '-100px' });

  return (
    <section id="features" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-sm font-semibold tracking-wide mb-4">
            Platform Core Pillars
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Four Pillars of Autopilot Commerce
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            Every layer of the stack is engineered for autonomous, guardrailed
            selling — so you can step away and let the AI handle it.
          </p>
        </div>

        {/* Grid */}
        <motion.div
          ref={gridRef}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                variants={cardVariants}
                className="rounded-3xl p-6 border border-slate-200 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300"
              >
                {/* Icon */}
                <div className="w-12 h-12 rounded-2xl bg-emerald-700 flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6 text-white" strokeWidth={2} />
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {pillar.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-slate-600 leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
