import React, { useState } from 'react';
import { Sparkles, Search, X, BookOpen, Heart, ArrowRight, RefreshCw, Feather } from 'lucide-react';
import { WisdomResponse } from '../types';

interface WisdomSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WisdomSearchModal: React.FC<WisdomSearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<WisdomResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const samplePrompts = [
    "Overcoming chronic workplace burnout through Bhagavad Gita",
    "How to make ethical decisions under high business pressure",
    "Understanding Turiya and the 4 states of consciousness",
    "Achieving focus without anxiety in modern deep work",
    "How Panini's grammar relates to modern AI logic"
  ];

  const handleSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch('/api/wisdom-search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: searchQuery })
      });

      if (!res.ok) throw new Error('Failed to fetch wisdom commentary');
      const data: WisdomResponse = await res.json();
      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError('Unable to retrieve wisdom at this moment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#FAF8F5] rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-[#E6DFD5] shadow-2xl relative p-6 sm:p-10 animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-6 border-b border-[#E6DFD5] mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#2C3E35] text-white flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-[#C86D51]" />
            </div>
            <div>
              <h2 className="font-serif-heading text-2xl font-semibold text-[#212B26]">
                Acharya AI Wisdom Companion
              </h2>
              <p className="text-xs text-[#5E6C65]">
                Ask any life, leadership, or philosophical dilemma to explore ancient Shastric clarity.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-[#F4EFEA] text-[#5E6C65] hover:text-[#212B26] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Input Form */}
        <div className="mb-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSearch(query);
            }}
            className="relative flex items-center"
          >
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. How do I maintain calm during sudden organizational crisis?"
              className="w-full pl-12 pr-28 py-3.5 rounded-2xl bg-white border border-[#E6DFD5] text-sm text-[#212B26] placeholder-[#94A09A] focus:outline-none focus:ring-2 focus:ring-[#2C3E35]/20 shadow-xs"
            />
            <Search className="w-5 h-5 text-[#717C76] absolute left-4 pointer-events-none" />
            <button
              type="submit"
              disabled={loading || !query.trim()}
              className="absolute right-2 px-5 py-2 rounded-xl bg-[#2C3E35] hover:bg-[#1F2E28] disabled:opacity-50 text-white text-xs font-medium uppercase tracking-wider transition-all"
            >
              {loading ? 'Consulting...' : 'Seek Insight'}
            </button>
          </form>

          {/* Sample Prompts */}
          <div className="mt-3 flex flex-wrap gap-1.5 items-center">
            <span className="text-[10px] text-[#717C76] font-medium mr-1 uppercase">Prompts:</span>
            {samplePrompts.map((prompt) => (
              <button
                key={prompt}
                onClick={() => {
                  setQuery(prompt);
                  handleSearch(prompt);
                }}
                className="text-[11px] px-2.5 py-1 rounded-full bg-white border border-[#E6DFD5] text-[#5E6C65] hover:text-[#212B26] hover:bg-[#F4EFEA] transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        {/* Loading Indicator */}
        {loading && (
          <div className="py-16 text-center flex flex-col items-center justify-center">
            <div className="w-12 h-12 rounded-full bg-[#2C3E35]/10 text-[#2C3E35] flex items-center justify-center animate-pulse mb-4">
              <Feather className="w-6 h-6 animate-spin" />
            </div>
            <h4 className="font-serif-heading text-lg text-[#212B26] font-medium">Synthesizing Shastric Commentary...</h4>
            <p className="text-xs text-[#717C76] mt-1 max-w-sm">
              Drawing from Upanishads, Bhagavad Gita, and Nyaya epistemological principles.
            </p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="p-4 rounded-2xl bg-red-50 text-red-800 border border-red-200 text-xs mb-6">
            {error}
          </div>
        )}

        {/* Result Output Display */}
        {result && !loading && (
          <div className="space-y-6 animate-in fade-in duration-300">
            {/* Verse Card */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E6DFD5] shadow-sm relative overflow-hidden">
              <div className="h-1 w-full bg-[#C86D51] absolute top-0 left-0"></div>
              
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-bold tracking-widest text-[#C86D51] uppercase bg-[#C86D51]/10 px-3 py-1 rounded-full">
                  Authentic Shastric Verse
                </span>
                <span className="text-xs font-serif italic text-[#717C76]">{result.sutra.source}</span>
              </div>

              <div className="font-serif-heading text-2xl sm:text-3xl text-[#2C3E35] font-semibold mb-2">
                {result.sutra.sanskrit}
              </div>
              
              <div className="text-xs italic text-[#5E6C65] font-serif mb-4">
                "{result.sutra.transliteration}"
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E6DFD5] text-xs text-[#212B26] font-normal leading-relaxed">
                "{result.sutra.meaning}"
              </div>
            </div>

            {/* Essence & Modern Application */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-3xl border border-[#E6DFD5]">
                <h4 className="text-xs font-semibold text-[#2C3E35] uppercase tracking-wider mb-3 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#C86D51]" />
                  <span>Philosophical Essence</span>
                </h4>
                <p className="text-xs sm:text-sm text-[#5E6C65] leading-relaxed">
                  {result.essence}
                </p>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-[#E6DFD5]">
                <h4 className="text-xs font-semibold text-[#2C3E35] uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#C86D51]" />
                  <span>Modern Application</span>
                </h4>
                <ul className="space-y-2">
                  {result.modernApplication.map((item, idx) => (
                    <li key={idx} className="text-xs text-[#5E6C65] flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C86D51] shrink-0 mt-1.5"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Contemplation Practice */}
            <div className="p-6 rounded-3xl bg-[#2C3E35] text-white">
              <div className="text-[10px] font-bold tracking-widest text-[#E6DFD5] uppercase mb-2">
                1-Minute Contemplative Inquiry
              </div>
              <p className="text-xs sm:text-sm text-[#FAF8F5]/90 mb-4 leading-relaxed">
                {result.contemplationPractice}
              </p>
              <div className="pt-4 border-t border-white/10 text-xs italic text-[#C86D51]">
                Question to hold: "{result.reflectionQuestion}"
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
