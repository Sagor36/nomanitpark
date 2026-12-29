import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Send, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  ShieldCheck 
} from 'lucide-react';
import { WhatsAppIcon } from './icons/WhatsAppIcon';
import { agencyInfo } from '../data/agencyData';
import { ContactFormData } from '../types';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: string;
}

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
  preselectedService = '',
}) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    service: 'YouTube SEO',
    channelOrWebsite: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const inquiryText = [
    'Hello Noman IT Park, I would like a free growth proposal.',
    `Name: ${formData.name}`,
    `Email: ${formData.email}`,
    `Service: ${formData.service}`,
    formData.channelOrWebsite ? `Channel/Website: ${formData.channelOrWebsite}` : '',
    `Project details: ${formData.message}`,
  ].filter(Boolean).join('\n');

  const whatsappInquiryUrl = `${agencyInfo.whatsapp}?text=${encodeURIComponent(inquiryText)}`;
  const emailInquiryUrl = `mailto:${agencyInfo.email}?subject=${encodeURIComponent(`Free growth proposal request - ${formData.service}`)}&body=${encodeURIComponent(inquiryText)}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // No backend is connected, so hand the completed inquiry to WhatsApp
    // with every field prefilled instead of pretending it was received.
    window.open(whatsappInquiryUrl, '_blank', 'noopener,noreferrer');
    setIsSuccess(true);
  };

  const handleResetAndClose = () => {
    setIsSuccess(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={handleResetAndClose}
        className="fixed inset-0 bg-black/85 backdrop-blur-md"
      />

      {/* Modal Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-2xl bg-[#080d1a] border border-white/10 rounded-3xl p-6 sm:p-9 shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
      >
        {/* Close Button */}
        <button
          onClick={handleResetAndClose}
          className="absolute top-5 right-5 p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {isSuccess ? (
          /* Success Screen */
          <div className="py-10 text-center flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 mb-6 shadow-[0_0_25px_rgba(16,185,129,0.3)]">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
              One Last Step!
            </h3>

            <p className="text-slate-300 text-sm sm:text-base max-w-md mb-8">
              Thank you, <strong className="text-cyan-400">{formData.name}</strong>. Your <span className="text-white font-medium">{formData.service}</span> inquiry is ready in WhatsApp — please press <strong className="text-white">Send</strong> there so our team receives it. Prefer email instead? Use the email button below.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
              <a
                href={whatsappInquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:scale-102"
              >
                <WhatsAppIcon className="w-4 h-4 text-emerald-300" />
                <span>Open WhatsApp to Send</span>
              </a>

              <a
                href={emailInquiryUrl}
                className="py-3 px-6 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-sm transition-all flex items-center justify-center"
              >
                Send by Email Instead
              </a>
              <button
                onClick={handleResetAndClose}
                className="py-3 px-6 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-sm transition-all"
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          /* Contact Form */
          <div>
            {/* Header */}
            <div className="mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Get a Free Growth Proposal</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                Let's Build & Scale Your Brand
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Fill out the form below or chat directly on WhatsApp for an immediate response.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alex Morgan"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-cyan-400 focus:outline-none text-white text-sm placeholder:text-slate-500 transition-colors"
                  />
                </div>

                {/* Email Address */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-cyan-400 focus:outline-none text-white text-sm placeholder:text-slate-500 transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Service Selection */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                    Required Service
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 focus:border-cyan-400 focus:outline-none text-white text-sm transition-colors"
                  >
                    <option value="YouTube SEO">YouTube SEO Optimization</option>
                    <option value="YouTube Channel Growth">YouTube Channel Growth</option>
                    <option value="YouTube Video Promotion">YouTube Video Promotion</option>
                    <option value="Google Ads">Google Ads (PPC / P-Max)</option>
                    <option value="YouTube Monetization">YouTube Monetization (4k Hours)</option>
                    <option value="Social Media Marketing">Social Media Marketing</option>
                    <option value="Full Digital Marketing Package">Full Digital Marketing Package</option>
                  </select>
                </div>

                {/* Channel or Website URL */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                    Channel or Website URL
                  </label>
                  <input
                    type="text"
                    placeholder="youtube.com/@channel or website.com"
                    value={formData.channelOrWebsite}
                    onChange={(e) => setFormData({ ...formData, channelOrWebsite: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-cyan-400 focus:outline-none text-white text-sm placeholder:text-slate-500 transition-colors"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                  Project Details / Target Goals *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Describe your current bottleneck, target metrics, or goals..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-cyan-400 focus:outline-none text-white text-sm placeholder:text-slate-500 transition-colors resize-none"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-bold text-base shadow-[0_0_30px_rgba(168,85,247,0.3)] flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Transmitting Proposal Request...</span>
                    </span>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-white" />
                      <span>Continue to WhatsApp</span>
                    </>
                  )}
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-white/5">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                  <span>100% Privacy Guaranteed</span>
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-purple-400" />
                  <span>2hr Average Response</span>
                </span>
              </div>
            </form>
          </div>
        )}
      </motion.div>
    </div>
  );
};
