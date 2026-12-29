import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'What services does Noman IT Park offer?',
    answer: 'We specialise in YouTube SEO and channel growth, Google Ads, Meta Ads, social media marketing, and online brand scaling for creators and businesses.',
  },
  {
    question: 'How do we get started?',
    answer: 'Start with a free audit. We review your channel or business, identify the biggest growth opportunities, and share a clear plan before you commit to anything.',
  },
  {
    question: 'How soon can we expect results?',
    answer: 'Paid advertising can show data within days, while SEO and channel growth build over weeks. We set realistic expectations during the audit and report progress transparently.',
  },
  {
    question: 'Do you work with clients outside Bangladesh?',
    answer: 'Yes. We work with creators and businesses globally and communicate online, so location is never a barrier.',
  },
  {
    question: 'How will we track progress?',
    answer: 'You receive regular reports covering the metrics that matter — views, rankings, leads, sales, and return on ad spend — with clear next steps each time.',
  },
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-14">
          <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-cyan-400 tracking-wider uppercase mb-4">
            <HelpCircle className="w-3.5 h-3.5 mr-1.5" />
            FAQ
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Frequently Asked{' '}
            <span className="bg-gradient-to-br from-white via-purple-200 to-purple-500 bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.question} className="rounded-3xl bg-white/[0.03] border border-white/10 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-white">{faq.question}</span>
                  <ChevronDown className={`w-5 h-5 shrink-0 text-cyan-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="px-6 pb-6 text-sm leading-relaxed text-slate-400">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
