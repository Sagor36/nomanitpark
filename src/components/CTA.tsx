import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Send } from 'lucide-react';
import { WhatsAppIcon } from './icons/WhatsAppIcon';
import { agencyInfo } from '../data/agencyData';

interface CTAProps {
  onOpenContact: () => void;
}

export const CTA: React.FC<CTAProps> = ({ onOpenContact }) => {
  return (
    <section id="contact-cta" className="relative py-20 sm:py-28 overflow-hidden">
      {/* Intense Ambient Glow Behind CTA */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] sm:w-[900px] h-[450px] rounded-full pointer-events-none -z-10 animate-pulse-glow"
        style={{ background: 'radial-gradient(circle, rgba(168, 85, 247, 0.18) 0%, rgba(34, 211, 238, 0.12) 40%, transparent 70%)' }}
      />

      <div className="max-w-5xl mx-auto px-6 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-[40px] bg-white/[0.03] border border-white/10 backdrop-blur-2xl p-8 sm:p-14 text-center shadow-2xl overflow-hidden"
        >
          {/* Top Pill */}
          <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-6">
            <Sparkles className="w-3.5 h-3.5 mr-1.5" />
            <span>Start a Project</span>
          </div>

          {/* Main Headline */}
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4">
            Have a Project in Mind?{' '}
            <span className="bg-gradient-to-br from-white via-purple-200 to-purple-500 bg-clip-text text-transparent">
              Let's Work Together
            </span>{' '}
            and Grow Your Brand.
          </h2>

          {/* Subtext */}
          <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto mb-10">
            Whether you want to rank #1 on YouTube, accelerate channel monetization, or launch high-converting Google and Meta Ads, our team is ready to help you scale.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            {/* Primary Glowing Button */}
            <button
              onClick={onOpenContact}
              id="cta-contact-me-btn"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-bold text-base shadow-[0_0_30px_rgba(168,85,247,0.3)] hover:scale-105 transition-transform flex items-center justify-center gap-3 cursor-pointer"
            >
              <Send className="w-5 h-5 text-white" />
              <span>Contact Our Team</span>
              <ArrowRight className="w-5 h-5 text-white" />
            </button>

            {/* Direct WhatsApp Action */}
            <a
              href={agencyInfo.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-emerald-500/40 text-white font-bold text-base transition-all flex items-center justify-center gap-2.5 backdrop-blur-md group cursor-pointer shadow-lg"
            >
              <WhatsAppIcon className="w-5 h-5 text-emerald-400 group-hover:scale-110 transition-transform" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          {/* Footer Note inside CTA */}
          <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
            <span>⚡ Typical response time: &lt; 2 hours</span>
            <span>•</span>
            <span>🔒 Confidential & NDA friendly</span>
            <span>•</span>
            <span>🌐 Global remote availability</span>
          </div>

        </motion.div>
      </div>
    </section>
  );
};
