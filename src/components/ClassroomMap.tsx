import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { characters } from '../data';
import { cn } from '../lib/utils';
import { Heart } from 'lucide-react';

export default function ClassroomMap() {
  const grid = Array.from({ length: 6 }, () =>
    Array.from({ length: 3 }, () => ({ left: null as any, right: null as any }))
  );
  
  grid[2][0].left = characters.find(c => c.id === 'natsu');
  grid[2][0].right = characters.find(c => c.id === 'itsuki');
  
  grid[4][0].left = characters.find(c => c.id === 'yuu');
  grid[4][2].left = characters.find(c => c.id === 'rei');
  
  grid[5][0].left = characters.find(c => c.id === 'tooru');
  grid[5][2].left = characters.find(c => c.id === 'honoka');

  const containerRef = useRef<HTMLDivElement>(null);
  const deskRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const [connections, setConnections] = useState<any[]>([]);

  const updateConnections = () => {
    if (!containerRef.current) return;
    const containerRect = containerRef.current.getBoundingClientRect();
    
    const newConnections: any[] = [];
    
    characters.forEach(char => {
      const sourceRef = deskRefs.current[char.id];
      if (!sourceRef) return;
      const sourceRect = sourceRef.getBoundingClientRect();
      const startX = sourceRect.left + sourceRect.width / 2 - containerRect.left;
      const startY = sourceRect.top + sourceRect.height / 2 - containerRect.top;
      
      char.relationships.forEach(rel => {
        if (rel.type !== 'love') return;

        const targetRef = deskRefs.current[rel.targetId];
        if (!targetRef) return;
        const targetRect = targetRef.getBoundingClientRect();
        const endX = targetRect.left + targetRect.width / 2 - containerRect.left;
        const endY = targetRect.top + targetRect.height / 2 - containerRect.top;
        
        const dx = endX - startX;
        const dy = endY - startY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance === 0) return;
        
        const offset = Math.min(30, distance * 0.3);
        const ratio = offset / distance;
        
        const adjustedStartX = startX + dx * ratio;
        const adjustedStartY = startY + dy * ratio;
        const adjustedEndX = endX - dx * ratio;
        const adjustedEndY = endY - dy * ratio;

        // Curve offset
        const curveAmount = 0.3;
        const cx = startX + dx / 2 - dy * curveAmount;
        const cy = startY + dy / 2 + dx * curveAmount;

        newConnections.push({
          id: `${char.id}-${rel.targetId}`,
          startX: adjustedStartX, 
          startY: adjustedStartY, 
          endX: adjustedEndX, 
          endY: adjustedEndY,
          cx, cy
        });
      });
    });
    setConnections(newConnections);
  };

  useEffect(() => {
    updateConnections();
    window.addEventListener('resize', updateConnections);
    const timer = setTimeout(updateConnections, 500); // Wait for animations
    return () => {
      window.removeEventListener('resize', updateConnections);
      clearTimeout(timer);
    };
  }, []);

  return (
    <section className="py-24 px-4 bg-white border-t border-slate-200 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="inline-block border-b-4 border-emerald-400 pb-2"
            >
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-slate-800 tracking-tight">
                3학년 2반 자리표 & 인물 관계도
              </h2>
            </motion.div>
            <p className="mt-4 text-slate-600 font-serif italic">누가 누구를 향하고 있을까?</p>
        </div>

        <div className="relative bg-slate-50 p-8 md:p-12 rounded-sm border-2 border-slate-300 shadow-inner max-w-5xl mx-auto" ref={containerRef}>
          
          {/* SVG Overlay for Arrows - z-0 so it goes under desks */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" style={{ overflow: 'visible' }}>
            <defs>
              <marker id="arrow-heart" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="10" markerHeight="10" orient="auto-start-reverse">
                <path d="M 2 6 C 2 6 0 4.8 0 2.4 C 0 -0.6 4.2 -0.6 7.2 2.4 L 10.8 6 L 7.2 9.6 C 4.2 12.6 0 12.6 0 9.6 C 0 7.2 2 6 2 6 Z" fill="#fb7185" />
              </marker>
            </defs>
            
            {connections.map((conn, i) => (
              <g key={conn.id}>
                <motion.path
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1.5, delay: i * 0.2 }}
                  d={`M ${conn.startX} ${conn.startY} Q ${conn.cx} ${conn.cy} ${conn.endX} ${conn.endY}`}
                  fill="none"
                  stroke="#fb7185"
                  strokeWidth={3}
                  markerEnd="url(#arrow-heart)"
                  className="drop-shadow-sm"
                />
                <motion.g 
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 1 + i * 0.2 }}
                  transform={`translate(${conn.cx - 12}, ${conn.cy - 12})`}
                >
                  <circle cx="12" cy="12" r="14" fill="white" className="drop-shadow-sm" />
                  <Heart x="4" y="5" width="16" height="16" className="text-rose-400 fill-rose-400 animate-pulse" />
                </motion.g>
              </g>
            ))}
          </svg>

          {/* Chalkboard */}
          <div className="w-2/3 h-12 bg-emerald-800 mx-auto mb-16 border-4 border-amber-800 rounded-sm shadow-md flex items-center justify-center relative z-10">
             <span className="text-emerald-100/50 font-serif tracking-widest text-sm">칠판 (앞)</span>
             <div className="absolute bottom-1 right-4 w-8 h-2 bg-white/80 rounded-sm shadow-sm" />
          </div>

          {/* Windows Indicator */}
          <div className="absolute left-0 top-0 bottom-0 w-8 border-r-2 border-dashed border-blue-200 flex flex-col items-center justify-center bg-blue-50/50 z-10">
            <span className="writing-vertical-rl text-blue-400 font-serif tracking-widest text-sm" style={{ writingMode: 'vertical-rl' }}>창가</span>
          </div>

          {/* Hallway Indicator */}
          <div className="absolute right-0 top-0 bottom-0 w-8 border-l-2 border-dashed border-amber-200 flex flex-col items-center justify-center bg-amber-50/50 z-10">
            <span className="writing-vertical-rl text-amber-600/50 font-serif tracking-widest text-sm" style={{ writingMode: 'vertical-rl' }}>복도</span>
          </div>

          {/* Desks Grid - z-10 so they sit above the arrows */}
          <div className="grid grid-cols-3 gap-x-8 md:gap-x-12 gap-y-12 pl-12 pr-12 relative z-10">
            {grid.map((row, rowIndex) => (
              row.map((deskPair, colIndex) => (
                <div key={`${rowIndex}-${colIndex}`} className="flex gap-2">
                  {/* Left Desk */}
                  <div 
                    ref={el => { if (deskPair.left) deskRefs.current[deskPair.left.id] = el; }}
                    className={cn(
                      "w-1/2 aspect-[4/3] border-2 rounded-sm flex flex-col items-center justify-center p-2 relative shadow-sm transition-all duration-300",
                      deskPair.left 
                        ? "bg-white border-slate-300 hover:border-pink-400 hover:shadow-md" 
                        : "bg-slate-100/50 border-slate-200 border-dashed"
                    )}
                  >
                    <div className="absolute top-2 left-2 right-2 h-[1px] bg-slate-200" />
                    {deskPair.left ? (
                      <span className="font-serif font-bold text-slate-800 text-lg">{deskPair.left.name}</span>
                    ) : (
                      <span className="text-slate-300 text-xs font-serif italic">빈 자리</span>
                    )}
                  </div>
                  
                  {/* Right Desk */}
                  <div 
                    ref={el => { if (deskPair.right) deskRefs.current[deskPair.right.id] = el; }}
                    className={cn(
                      "w-1/2 aspect-[4/3] border-2 rounded-sm flex flex-col items-center justify-center p-2 relative shadow-sm transition-all duration-300",
                      deskPair.right 
                        ? "bg-white border-slate-300 hover:border-pink-400 hover:shadow-md" 
                        : "bg-slate-100/50 border-slate-200 border-dashed"
                    )}
                  >
                    <div className="absolute top-2 left-2 right-2 h-[1px] bg-slate-200" />
                    {deskPair.right ? (
                      <span className="font-serif font-bold text-slate-800 text-lg">{deskPair.right.name}</span>
                    ) : (
                      <span className="text-slate-300 text-xs font-serif italic">빈 자리</span>
                    )}
                  </div>
                </div>
              ))
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
