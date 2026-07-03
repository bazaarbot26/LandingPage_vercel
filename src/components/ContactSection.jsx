import { motion } from 'framer-motion';
import { Phone, Mail, Send, MessageSquare } from 'lucide-react';

export default function ContactSection() {
  return (
    <section id="contact" className="relative py-24 px-6 bg-white overflow-hidden border-t border-slate-100">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-forest-50/40 rounded-full blur-3xl -z-10" />

      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-forest-50 text-forest-700 text-sm font-semibold tracking-wide mb-4">
            Get In Touch
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">
            Have Questions? Let's Talk!
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg leading-relaxed">
            Ready to bring AI automation to your WhatsApp business? Reach out to our team directly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch max-w-4xl mx-auto">
          {/* Phone Card */}
          <motion.a
            href="https://wa.me/923333051094?text=Hi%20SahulatKaar,%20I'm%20interested%20in%20your%20services!"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -6, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="group flex flex-col justify-between bg-gradient-to-br from-forest-500 to-forest-600 hover:from-forest-600 hover:to-forest-700 p-8 rounded-3xl shadow-premium text-white border border-forest-400/20 transition-all duration-300"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 group-hover:bg-white/20 transition-colors mb-6">
                <Phone className="h-6 w-6 text-white" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-forest-100">WhatsApp / Phone</span>
              <h3 className="text-2xl font-black mt-1 mb-3">+92 333 3051094</h3>
              <p className="text-sm text-forest-100/90 leading-relaxed">
                Tap to chat with us on WhatsApp or call our support directly.
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 mt-8 text-xs font-semibold bg-white/25 hover:bg-white/35 px-4 py-2 rounded-xl transition-all self-start">
              <MessageSquare className="w-3.5 h-3.5" />
              Chat Now
            </div>
          </motion.a>

          {/* Email Card */}
          <motion.a
            href="mailto:sahulatkaar69@gmail.com"
            whileHover={{ y: -6, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="group flex flex-col justify-between bg-slate-50 border border-slate-200/60 p-8 rounded-3xl shadow-premium hover:bg-white transition-all duration-300"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-50 group-hover:bg-forest-100 transition-colors mb-6">
                <Mail className="h-6 w-6 text-forest-500" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Email Address</span>
              <h3 className="text-2xl font-black text-slate-800 mt-1 mb-3 break-all sm:break-normal">sahulatkaar69@gmail.com</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Send us your queries, proposal requests, or feedback via email.
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 mt-8 text-xs font-semibold text-forest-600 bg-forest-50 group-hover:bg-forest-100 px-4 py-2 rounded-xl transition-all self-start">
              <Send className="w-3.5 h-3.5" />
              Send Email
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
