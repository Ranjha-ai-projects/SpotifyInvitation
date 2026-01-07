
import React from 'react';
import { motion } from 'framer-motion';
import { Play, Mic2 } from 'lucide-react';
import { SPOTIFY_GREEN } from '../constants';

interface LandingOverlayProps {
  onStart: () => void;
}

const LandingOverlay: React.FC<LandingOverlayProps> = ({ onStart }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1, filter: 'blur(20px)' }}
      className="relative z-20 w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#191414]/90 backdrop-blur-md"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-8 flex items-center gap-3"
      >
        <span className="text-[10px] font-black tracking-[0.4em] text-white/40 uppercase bg-white/5 px-4 py-1.5 rounded-full border border-white/10 flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
          2026 WRAPPED REMASTERED
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="relative mb-6"
      >
        <h1 className="text-7xl md:text-9xl font-black leading-[0.85] tracking-tighter">
          Ranveer <br /> 
          <motion.span 
            animate={{ color: [SPOTIFY_GREEN, '#ffffff', SPOTIFY_GREEN] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="text-4xl md:text-6xl inline-block my-2"
          >
            &
          </motion.span> <br /> 
          Alia
        </h1>
        <motion.div 
          className="absolute -top-6 -right-6 text-[#D4AF37]"
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
        >
          <Mic2 size={32} strokeWidth={3} />
        </motion.div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-lg md:text-xl text-white/60 max-w-xs md:max-w-md mb-16 font-medium leading-tight"
      >
        Experience the definitive collection of our union. <br />
        <span className="text-white/30 italic font-normal">Featuring 4 exclusive event tracks.</span>
      </motion.p>

      <motion.button
        onClick={onStart}
        whileHover={{ scale: 1.05, backgroundColor: '#1ed760' }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="group relative flex items-center gap-4 px-12 py-5 rounded-full font-black text-black uppercase tracking-[0.15em] text-sm shadow-2xl shadow-[#1DB954]/40 overflow-hidden"
        style={{ backgroundColor: SPOTIFY_GREEN }}
      >
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="relative z-10"
        >
          <Play fill="black" size={24} />
        </motion.div>
        <span className="relative z-10">Start Listening</span>
        <motion.div 
          className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
        />
      </motion.button>
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 text-[9px] font-bold text-white/20 uppercase tracking-[0.4em]"
      >
        Optimized for high-fidelity audio
      </motion.div>
    </motion.div>
  );
};

export default LandingOverlay;
