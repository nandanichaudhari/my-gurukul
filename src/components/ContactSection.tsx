import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, CheckCircle2, ShieldCheck, Mail, Phone, MapPin, Feather } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('Professional');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column Info */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2C3E35]/5 text-[#2C3E35] text-xs font-bold uppercase tracking-widest mb-4">
              <Feather className="w-3.5 h-3.5 text-[#C86D51]" />
              <span>Section 10 • Admissions Dialogue</span>
            </div>

            <h2 className="font-serif-heading text-3xl sm:text-5xl font-semibold text-[#212B26] tracking-tight leading-tight mb-6">
              Begin Your Journey With My Gurukul
            </h2>

            <p className="text-xs sm:text-sm text-[#5E6C65] leading-relaxed mb-8">
              Whether you wish to join an upcoming fellowship cohort, reserve a sanctuary sabbatical, or inquire about Acharya mentorship, our Admissions Council warmly welcomes your dialogue.
            </p>

            <div className="space-y-4 w-full pt-6 border-t border-[#E6DFD5]">
              <div className="flex items-center gap-3.5 text-xs text-[#212B26]">
                <div className="w-9 h-9 rounded-full bg-[#FAF8F5] border border-[#E6DFD5] flex items-center justify-center text-[#C86D51]">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold">Admissions & Fellowships</div>
                  <div className="text-[#5E6C65]">admissions@mygurukul.org</div>
                </div>
              </div>

              <div className="flex items-center gap-3.5 text-xs text-[#212B26]">
                <div className="w-9 h-9 rounded-full bg-[#FAF8F5] border border-[#E6DFD5] flex items-center justify-center text-[#2C3E35]">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold">Sanctuary Concierge</div>
                  <div className="text-[#5E6C65]">+91 (135) 243-9080 (Rishikesh Office)</div>
                </div>
              </div>

              <div className="flex items-center gap-3.5 text-xs text-[#212B26]">
                <div className="w-9 h-9 rounded-full bg-[#FAF8F5] border border-[#E6DFD5] flex items-center justify-center text-[#5C768D]">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold">Primary Ashram</div>
                  <div className="text-[#5E6C65]">Tapovan, Rishikesh, Uttarakhand 249192</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column Form Box */}
          <div className="lg:col-span-7">
            <div className="bg-[#FAF8F5] rounded-3xl p-8 sm:p-12 border border-[#E6DFD5] shadow-xl relative">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center flex flex-col items-center"
                >
                  <div className="w-16 h-16 rounded-full bg-[#2C3E35] text-white flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-8 h-8 text-[#C86D51]" />
                  </div>
                  <h3 className="font-serif-heading text-3xl font-semibold text-[#212B26] mb-3">
                    Inquiry Submitted
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5E6C65] max-w-md leading-relaxed mb-6">
                    Thank you, <span className="font-semibold text-[#212B26]">{name}</span>. The Admissions Council will review your inquiry and reach out to <span className="underline font-medium">{email}</span> within 24 hours.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setPhone('');
                      setMessage('');
                    }}
                    className="px-6 py-2.5 rounded-full bg-[#2C3E35] text-white text-xs font-semibold uppercase tracking-wider"
                  >
                    Submit Another Inquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="text-xs font-bold text-[#C86D51] uppercase tracking-wider mb-2">
                    Admissions Application & Inquiry
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase text-[#5E6C65] mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Radhika Sharma"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#E6DFD5] text-xs text-[#212B26] focus:outline-none focus:ring-2 focus:ring-[#2C3E35]/20"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-semibold uppercase text-[#5E6C65] mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@domain.com"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#E6DFD5] text-xs text-[#212B26] focus:outline-none focus:ring-2 focus:ring-[#2C3E35]/20"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold uppercase text-[#5E6C65] mb-1">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+1 (555) 000-0000"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#E6DFD5] text-xs text-[#212B26] focus:outline-none focus:ring-2 focus:ring-[#2C3E35]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase text-[#5E6C65] mb-1">
                      Background / Role
                    </label>
                    <select
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#E6DFD5] text-xs text-[#212B26] focus:outline-none focus:ring-2 focus:ring-[#2C3E35]/20"
                    >
                      <option value="Professional">Working Professional</option>
                      <option value="Founder/Executive">Founder / CEO / Executive</option>
                      <option value="Scholar">Student / Academic Scholar</option>
                      <option value="Parent">Parent</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase text-[#5E6C65] mb-1">
                      Your Intent & Background
                    </label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share what draws you to My Gurukul..."
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#E6DFD5] text-xs text-[#212B26] focus:outline-none focus:ring-2 focus:ring-[#2C3E35]/20 resize-none"
                    ></textarea>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 rounded-xl bg-[#2C3E35] hover:bg-[#1F2E28] text-white text-xs font-semibold uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 shadow-md"
                  >
                    {submitting ? 'Submitting...' : 'Send Inquiry Dialogue'}
                    <Send className="w-4 h-4" />
                  </motion.button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
