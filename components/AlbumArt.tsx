
import React from 'react';
import { motion } from 'framer-motion';

interface AlbumArtProps {
  coverUrl: string;
  isPlaying: boolean;
}

const AlbumArt: React.FC<AlbumArtProps> = ({ coverUrl, isPlaying }) => {
  return (
    <div className="w-full flex-1 flex items-center justify-center min-h-0 py-2">
      <motion.div
        animate={{ 
          scale: isPlaying ? 1.0 : 0.92,
          boxShadow: isPlaying ? '0 30px 60px -12px rgba(0,0,0,0.8)' : '0 10px 20px -5px rgba(0,0,0,0.5)',
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 120 }}
        className="relative max-h-full aspect-square rounded-lg overflow-hidden group border border-white/5"
      >
        <img 
          src={coverUrl} 
          alt="Event Art" 
          className="w-full h-full object-cover select-none"
          draggable="false"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10" />
        <motion.div 
          animate={{ opacity: isPlaying ? 0 : 0.3 }}
          className="absolute inset-0 bg-black pointer-events-none"
        />
      </motion.div>
    </div>
  );
};

export default AlbumArt;
