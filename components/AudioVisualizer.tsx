
import React, { useEffect, useRef } from 'react';
import { SPOTIFY_GREEN } from '../constants';

interface AudioVisualizerProps {
  analyser: AnalyserNode | null;
  isPlaying: boolean;
  isSimulated?: boolean;
}

const AudioVisualizer: React.FC<AudioVisualizerProps> = ({ analyser, isPlaying, isSimulated }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let offset = 0;

    const draw = () => {
      animationRef.current = requestAnimationFrame(draw);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const count = 30;
      const spacing = canvas.width / count;
      
      if (analyser && !isSimulated) {
        // Real visualizer logic
        const bufferLength = analyser.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);
        analyser.getByteFrequencyData(dataArray);
        
        for (let i = 0; i < count; i++) {
          const dataIdx = Math.floor((i / count) * bufferLength);
          const barHeight = (dataArray[dataIdx] / 255) * canvas.height;
          ctx.fillStyle = isPlaying ? SPOTIFY_GREEN : 'rgba(255, 255, 255, 0.2)';
          ctx.fillRect(i * spacing, canvas.height - barHeight, spacing - 2, barHeight);
        }
      } else {
        // Simulated wave logic
        offset += isPlaying ? 0.05 : 0.01;
        for (let i = 0; i < count; i++) {
          const wave = Math.sin(offset + i * 0.2) * 0.5 + 0.5;
          const barHeight = isPlaying ? (wave * (canvas.height * 0.8)) : 2;
          ctx.fillStyle = isPlaying ? SPOTIFY_GREEN : 'rgba(255, 255, 255, 0.1)';
          ctx.fillRect(i * spacing, canvas.height / 2 - barHeight / 2, spacing - 2, barHeight);
        }
      }
    };

    draw();
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [analyser, isPlaying, isSimulated]);

  return (
    <canvas 
      ref={canvasRef} 
      className="w-full h-8 opacity-40" 
      width={300} 
      height={32} 
    />
  );
};

export default AudioVisualizer;
