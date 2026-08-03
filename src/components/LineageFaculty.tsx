import React from 'react';
import { motion } from 'motion/react';
import { MENTORS, TESTIMONIALS } from '../data/gurukulData';
import { Award, BookOpen, Quote } from 'lucide-react';

export const LineageFaculty: React.FC = () => {
  return (
    <section id="faculty" className="py-24 bg-[#F4EFEA]/40 relative border-t border-[#E6DFD5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Acharyas Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] font-bold tracking-widest text-[#C86D51] uppercase bg-[#C86D51]/10 px-3.5 py-1.5 rounded-full inline-block mb-3">
            Shastric Lineage & Governance
          </span>
          <h2 className="font-serif-heading text-3xl sm:text-5xl font-normal text-[#212B26] tracking-tight mb-4">
            Respected Acharyas & Scholars
          </h2>
          <p className="text-sm text-[#5E6C65] font-normal leading-relaxed">
            Combining traditional Gurukul training from Varanasi, Sringeri, and Rishikesh with top-tier global academic and professional leadership.
          </p>
        </div>

        {/* Mentors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {MENTORS.map((mentor, idx) => (
            <motion.div
              key={mentor.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3, delay: idx * 0.1 }}
              className="bg-white rounded-3xl p-8 border border-[#E6DFD5] shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col items-center text-center group"
            >
              <div className="relative mb-6">
                <img
                  src={mentor.image}
                  alt={mentor.name}
                  referrerPolicy="no-referrer"
                  className="w-28 h-28 rounded-full object-cover border-2 border-[#E6DFD5] shadow-sm group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute -bottom-2 bg-[#2C3E35] text-[#FAF8F5] px-3 py-0.5 rounded-full text-xs font-serif-heading font-medium">
                  {mentor.sanskritTitle}
                </div>
              </div>

              <h3 className="font-serif-heading text-2xl font-semibold text-[#212B26] mb-1">
                {mentor.name}
              </h3>
              <div className="text-xs font-bold text-[#C86D51] uppercase tracking-wider mb-3">
                {mentor.role}
              </div>

              <p className="text-xs text-[#5E6C65] leading-relaxed mb-6">
                {mentor.bio}
              </p>

              <div className="w-full pt-4 border-t border-[#F4EFEA] text-[11px] text-[#717C76] font-semibold">
                Specialization: <span className="text-[#212B26] font-medium">{mentor.specialization}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Testimonials / Voices Section */}
        <div className="pt-16 border-t border-[#E6DFD5]">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-[10px] font-bold tracking-widest text-[#2C3E35] uppercase bg-[#2C3E35]/10 px-3 py-1 rounded-full inline-block mb-3">
              Voices of Transformation
            </span>
            <h3 className="font-serif-heading text-3xl font-semibold text-[#212B26]">
              Reflections from Seekers
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, tidx) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3, delay: tidx * 0.1 }}
                className="bg-white rounded-3xl p-8 border border-[#E6DFD5] shadow-sm hover:shadow-md transition-all flex flex-col justify-between relative"
              >
                <Quote className="w-8 h-8 text-[#C86D51]/20 absolute top-6 right-6" />
                <p className="text-xs sm:text-sm text-[#212B26] leading-relaxed mb-8 italic font-serif">
                  "{t.quote}"
                </p>

                <div className="flex items-center gap-3 pt-4 border-t border-[#F4EFEA]">
                  <img
                    src={t.avatar}
                    alt={t.author}
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full object-cover border border-[#E6DFD5]"
                  />
                  <div>
                    <div className="text-xs font-semibold text-[#212B26]">{t.author}</div>
                    <div className="text-[10px] text-[#717C76]">{t.role}, {t.organization}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

