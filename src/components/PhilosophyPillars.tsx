import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Compass, Feather, Shield, Sparkles, Check, ArrowUpRight } from 'lucide-react';
import { ETHICAL_PLEDGE } from '../data/gurukulData';

export const PhilosophyPillars: React.FC = () => {
  const [activeTab, setActiveTab] = useState<number>(0);

  const pillars = [
    {
      title: 'Atmavidya & Self-Sovereignty',
      sanskrit: 'आत्मविद्या',
      tagline: 'Mastering the observer within before attempting to master the outer world.',
      description: 'Modern education teaches how to manipulate external systems. Atmavidya teaches how to quiet the internal turbulence of the mind. By deconstructing the structure of thought, emotion, and ego, one achieves unshakeable calm in high-velocity environments.',
      points: [
        'Cognitive stamina and effortless deep focus',
        'Deconstruction of stress, anxiety, and reactivity',
        'Direct experiential understanding of Mandukya & Yoga Sutras'
      ]
    },
    {
      title: 'Dharmic Governance & Capital',
      sanskrit: 'धर्मराज्य',
      tagline: 'Ethical leadership that builds multi-generational value without sacrificing peace.',
      description: 'Power without Dharma leads to systemic collapse. Drawing from Kautilya Arthashastra and Vidura Niti, we equip founders, executives, and public servants with frameworks for ethical statecraft, risk management, and multi-century stewardship.',
      points: [
        'Strategic calm and poise during black-swan events',
        'Building organizational trust through uncompromising integrity',
        'Sustainable wealth creation aligned with ecological balance'
      ]
    },
    {
      title: 'Shastric Rigor & Logic',
      sanskrit: 'न्यायशास्त्र',
      tagline: 'Rigor without dogma. Deep inquiry without superficial commercialization.',
      description: 'We reject both dogmatic ritualism and superficial pop-spirituality. Every concept is tested through the 16 categories of Nyaya formal logic and Paninian linguistic precision, providing scholars with uncompromising clarity.',
      points: [
        'Direct access to un-translated Sanskrit primary sources',
        'Immunity against logical fallacies in an age of AI noise',
        'Academic excellence coupled with transformative practice'
      ]
    }
  ];

  return (
    <section id="philosophy" className="py-24 bg-[#FAF8F5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] font-bold tracking-widest text-[#C86D51] uppercase bg-[#C86D51]/10 px-3.5 py-1.5 rounded-full inline-block mb-3">
            Design Philosophy & Ethics
          </span>
          <h2 className="font-serif-heading text-3xl sm:text-5xl font-normal text-[#212B26] tracking-tight mb-4">
            Where 5,000 Years of Sanatan Insight Meets Modern Intellect
          </h2>
          <p className="text-sm sm:text-base text-[#5E6C65] font-normal leading-relaxed">
            Luxury is not created by adding clutter. Luxury is created by removing everything unnecessary until only truth and essence remain.
          </p>
        </div>

        {/* 3 Pillars Selector Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
          {pillars.map((pillar, idx) => {
            const isActive = activeTab === idx;
            return (
              <motion.div
                key={pillar.title}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                onClick={() => setActiveTab(idx)}
                className={`cursor-pointer rounded-3xl p-8 transition-all duration-300 border relative flex flex-col justify-between ${
                  isActive
                    ? 'bg-white border-[#2C3E35] shadow-lg ring-1 ring-[#2C3E35]/10'
                    : 'bg-[#F4EFEA]/60 border-[#E6DFD5] hover:bg-white hover:border-[#D9D2C9]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-serif-heading text-3xl font-medium text-[#C86D51]">
                      {pillar.sanskrit}
                    </span>
                    <span className={`text-xs font-mono px-3 py-1 rounded-full ${isActive ? 'bg-[#2C3E35] text-white' : 'bg-[#E6DFD5] text-[#5E6C65]'}`}>
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="font-serif-heading text-2xl font-semibold text-[#212B26] mb-2">
                    {pillar.title}
                  </h3>

                  <p className="text-xs text-[#5E6C65] font-semibold leading-relaxed mb-6">
                    {pillar.tagline}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E6DFD5]">
                  <p className="text-xs text-[#212B26] leading-relaxed mb-4">
                    {pillar.description}
                  </p>
                  <ul className="space-y-2">
                    {pillar.points.map((pt, pidx) => (
                      <li key={pidx} className="flex items-start gap-2 text-xs text-[#5E6C65]">
                        <Check className="w-3.5 h-3.5 text-[#2C3E35] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* The 4 Ethical Guarantees / Pledge */}
        <div className="bg-[#2C3E35] text-[#FAF8F5] rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-xl">
          <div className="absolute right-0 bottom-0 text-[180px] font-serif-heading opacity-5 pointer-events-none select-none">
            धर्म
          </div>

          <div className="max-w-2xl mb-10">
            <span className="text-[10px] font-bold tracking-widest text-[#E6DFD5] uppercase bg-white/10 px-3 py-1 rounded-full mb-3 inline-block">
              Our Uncompromising Pledge
            </span>
            <h3 className="font-serif-heading text-2xl sm:text-4xl font-normal text-white">
              The Gurukul Code of Integrity
            </h3>
            <p className="text-xs sm:text-sm text-[#E6DFD5]/80 mt-2">
              We pledge four absolute standards to maintain the pristine purity of Sanatan wisdom.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ETHICAL_PLEDGE.map((item) => (
              <motion.div
                key={item.title}
                whileHover={{ scale: 1.02 }}
                className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs transition-colors hover:bg-white/10"
              >
                <div className="font-serif-heading text-2xl text-[#C86D51] mb-1 font-semibold">
                  {item.sanskrit}
                </div>
                <div className="text-sm font-semibold text-white mb-2">{item.title}</div>
                <p className="text-xs text-[#E6DFD5]/70 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

