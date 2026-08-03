import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Sparkles, Sliders } from 'lucide-react';

interface AudioAmbiencePlayerProps {
  compact?: boolean;
}

export const AudioAmbiencePlayer: React.FC<AudioAmbiencePlayerProps> = ({ compact = false }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [soundType, setSoundType] = useState<'tanpura' | 'forest' | 'water'>('tanpura');
  const [volume, setVolume] = useState(0.25);
  const [showSettings, setShowSettings] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);
  const intervalsRef = useRef<number[]>([]);

  const stopAudio = () => {
    oscillatorsRef.current.forEach(osc => {
      try { osc.stop(); osc.disconnect(); } catch {}
    });
    oscillatorsRef.current = [];

    intervalsRef.current.forEach(id => clearInterval(id));
    intervalsRef.current = [];

    if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
      audioCtxRef.current.suspend();
    }
    setIsPlaying(false);
  };

  const startAudio = async () => {
    try {
      if (!audioCtxRef.current) {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        audioCtxRef.current = new AudioContextClass();
      }

      if (audioCtxRef.current.state === 'suspended') {
        await audioCtxRef.current.resume();
      }

      const ctx = audioCtxRef.current;
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(volume, ctx.currentTime);
      masterGain.connect(ctx.destination);
      masterGainRef.current = masterGain;

      // Clean old
      oscillatorsRef.current.forEach(o => { try { o.stop(); } catch {} });
      oscillatorsRef.current = [];

      if (soundType === 'tanpura') {
        // Subtle warm tanpura chord C#2 (138.59Hz), G#2 (207.65Hz), C#3 (277.18Hz), C#4 (554.37Hz)
        const freqs = [138.59, 207.65, 277.18, 554.37];
        freqs.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          
          osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
          osc.frequency.setValueAtTime(freq, ctx.currentTime);

          // Subtle LFO modulation for warm organic resonance
          const lfo = ctx.createOscillator();
          const lfoGain = ctx.createGain();
          lfo.frequency.value = 0.15 + idx * 0.05;
          lfoGain.gain.value = 0.08;
          lfo.connect(lfoGain.gain);
          lfo.start();

          gain.gain.setValueAtTime(0.08 / (idx + 1), ctx.currentTime);
          
          osc.connect(gain);
          gain.connect(masterGain);
          osc.start();

          oscillatorsRef.current.push(osc);
        });
      } else if (soundType === 'forest') {
        // Warm brown noise + gentle ambient tones
        const bufferSize = ctx.sampleRate * 2;
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        let lastOut = 0.0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          output[i] = (lastOut + (0.02 * white)) / 1.02;
          lastOut = output[i];
          output[i] *= 0.15; // smooth
        }

        const whiteNoise = ctx.createBufferSource();
        whiteNoise.buffer = noiseBuffer;
        whiteNoise.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(400, ctx.currentTime);

        whiteNoise.connect(filter);
        filter.connect(masterGain);
        whiteNoise.start();

        // Soft harmonics
        [220, 330, 440].forEach((freq) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, ctx.currentTime);
          gain.gain.setValueAtTime(0.02, ctx.currentTime);
          osc.connect(gain);
          gain.connect(masterGain);
          osc.start();
          oscillatorsRef.current.push(osc);
        });
      } else {
        // Water / Flowing Stream simulation
        const bufferSize = ctx.sampleRate * 2;
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          output[i] = (Math.random() * 2 - 1) * 0.1;
        }
        const whiteNoise = ctx.createBufferSource();
        whiteNoise.buffer = noiseBuffer;
        whiteNoise.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(800, ctx.currentTime);
        filter.Q.setValueAtTime(1.5, ctx.currentTime);

        whiteNoise.connect(filter);
        filter.connect(masterGain);
        whiteNoise.start();
      }

      setIsPlaying(true);
    } catch (e) {
      console.warn("Audio Context init error:", e);
    }
  };

  const togglePlay = () => {
    if (isPlaying) {
      stopAudio();
    } else {
      startAudio();
    }
  };

  useEffect(() => {
    if (masterGainRef.current && audioCtxRef.current) {
      masterGainRef.current.gain.setValueAtTime(volume, audioCtxRef.current.currentTime);
    }
  }, [volume]);

  useEffect(() => {
    if (isPlaying) {
      startAudio();
    }
  }, [soundType]);

  useEffect(() => {
    return () => {
      stopAudio();
    };
  }, []);

  if (compact) {
    return (
      <div className="relative inline-flex items-center gap-2">
        <button
          onClick={togglePlay}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 border ${
            isPlaying
              ? 'bg-[#2C3E35] text-[#FAF8F5] border-[#2C3E35] shadow-sm'
              : 'bg-[#F4EFEA] text-[#5E6C65] border-[#E6DFD5] hover:text-[#212B26] hover:bg-[#EAE4DC]'
          }`}
          title="Toggle Ambient Sanctuary Soundscape"
        >
          {isPlaying ? (
            <>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C86D51] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C86D51]"></span>
              </span>
              <Volume2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline tracking-wider uppercase text-[10px]">Sanctuary Sound</span>
            </>
          ) : (
            <>
              <VolumeX className="w-3.5 h-3.5 text-[#717C76]" />
              <span className="hidden sm:inline tracking-wider uppercase text-[10px]">Ambient Sound</span>
            </>
          )}
        </button>

        {isPlaying && (
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="p-1.5 rounded-full text-[#5E6C65] hover:text-[#212B26] hover:bg-[#F4EFEA] transition-colors"
            title="Audio Settings"
          >
            <Sliders className="w-3.5 h-3.5" />
          </button>
        )}

        {showSettings && isPlaying && (
          <div className="absolute top-full right-0 mt-2 w-56 p-3 bg-white rounded-xl shadow-lg border border-[#E6DFD5] z-50 animate-in fade-in slide-in-from-top-1 duration-200">
            <div className="text-[11px] font-semibold text-[#5E6C65] uppercase tracking-wider mb-2">
              Sanctuary Ambience
            </div>
            <div className="grid grid-cols-3 gap-1 mb-3">
              {(['tanpura', 'forest', 'water'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setSoundType(t)}
                  className={`px-2 py-1 rounded text-[11px] capitalize transition-colors ${
                    soundType === t
                      ? 'bg-[#2C3E35] text-white font-medium'
                      : 'bg-[#F4EFEA] text-[#5E6C65] hover:bg-[#EAE4DC]'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-[10px] text-[#717C76]">
                <span>Volume</span>
                <span>{Math.round(volume * 100)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="0.5"
                step="0.02"
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                className="w-full accent-[#2C3E35] cursor-pointer h-1.5 bg-[#E6DFD5] rounded-lg appearance-none"
              />
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="p-4 rounded-2xl bg-[#F4EFEA]/80 border border-[#E6DFD5] flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <div className={`p-2.5 rounded-full ${isPlaying ? 'bg-[#2C3E35] text-white' : 'bg-[#EAE4DC] text-[#5E6C65]'}`}>
          <Sparkles className="w-4 h-4" />
        </div>
        <div>
          <h4 className="text-sm font-semibold text-[#212B26]">Acoustic Sanctuary Resonance</h4>
          <p className="text-xs text-[#5E6C65]">Calming harmonic frequencies synthesized for deep study and contemplation.</p>
        </div>
      </div>
      <button
        onClick={togglePlay}
        className={`px-4 py-2 rounded-xl text-xs font-medium tracking-wide uppercase transition-all duration-200 ${
          isPlaying
            ? 'bg-[#C86D51] text-white hover:bg-[#B85B3E]'
            : 'bg-[#2C3E35] text-white hover:bg-[#1F2E28]'
        }`}
      >
        {isPlaying ? 'Pause Drone' : 'Listen Now'}
      </button>
    </div>
  );
};
