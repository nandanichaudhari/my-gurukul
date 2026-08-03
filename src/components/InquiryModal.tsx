import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle, Send, Sparkles, ShieldCheck } from 'lucide-react';
import { PATHWAYS } from '../data/gurukulData';

interface InquiryModalProps {
  isOpen: boolean;
  preselectedPathway?: string;
  onClose: () => void;
}

export const InquiryModal: React.FC<InquiryModalProps> = ({ isOpen, preselectedPathway, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState<'Student' | 'Parent' | 'Working Professional' | 'Leader/Founder' | 'Researcher' | 'Other'>('Working Professional');
  const [pathway, setPathway] = useState(preselectedPathway || 'Atmavidya & Self-Mastery');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedPathway) {
      setPathway(preselectedPathway);
    }
  }, [preselectedPathway]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch('/api/inquire', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, role, pathway, message })
      });

      if (res.ok) {
        setSubmitted(true);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className="bg-[#FAF8F5] rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto border border-[#E6DFD5] shadow-2xl relative p-6 sm:p-10"
          >
            
            {/* Close */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 rounded-full bg-[#F4EFEA] text-[#5E6C65] hover:text-[#212B26] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {submitted ? (
              <div className="py-12 text-center flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-[#2C3E35] text-white flex items-center justify-center mb-6">
                  <CheckCircle className="w-8 h-8 text-[#C86D51]" />
                </div>
                <h3 className="font-serif-heading text-3xl font-semibold text-[#212B26] mb-3">
                  Inquiry Received
                </h3>
                <p className="text-xs sm:text-sm text-[#5E6C65] max-w-md leading-relaxed mb-8">
                  Thank you, <span className="font-semibold text-[#212B26]">{name}</span>. The Gurukul Admissions Council will personally review your background and reach out to <span className="underline">{email}</span> within 24 hours.
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setSubmitted(false);
                    onClose();
                  }}
                  className="px-8 py-3 rounded-full bg-[#2C3E35] text-white text-xs font-semibold uppercase tracking-wider"
                >
                  Return to Website
                </motion.button>
              </div>
            ) : (
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#C86D51]"></span>
                  <span className="text-[10px] font-bold tracking-widest text-[#C86D51] uppercase">
                    Admissions & Discovery Dialogue
                  </span>
                </div>

                <h2 className="font-serif-heading text-2xl sm:text-3xl font-semibold text-[#212B26] mb-2">
                  Connect With My Gurukul
                </h2>

                <p className="text-xs text-[#5E6C65] mb-6 leading-relaxed">
                  We welcome prospective fellows, students, parents, and executives for cohort admissions and private mentorship inquiries.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase text-[#5E6C65] mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Ananya Sharma"
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E6DFD5] text-xs text-[#212B26] focus:outline-none focus:ring-2 focus:ring-[#2C3E35]/20"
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
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E6DFD5] text-xs text-[#212B26] focus:outline-none focus:ring-2 focus:ring-[#2C3E35]/20"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold uppercase text-[#5E6C65] mb-1">
                        Phone / WhatsApp (Optional)
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+1 (555) 000-0000"
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E6DFD5] text-xs text-[#212B26] focus:outline-none focus:ring-2 focus:ring-[#2C3E35]/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-semibold uppercase text-[#5E6C65] mb-1">
                        Your Persona / Background
                      </label>
                      <select
                        value={role}
                        onChange={(e) => setRole(e.target.value as any)}
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E6DFD5] text-xs text-[#212B26] focus:outline-none focus:ring-2 focus:ring-[#2C3E35]/20"
                      >
                        <option value="Working Professional">Working Professional</option>
                        <option value="Leader/Founder">Leader / Founder / Executive</option>
                        <option value="Student">Student / Scholar</option>
                        <option value="Parent">Parent</option>
                        <option value="Researcher">Researcher / Academic</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold uppercase text-[#5E6C65] mb-1">
                        Pathway of Interest
                      </label>
                      <select
                        value={pathway}
                        onChange={(e) => setPathway(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E6DFD5] text-xs text-[#212B26] focus:outline-none focus:ring-2 focus:ring-[#2C3E35]/20"
                      >
                        {PATHWAYS.map(p => (
                          <option key={p.id} value={p.title}>{p.title}</option>
                        ))}
                        <option value="General Discovery Dialogue">General Discovery Dialogue</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase text-[#5E6C65] mb-1">
                      Tell us about your interest & background
                    </label>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share a brief note on what draws you to this pathway..."
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E6DFD5] text-xs text-[#212B26] focus:outline-none focus:ring-2 focus:ring-[#2C3E35]/20 resize-none"
                    ></textarea>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 rounded-xl bg-[#2C3E35] hover:bg-[#1F2E28] text-white text-xs font-semibold uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 shadow-md"
                  >
                    {submitting ? 'Submitting...' : 'Submit Inquiry'}
                    <Send className="w-3.5 h-3.5" />
                  </motion.button>
                </form>
              </div>
            )}

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

