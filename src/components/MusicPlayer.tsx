import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Disc, Music, Volume2, VolumeX } from 'lucide-react';

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showHint, setShowHint] = useState(true);
  const audioRef = useRef<HTMLAudioElement>(null);

  // 1995년 감성의 아련한 피아노 곡 (Pixabay Free Music: "Sentimental" by Lesfm)
  // Alternative: https://cdn.pixabay.com/audio/2022/09/02/audio_72502a492a.mp3
  const MUSIC_URL = "https://cdn.pixabay.com/audio/2022/09/02/audio_72502a492a.mp3";

  useEffect(() => {
    // Hide hint after 5 seconds
    const timer = setTimeout(() => setShowHint(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.error("Playback failed:", e));
      setShowHint(false);
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <div className="fixed bottom-6 left-6 z-50 flex items-center gap-4">
      <audio ref={audioRef} src={MUSIC_URL} loop />
      
      <div className="relative group">
        {/* CD Player UI */}
        <motion.button
          onClick={togglePlay}
          className={`relative w-12 h-12 rounded-full flex items-center justify-center shadow-lg border-2 transition-all duration-300 ${
            isPlaying 
              ? 'bg-slate-900 border-slate-700 shadow-pink-500/20' 
              : 'bg-white border-slate-200 hover:scale-105'
          }`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {/* Spinning CD Effect */}
          <motion.div
            animate={{ rotate: isPlaying ? 360 : 0 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear", repeatType: "loop" }}
            className={`absolute inset-1 rounded-full border-2 border-dashed ${isPlaying ? 'border-slate-600' : 'border-slate-300'}`}
          />
          
          {/* Center Icon */}
          <div className="relative z-10">
            {isPlaying ? (
              <Music size={18} className="text-pink-400" />
            ) : (
              <Disc size={20} className="text-slate-400" />
            )}
          </div>
        </motion.button>

        {/* Mute Button (Visible on hover or when playing) */}
        <AnimatePresence>
          {isPlaying && (
            <motion.button
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              onClick={toggleMute}
              className="absolute -right-8 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-white/80 backdrop-blur-sm shadow-sm text-slate-600 hover:text-pink-500"
            >
              {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
            </motion.button>
          )}
        </AnimatePresence>

        {/* Hint Tooltip */}
        <AnimatePresence>
          {showHint && !isPlaying && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute left-14 top-1/2 -translate-y-1/2 whitespace-nowrap"
            >
              <div className="bg-slate-800 text-white text-xs px-3 py-1.5 rounded-full shadow-lg flex items-center gap-2">
                <span>Play BGM</span>
                <div className="w-0 h-0 border-t-[4px] border-t-transparent border-r-[6px] border-r-slate-800 border-b-[4px] border-b-transparent absolute -left-1.5 top-1/2 -translate-y-1/2" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Now Playing Text */}
      <AnimatePresence>
        {isPlaying && (
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 'auto' }}
            exit={{ opacity: 0, width: 0 }}
            className="overflow-hidden whitespace-nowrap"
          >
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">Now Playing</span>
              <span className="text-xs text-slate-700 font-serif italic">Memory of 1995</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
