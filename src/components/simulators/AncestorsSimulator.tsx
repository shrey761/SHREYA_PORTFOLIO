import React, { useState } from 'react';
import { Sparkles, MessageSquare, Mic, Image as ImageIcon, Volume2, Award } from 'lucide-react';

export const AncestorsSimulator: React.FC = () => {
  const [persona, setPersona] = useState<'aryabhata' | 'ramanujan' | 'lovelace'>('ramanujan');
  const [query, setQuery] = useState('What was your intuition behind infinite series for pi?');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const personas = {
    ramanujan: {
      name: 'Srinivasa Ramanujan',
      era: '1887 – 1920 (Mathematician)',
      avatar: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=150&auto=format&fit=crop&q=80',
      sampleAnswer:
        '"An equation for me has no meaning, unless it represents a thought of God. The formulas for 1/π came to me through mathematical visions, structured by modular equations and hypergeometric series that converge rapidly with extreme geometric harmony."',
      voiceTone: 'Calm, visionary mathematical synthesis'
    },
    aryabhata: {
      name: 'Aryabhata',
      era: '476 – 550 CE (Astronomer & Mathematician)',
      avatar: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=150&auto=format&fit=crop&q=80',
      sampleAnswer:
        '"In the Aryabhatiya, we calculated the Earth rotation on its axis and approximated π as 62832/20000 = 3.1416. Astronomical motions are governed by relative planetary periods across the celestial sphere."',
      voiceTone: 'Classical Sanskrit-infused philosophical cadence'
    },
    lovelace: {
      name: 'Ada Lovelace',
      era: '1815 – 1852 (Computing Visionary)',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      sampleAnswer:
        '"The Analytical Engine weaves algebraical patterns just as the Jacquard-loom weaves flowers and leaves. It holds the power to manipulate symbols beyond mere numbers, composing elaborate and scientific pieces of music of any degree of complexity."',
      voiceTone: 'Refined, analytical early algorithmic insight'
    }
  };

  const current = personas[persona];

  const handleToggleVoice = () => {
    setIsPlayingAudio(!isPlayingAudio);
  };

  return (
    <div id="ancestors-simulator-container" className="bg-slate-900/90 border border-slate-700/70 rounded-xl p-5 text-slate-100 shadow-2xl backdrop-blur-md">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-400">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-sm tracking-wide text-slate-100">Living Ancestors Multimodal AI</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/30">
                <Award className="w-3.5 h-3.5" /> Top 48 National Hackathon
              </span>
            </div>
            <p className="text-xs text-slate-400">24-Hour Hackathon Build: Chat + Speech Synthesis + Vision + Historical Context</p>
          </div>
        </div>

        <div className="flex gap-1.5">
          {(Object.keys(personas) as Array<keyof typeof personas>).map((key) => (
            <button
              key={key}
              onClick={() => setPersona(key)}
              className={`px-2.5 py-1 text-xs rounded-lg font-medium transition ${
                persona === key
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/30'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
              }`}
            >
              {personas[key].name.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Multimodal Dialogue View */}
      <div className="my-4 p-4 rounded-xl bg-slate-950 border border-slate-800">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-full border-2 border-purple-500/40 overflow-hidden bg-slate-800 flex-shrink-0 flex items-center justify-center text-purple-300 font-bold text-lg">
            {current.name.charAt(0)}
          </div>
          <div>
            <h4 className="font-bold text-sm text-slate-100">{current.name}</h4>
            <div className="text-xs text-purple-400 font-medium">{current.era}</div>
            <div className="text-[11px] text-slate-400 font-mono">Tone: {current.voiceTone}</div>
          </div>
        </div>

        {/* User Query */}
        <div className="mb-3 p-3 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-200">
          <div className="flex items-center gap-1.5 text-[11px] text-indigo-400 font-semibold mb-1">
            <MessageSquare className="w-3.5 h-3.5" /> Recruiter / Student Question:
          </div>
          "{query}"
        </div>

        {/* Multimodal Synthesis Output */}
        <div className="p-3.5 rounded-lg bg-purple-950/20 border border-purple-800/40 text-xs text-slate-200 leading-relaxed relative">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[11px] font-semibold text-purple-300 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-purple-400" /> Synthesized Response:
            </span>
            <button
              onClick={handleToggleVoice}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-purple-900/50 hover:bg-purple-800/70 text-purple-200 border border-purple-700/50 text-[11px] font-medium transition"
            >
              <Volume2 className={`w-3.5 h-3.5 ${isPlayingAudio ? 'text-purple-300 animate-pulse' : ''}`} />
              {isPlayingAudio ? 'Synthesizing Audio Wave...' : 'Play Voice Synthesis'}
            </button>
          </div>

          {current.sampleAnswer}

          {isPlayingAudio && (
            <div className="mt-3 pt-2 border-t border-purple-800/40 flex items-center gap-1.5 text-purple-400 font-mono text-[11px]">
              <span className="w-2 h-2 rounded-full bg-purple-400 animate-ping"></span>
              Neural TTS: 24kHz multi-speaker voice synthesis waveform active...
            </div>
          )}
        </div>
      </div>

      <div className="text-center text-xs text-slate-400 font-mono">
        Built in 24 hours at Code for Innovex • Top 48 of 300+ Teams
      </div>
    </div>
  );
};
