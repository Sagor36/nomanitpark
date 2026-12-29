import React from 'react';
import { motion } from 'motion/react';
import { 
  Sparkles, 
  CheckCircle2, 
  Award, 
  Flame, 
  ArrowUpRight, 
  ShieldCheck, 
  TrendingUp, 
  Zap 
} from 'lucide-react';
import { agencyInfo, skillsData } from '../data/agencyData';

interface AboutProps {
  onOpenContact: () => void;
}

export const About: React.FC<AboutProps> = ({ onOpenContact }) => {
  return (
    <section id="about" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Sophisticated Dark Ambient Background Glows */}
      <div 
        className="absolute top-1/2 left-[-100px] w-[500px] h-[500px] rounded-full pointer-events-none -z-10"
        style={{ background: 'radial-gradient(circle, rgba(168, 85, 247, 0.12) 0%, transparent 70%)' }}
      />
      <div 
        className="absolute bottom-[-50px] right-[-50px] w-[500px] h-[500px] rounded-full pointer-events-none -z-10"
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
            <Sparkles className="w-3.5 h-3.5 mr-1.5" />
            <span>About Our Agency</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight"
          >
            Helping Brands Grow With{' '}
            <span className="bg-gradient-to-br from-white via-purple-200 to-purple-500 bg-clip-text text-transparent">
              Data-Driven Growth
            </span>
          </motion.h2>
        </div>

        {/* Main Content Grid: Image & Bio */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Avatar in Sophisticated Dark Frame */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-md">
              
              {/* Outer Glowing Card Frame */}
              <div className="relative rounded-[36px] bg-white/5 border border-white/10 p-3.5 overflow-hidden shadow-2xl backdrop-blur-md">
                
                {/* Profile Image */}
                <div className="relative rounded-[28px] overflow-hidden aspect-[4/5] bg-slate-900 flex items-center justify-center">
                  <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-2 p-2 bg-slate-950">
                    <img src="/images/noman-it-park-leader.jpg" alt="Noman IT Park team member" className="w-full h-full min-h-0 object-cover object-[center_18%] rounded-[22px] filter brightness-95 contrast-105" />
                    <img src="/images/noman-it-park-team-4.jpg" alt="Noman IT Park team member" className="w-full h-full min-h-0 object-cover object-[center_20%] rounded-[22px] filter brightness-95 contrast-105" />
                    <img src="/images/noman-it-park-team-2.jpg" alt="Noman IT Park team member" className="w-full h-full min-h-0 object-cover object-[center_20%] rounded-[22px] filter brightness-95 contrast-105" />
                    <img src="/images/noman-it-park-team-3.jpg" alt="Noman IT Park team member" className="w-full h-full min-h-0 object-cover object-[center_20%] rounded-[22px] filter brightness-95 contrast-105" />
                  </div>
                  
                  {/* Bottom Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020408] via-transparent to-transparent opacity-85" />

                  {/* Bottom Name Label */}
                  <div className="absolute bottom-5 left-5 right-5 text-left">
                    <div className="text-xl font-bold text-white tracking-wide">
                      {agencyInfo.name}
                    </div>
                    <div className="text-xs text-cyan-400 font-semibold tracking-wide flex items-center gap-1.5 mt-0.5">
                      <Zap className="w-3.5 h-3.5 text-cyan-400" />
                      <span>The Noman IT Park Team</span>
                    </div>
                  </div>
                </div>

                {/* Floating Experience Badge */}
                <div className="absolute top-6 right-6 px-4 py-2 rounded-2xl bg-black/70 border border-white/10 backdrop-blur-xl shadow-2xl text-left flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-purple-600 to-cyan-500 flex items-center justify-center text-white">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-extrabold text-white">3+ Years</div>
                    <div className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Experience</div>
                  </div>
                </div>

                {/* Floating Bottom Metric Badge */}
                <div className="absolute -bottom-2 -left-2 sm:bottom-4 sm:-left-4 px-4 py-2.5 rounded-2xl bg-black/80 border border-white/10 backdrop-blur-xl shadow-2xl flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-400">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-400">Total Reach Scaled</div>
                    <div className="text-sm font-extrabold text-cyan-400">50M+ Views Driven</div>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>

          {/* Right Column: Bio, Skills Progress Bars, & Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col justify-center text-left"
          >
            <div className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-2">
              We Are
            </div>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white mb-4 tracking-tight">
              {agencyInfo.name}
            </h3>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-6 font-normal">
              {agencyInfo.aboutDescription}
            </p>

            <p className="text-sm sm:text-base text-slate-400 leading-relaxed mb-8">
              Our team brings together YouTube strategists, SEO specialists, media buyers, and content marketers. We help YouTubers, eCommerce brands, SaaS founders, and businesses dominate search rankings, optimize conversion funnels, and achieve sustainable growth. Every campaign is built on research, creative testing, audience retention, and measurable ROI.
            </p>

            {/* Skills & Progress Bars */}
            <div className="mb-10">
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-300 mb-5 flex items-center gap-2">
                <Flame className="w-4 h-4 text-cyan-400" />
                <span>Our Core Expertise</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                {skillsData.map((skill, idx) => (
                  <div key={skill.name} className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs sm:text-sm">
                      <span className="font-semibold text-slate-200">{skill.name}</span>
                      <span className="font-bold text-cyan-400">{skill.percentage}%</span>
                    </div>

                    {/* Progress Bar Track */}
                    <div className="h-2 rounded-full bg-white/5 border border-white/5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.percentage}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.1 * idx, ease: 'easeOut' }}
                        className="h-full rounded-full bg-gradient-to-r from-purple-600 to-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.4)]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Benefits Badges & Action */}
            <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-medium text-slate-300">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Certified Ad Specialists
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-medium text-slate-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" /> 100% Satisfaction
                </span>
              </div>

              <button
                onClick={onOpenContact}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-bold text-sm shadow-[0_0_25px_rgba(168,85,247,0.3)] hover:scale-105 transition-transform flex items-center justify-center gap-2"
              >
                <span>Work With Our Team</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

          </motion.div>

        </div>

        {/* Awards & Recognition Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 sm:mt-20"
        >
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6 text-left">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-2">Awards & Recognition</div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Award-Winning Teamwork</h3>
            </div>
            <p className="text-sm text-slate-400 max-w-md">Our team members have been recognised for their work — moments that reflect our commitment to learning, mentorship, and real results.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-[28px] overflow-hidden border border-white/10 bg-white/5 p-2">
              <img src="/images/noman-it-park-event-2.jpg" alt="Noman IT Park team members receiving an award" className="w-full h-64 sm:h-80 object-cover rounded-[22px]" />
            </div>
            <div className="rounded-[28px] overflow-hidden border border-white/10 bg-white/5 p-2">
              <img src="/images/noman-it-park-event-1.jpg" alt="Noman IT Park award recognition" className="w-full h-64 sm:h-80 object-cover rounded-[22px]" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
