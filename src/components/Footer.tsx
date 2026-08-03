import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, Check, Heart, Shield } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="bg-[#1F2E28] text-[#E6DFD5] pt-20 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#FAF8F5] text-[#2C3E35] flex items-center justify-center font-serif-heading font-medium text-xl shadow-xs">
                ॐ
              </div>
              <span className="font-serif-heading text-2xl font-semibold text-white tracking-tight">
                My Gurukul
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#E6DFD5]/70 leading-relaxed mb-8 max-w-md">
              A global luxury education brand preserving the soul of Sanatan wisdom. Synthesizing Vedic epistemology, Upanishadic insight, and ethical statecraft for modern high-performance living.
            </p>

            {/* Weekly Sutra Newsletter */}
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 max-w-md">
              <div className="text-xs font-semibold uppercase text-white mb-1">
                The Weekly Sutra
              </div>
              <p className="text-xs text-[#E6DFD5]/70 mb-4">
                One verse, one modern insight, and one contemplation prompt delivered every Sunday morning.
              </p>

              {subscribed ? (
                <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium">
                  <Check className="w-4 h-4" />
                  <span>Welcome. You are subscribed to The Weekly Sutra.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 px-3.5 py-2 rounded-xl bg-white/10 text-white placeholder-[#E6DFD5]/50 text-xs focus:outline-none focus:ring-1 focus:ring-white/30 border border-white/10"
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-[#C86D51] hover:bg-[#B85B3E] text-white text-xs font-semibold uppercase tracking-wider transition-colors"
                  >
                    Subscribe
                  </motion.button>
                </form>
              )}
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-white mb-4">
                Pathways
              </div>
              <ul className="space-y-2.5 text-xs text-[#E6DFD5]/70">
                <li><a href="#pathways" className="hover:text-white transition-colors">Atmavidya & Self-Mastery</a></li>
                <li><a href="#pathways" className="hover:text-white transition-colors">Raja Dharma Leadership</a></li>
                <li><a href="#pathways" className="hover:text-white transition-colors">Sanskrit Etymology</a></li>
                <li><a href="#pathways" className="hover:text-white transition-colors">Ayurveda Bio-Optimization</a></li>
                <li><a href="#pathways" className="hover:text-white transition-colors">Applied Bhagavad Gita</a></li>
                <li><a href="#pathways" className="hover:text-white transition-colors">Nyaya Formal Logic</a></li>
              </ul>
            </div>

            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-white mb-4">
                Sanctuaries
              </div>
              <ul className="space-y-2.5 text-xs text-[#E6DFD5]/70">
                <li><a href="#sanctuaries" className="hover:text-white transition-colors">Rishikesh River Campus</a></li>
                <li><a href="#sanctuaries" className="hover:text-white transition-colors">Coorg Forest Reserve</a></li>
                <li><a href="#sanctuaries" className="hover:text-white transition-colors">Global Virtual Sanctuary</a></li>
                <li><a href="#sutra" className="hover:text-white transition-colors">Daily Sutra Journey</a></li>
              </ul>
            </div>

            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-white mb-4">
                Global Chapters
              </div>
              <ul className="space-y-2.5 text-xs text-[#E6DFD5]/70">
                <li>Varanasi & Rishikesh</li>
                <li>Bengaluru & Mumbai</li>
                <li>London & Oxford</li>
                <li>San Francisco & Boston</li>
                <li>Singapore & Dubai</li>
              </ul>
            </div>
          </div>

        </div>

        {/* Peace Invocation Footer Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#E6DFD5]/50 gap-4">
          <div className="font-serif italic text-sm text-[#E6DFD5]/80">
            "ॐ शान्तिः शान्तिः शान्तिः" — May peace prevail in all realms.
          </div>
          <div>
            © {new Date().getFullYear()} My Gurukul. Preserving ancient wisdom for modern leaders.
          </div>
        </div>
      </div>
    </footer>
  );
};

