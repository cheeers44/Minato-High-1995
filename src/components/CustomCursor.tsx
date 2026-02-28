import { useEffect, useState, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  // Smoother spring for the main cursor
  const springConfig = { damping: 20, stiffness: 400, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  
  // Trail state
  const [trail, setTrail] = useState<{x: number, y: number, id: number, size: number}[]>([]);
  const requestRef = useRef<number>();

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      
      // Add "Salt" particles to trail
      if (Math.random() > 0.7) { // Randomize emission
          const id = Date.now() + Math.random();
          setTrail(prev => [
            ...prev.slice(-20), // Keep last 20
            { 
                x: e.clientX + (Math.random() - 0.5) * 10, 
                y: e.clientY + (Math.random() - 0.5) * 10, 
                id,
                size: Math.random() * 4 + 2 // Random size 2-6px
            }
          ]);
          
          // Cleanup old particles
          setTimeout(() => {
              setTrail(prev => prev.filter(p => p.id !== id));
          }, 800);
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('a, button, input, textarea, .cursor-hover')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [cursorX, cursorY]);

  return (
    <>
      {/* Salt Trail Particles */}
      {trail.map((point) => (
        <div
            key={point.id}
            className="fixed pointer-events-none z-[9998] bg-white animate-fade-out"
            style={{ 
                left: point.x, 
                top: point.y,
                width: point.size,
                height: point.size,
                borderRadius: '1px', // Slightly rounded square (salt crystal)
                transform: 'translate(-50%, -50%) rotate(45deg)', // Diamond shape
                boxShadow: '0 0 4px rgba(255, 255, 255, 0.8)',
                opacity: 0.8,
                animation: 'fadeOut 0.8s forwards'
            }}
        />
      ))}

      {/* Main Cursor - Salt Crystal Shape */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] flex items-center justify-center"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: '-50%',
          translateY: '-50%',
        }}
      >
        <motion.div 
            animate={{ 
                scale: isClicking ? 0.8 : isHovering ? 1.5 : 1,
                rotate: isHovering ? 45 : 0
            }}
            transition={{ duration: 0.2 }}
            className="relative"
        >
            {/* Outer Ring */}
            <div className="w-8 h-8 border-2 border-pink-500 rotate-45 bg-white/10 backdrop-blur-[1px] shadow-[0_0_15px_rgba(236,72,153,0.6)]" />
            
            {/* Inner Dot */}
            <div className="absolute inset-0 m-auto w-2 h-2 bg-pink-500 rotate-45 shadow-sm" />
        </motion.div>
      </motion.div>
      
      <style>{`
        @keyframes fadeOut {
            0% { opacity: 0.8; transform: translate(-50%, -50%) rotate(45deg) scale(1); }
            100% { opacity: 0; transform: translate(-50%, -50%) rotate(90deg) scale(0); }
        }
      `}</style>
    </>
  );
}
