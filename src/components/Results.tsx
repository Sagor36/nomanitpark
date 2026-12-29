import React from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Eye, 
  Clock, 
  Users, 
  Award, 
  DollarSign, 
  Sparkles, 
  ArrowUpRight,
  BarChart3,
  CheckCircle,
  Activity
} from 'lucide-react';
import { resultsCaseStudies } from '../data/agencyData';

interface ResultsProps {
  onOpenContact: () => void;
}

export const Results: React.FC<ResultsProps> = ({ onOpenContact }) => {
  const getMetricIcon = (iconName: string) => {
    switch (iconName) {
      case 'Eye':
        return <Eye className="w-5 h-5 text-cyan-400" />;
      case 'Clock':
        return <Clock className="w-5 h-5 text-purple-400" />;
      case 'Users':
        return <Users className="w-5 h-5 text-teal-400" />;
      case 'Award':
        return <Award className="w-5 h-5 text-amber-400" />;
      case 'DollarSign':
        return <DollarSign className="w-5 h-5 text-emerald-400" />;
      case 'TrendingUp':
        return <TrendingUp className="w-5 h-5 text-cyan-300" />;
      default:
        return <Activity className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <section id="results" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Sophisticated Dark Ambient Background Glow */}
      <div 
        className="absolute top-1/2 right-[-100px] w-[500px] h-[500px] rounded-full pointer-events-none -z-10"
        style={{ background: 'radial-gradient(circle, rgba(168, 85, 247, 0.12) 0%, transparent 70%)' }}
      />
      <div 
        className="absolute bottom-10 left-[-100px] w-[500px] h-[500px] rounded-full pointer-events-none -z-10"
        style={{ background: 'radial-gradient(circle, rgba(34, 211, 238, 0.1) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-cyan-400 tracking-wider uppercase backdrop-blur-sm mb-4"
          >
            <BarChart3 className="w-3.5 h-3.5 mr-1.5" />
            <span>Measurable Impact</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4"
          >
            Real Analytics &{' '}
            <span className="bg-gradient-to-br from-white via-purple-200 to-purple-500 bg-clip-text text-transparent">
              Growth Case Studies
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto"
          >
            Numbers speak louder than promises. Here is how strategic optimization translates into exponential reach and revenue for our clients.
          </motion.p>
        </div>

        {/* Results Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-16">
          {resultsCaseStudies.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group rounded-[28px] bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-cyan-500/40 hover:bg-white/[0.06] p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_15px_40px_-10px_rgba(34,211,238,0.15)]"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-105 group-hover:border-cyan-400/40 transition-all">
                    {getMetricIcon(item.iconName)}
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-bold text-cyan-400 uppercase tracking-wide">
                    {item.highlightTag}
                  </span>
                </div>

                <div className="mb-4">
                  <div className="text-3xl sm:text-4xl font-black text-white font-outfit tracking-tight flex items-baseline gap-2">
                    <span className="bg-gradient-to-r from-white via-slate-100 to-cyan-300 bg-clip-text text-transparent">
                      {item.metric}
                    </span>
                    <span className="text-xs font-semibold text-purple-300 px-2 py-0.5 rounded-md bg-purple-500/15 border border-purple-500/30">
                      {item.growth}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white mt-1">
                    {item.title}
                  </h3>
                  <div className="text-xs text-cyan-400/80 font-medium">
                    {item.category}
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6 font-normal">
                  {item.description}
                </p>
              </div>

              {/* Before vs After Visual Comparison */}
              <div className="pt-4 border-t border-white/10">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-slate-400 font-medium">Before: <strong className="text-slate-300">{item.before}</strong></span>
                  <span className="text-cyan-400 font-bold">After: {item.after}</span>
                </div>

                {/* Visual Progress Bar comparison */}
                <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden flex">
                  <div className="h-full bg-slate-700/40 w-[20%]" title="Baseline" />
                  <div className="h-full bg-gradient-to-r from-purple-600 to-cyan-400 w-[80%] shadow-[0_0_10px_rgba(34,211,238,0.4)]" title="Growth" />
                </div>

                <div className="flex items-center justify-between mt-3 text-[11px] text-slate-400">
                  <span className="flex items-center gap-1">
                    <CheckCircle className="w-3 h-3 text-cyan-400" />
                    <span>Verified Analytics</span>
                  </span>
                  <span>{item.period}</span>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Bottom Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-8 sm:p-10 rounded-[32px] bg-white/[0.03] border border-white/10 backdrop-blur-xl flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl"
        >
          <div className="text-center sm:text-left">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">
              Want These Exact Results For Your Brand?
            </h3>
            <p className="text-sm text-slate-400">
              Get a free 20-minute channel/campaign audit and custom growth blueprint.
            </p>
          </div>

          <button
            onClick={onOpenContact}
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-bold text-sm shadow-[0_0_25px_rgba(168,85,247,0.3)] hover:scale-105 transition-transform flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <span>Claim Free Growth Audit</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </motion.div>

      </div>
    </section>
  );
};
