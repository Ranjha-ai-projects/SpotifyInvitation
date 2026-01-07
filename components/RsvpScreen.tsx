
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MapPin, Share2, CheckCircle2, RotateCcw, Loader2 } from 'lucide-react';
import { SPOTIFY_GREEN, SPOTIFY_BLACK } from '../constants';
import { GoogleGenAI } from '@google/genai';

interface RsvpScreenProps {
  onRestart: () => void;
}

const RsvpScreen: React.FC<RsvpScreenProps> = ({ onRestart }) => {
  const [formData, setFormData] = useState({
    name: '',
    attending: 'yes',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [coupleResponse, setCoupleResponse] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Guest Name: ${formData.name}\nAttending: ${formData.attending}\nMessage: ${formData.message}`,
        config: {
          systemInstruction: "You are an automated RSVP assistant for Ranveer and Alia's wedding. Generate a very short (max 2 sentences), warm, and personalized thank you note from the couple to the guest based on their message. If they are attending, express excitement. If not, express that they will be missed but thanked for the wishes. Keep the tone loving and high-energy like a Spotify playlist description.",
        }
      });

      setCoupleResponse(response.text || "We've received your message! Can't wait to see you.");
      setSubmitted(true);
    } catch (error) {
      console.error("RSVP Submission Error:", error);
      // Fallback if API fails
      setCoupleResponse("Your message has been saved to our library. We can't wait to celebrate with you!");
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative z-10 w-full h-full flex flex-col p-6 max-w-lg mx-auto overflow-hidden"
    >
      <div className="flex items-center gap-4 mb-6 shrink-0">
        <div 
          className="w-24 h-24 md:w-32 md:h-32 rounded shadow-2xl flex items-center justify-center shrink-0 overflow-hidden"
          style={{ background: `linear-gradient(135deg, #1DB954, #191414)` }}
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Heart fill="white" size={40} className="text-white" />
          </motion.div>
        </div>
        <div className="flex flex-col min-w-0">
          <span className="text-[10px] font-bold uppercase tracking-widest text-white/60">Playlist Complete</span>
          <h2 className="text-2xl md:text-3xl font-black mb-1 truncate">You're our #1 Fan!</h2>
          <div className="flex items-center gap-2 text-[10px] font-bold text-white/60">
            <span className="text-white">Ranveer & Alia</span> • 2026
          </div>
        </div>
      </div>

      <div className="flex gap-4 mb-6 items-center shrink-0">
        <button 
          className="w-12 h-12 rounded-full flex items-center justify-center transition-transform active:scale-90"
          style={{ backgroundColor: SPOTIFY_GREEN }}
        >
          <CheckCircle2 size={24} fill="black" className="text-black" />
        </button>
        <button className="text-white/60 hover:text-white"><Share2 size={20} /></button>
        <button className="text-white/60 hover:text-white" onClick={onRestart}><RotateCcw size={20} /></button>
      </div>

      <div className="flex-1 min-h-0 overflow-hidden relative">
        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div 
              key="success"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white/10 rounded-2xl p-6 text-center border border-[#1DB954]/30 h-full flex flex-col justify-center items-center"
            >
              <div className="w-16 h-16 rounded-full bg-[#1DB954]/20 flex items-center justify-center mb-6">
                <CheckCircle2 size={32} style={{ color: SPOTIFY_GREEN }} />
              </div>
              <h3 className="text-2xl font-black mb-3">Invite Confirmed!</h3>
              
              <div className="bg-black/40 rounded-xl p-4 mb-8 border border-white/5 italic">
                <p className="text-sm text-white/90 font-bold leading-relaxed">
                  "{coupleResponse}"
                </p>
                <p className="text-[10px] uppercase font-black tracking-widest text-[#1DB954] mt-3">— Ranveer & Alia</p>
              </div>

              <button 
                onClick={() => window.open('https://www.google.com/maps/place/City+Palace/@24.6084198,73.6224703,12z/data=!4m6!3m5!1s0x3967e5640659a7d5:0x9257af76faeaab0e!8m2!3d24.5764421!4d73.6835109!16s%2Fm%2F047lp5x?entry=ttu&g_ep=EgoyMDI1MTIwOS4wIKXMDSoASAFQAw%3D%3D', '_blank')}
                className="w-full flex items-center justify-center gap-3 py-4 rounded-full text-sm font-black uppercase tracking-widest bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
              >
                <MapPin size={18} className="text-[#1DB954]" /> Get Directions
              </button>
            </motion.div>
          ) : (
            <motion.form 
              key="form"
              onSubmit={handleSubmit} 
              className="flex flex-col h-full gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <p className="text-white/60 font-bold text-[10px] mb-1 uppercase tracking-widest shrink-0">Will you be listening live?</p>
              
              <div className="flex-1 flex flex-col gap-4 min-h-0">
                <div className="flex flex-col gap-1.5 shrink-0">
                  <label className="text-[10px] font-bold text-white/40 uppercase ml-1 tracking-widest">Guest Name</label>
                  <input 
                    required
                    disabled={isSubmitting}
                    type="text" 
                    placeholder="e.g. Arijit Singh"
                    className="w-full bg-white/5 border-2 border-transparent rounded-xl px-4 py-4 text-sm text-white placeholder:text-white/20 focus:border-[#1DB954] focus:ring-0 transition-all outline-none"
                    value={formData.name}
                    onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  />
                </div>

                <div className="flex flex-col gap-1.5 shrink-0">
                  <label className="text-[10px] font-bold text-white/40 uppercase ml-1 tracking-widest">Attending?</label>
                  <div className="relative">
                    <select 
                      disabled={isSubmitting}
                      className="w-full bg-white/5 border-2 border-transparent rounded-xl px-4 py-4 text-sm text-white focus:border-[#1DB954] focus:ring-0 transition-all appearance-none outline-none"
                      value={formData.attending}
                      onChange={e => setFormData(prev => ({ ...prev, attending: e.target.value }))}
                      style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
                    >
                      <option value="yes" style={{ backgroundColor: SPOTIFY_BLACK }}>Yes, I'll be there!</option>
                      <option value="no" style={{ backgroundColor: SPOTIFY_BLACK }}>Sadly, I can't make it.</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/40">
                      <MapPin size={16} />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5 flex-1 min-h-0">
                  <label className="text-[10px] font-bold text-white/40 uppercase ml-1 tracking-widest">Message for the Couple</label>
                  <textarea 
                    disabled={isSubmitting}
                    placeholder="Write a sweet album review for the couple..."
                    className="w-full flex-1 bg-white/5 border-2 border-transparent rounded-xl px-4 py-4 text-sm text-white placeholder:text-white/20 focus:border-[#1DB954] focus:ring-0 transition-all resize-none outline-none"
                    value={formData.message}
                    onChange={e => setFormData(prev => ({ ...prev, message: e.target.value }))}
                  />
                </div>
              </div>

              <div className="mt-auto shrink-0 pt-4">
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="group w-full py-5 rounded-full font-black text-black uppercase tracking-[0.2em] text-xs transition-all active:scale-95 shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 overflow-hidden relative"
                  style={{ backgroundColor: SPOTIFY_GREEN }}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="animate-spin" size={18} />
                      Saving to Library...
                    </>
                  ) : (
                    <>Confirm Invite</>
                  )}
                  <motion.div 
                    className="absolute inset-0 bg-white/20"
                    initial={{ x: '-100%' }}
                    animate={isSubmitting ? { x: '100%' } : { x: '-100%' }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  />
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-4 text-center shrink-0">
        <p className="text-[8px] font-bold text-white/20 tracking-[0.3em] uppercase">Designed by Ranveer & Alia Records © 2026</p>
      </div>
    </motion.div>
  );
};

export default RsvpScreen;
