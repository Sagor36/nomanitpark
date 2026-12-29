import React from 'react';
import { motion } from 'motion/react';
import { SearchCheck, Map, Rocket, BarChart3, Workflow } from 'lucide-react';

const steps = [
  {
    icon: SearchCheck,
    number: '01',
    title: 'Free Audit & Discovery',
    description: 'We review your channel, website, ads, and competitors to find exactly what is holding your growth back.',
  },
  {
    icon: Map,
    number: '02',
    title: 'Growth Strategy',
    description: 'You get a clear action plan with priorities, timelines, and the channels that will bring the best return.',
  },
  {
    icon: Rocket,
    number: '03',
    title: 'Execution by Our Team',
    description: 'Our specialists implement SEO, content, and advertising work while you focus on running your business.',
  },
  {
    icon: BarChart3,
    number: '04',
    title: 'Reporting & Scaling',
    description: 'We track results, share transparent reports, and scale what works to keep growth moving month after month.',
  },
];

export const Process: React.FC = () => {
  return (
    <section id="process" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-cyan-400 tracking-wider uppercase mb-4">
            <Workflow className="w-3.5 h-3.5 mr-1.5" />
            How We Work
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4">
            A Simple Process,{' '}
            <span className="bg-gradient-to-br from-white via-purple-200 to-purple-500 bg-clip-text text-transparent">
              Built for Results
            </span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            No confusion and no guesswork — every project follows the same proven four-step system.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <motion.article
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="relative rounded-[28px] bg-white/[0.03] border border-white/10 p-7 overflow-hidden hover:border-cyan-500/40 transition-colors"
            >
              <div className="absolute -top-3 right-4 text-7xl font-black text-white/[0.04] select-none">{step.number}</div>
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600 to-cyan-500 flex items-center justify-center mb-6 shadow-lg">
                <step.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2.5">{step.title}</h3>
              <p className="text-sm leading-relaxed text-slate-400">{step.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
