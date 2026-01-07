
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SPOTIFY_BLACK } from '../constants';

interface BackgroundGradientProps {
  coverUrl: string;
}

const BackgroundGradient: React.FC<BackgroundGradientProps> = ({ coverUrl }) => {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={coverUrl}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          <div 
            className="absolute inset-0 bg-cover bg-center scale-110 blur-[100px]"
            style={{ backgroundImage: `url(${coverUrl})` }}
          />
          <div className="absolute inset-0 bg-black/40" />
        </motion.div>
      </AnimatePresence>
      <div 
        className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-current"
        style={{ color: SPOTIFY_BLACK }}
      />
    </div>
  );
};

export default BackgroundGradient;
