import React from 'react';
import { motion } from 'motion/react';
import { BlurImage } from './BlurImage';
import { ABOUT_STORY } from '../data/gurukulData';
import { Compass, Target, Eye, Sparkles, Feather } from 'lucide-react';

export const AboutStory: React.FC = () => {
  return (
    <section id="about" className="py-24 md:py-32 bg-white relative overflow-hidden">
      {/* Background Subtle Accent Lines */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#2C3E35]/[0.02] rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Visual Artwork Frame */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-3xl overflow-hidden border border-[#E6DFD5] shadow-xl group bg-[#FAF8F5]">
              <BlurImage
                src={ABOUT_STORY.image}
                alt="My Gurukul Story & Heritage"
                referrerPolicy="no-referrer"
                containerClassName="w-full h-[460px] sm:h-[520px]"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#212B26]/80 via-transparent to-transparent"></div>

              {/* Inset Quote Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl bg-white/95 backdrop-blur-md border border-[#E6DFD5] shadow-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Feather className="w-4 h-4 text-[#C86D51]" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#2C3E35]">
                    The Ancient Ethos
                  </span>
                </div>
                <p className="font-serif-heading text-lg text-[#212B26] italic leading-snug">
                  "Knowledge is not inherited by memorization, but lived through direct experience and noble company."
                </p>
              </div>
            </div>

            {/* Subtle Sanskrit Stamp */}
            <div className="absolute -bottom-6 -right-6 w-28 h-28 rounded-full bg-[#2C3E35] text-white flex flex-col items-center justify-center p-3 text-center shadow-xl border-4 border-white hidden sm:flex">
              <span className="font-serif-heading text-xl text-[#C86D51]">विद्या</span>
              <span className="text-[9px] uppercase tracking-wider font-medium text-[#E6DFD5]">True Knowledge</span>
            </div>
          </motion.div>

          {/* Narrative Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 flex flex-col items-start"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2C3E35]/5 text-[#2C3E35] text-xs font-bold uppercase tracking-widest mb-4">
              <Compass className="w-3.5 h-3.5 text-[#C86D51]" />
              <span>Section 02 • About My Gurukul</span>
            </div>

            <h2 className="font-serif-heading text-3xl sm:text-5xl font-semibold text-[#212B26] tracking-tight leading-tight mb-6">
              {ABOUT_STORY.title}
            </h2>

            <p className="text-base sm:text-lg text-[#C86D51] font-serif italic mb-6 leading-relaxed">
              "{ABOUT_STORY.excerpt}"
            </p>

            <div className="space-y-4 text-xs sm:text-sm text-[#5E6C65] leading-relaxed mb-10">
              {ABOUT_STORY.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {/* Vision & Mission Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
              <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#E6DFD5]">
                <div className="flex items-center gap-2 mb-2 text-[#2C3E35]">
                  <Eye className="w-4 h-4 text-[#C86D51]" />
                  <span className="text-xs font-bold uppercase tracking-wider">Our Vision</span>
                </div>
                <p className="text-xs text-[#5E6C65] leading-relaxed">
                  {ABOUT_STORY.vision}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#E6DFD5]">
                <div className="flex items-center gap-2 mb-2 text-[#2C3E35]">
                  <Target className="w-4 h-4 text-[#C86D51]" />
                  <span className="text-xs font-bold uppercase tracking-wider">Our Mission</span>
                </div>
                <p className="text-xs text-[#5E6C65] leading-relaxed">
                  {ABOUT_STORY.mission}
                </p>
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};
