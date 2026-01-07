
import React, { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AppState } from './types';
import { WEDDING_PLAYLIST, SPOTIFY_BLACK, GLOBAL_AUDIO_URL } from './constants';
import LandingOverlay from './components/LandingOverlay';
import MusicPlayer from './components/MusicPlayer';
import RsvpScreen from './components/RsvpScreen';
import BackgroundGradient from './components/BackgroundGradient';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.LANDING);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(180); // Default simulated duration
  const [isReady, setIsReady] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const simulationTimerRef = useRef<number | null>(null);

  const currentTrack = WEDDING_PLAYLIST[currentIndex];

  const initAudioEngine = () => {
    if (!audioRef.current || audioContextRef.current) return;
    try {
      const AudioContextClass = (window as any).AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      const source = ctx.createMediaElementSource(audioRef.current);
      source.connect(analyser);
      analyser.connect(ctx.destination);
      audioContextRef.current = ctx;
      analyserRef.current = analyser;
    } catch (e) {
      console.warn("Visualizer engine skipped (expected for simulation).");
    }
  };

  const handleStart = async () => {
    initAudioEngine();
    if (audioContextRef.current) {
      await audioContextRef.current.resume().catch(() => {});
    }
    setAppState(AppState.PLAYER);
    setIsPlaying(true);
  };

  const handleNext = () => {
    if (currentIndex < WEDDING_PLAYLIST.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setAppState(AppState.RSVP);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const togglePlay = () => {
    setIsPlaying(prev => !prev);
  };

  // Simulation fallback: manual clock for progress
  useEffect(() => {
    if (isPlaying && (audioError || !audioRef.current)) {
      simulationTimerRef.current = window.setInterval(() => {
        setCurrentTime(prev => (prev >= duration ? 0 : prev + 0.1));
      }, 100);
    } else {
      if (simulationTimerRef.current) clearInterval(simulationTimerRef.current);
    }
    return () => {
      if (simulationTimerRef.current) clearInterval(simulationTimerRef.current);
    };
  }, [isPlaying, audioError, duration]);

  useEffect(() => {
    const audio = new Audio();
    // Safety timeout: enable the start button after 3s regardless of audio state
    const readyTimeout = setTimeout(() => setIsReady(true), 3000);
    
    const handleTimeUpdate = () => {
      if (!audioError) setCurrentTime(audio.currentTime);
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration || 180);
      setIsReady(true);
      clearTimeout(readyTimeout);
      setAudioError(null);
    };

    const handleError = () => {
      console.warn("Audio loading failed. Proceeding in Simulation Mode.");
      setAudioError("Simulation Mode Active");
      setIsReady(true);
      clearTimeout(readyTimeout);
    };

    try {
      audio.crossOrigin = "anonymous"; 
      audio.src = GLOBAL_AUDIO_URL;
      audio.preload = 'auto';
      audio.loop = true;
      audioRef.current = audio;

      audio.addEventListener('timeupdate', handleTimeUpdate);
      audio.addEventListener('loadedmetadata', handleLoadedMetadata);
      audio.addEventListener('error', handleError);

      return () => {
        audio.removeEventListener('timeupdate', handleTimeUpdate);
        audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
        audio.removeEventListener('error', handleError);
        audio.pause();
        audio.src = "";
        clearTimeout(readyTimeout);
      };
    } catch (err) {
      setIsReady(true);
      setAudioError("Simulation Mode");
    }
  }, []);

  useEffect(() => {
    if (!audioRef.current || audioError) return;
    if (isPlaying) {
      audioRef.current.play().catch(() => {
        setAudioError("Simulation Mode");
      });
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, audioError]);

  return (
    <div 
      className="relative w-full h-[100dvh] text-white overflow-hidden flex flex-col"
      style={{ backgroundColor: SPOTIFY_BLACK }}
    >
      <BackgroundGradient coverUrl={currentTrack.coverUrl} />
      
      <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden opacity-30">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0], x: [-20, 20, -20], y: [-20, 20, -20] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/2 -left-1/2 w-full h-full bg-blue-500 rounded-full blur-[150px]"
        />
        <motion.div 
          animate={{ scale: [1.2, 1, 1.2], rotate: [90, 0, 90], x: [20, -20, 20], y: [20, -20, 20] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-[#1DB954] rounded-full blur-[150px]"
        />
      </div>

      <AnimatePresence mode="wait">
        {appState === AppState.LANDING && (
          <LandingOverlay key="landing" onStart={handleStart} />
        )}

        {appState === AppState.PLAYER && (
          <MusicPlayer
            key="player"
            track={currentTrack}
            currentIndex={currentIndex}
            totalTracks={WEDDING_PLAYLIST.length}
            isPlaying={isPlaying}
            currentTime={currentTime}
            duration={duration}
            onTogglePlay={togglePlay}
            onNext={handleNext}
            onPrevious={handlePrevious}
            onFinish={() => setAppState(AppState.RSVP)}
            analyser={analyserRef.current}
            audioError={audioError}
          />
        )}

        {appState === AppState.RSVP && (
          <RsvpScreen 
            key="rsvp" 
            onRestart={() => {
              setCurrentIndex(0);
              setAppState(AppState.LANDING);
              setIsPlaying(false);
              setCurrentTime(0);
              if (audioRef.current) audioRef.current.currentTime = 0;
            }} 
          />
        )}
      </AnimatePresence>

      {!isReady && appState === AppState.LANDING && (
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-50">
           <div className="flex items-center gap-2 px-4 py-2 bg-black/50 backdrop-blur rounded-full border border-white/10">
              <div className="w-2 h-2 bg-[#1DB954] rounded-full animate-ping" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/60">Mixing the Playlist...</span>
           </div>
        </div>
      )}
    </div>
  );
};

export default App;
