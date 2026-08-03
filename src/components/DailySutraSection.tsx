import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DAILY_SUTRAS } from '../data/gurukulData';
import { Volume2, Share2, Sparkles, Heart, Check, Copy } from 'lucide-react';

export const DailySutraSection: React.FC = () => {
  const [activeDayIdx, setActiveDayIdx] = useState<number>(0);
  const [copied, setCopied] = useState(false);

  const activeSutra = DAILY_SUTRAS[activeDayIdx];

  const handleCopy = () => {
    const textToCopy = `${activeSutra.sanskrit}\n"${activeSutra.transliteration}"\nSource: ${activeSutra.source}\nMeaning: ${activeSutra.meaning}\nInsight: ${activeSutra.modernInsight}\n— via My Gurukul (Sanatan Wisdom)`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="sutra" className="py-24 bg-[#FAF8F5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[10px] font-bold tracking-widest text-[#C86D51] uppercase bg-[#C86D51]/10 px-3.5 py-1.5 rounded-full inline-block mb-3">
            Daily Reflection & Meditation Cues
          </span>
          <h2 className="font-serif-heading text-3xl sm:text-5xl font-normal text-[#212B26] tracking-tight mb-3">
            The Weekly Sutra Journey
          </h2>
          <p className="text-sm text-[#5E6C65]">
            Seven foundational verses curated to anchor your day in quiet focus, emotional equilibrium, and ethical action.
          </p>
        </div>

        {/* Days Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {DAILY_SUTRAS.map((sutra, idx) => (
            <motion.button
              key={sutra.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveDayIdx(idx)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
                activeDayIdx === idx
                  ? 'bg-[#2C3E35] text-white shadow-sm'
                  : 'bg-white text-[#5E6C65] border border-[#E6DFD5] hover:bg-[#F4EFEA]'
              }`}
            >
              {sutra.day}
            </motion.button>
          ))}
        </div>

        {/* Featured Sutra Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSutra.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-[#E6DFD5] shadow-lg relative overflow-hidden"
          >
            <div className="h-1.5 w-full bg-gradient-to-r from-[#2C3E35] via-[#C86D51] to-[#5C768D] absolute top-0 left-0"></div>

            <div className="flex items-center justify-between mb-8 pb-6 border-b border-[#F4EFEA]">
              <div>
                <span className="text-xs font-bold text-[#C86D51] uppercase tracking-wider">
                  {activeSutra.day} Contemplation
                </span>
                <h3 className="text-xs text-[#717C76] font-semibold mt-0.5">{activeSutra.source}</h3>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FAF8F5] border border-[#E6DFD5] text-xs font-semibold text-[#5E6C65] hover:text-[#212B26] transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Verse'}</span>
              </motion.button>
            </div>

            {/* Sanskrit Text */}
            <div className="mb-8 text-center sm:text-left">
              <div className="font-serif-heading text-3xl sm:text-5xl font-semibold text-[#2C3E35] mb-3 leading-snug">
                {activeSutra.sanskrit}
              </div>
              <div className="text-sm italic font-serif text-[#5E6C65]">
                "{activeSutra.transliteration}"
              </div>
            </div>

            {/* English Meaning Box */}
            <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#E6DFD5] mb-8">
              <div className="text-[11px] font-bold text-[#2C3E35] uppercase tracking-wider mb-2">
                Poetic Meaning
              </div>
              <p className="text-sm sm:text-base text-[#212B26] font-normal leading-relaxed">
                "{activeSutra.meaning}"
              </p>
            </div>

            {/* Modern Insight & Contemplation */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-[#F4EFEA]/60 border border-[#E6DFD5]">
                <div className="text-[11px] font-bold text-[#C86D51] uppercase tracking-wider mb-2">
                  Modern Execution Insight
                </div>
                <p className="text-xs sm:text-sm text-[#5E6C65] leading-relaxed">
                  {activeSutra.modernInsight}
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#2C3E35] text-white">
                <div className="text-[11px] font-bold text-[#E6DFD5] uppercase tracking-wider mb-2">
                  60-Second Inquiry Prompt
                </div>
                <p className="text-xs sm:text-sm text-[#FAF8F5]/90 leading-relaxed">
                  {activeSutra.contemplationPrompt}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

