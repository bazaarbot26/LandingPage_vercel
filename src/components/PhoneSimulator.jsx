import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Zap, MessageSquare } from 'lucide-react';

const chatMessages = [
  { id: 1, sender: 'customer', text: 'Bhai, yeh jacket kitne ki hai?' },
  { id: 2, sender: 'ai', text: 'Ji, Rs. 3,500 mein milegi — behtareen quality hai!' },
  { id: 3, sender: 'customer', text: 'Yaar, thora kam karo. 2,500 deta hoon.' },
  { id: 4, sender: 'ai', text: '2,500 nahi ho ga, 3,000 final kar deta hoon aapke liye.' },
  { id: 5, sender: 'customer', text: 'Theek hai bhai, deal!' },
];

export default function PhoneSimulator() {
  const [visibleCount, setVisibleCount] = useState(1);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useTransform(mouseY, [-300, 300], [5, -5]);
  const rotateY = useTransform(mouseX, [-300, 300], [-5, 5]);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleCount((prev) => {
        if (prev >= chatMessages.length) {
          return 1;
        }
        return prev + 1;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set(e.clientX - centerX);
    mouseY.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const visibleMessages = chatMessages.slice(0, visibleCount);

  return (
    <div
      className="flex items-center justify-center"
      style={{ perspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        style={{ rotateX, rotateY }}
        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
        className="relative"
      >
        {/* Phone Frame */}
        <div className="bg-slate-900 rounded-[48px] border-4 border-slate-800 shadow-2xl p-3 w-[320px]">
          {/* Speaker Notch */}
          <div className="flex justify-center mb-1">
            <div className="w-24 h-5 bg-slate-800 rounded-b-2xl flex items-center justify-center">
              <div className="w-12 h-1.5 bg-slate-700 rounded-full" />
            </div>
          </div>

          {/* Screen */}
          <div className="rounded-[36px] overflow-hidden bg-black">
            {/* WhatsApp Header */}
            <div className="bg-[#075E54] px-4 py-3 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#25D366] flex items-center justify-center">
                <MessageSquare className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-white font-semibold text-sm">AI Shopkeeper</span>
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
                  </span>
                </div>
                <span className="inline-block mt-0.5 px-1.5 py-0.5 bg-emerald-600/40 border border-emerald-400/30 rounded text-[10px] text-emerald-200 font-mono tracking-wider">
                  MOL-TOL MODE
                </span>
              </div>
            </div>

            {/* Chat Area */}
            <div className="bg-[#efeae2] h-[340px] px-3 py-3 flex flex-col gap-2 overflow-hidden relative">
              {/* Floating Tag */}
              <div className="flex justify-center mb-2">
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-1.5 bg-amber-50 border border-amber-200 rounded-full px-3 py-1 shadow-sm"
                >
                  <Zap className="w-3 h-3 text-amber-500" />
                  <span className="text-[11px] text-amber-700 font-medium">
                    Real-time Roman Urdu Bargaining
                  </span>
                </motion.div>
              </div>

              {/* Messages */}
              <div className="flex-1 flex flex-col gap-2 justify-end">
                {visibleMessages.map((msg) => (
                  <motion.div
                    key={`${msg.id}-${visibleCount}`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className={`flex ${msg.sender === 'customer' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[75%] px-3 py-2 rounded-xl shadow-sm text-sm leading-relaxed ${
                        msg.sender === 'customer'
                          ? 'bg-[#d9fdd3] text-slate-800 rounded-tr-none'
                          : 'bg-white text-slate-800 rounded-tl-none'
                      }`}
                    >
                      {msg.text}
                      <div className={`text-[10px] mt-1 ${msg.sender === 'customer' ? 'text-right text-slate-400' : 'text-left text-slate-400'}`}>
                        {msg.sender === 'customer' ? 'You' : 'AI'}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Chat Input Bar */}
            <div className="bg-[#f0f0f0] px-3 py-2 flex items-center gap-2">
              <div className="flex-1 bg-white rounded-full px-4 py-2 text-sm text-slate-400">
                Type a message...
              </div>
              <div className="w-9 h-9 rounded-full bg-[#25D366] flex items-center justify-center">
                <svg
                  className="w-4 h-4 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
