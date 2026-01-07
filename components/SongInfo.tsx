
import React from 'react';
import { Heart, PlusCircle, CheckCircle2 } from 'lucide-react';
import { SPOTIFY_GREEN } from '../constants';

interface SongInfoProps {
  title: string;
  artist: string;
  date: string;
}

const SongInfo: React.FC<SongInfoProps> = ({ title, artist, date }) => {
  return (
    <div className="flex items-center justify-between mb-5 shrink-0 px-1">
      <div className="overflow-hidden pr-4 flex-1">
        <div className="flex items-center gap-2 mb-0.5">
          <h2 className="text-2xl md:text-3xl font-black text-white truncate leading-none tracking-tighter">
            {title}
          </h2>
          <CheckCircle2 size={16} fill={SPOTIFY_GREEN} className="text-[#191414] shrink-0" />
        </div>
        <div className="flex flex-col">
          <p className="text-white/50 font-bold text-sm truncate tracking-tight">{artist}</p>
          <div className="flex items-center gap-2 mt-1">
             <span className="text-[9px] bg-white/10 text-white/80 px-1.5 py-0.5 rounded font-black uppercase tracking-tighter">E</span>
             <p className="text-[#D4AF37] font-black text-[10px] uppercase tracking-[0.1em]">{date}</p>
          </div>
        </div>
      </div>
      <div className="flex gap-4 items-center shrink-0">
        <button className="text-white/40 hover:text-[#1DB954] transition-all transform hover:scale-110 active:scale-90">
          <Heart size={24} fill="none" />
        </button>
        <button className="text-white/40 hover:text-white transition-all transform hover:scale-110 active:scale-90">
          <PlusCircle size={24} />
        </button>
      </div>
    </div>
  );
};

export default SongInfo;
