import React from 'react';
import { motion } from 'motion/react';
import { WHY_CHOOSE_US } from '../data/gurukulData';
import { CheckCircle2, XCircle, ShieldCheck, Sparkles, Award } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-24 md:py-32 bg-[#FAF8F5] relative overflow-hidden border-t border-[#E6DFD5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2C3E35]/5 text-[#2C3E35] text-xs font-bold uppercase tracking-widest mb-4">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C86D51]" />
            <span>Section 05 • The Gurukul Advantage</span>
          </div>
          <h2 className="font-serif-heading text-3xl sm:text-5xl font-semibold text-[#212B26] tracking-tight leading-tight mb-4">
            Why Discerning Seekers Choose Us
          </h2>
          <p className="text-xs sm:text-sm text-[#5E6C65] font-normal leading-relaxed">
            We do not compete with mass online courses. We engineer quiet, high-integrity educational sanctuaries for serious personal evolution.
          </p>
        </div>

        {/* Comparison Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {WHY_CHOOSE_US.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              whileHover={{ y: -4 }}
              className="bg-white rounded-3xl p-8 border border-[#E6DFD5] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-serif-heading text-2xl font-semibold text-[#C86D51]">
                    {item.sanskrit}
                  </span>
                  <span className="text-[10px] font-mono px-3 py-1 rounded-full bg-[#2C3E35] text-white">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="font-serif-heading text-2xl font-semibold text-[#212B26] mb-3">
                  {item.title}
                </h3>

                <p className="text-xs text-[#5E6C65] leading-relaxed mb-6 font-medium">
                  {item.description}
                </p>
              </div>

              {/* Side-by-Side Comparison Box */}
              <div className="space-y-3 pt-4 border-t border-[#F4EFEA]">
                <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E6DFD5]/60 flex items-start gap-3">
                  <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[10px] font-bold uppercase text-[#717C76]">Conventional Courses</div>
                    <p className="text-xs text-[#5E6C65]">{item.conventional}</p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#2C3E35]/5 border border-[#2C3E35]/10 flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#2C3E35] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[10px] font-bold uppercase text-[#2C3E35]">My Gurukul Standard</div>
                    <p className="text-xs text-[#212B26] font-semibold">{item.gurukul}</p>
                  </div>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
