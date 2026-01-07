
import React from 'react';
import { MapPin, Quote, Music } from 'lucide-react';

interface LyricsBoxProps {
  lyrics: string;
  location: string;
}

const LyricsBox: React.FC<LyricsBoxProps> = ({ lyrics, location }) => {
  return (
    <div className="relative group rounded-2xl p-6 bg-gradient-to-br from-[#2a2a2a] to-[#121212] border border-white/10 shadow-2xl overflow-hidden shrink-0">
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#1DB954]/40 to-transparent" />
      
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-1 bg-[#1DB954]/10 rounded">
            <Music size={12} className="text-[#1DB954]" />
          </div>
          <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/60">Liner Notes</h3>
        </div>
        <div className="flex gap-1">
          {[1, 2, 3].map(i => (
            <div key={i} className="w-1 h-1 rounded-full bg-white/20" />
          ))}
        </div>
      </div>

      <div className="relative">
        <Quote className="absolute -top-2 -left-3 text-white/5 w-12 h-12" />
        <p className="text-base md:text-lg font-bold leading-[1.4] text-white/90 mb-5 tracking-tight relative z-10">
          {lyrics}
        </p>
      </div>

      <div className="flex items-center gap-3 pt-4 border-t border-white/5">
        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/5">
          <MapPin size={14} className="text-[#1DB954]" />
        </div>
        <div className="flex flex-col min-w-0">
          <span className="text-[8px] font-black text-white/20 uppercase tracking-[0.1em]">Venue</span>
          <span className="text-[11px] font-extrabold text-white/50 uppercase tracking-wider truncate">
            {location}
          </span>
        </div>
      </div>
    </div>
  );
};

export default LyricsBox;
