import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Menu, X, Compass, Feather, BookOpen, Sun } from 'lucide-react';
import { AudioAmbiencePlayer } from './AudioAmbiencePlayer';

interface NavbarProps {
  onOpenWisdomSearch: () => void;
  onOpenInquiry: (pathwayName?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenWisdomSearch, onOpenInquiry }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Pathways', href: '#pathways' },
    { name: 'Philosophy', href: '#philosophy' },
    { name: 'Daily Sutra', href: '#sutra' },
    { name: 'The Method', href: '#method' },
    { name: 'Sanctuaries', href: '#sanctuaries' },
    { name: 'Faculty', href: '#faculty' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'bg-[#FAF8F5]/85 backdrop-blur-xl border-b border-[#E6DFD5]/70 py-3 shadow-xs'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-3.5 group">
          <motion.div
            whileHover={{ scale: 1.08, rotate: 5 }}
            whileTap={{ scale: 0.96 }}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#2C3E35] text-[#FAF8F5] flex items-center justify-center font-serif-heading font-medium text-xl transition-shadow duration-300 group-hover:shadow-md border border-[#2C3E35]/20"
          >
            ॐ
          </motion.div>
          <div className="flex flex-col">
            <span className="font-serif-heading text-xl sm:text-2xl tracking-tight text-[#212B26] font-semibold leading-none group-hover:text-[#2C3E35] transition-colors">
              My Gurukul
            </span>
            <span className="text-[9px] font-semibold tracking-widest text-[#717C76] uppercase mt-0.5">
              Sanatan Wisdom
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-semibold uppercase tracking-widest text-[#5E6C65] hover:text-[#212B26] transition-colors relative py-1.5 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#C86D51] hover:after:w-full after:transition-all after:duration-300"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Audio Ambience Player */}
          <AudioAmbiencePlayer compact />

          {/* Wisdom AI Companion Button */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onOpenWisdomSearch}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#F4EFEA] hover:bg-[#EAE4DC] border border-[#E6DFD5] text-[#212B26] text-xs font-semibold tracking-wide transition-all duration-200 group shadow-2xs hover:shadow-xs"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C86D51] group-hover:rotate-45 transition-transform duration-300" />
            <span>Ask Acharya AI</span>
          </motion.button>

          {/* Primary CTA */}
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => onOpenInquiry()}
            className="px-5 py-2 rounded-full bg-[#2C3E35] hover:bg-[#1F2E28] text-[#FAF8F5] text-xs font-semibold tracking-widest uppercase transition-all duration-200 shadow-xs hover:shadow-md"
          >
            Inquire
          </motion.button>
        </div>

        {/* Mobile Menu Toggle Button */}
        <div className="flex sm:hidden items-center gap-2">
          <AudioAmbiencePlayer compact />
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-full text-[#212B26] bg-[#F4EFEA] hover:bg-[#EAE4DC] border border-[#E6DFD5] transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="sm:hidden bg-[#FAF8F5]/95 backdrop-blur-xl border-b border-[#E6DFD5] px-4 py-6 shadow-2xl overflow-hidden"
          >
            <nav className="flex flex-col gap-3 mb-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-semibold text-[#212B26] hover:text-[#C86D51] py-2 border-b border-[#F4EFEA]/80 flex items-center justify-between"
                >
                  <span>{link.name}</span>
                  <span className="text-[10px] text-[#717C76] font-mono">→</span>
                </a>
              ))}
            </nav>
            <div className="flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenWisdomSearch();
                }}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#F4EFEA] border border-[#E6DFD5] text-[#212B26] text-xs font-semibold"
              >
                <Sparkles className="w-4 h-4 text-[#C86D51]" />
                <span>Ask Acharya AI Wisdom Search</span>
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenInquiry();
                }}
                className="w-full py-3 rounded-xl bg-[#2C3E35] text-white text-xs font-semibold uppercase tracking-widest shadow-md"
              >
                Apply & Inquire
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

