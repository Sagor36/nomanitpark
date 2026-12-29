import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowUpRight, 
  Layers, 
  X,
  ChevronDown,
  ChevronUp,
  Plus
} from 'lucide-react';
import { portfolioProjects } from '../data/agencyData';
import { PortfolioProject } from '../types';

interface PortfolioProps {
  onOpenContact: (projectName?: string) => void;
}

type FilterType = 'all' | 'youtube-seo' | 'google-ads' | 'monetization' | 'promotion';

const INITIAL_VISIBLE_COUNT = 6;
const INCREMENT_COUNT = 6;

export const Portfolio: React.FC<PortfolioProps> = () => {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_VISIBLE_COUNT);

  const filterTabs: { label: string; value: FilterType }[] = [
    { label: 'All Projects', value: 'all' },
    { label: 'YouTube SEO', value: 'youtube-seo' },
    { label: 'Google Ads', value: 'google-ads' },
    { label: 'Monetization', value: 'monetization' },
    { label: 'Promotion', value: 'promotion' },
  ];

  const handleFilterChange = (filter: FilterType) => {
    setActiveFilter(filter);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  };

  const filteredProjects = activeFilter === 'all'
    ? portfolioProjects
    : portfolioProjects.filter((p) => p.filterCategory === activeFilter);

  const displayedProjects = filteredProjects.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProjects.length;
  const remainingCount = filteredProjects.length - visibleCount;

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + INCREMENT_COUNT);
  };

  const handleShowLess = () => {
    setVisibleCount(INITIAL_VISIBLE_COUNT);
    const portfolioEl = document.getElementById('portfolio');
    if (portfolioEl) {
      portfolioEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="portfolio" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Ambient background glow */}
      <div 
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[650px] h-[400px] rounded-full pointer-events-none -z-10"
        style={{ background: 'radial-gradient(circle, rgba(34, 211, 238, 0.1) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-cyan-400 tracking-wider uppercase backdrop-blur-sm mb-4"
          >
            <Layers className="w-3.5 h-3.5 mr-1.5" />
            <span>Our Featured Case Studies ({portfolioProjects.length}+ Projects)</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4"
          >
            Proven Track Record of{' '}
            <span className="bg-gradient-to-br from-white via-purple-200 to-purple-500 bg-clip-text text-transparent">
              Client Success
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto"
          >
            Explore real marketing campaigns, organic YouTube growth breakthroughs, and high-ROAS paid media results delivered across global industries.
          </motion.p>
        </div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-10 sm:mb-12"
        >
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.value;
            const count = tab.value === 'all'
              ? portfolioProjects.length
              : portfolioProjects.filter((p) => p.filterCategory === tab.value).length;

            return (
              <button
                key={tab.value}
                onClick={() => handleFilterChange(tab.value)}
                className={`relative px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer flex items-center gap-1.5 ${
                  isActive
                    ? 'text-white bg-gradient-to-r from-purple-600 to-cyan-500 shadow-[0_0_20px_rgba(168,85,247,0.3)]'
                    : 'text-slate-400 bg-white/5 hover:bg-white/10 hover:text-white border border-white/10'
                }`}
              >
                <span>{tab.label}</span>
                <span className={`text-[11px] px-1.5 py-0.2 rounded-full ${
                  isActive ? 'bg-black/30 text-cyan-200' : 'bg-white/10 text-slate-400'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </motion.div>

        {/* 3-Column Portfolio Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12"
        >
          <AnimatePresence mode="popLayout">
            {displayedProjects.map((project, index) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: (index % 6) * 0.05 }}
                onClick={() => setSelectedProject(project)}
                className="group relative rounded-[28px] bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-cyan-500/40 hover:bg-white/[0.06] overflow-hidden cursor-pointer flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_15px_40px_-10px_rgba(34,211,238,0.2)]"
              >
                {/* Image Container with Hover Overlay */}
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 filter brightness-90 group-hover:brightness-100"
                    loading="lazy"
                  />

                  {/* Gradient Scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020408] via-transparent to-transparent opacity-85" />

                  {/* Top Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-[11px] font-bold text-cyan-400 uppercase tracking-wider shadow-lg">
                      {project.category}
                    </span>
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="px-5 py-2.5 rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-[0_0_25px_rgba(168,85,247,0.5)] transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      <span>View Project Details</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>

                {/* Content Details: Title & Full Description ONLY */}
                <div className="p-6 sm:p-7 flex flex-col flex-1">
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed font-normal">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Load More / Show Less Controls */}
        <div className="flex flex-col items-center justify-center gap-4">
          {hasMore ? (
            <button
              onClick={handleLoadMore}
              className="group px-8 py-4 rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white font-bold text-sm sm:text-base shadow-[0_0_25px_rgba(168,85,247,0.4)] hover:shadow-[0_0_35px_rgba(34,211,238,0.6)] flex items-center gap-2.5 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
              <span>Load More Case Studies ({remainingCount} more)</span>
              <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
            </button>
          ) : (
            filteredProjects.length > INITIAL_VISIBLE_COUNT && (
              <button
                onClick={handleShowLess}
                className="px-6 py-3 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white font-semibold text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer"
              >
                <span>Show Less Case Studies</span>
                <ChevronUp className="w-4 h-4 text-cyan-400" />
              </button>
            )
          )}

          <p className="text-xs text-slate-400">
            Showing <strong className="text-white">{displayedProjects.length}</strong> of{' '}
            <strong className="text-cyan-400">{filteredProjects.length}</strong> {activeFilter !== 'all' ? activeFilter.replace('-', ' ') : ''} projects
          </p>
        </div>

      </div>

      {/* Image-Only Lightbox / Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8">
            {/* Dark Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-black/90 backdrop-blur-md cursor-pointer"
            />

            {/* Close (X) Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-5 right-5 z-50 p-3 rounded-full bg-black/70 hover:bg-white/20 text-slate-200 hover:text-white border border-white/15 transition-all duration-200 cursor-pointer shadow-2xl hover:scale-110 active:scale-95"
              aria-label="Close"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Modal Image Only */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="relative z-10 flex items-center justify-center max-w-[90vw] max-h-[90vh]"
            >
              <img
                src={selectedProject.image}
                alt="Portfolio Project"
                className="max-w-[90vw] max-h-[85vh] sm:max-h-[88vh] w-auto h-auto object-contain rounded-2xl sm:rounded-3xl border border-white/15 shadow-[0_0_60px_rgba(0,0,0,0.9)] select-none"
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
