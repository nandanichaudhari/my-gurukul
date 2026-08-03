import React from 'react';
import { motion } from 'motion/react';
import { SANCTUARIES } from '../data/gurukulData';
import { MapPin, Sparkles, Check } from 'lucide-react';

export const CampusSanctuaries: React.FC = () => {
  return (
    <section id="sanctuaries" className="py-24 bg-[#FAF8F5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] font-bold tracking-widest text-[#C86D51] uppercase bg-[#C86D51]/10 px-3.5 py-1.5 rounded-full inline-block mb-3">
            Physical & Virtual Spaces
          </span>
          <h2 className="font-serif-heading text-3xl sm:text-5xl font-normal text-[#212B26] tracking-tight mb-4">
            Sanctuaries of Quiet Study
          </h2>
          <p className="text-sm text-[#5E6C65] font-normal leading-relaxed">
            Spaces engineered specifically for deep contemplation, uninterrupted manuscript studies, and restorative nature immersions.
          </p>
        </div>

        {/* Sanctuaries Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SANCTUARIES.map((sanctuary, idx) => (
            <motion.div
              key={sanctuary.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3, delay: idx * 0.1 }}
              className="bg-white rounded-3xl overflow-hidden border border-[#E6DFD5] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
            >
              {/* Image Frame */}
              <div className="relative h-56 overflow-hidden bg-[#FAF8F5]">
                <img
                  src={sanctuary.image}
                  alt={sanctuary.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-[#2C3E35]/90 text-white px-3 py-1 rounded-full text-xs font-serif-heading font-medium backdrop-blur-xs flex items-center gap-1.5">
                  <MapPin className="w-3 h-3 text-[#C86D51]" />
                  <span>{sanctuary.location}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-[10px] font-bold text-[#C86D51] uppercase tracking-wider mb-1">
                    {sanctuary.type}
                  </div>
                  <h3 className="font-serif-heading text-2xl font-semibold text-[#212B26] mb-3">
                    {sanctuary.name}
                  </h3>
                  <p className="text-xs text-[#5E6C65] leading-relaxed mb-6">
                    {sanctuary.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#F4EFEA]">
                  <div className="text-[10px] font-bold text-[#2C3E35] uppercase tracking-wider mb-2">
                    Key Features
                  </div>
                  <ul className="space-y-1.5">
                    {sanctuary.features.map((feat, fidx) => (
                      <li key={fidx} className="flex items-center gap-2 text-xs text-[#5E6C65]">
                        <Check className="w-3.5 h-3.5 text-[#2C3E35] shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

