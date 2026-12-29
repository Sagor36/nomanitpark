import React from 'react';
import { motion } from 'motion/react';
import { Users, BadgeCheck } from 'lucide-react';
import { teamMembers } from '../data/agencyData';

export const Team: React.FC = () => {
  return (
    <section id="team" className="relative py-24 sm:py-32 overflow-hidden">
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full pointer-events-none -z-10"
        style={{ background: 'radial-gradient(circle, rgba(168, 85, 247, 0.12) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-cyan-400 tracking-wider uppercase backdrop-blur-sm mb-4"
          >
            <Users className="w-3.5 h-3.5 mr-1.5" />
            <span>Meet Our Team</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4"
          >
            The People Behind{' '}
            <span className="bg-gradient-to-br from-white via-purple-200 to-purple-500 bg-clip-text text-transparent">
              Noman IT Park
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto"
          >
            A dedicated agency team working together on YouTube growth, paid advertising, and digital brand marketing.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map((member, idx) => (
            <motion.article
              key={member.image}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="group rounded-[28px] bg-white/[0.03] border border-white/10 backdrop-blur-md overflow-hidden shadow-2xl hover:border-cyan-500/40 transition-colors"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-slate-900">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover object-[center_18%] group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020408]/85 via-transparent to-transparent" />
              </div>

              <div className="p-5 text-center">
                <h3 className="text-lg font-bold text-white tracking-tight">{member.name}</h3>
                <p className="mt-1.5 inline-flex items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-cyan-400">
                  <BadgeCheck className="w-3.5 h-3.5" />
                  {member.role}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
