import { motion } from 'framer-motion';
import { useState } from 'react';
import { Play } from 'lucide-react';

interface LandingScreenProps {
  onEnter: () => void;
}

export default function LandingScreen({ onEnter }: LandingScreenProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-black flex items-center justify-center overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1, ease: "easeInOut" } }}
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://i.postimg.cc/7LknhDrQ/jemog-eul-iblyeoghaejuseyo-001-(6).png" 
          alt="Title Screen" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20" /> {/* Subtle overlay for text readability if needed */}
      </div>

      {/* Interaction Element */}
      <motion.button
        onClick={onEnter}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative z-10 group cursor-pointer"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        <div className="flex flex-col items-center gap-4">
          {/* Custom Play Button / Interaction Icon */}
          <div className="relative w-20 h-20 flex items-center justify-center">
            <motion.div 
              className="absolute inset-0 border border-white/30 rounded-full"
              animate={{ scale: isHovered ? 1.2 : 1, opacity: isHovered ? 0.5 : 0.2 }}
              transition={{ duration: 0.5 }}
            />
            <motion.div 
              className="absolute inset-0 border border-white/50 rounded-full"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            />
            <Play className="w-8 h-8 text-white fill-white/80 ml-1" />
          </div>
          
          <span className="text-white/80 font-serif tracking-[0.2em] text-sm uppercase group-hover:text-white transition-colors">
            Click to Start
          </span>
        </div>
      </motion.button>
    </motion.div>
  );
}
