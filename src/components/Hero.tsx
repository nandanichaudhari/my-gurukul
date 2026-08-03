import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BlurImage } from './BlurImage';
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Volume2,
  VolumeX,
  Compass,
  CheckCircle2,
  ArrowDown,
  BookOpen,
  Award,
  Users,
  Feather
} from 'lucide-react';
import { DAILY_SUTRAS } from '../data/gurukulData';

interface HeroProps {
  onOpenWisdomSearch: () => void;
  onOpenInquiry: (pathway?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenWisdomSearch, onOpenInquiry }) => {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [activeTab, setActiveTab] = useState<'sutra' | 'sanctuary'>('sutra');
  const todaySutra = DAILY_SUTRAS[0];

  const toggleAudio = () => {
    setIsPlayingAudio(!isPlayingAudio);
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-gradient-to-b from-[#FAF8F5] via-[#FAF8F5] to-[#F4EFEA]/60">
      {/* Background Ambient Glows & Layered Shapes */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-radial from-[#C86D51]/[0.06] via-[#2C3E35]/[0.03] to-transparent rounded-full blur-3xl pointer-events-none"></div>
      
      {/* Subtle Grid Dot Accent Pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-15 bg-[radial-gradient(#2C3E35_1.2px,transparent_1.2px)] [background-size:28px_28px]"></div>
      
      {/* Floating Sanskrit Watermark Art */}
      <div className="absolute -top-12 right-0 lg:right-6 text-[200px] sm:text-[300px] lg:text-[420px] font-serif-heading font-light text-[#2C3E35]/[0.025] select-none pointer-events-none leading-none tracking-tighter">
        ज्ञानम्
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Main Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Live Status Pill */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/90 border border-[#E6DFD5] text-xs font-semibold text-[#5E6C65] mb-8 shadow-xs backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C86D51] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C86D51]"></span>
              </span>
              <span className="uppercase tracking-widest text-[11px] font-bold text-[#2C3E35]">
                Gurukul Fellowship 2026 • Cohort Admissions Open
              </span>
            </motion.div>

            {/* Display Headline */}
            <h1 className="font-serif-heading text-4xl sm:text-6xl md:text-7xl font-normal text-[#212B26] tracking-tight leading-[1.06] mb-6">
              Ancient Wisdom. <br />
              <span className="italic font-light text-[#C86D51]">Modern Mind.</span> <br />
              Timeless Mastery.
            </h1>

            {/* Subtitle Paragraph */}
            <p className="text-base sm:text-lg text-[#5E6C65] font-normal leading-relaxed mb-10 max-w-2xl">
              My Gurukul bridges five millennia of authentic Upanishadic philosophy with modern cognitive science, ethical leadership, and self-mastery. Crafted for scholars, founders, and seekers who demand absolute depth without dogma.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-14 w-full sm:w-auto">
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href="#pathways"
                className="w-full sm:w-auto px-7 py-4 rounded-full bg-[#2C3E35] hover:bg-[#1F2E28] text-[#FAF8F5] text-xs font-semibold uppercase tracking-widest transition-all duration-300 shadow-md hover:shadow-xl flex items-center justify-center gap-3 group"
              >
                <span>Explore Pathways</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </motion.a>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onOpenWisdomSearch}
                className="w-full sm:w-auto px-7 py-4 rounded-full bg-white hover:bg-[#F4EFEA] border border-[#E6DFD5] text-[#212B26] text-xs font-semibold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2.5 shadow-2xs hover:border-[#D9D2C9]"
              >
                <Sparkles className="w-4 h-4 text-[#C86D51]" />
                <span>Ask Acharya AI</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onOpenInquiry()}
                className="w-full sm:w-auto px-7 py-4 rounded-full bg-[#FAF8F5] hover:bg-[#EAE4DC] border border-[#E6DFD5] text-[#2C3E35] text-xs font-semibold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Feather className="w-4 h-4 text-[#2C3E35]" />
                <span>Apply Fellowship</span>
              </motion.button>
            </div>

            {/* Trust Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-[#E6DFD5] w-full">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#2C3E35]/5 flex items-center justify-center text-[#2C3E35] shrink-0">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-serif-heading text-2xl sm:text-3xl font-medium text-[#212B26]">5,000+</div>
                  <div className="text-xs text-[#717C76] font-semibold">Years Heritage</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#C86D51]/10 flex items-center justify-center text-[#C86D51] shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-serif-heading text-2xl sm:text-3xl font-medium text-[#212B26]">100%</div>
                  <div className="text-xs text-[#717C76] font-semibold">Shastric Lineage</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#2C3E35]/5 flex items-center justify-center text-[#2C3E35] shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-serif-heading text-2xl sm:text-3xl font-medium text-[#212B26]">1 : 1</div>
                  <div className="text-xs text-[#717C76] font-semibold">Acharya Guidance</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#5C768D]/10 flex items-center justify-center text-[#5C768D] shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-serif-heading text-2xl sm:text-3xl font-medium text-[#212B26]">12</div>
                  <div className="text-xs text-[#717C76] font-semibold">Global Chapters</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Hero Visual Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            {/* Visual Sanctuary Container */}
            <div className="relative rounded-3xl overflow-hidden border border-[#E6DFD5] bg-white shadow-2xl group">
              {/* Main Artwork Image */}
              <div className="relative h-72 sm:h-80 overflow-hidden">
                <BlurImage
                  src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=1200"
                  alt="My Gurukul Sanctuary"
                  referrerPolicy="no-referrer"
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C3E35] via-[#2C3E35]/30 to-transparent"></div>
                
                {/* Floating Top Badge */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-[10px] font-bold text-[#2C3E35] uppercase tracking-wider shadow-xs flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C86D51]"></span>
                    Rishikesh River Sanctuary
                  </span>

                  {/* Audio Chant Player Button */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={toggleAudio}
                    className="p-2.5 rounded-full bg-white/90 backdrop-blur-md text-[#2C3E35] hover:text-[#C86D51] transition-colors shadow-xs flex items-center gap-1.5 text-xs font-semibold px-3"
                    title="Audio Chanting Ambient"
                  >
                    {isPlayingAudio ? (
                      <>
                        <Volume2 className="w-4 h-4 text-[#C86D51] animate-pulse" />
                        <span className="text-[10px]">Playing Audio</span>
                      </>
                    ) : (
                      <>
                        <VolumeX className="w-4 h-4 text-[#717C76]" />
                        <span className="text-[10px]">Chant Audio</span>
                      </>
                    )}
                  </motion.button>
                </div>

                {/* Image Overlay Title */}
                <div className="absolute bottom-4 left-6 right-6 text-white">
                  <div className="text-[10px] uppercase font-bold tracking-widest text-[#E6DFD5]">
                    Sacred Space & Silent Grove
                  </div>
                  <div className="font-serif-heading text-xl font-medium text-white">
                    Where Silence Transforms Into Wisdom
                  </div>
                </div>
              </div>

              {/* Lower Section Card: Sutra Contemplation */}
              <div className="p-6 sm:p-8 bg-white relative">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-bold tracking-widest text-[#C86D51] uppercase bg-[#C86D51]/10 px-3 py-1 rounded-full">
                    Daily Sutra Contemplation
                  </span>
                  <span className="text-xs text-[#717C76] font-semibold">{todaySutra.source}</span>
                </div>

                <div className="mb-6">
                  <div className="text-2xl font-serif-heading text-[#2C3E35] mb-2 font-semibold leading-snug">
                    {todaySutra.sanskrit}
                  </div>
                  <div className="text-xs italic text-[#5E6C65] font-serif mb-3">
                    "{todaySutra.transliteration}"
                  </div>
                  <p className="text-xs sm:text-sm text-[#212B26] font-normal leading-relaxed">
                    "{todaySutra.meaning}"
                  </p>
                </div>

                {/* Insight Callout */}
                <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E6DFD5] mb-6">
                  <div className="text-[10px] font-bold text-[#2C3E35] uppercase tracking-wider mb-1">
                    Modern Life Execution
                  </div>
                  <p className="text-xs text-[#5E6C65] leading-relaxed">
                    {todaySutra.modernInsight}
                  </p>
                </div>

                {/* Action Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    const sutraElem = document.getElementById('sutra');
                    if (sutraElem) sutraElem.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full py-3 rounded-xl bg-[#F4EFEA] hover:bg-[#EAE4DC] text-[#212B26] text-xs font-semibold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 border border-[#E6DFD5]"
                >
                  <span>Explore Weekly Contemplations</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C86D51]" />
                </motion.button>
              </div>

              {/* Decorative Subtle Corner Accent */}
              <div className="h-1.5 w-full bg-gradient-to-r from-[#2C3E35] via-[#C86D51] to-[#5C768D] absolute bottom-0 left-0"></div>
            </div>

            {/* Secondary Floating Trust Pill */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute -bottom-6 -left-4 sm:-left-6 bg-white rounded-2xl p-4 border border-[#E6DFD5] shadow-xl backdrop-blur-md flex items-center gap-3.5 z-10 max-w-xs"
            >
              <div className="w-10 h-10 rounded-full bg-[#2C3E35] text-white flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-5 h-5 text-[#C86D51]" />
              </div>
              <div>
                <div className="text-xs font-bold text-[#212B26]">Verified Lineage</div>
                <div className="text-[10px] text-[#5E6C65] font-medium">Direct Shastram Mastership</div>
              </div>
            </motion.div>
          </motion.div>

        </div>

        {/* Smooth Scroll Down Indicator */}
        <div className="mt-16 sm:mt-20 flex flex-col items-center justify-center">
          <a
            href="#pillars"
            className="group flex flex-col items-center gap-2 text-xs font-semibold text-[#717C76] hover:text-[#2C3E35] transition-colors"
          >
            <span className="uppercase tracking-widest text-[10px]">Scroll to discover our philosophy</span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="w-8 h-8 rounded-full bg-white border border-[#E6DFD5] flex items-center justify-center text-[#2C3E35] shadow-2xs group-hover:border-[#2C3E35]"
            >
              <ArrowDown className="w-4 h-4 text-[#C86D51]" />
            </motion.div>
          </a>
        </div>

      </div>
    </section>
  );
};
