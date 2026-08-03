import React from 'react';
import { ShieldCheck, Compass, CheckCircle2, XCircle } from 'lucide-react';

export const LearningMethodology: React.FC = () => {
  const comparisons = [
    {
      aspect: 'Educational Focus',
      conventional: 'Transactional skill accumulation for market utility.',
      gurukul: 'Holistic alignment of mind, intellect, body, and personal purpose.'
    },
    {
      aspect: 'Mentorship Model',
      conventional: 'Large lecture halls with anonymous instructor relations.',
      gurukul: 'Direct 1-on-1 Acharya mentorship & intimate cohort reflection circles.'
    },
    {
      aspect: 'Source Material',
      conventional: 'Diluted second-hand summaries & commercial pop-psychology.',
      gurukul: 'Direct un-translated Shastric texts studied with Paninian accuracy.'
    },
    {
      aspect: 'Mental Environment',
      conventional: 'High-anxiety competition driven by grades & social validation.',
      gurukul: 'Quiet sanctuary atmosphere fostering deep focus, inner peace, and ethical calm.'
    }
  ];

  return (
    <section id="method" className="py-24 bg-[#F4EFEA]/30 relative border-t border-[#E6DFD5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] font-bold tracking-widest text-[#C86D51] uppercase bg-[#C86D51]/10 px-3.5 py-1.5 rounded-full inline-block mb-3">
            Pedagogical Architecture
          </span>
          <h2 className="font-serif-heading text-3xl sm:text-5xl font-normal text-[#212B26] tracking-tight mb-4">
            The Gurukul Method
          </h2>
          <p className="text-sm text-[#5E6C65] font-normal leading-relaxed">
            Reclaiming the ancient Guru-Shishya tradition for a modern digital and physical luxury learning ecosystem.
          </p>
        </div>

        {/* Comparison Table / Grid */}
        <div className="bg-white rounded-3xl border border-[#E6DFD5] shadow-lg overflow-hidden max-w-5xl mx-auto">
          {/* Table Header */}
          <div className="grid grid-cols-1 md:grid-cols-3 bg-[#2C3E35] text-white p-6 font-serif-heading font-medium text-lg border-b border-[#2C3E35]">
            <div className="hidden md:block text-[#E6DFD5] text-xs uppercase tracking-wider self-center">Dimension</div>
            <div className="text-red-200 text-xs uppercase tracking-wider self-center flex items-center gap-2">
              <XCircle className="w-4 h-4 text-red-300" />
              <span>Conventional Learning</span>
            </div>
            <div className="text-[#E6DFD5] text-xs uppercase tracking-wider self-center flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#C86D51]" />
              <span>My Gurukul Ecosystem</span>
            </div>
          </div>

          {/* Table Body Rows */}
          <div className="divide-y divide-[#F4EFEA]">
            {comparisons.map((row, idx) => (
              <div key={idx} className="grid grid-cols-1 md:grid-cols-3 p-6 gap-4 hover:bg-[#FAF8F5] transition-colors">
                <div className="font-semibold text-xs text-[#2C3E35] uppercase tracking-wider md:self-center">
                  {row.aspect}
                </div>
                <div className="text-xs text-[#717C76] leading-relaxed">
                  {row.conventional}
                </div>
                <div className="text-xs text-[#212B26] font-medium leading-relaxed bg-[#F4EFEA]/50 p-3.5 rounded-xl border border-[#E6DFD5]">
                  {row.gurukul}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
