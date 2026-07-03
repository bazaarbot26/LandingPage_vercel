import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: 'Will the AI give away my products for free?',
    answer:
      'No, the deterministic Logic Gate strictly enforces your hidden Floor Price. The AI is mathematically locked inside this guardrail; it will never agree to a price below your set minimum price under any circumstances.',
  },
  {
    question: 'Do I need to re-upload all my products?',
    answer:
      "No, the Sync Catalog button pulls your existing WhatsApp Business catalog in one click. Our deep integration with Meta's Graph API automatically imports everything instantly.",
  },
  {
    question: 'What if the customer asks for something not listed?',
    answer:
      'The AI triggers an Urgent Notification on your merchant dashboard so you can take over the chat manually. The AI steps back seamlessly.',
  },
];

function FAQItem({ faq, isOpen, onToggle }) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-5 md:p-6 text-left cursor-pointer"
      >
        <span className="font-semibold text-slate-900 pr-4 text-base md:text-lg">
          {faq.question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0"
        >
          <ChevronDown className="w-5 h-5 text-slate-500" />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-5 md:px-6 pb-5 md:pb-6">
              <p className="text-slate-600 leading-relaxed">{faq.answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="py-24 px-6 bg-white">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-sm font-semibold tracking-wide mb-4">
            <HelpCircle className="w-4 h-4" />
            Questions &amp; Answers
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600 max-w-xl mx-auto text-lg">
            Everything you need to know about how SahulatKaar protects your
            margins and automates your sales.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              faq={faq}
              isOpen={openIndex === index}
              onToggle={() => handleToggle(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
