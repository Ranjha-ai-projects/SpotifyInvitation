
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlaylistItem } from '../types';
import AlbumArt from './AlbumArt';
import SongInfo from './SongInfo';
import Controls from './Controls';
import LyricsBox from './LyricsBox';
import AudioVisualizer from './AudioVisualizer';
import { ChevronDown, MoreHorizontal, Info } from 'lucide-react';

interface MusicPlayerProps {
  track: PlaylistItem;
  currentIndex: number;
  totalTracks: number;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  onTogglePlay: () => void;
  onNext: () => void;
  onPrevious: () => void;
  onFinish: () => void;
  analyser: AnalyserNode | null;
  audioError: string | null;
}

const MusicPlayer: React.FC<MusicPlayerProps> = ({
  track,
  currentIndex,
  totalTracks,
  isPlaying,
  currentTime,
  duration,
  onTogglePlay,
  onNext,
  onPrevious,
  analyser,
  audioError,
}) => {
  const progress = duration > 0 ? currentTime / duration : 0;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      className="relative z-10 w-full h-full flex flex-col px-6 pt-4 pb-6 max-w-lg mx-auto overflow-hidden"
    >
      <div className="flex items-center justify-between mb-4 shrink-0">
        <button className="text-white/80 hover:text-white transition-colors"><ChevronDown size={24} /></button>
        <div className="flex flex-col items-center">
          <span className="text-[9px] font-black tracking-[0.3em] text-white/40 uppercase">R&R: THE SOUNDTRACK</span>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1DB954] animate-pulse" />
            <span className="text-[10px] font-black text-white/80 uppercase tracking-widest">Track {currentIndex + 1} of {totalTracks}</span>
          </div>
        </div>
        <button className="text-white/80 hover:text-white transition-colors"><MoreHorizontal size={24} /></button>
      </div>

      <div className="flex-1 flex flex-col min-h-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={track.id}
            initial={{ x: 200, opacity: 0, scale: 0.9 }}
            animate={{ x: 0, opacity: 1, scale: 1 }}
            exit={{ x: -200, opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 180 }}
            className="w-full h-full flex flex-col"
          >
            <div className="flex-1 flex flex-col justify-center min-h-0">
              <AlbumArt coverUrl={track.coverUrl} isPlaying={isPlaying} />
            </div>
            
            <div className="my-4 relative h-8">
              <AudioVisualizer analyser={analyser} isPlaying={isPlaying} isSimulated={!!audioError} />
              {audioError && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex items-center gap-2 bg-white/5 px-3 py-1 rounded-full border border-white/10 backdrop-blur-sm">
                    <Info size={10} className="text-white/40" />
                    <span className="text-[8px] font-black text-white/40 uppercase tracking-widest">{audioError}</span>
                  </div>
                </div>
              )}
            </div>

            <SongInfo title={track.title} artist={track.artist} date={track.date} />
            <LyricsBox lyrics={track.lyrics} location={track.location} />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-6 shrink-0">
        <Controls 
          isPlaying={isPlaying} 
          onTogglePlay={onTogglePlay} 
          onNext={onNext} 
          onPrevious={onPrevious} 
          progress={progress}
          currentTime={currentTime}
          duration={duration}
          disabled={false}
        />
      </div>
    </motion.div>
  );
};

export default MusicPlayer;
