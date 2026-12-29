import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MessageSquareQuote, CheckCircle, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';
import { testimonialsData } from '../data/agencyData';

type RatingFilter = 'all' | 5 | 4 | 3;

export const Testimonials: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<RatingFilter>('all');
  const [showAll, setShowAll] = useState(false);

  const filteredTestimonials = testimonialsData.filter((item) => {
    if (activeFilter === 'all') return true;
    return item.rating === activeFilter;
  });

  // Show 6 initially when "All" is active unless user clicked "Show All Reviews", or show all if filtered
  const visibleTestimonials = activeFilter === 'all' && !showAll
    ? filteredTestimonials.slice(0, 6)
    : filteredTestimonials;

  const count5 = testimonialsData.filter((t) => t.rating === 5).length;
  const count4 = testimonialsData.filter((t) => t.rating === 4).length;
  const count3 = testimonialsData.filter((t) => t.rating === 3).length;

  return (
    <section id="testimonials" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background Ambient Glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full pointer-events-none -z-10"
        style={{ background: 'radial-gradient(circle, rgba(168, 85, 247, 0.12) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-cyan-400 tracking-wider uppercase backdrop-blur-sm mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 mr-1.5" />
            <span>Client Testimonials & Reviews</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4"
          >
            What Our{' '}
            <span className="bg-gradient-to-br from-white via-purple-200 to-purple-500 bg-clip-text text-transparent">
              Clients Say
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto"
          >
            Honest feedback and verified project reviews from 250+ content creators, eCommerce brands, and growth agencies worldwide.
          </motion.p>
        </div>

        {/* Rating Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10 sm:mb-12"
        >
          <button
            onClick={() => { setActiveFilter('all'); setShowAll(false); }}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeFilter === 'all'
                ? 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white shadow-[0_0_20px_rgba(168,85,247,0.3)]'
                : 'bg-white/5 text-slate-400 hover:text-white border border-white/10'
            }`}
          >
            All Reviews ({testimonialsData.length})
          </button>

          <button
            onClick={() => setActiveFilter(5)}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeFilter === 5
                ? 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white shadow-[0_0_20px_rgba(168,85,247,0.3)]'
                : 'bg-white/5 text-slate-400 hover:text-white border border-white/10'
            }`}
          >
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>5 Stars ({count5})</span>
          </button>

          <button
            onClick={() => setActiveFilter(4)}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeFilter === 4
                ? 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white shadow-[0_0_20px_rgba(168,85,247,0.3)]'
                : 'bg-white/5 text-slate-400 hover:text-white border border-white/10'
            }`}
          >
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>4 Stars ({count4})</span>
          </button>

          <button
            onClick={() => setActiveFilter(3)}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeFilter === 3
                ? 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white shadow-[0_0_20px_rgba(168,85,247,0.3)]'
                : 'bg-white/5 text-slate-400 hover:text-white border border-white/10'
            }`}
          >
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>3 Stars ({count3})</span>
          </button>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12">
          <AnimatePresence>
            {visibleTestimonials.map((item, index) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: (index % 6) * 0.05 }}
                className="relative group rounded-[28px] bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-cyan-500/40 hover:bg-white/[0.06] p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_15px_40px_-10px_rgba(34,211,238,0.15)]"
              >
                {/* Quote Icon Accent */}
                <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity">
                  <MessageSquareQuote className="w-14 h-14 text-cyan-400" />
                </div>

                <div>
                  {/* Rating Stars (Shows exact filled vs dim stars out of 5) */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((starNum) => {
                        const isFilled = starNum <= item.rating;
                        return (
                          <Star
                            key={starNum}
                            className={`w-4 h-4 ${
                              isFilled
                                ? 'fill-amber-400 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.4)]'
                                : 'text-slate-700 fill-slate-800'
                            }`}
                          />
                        );
                      })}
                    </div>
                    <span className="text-xs font-bold text-slate-400 bg-white/5 px-2 py-0.5 rounded-md border border-white/5">
                      {item.rating}.0 / 5.0
                    </span>
                  </div>

                  {/* Quote Body */}
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed italic mb-6 relative z-10 font-normal">
                    "{item.quote}"
                  </p>
                </div>

                {/* Author Info */}
                <div className="pt-5 border-t border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <img
                        src={item.avatar}
                        alt={item.name}
                        className="w-11 h-11 rounded-full object-cover border-2 border-cyan-400/40 shadow-lg"
                        loading="lazy"
                      />
                      <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-[#020408] flex items-center justify-center">
                        <CheckCircle className="w-2.5 h-2.5 text-white" />
                      </span>
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-white group-hover:text-cyan-400 transition-colors">
                        {item.name}
                      </h4>
                      <p className="text-xs text-slate-400">
                        {item.role} {item.company && `• ${item.company}`}
                      </p>
                    </div>
                  </div>

                  {item.channelMetric && (
                    <span className="hidden sm:inline-block text-[11px] font-bold text-cyan-400 px-2.5 py-1 rounded-full bg-white/5 border border-white/10">
                      {item.channelMetric}
                    </span>
                  )}
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Show More / Show Less Button if in "all" filter and more than 6 items */}
        {activeFilter === 'all' && testimonialsData.length > 6 && (
          <div className="flex justify-center mb-12">
            <button
              onClick={() => setShowAll(!showAll)}
              className="px-6 py-3 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-white text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all cursor-pointer shadow-lg"
            >
              <span>{showAll ? 'Show Fewer Reviews' : `View All ${testimonialsData.length} Client Reviews`}</span>
              {showAll ? <ChevronUp className="w-4 h-4 text-cyan-400" /> : <ChevronDown className="w-4 h-4 text-cyan-400" />}
            </button>
          </div>
        )}

        {/* Trust Badges Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-wrap items-center justify-center gap-8 text-xs sm:text-sm text-slate-400">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>250+ Verified Client Reviews</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
            <span>4.8 / 5.0 Average Overall Rating</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-purple-400" />
            <span>Serving Clients in 20+ Countries</span>
          </div>
        </div>

      </div>
    </section>
  );
};
