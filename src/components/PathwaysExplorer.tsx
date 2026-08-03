import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BlurImage } from './BlurImage';
import { PATHWAYS } from '../data/gurukulData';
import { Pathway } from '../types';
import { ArrowRight, Clock, Users, BookOpen, Check, X, Sparkles } from 'lucide-react';

interface PathwaysExplorerProps {
  onOpenInquiry: (pathwayName?: string) => void;
}

export const PathwaysExplorer: React.FC<PathwaysExplorerProps> = ({ onOpenInquiry }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activePathwayModal, setActivePathwayModal] = useState<Pathway | null>(null);

  const categories = ['All', 'Self-Mastery', 'Leadership', 'Language & Sound', 'Health & Life', 'Applied Gita', 'Logic & Ethics'];

  const filteredPathways = selectedCategory === 'All'
    ? PATHWAYS
    : PATHWAYS.filter(p => p.category === selectedCategory);

  return (
    <section id="pathways" className="py-24 bg-[#F4EFEA]/40 relative border-y border-[#E6DFD5]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-[10px] font-bold tracking-widest text-[#C86D51] uppercase bg-[#C86D51]/10 px-3.5 py-1.5 rounded-full inline-block mb-3">
              Curriculum & Fellowships
            </span>
            <h2 className="font-serif-heading text-3xl sm:text-5xl font-normal text-[#212B26] tracking-tight">
              Wisdom Pathways
            </h2>
            <p className="text-sm text-[#5E6C65] font-normal mt-2 max-w-xl">
              Rigorous, cohort-based immersions combining primary Shastric literature with high-performance practical application.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
                  selectedCategory === cat
                    ? 'bg-[#2C3E35] text-white shadow-xs'
                    : 'bg-white text-[#5E6C65] border border-[#E6DFD5] hover:bg-[#F4EFEA]'
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Pathways Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPathways.map((pathway) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              key={pathway.id}
              className="bg-white rounded-3xl overflow-hidden border border-[#E6DFD5] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group cursor-pointer"
              onClick={() => setActivePathwayModal(pathway)}
            >
              {/* Image Frame */}
              <div className="relative h-48 overflow-hidden bg-[#FAF8F5]">
                <BlurImage
                  src={pathway.image}
                  alt={pathway.title}
                  referrerPolicy="no-referrer"
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-[#2C3E35]/90 text-white px-3 py-1 rounded-full text-xs font-serif-heading font-medium backdrop-blur-xs">
                  {pathway.sanskritName}
                </div>
                <div className="absolute top-4 right-4 bg-white/90 text-[#212B26] px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider backdrop-blur-xs">
                  {pathway.category}
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif-heading text-2xl font-semibold text-[#212B26] mb-2 group-hover:text-[#C86D51] transition-colors">
                    {pathway.title}
                  </h3>
                  <p className="text-xs text-[#5E6C65] leading-relaxed mb-6 line-clamp-2">
                    {pathway.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#F4EFEA] flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-[#717C76] font-semibold">
                    <Clock className="w-3.5 h-3.5 text-[#C86D51]" />
                    <span>{pathway.duration}</span>
                  </div>
                  <span className="text-xs font-semibold text-[#2C3E35] group-hover:translate-x-1 transition-transform flex items-center gap-1">
                    <span>Syllabus</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal for Pathway Detail */}
        <AnimatePresence>
          {activePathwayModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 10 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 10 }}
                transition={{ duration: 0.2 }}
                className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-[#E6DFD5] shadow-2xl relative p-6 sm:p-10"
              >
                {/* Close Button */}
                <button
                  onClick={() => setActivePathwayModal(null)}
                  className="absolute top-6 right-6 p-2 rounded-full bg-[#F4EFEA] text-[#5E6C65] hover:text-[#212B26] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl font-serif-heading text-[#C86D51] font-semibold">
                    {activePathwayModal.sanskritName}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#2C3E35]/10 text-[#2C3E35] text-xs font-semibold uppercase tracking-wider">
                    {activePathwayModal.category}
                  </span>
                </div>

                <h2 className="font-serif-heading text-3xl sm:text-4xl font-semibold text-[#212B26] mb-4">
                  {activePathwayModal.title}
                </h2>

                <p className="text-sm text-[#5E6C65] leading-relaxed mb-8">
                  {activePathwayModal.description}
                </p>

                {/* Modules List */}
                <div className="mb-8 p-6 rounded-2xl bg-[#FAF8F5] border border-[#E6DFD5]">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#2C3E35] mb-4 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#C86D51]" />
                    <span>Curriculum & Study Modules</span>
                  </h4>
                  <ul className="space-y-3">
                    {activePathwayModal.modules.map((mod, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-[#212B26]">
                        <span className="font-mono text-xs text-[#C86D51] font-bold mt-0.5">0{idx + 1}</span>
                        <span>{mod}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Mentor Profile */}
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#F4EFEA] mb-8">
                  <img
                    src={activePathwayModal.featuredMentor.image}
                    alt={activePathwayModal.featuredMentor.name}
                    referrerPolicy="no-referrer"
                    className="w-14 h-14 rounded-full object-cover border border-white shadow-xs"
                  />
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#717C76]">Featured Acharya</div>
                    <div className="text-sm font-semibold text-[#212B26]">{activePathwayModal.featuredMentor.name}</div>
                    <div className="text-xs text-[#5E6C65]">{activePathwayModal.featuredMentor.title}</div>
                  </div>
                </div>

                {/* Modal Footer Actions */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-[#E6DFD5]">
                  <div className="text-xs text-[#717C76] font-semibold">
                    Format: <span className="text-[#212B26] font-medium">{activePathwayModal.format}</span>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => {
                      const title = activePathwayModal.title;
                      setActivePathwayModal(null);
                      onOpenInquiry(title);
                    }}
                    className="w-full sm:w-auto px-8 py-3 rounded-full bg-[#2C3E35] hover:bg-[#1F2E28] text-white text-xs font-semibold uppercase tracking-wider transition-all duration-200 shadow-md"
                  >
                    Apply For Fellowship
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

