import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { statisticsData } from '../data/agencyData';

// Single counter item with animated counting and Sophisticated Dark divider style
const StatCard: React.FC<{
  stat: typeof statisticsData[0];
  index: number;
  isLast: boolean;
}> = ({ stat, index, isLast }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = stat.value;
    const duration = 2000; // 2 seconds
    const incrementTime = 25;
    const step = Math.max(1, Math.floor(end / (duration / incrementTime)));

    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isInView, stat.value]);

  return (
    <div
      ref={ref}
      className={`text-center py-6 px-3 flex flex-col items-center justify-center relative group ${
        !isLast ? 'lg:border-r border-white/5' : ''
      }`}
    >
      <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight flex items-baseline justify-center gap-0.5 font-outfit">
        <span className="bg-gradient-to-r from-white via-slate-100 to-cyan-300 bg-clip-text text-transparent">
          {count.toLocaleString()}
        </span>
        <span className="text-cyan-400 font-bold text-2xl sm:text-3xl">{stat.suffix}</span>
      </div>

      <div className="text-xs uppercase tracking-widest text-slate-400 group-hover:text-cyan-400 transition-colors mt-1.5 font-semibold">
        {stat.label}
      </div>

      {stat.sublabel && (
        <div className="text-[11px] text-slate-500 mt-0.5 hidden sm:block">
          {stat.sublabel}
        </div>
      )}
    </div>
  );
};

export const Stats: React.FC = () => {
  return (
    <section className="relative z-20 my-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="rounded-3xl bg-black/40 border border-white/5 backdrop-blur-xl p-4 sm:p-6 shadow-2xl">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 divide-y sm:divide-y-0 divide-white/5">
            {statisticsData.map((stat, index) => (
              <StatCard
                key={stat.id}
                stat={stat}
                index={index}
                isLast={index === statisticsData.length - 1}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
