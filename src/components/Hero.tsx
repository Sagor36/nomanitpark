import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Play, CheckCircle2, TrendingUp, Youtube, Target, Award, Zap } from 'lucide-react';
import { agencyInfo } from '../data/agencyData';

interface HeroProps {
  onOpenContact: () => void;
  onExploreWork: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenContact, onExploreWork }) => {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-16 overflow-hidden">
      {/* Sophisticated Dark Ambient Radial Gradients */}
      <div 
        className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] rounded-full pointer-events-none -z-10"
        style={{ background: 'radial-gradient(circle, rgba(168, 85, 247, 0.15) 0%, transparent 70%)' }}
      />
      <div 
        className="absolute bottom-[-100px] left-[-100px] w-[600px] h-[600px] rounded-full pointer-events-none -z-10"
        style={{ background: 'radial-gradient(circle, rgba(34, 211, 238, 0.12) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headlines & CTAs */}
          <div className="lg:col-span-7 space-y-8 text-left">
            
            {/* Pill */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-cyan-400 tracking-wider uppercase backdrop-blur-sm"
            >
              <span className="w-2 h-2 rounded-full bg-cyan-400 mr-2.5 animate-pulse"></span>
              <span>Accepting New Clients</span>
              <span className="mx-2 text-white/20">•</span>
              <span className="text-purple-300 font-medium normal-case flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-purple-400" /> Digital Marketing Agency
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.08] tracking-tight text-white"
            >
              We Grow Brands With{' '}
              <span className="bg-gradient-to-br from-white via-purple-200 to-purple-500 bg-clip-text text-transparent">
                Digital Marketing
              </span>
            </motion.h1>

            {/* Supporting Text */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-xl"
            >
              {agencyInfo.heroDescription}
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-6 pt-2"
            >
              <button
                onClick={onOpenContact}
                id="hero-primary-cta"
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 font-bold text-white shadow-[0_0_30px_rgba(168,85,247,0.3)] hover:scale-105 transition-transform flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <span>Let's Build Your Brand</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onExploreWork}
                id="hero-secondary-cta"
                className="px-8 py-4 rounded-xl border border-white/10 bg-white/5 font-bold text-white hover:bg-white/10 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Play className="w-4 h-4 text-cyan-400 fill-cyan-400" />
                <span>View Our Work</span>
              </button>
            </motion.div>

            {/* Mini Trust Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap items-center gap-6 pt-4 text-xs text-slate-400 border-t border-white/5"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                <span>1000+ Videos SEO Ranked</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-purple-400" />
                <span>Google & Meta Ads Experts</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>4.8x Average Client ROAS</span>
              </div>
            </motion.div>

          </div>

          {/* Right Column: Sophisticated Visual Showcase Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 relative flex justify-center items-center"
          >
            {/* Backdrop glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 blur-[100px] opacity-50" />

            {/* Main Rounded Box */}
            <div className="relative w-full max-w-[420px] h-[480px] rounded-[40px] border border-white/10 p-4 bg-white/5 backdrop-blur-md overflow-hidden shadow-2xl">
              
              <div className="h-full w-full rounded-[30px] bg-slate-900/90 flex flex-col items-center justify-end overflow-hidden relative border border-white/5">
                
                {/* Background Watermark Initials */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[160px] sm:text-[180px] font-black text-white/5 select-none pointer-events-none font-outfit">
                  N
                </div>

                {/* Noman IT Park Leader Photo */}
                <img
                  src="/images/noman-it-park-leader.jpg"
                  alt="Noman IT Park"
                  className="absolute inset-0 w-full h-full object-cover object-[center_18%] filter brightness-95 contrast-105"
                />

                {/* Dark Gradient Scrim */}
                <div className="w-full h-[300px] bg-gradient-to-t from-[#020408] via-[#020408]/80 to-transparent absolute bottom-0 z-10" />

                {/* Bottom Overlay Label */}
                <div className="absolute bottom-8 text-center z-20 w-full px-6">
                  <div className="text-2xl font-bold text-white tracking-tight">
                    Asraful Islam
                  </div>
                  <div className="text-cyan-400 text-xs font-semibold tracking-widest uppercase mt-1 flex items-center justify-center gap-1.5">
                    <Zap className="w-3.5 h-3.5" />
                    <span>Noman IT Park</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Metric Card 1: 98% Success Rate */}
            <div className="absolute -right-2 sm:-right-4 top-1/4 p-4 rounded-2xl bg-black/70 border border-white/10 backdrop-blur-xl shadow-2xl z-30 flex flex-col items-center">
              <div className="text-cyan-400 font-bold text-xl font-outfit">98%</div>
              <div className="text-[10px] uppercase text-slate-400 font-bold tracking-wider">Success Rate</div>
            </div>

            {/* Floating Metric Card 2: 250+ Clients */}
            <div className="absolute -left-2 sm:-left-4 bottom-12 p-4 rounded-2xl bg-black/70 border border-white/10 backdrop-blur-xl shadow-2xl z-30 flex flex-col items-center">
              <div className="text-purple-400 font-bold text-xl font-outfit">250+</div>
              <div className="text-[10px] uppercase text-slate-400 font-bold tracking-wider">Happy Clients</div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};
