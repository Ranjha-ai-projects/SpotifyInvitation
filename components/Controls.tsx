
import React from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, SkipBack, SkipForward, Shuffle, Repeat } from 'lucide-react';

interface ControlsProps {
  isPlaying: boolean;
  onTogglePlay: () => void;
  onNext: () => void;
  onPrevious: () => void;
  progress: number;
  currentTime: number;
  duration: number;
  disabled?: boolean;
}

const formatTime = (time: number) => {
  if (isNaN(time) || !isFinite(time)) return "0:00";
  const mins = Math.floor(time / 60);
  const secs = Math.floor(time % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

const Controls: React.FC<ControlsProps> = ({ 
  isPlaying, 
  onTogglePlay, 
  onNext, 
  onPrevious, 
  progress,
  currentTime,
  duration,
  disabled = false
}) => {
  return (
    <div className={`w-full flex flex-col gap-6`}>
      {/* Progress Bar */}
      <div className="w-full group">
        <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden relative">
          <motion.div 
            className="h-full bg-white absolute top-0 left-0"
            style={{ width: `${Math.min(100, progress * 100)}%` }}
            animate={{ backgroundColor: isPlaying ? '#FFFFFF' : '#B3B3B3' }}
            transition={{ type: 'tween', ease: 'linear', duration: 0.1 }}
          />
        </div>
        <div className="flex justify-between mt-2">
          <span className="text-[10px] font-black text-white/40 tracking-tighter">{formatTime(currentTime)}</span>
          <span className="text-[10px] font-black text-white/40 tracking-tighter">{formatTime(duration)}</span>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex items-center justify-between px-2">
        <Shuffle size={20} className="text-[#1DB954] opacity-50 cursor-not-allowed" />
        <div className="flex items-center gap-10">
          <button 
            onClick={onPrevious} 
            className="text-white hover:text-white/80 transition-all transform active:scale-75"
          >
            <SkipBack size={36} fill="white" strokeWidth={0} />
          </button>
          
          <button 
            onClick={onTogglePlay}
            className="w-16 h-16 rounded-full flex items-center justify-center bg-white text-black transition-all transform hover:scale-105 active:scale-95 shadow-xl"
          >
            {isPlaying ? (
              <Pause size={32} fill="black" strokeWidth={0} />
            ) : (
              <Play size={32} fill="black" strokeWidth={0} className="ml-1" />
            )}
          </button>
          
          <button 
            onClick={onNext} 
            className="text-white hover:text-white/80 transition-all transform active:scale-75"
          >
            <SkipForward size={36} fill="white" strokeWidth={0} />
          </button>
        </div>
        <Repeat size={20} className="text-[#1DB954] opacity-50 cursor-not-allowed" />
      </div>
    </div>
  );
};

export default Controls;
