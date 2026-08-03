import React from 'react';
import { motion } from 'motion/react';
import { COMMUNITY_MOMENTS } from '../data/gurukulData';
import { Users, MapPin, Sparkles, Calendar, ArrowUpRight } from 'lucide-react';

export const CommunityEvents: React.FC = () => {
  return (
    <section className="py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2C3E35]/5 text-[#2C3E35] text-xs font-bold uppercase tracking-widest mb-4">
              <Users className="w-3.5 h-3.5 text-[#C86D51]" />
              <span>Section 07 • Sangha & Community</span>
            </div>
            <h2 className="font-serif-heading text-3xl sm:text-5xl font-semibold text-[#212B26] tracking-tight leading-tight mb-4">
              Moments of Shared Discovery
            </h2>
            <p className="text-xs sm:text-sm text-[#5E6C65] font-normal leading-relaxed">
              True learning flourishes in noble company (Satsang). Explore glimpses of our retreats, study circles, and international fellow gatherings.
            </p>
          </div>
          <div className="text-xs font-semibold text-[#2C3E35] bg-[#FAF8F5] px-4 py-2 rounded-full border border-[#E6DFD5] shrink-0 self-start md:self-auto">
            12 Global Chapters • 4,500+ Active Fellows
          </div>
        </div>

        {/* Moments Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {COMMUNITY_MOMENTS.map((moment, idx) => (
            <motion.div
              key={moment.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="bg-[#FAF8F5] rounded-3xl overflow-hidden border border-[#E6DFD5] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group cursor-pointer"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={moment.image}
                  alt={moment.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[10px] font-bold text-[#2C3E35] uppercase tracking-wider shadow-xs">
                  {moment.category}
                </div>
              </div>

              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-[#717C76] font-semibold mb-2">
                    <MapPin className="w-3.5 h-3.5 text-[#C86D51]" />
                    <span>{moment.location}</span>
                  </div>
                  <h3 className="font-serif-heading text-xl font-semibold text-[#212B26] mb-2 leading-snug">
                    {moment.title}
                  </h3>
                  <p className="text-xs text-[#5E6C65] leading-relaxed">
                    {moment.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
