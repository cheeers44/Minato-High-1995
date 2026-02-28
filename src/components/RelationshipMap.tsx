import { motion } from 'framer-motion';
import { characters } from '../data';
import { ArrowRight, Heart, X, HelpCircle } from 'lucide-react';
import { cn } from '../lib/utils';

export default function RelationshipMap() {
  // Filter for key relationships to display
  const keyRelationships = characters.filter(c => c.relationships.some(r => ['love', 'complex'].includes(r.type)));

  return (
    <section className="py-32 px-4 bg-[#f0f0eb] relative overflow-hidden">
      {/* Background Texture - Crumpled Paper */}
      <div className="absolute inset-0 opacity-30 mix-blend-multiply pointer-events-none" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.6' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.4'/%3E%3C/svg%3E")` }} 
      />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-mincho font-bold text-slate-800 mb-4 tracking-wider"
          >
            인물 관계도
          </motion.h2>
          <p className="text-slate-500 font-k-hand text-2xl rotate-[-2deg]">
            누가 누구를 보고 있을까?
          </p>
        </div>

        {/* Notebook Page Container */}
        <div className="bg-[#fffdf5] p-8 md:p-16 rounded-sm shadow-lg border border-slate-200 relative rotate-1 mx-auto max-w-4xl">
          {/* Notebook Lines */}
          <div className="absolute inset-0 pointer-events-none opacity-10" 
               style={{ backgroundImage: 'linear-gradient(#94a3b8 1px, transparent 1px)', backgroundSize: '100% 2rem' }} 
          />
          
          {/* Tape Effect */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-40 h-10 bg-white/40 backdrop-blur-sm border-l border-r border-white/60 rotate-[-1deg] shadow-sm" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
            {keyRelationships.map((char, i) => (
              <motion.div 
                key={char.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.15 }}
                className="relative group"
              >
                {/* Character "Sticker" */}
                <div className="flex items-center gap-4 mb-4">
                  <div className={cn("w-12 h-12 rounded-full flex items-center justify-center text-white shadow-md font-bold font-serif text-lg overflow-hidden border-2 border-white", char.color)}>
                    {char.image ? (
                        <img src={char.image} alt={char.name} className="w-full h-full object-cover" />
                    ) : (
                        char.name[0]
                    )}
                  </div>
                  <div>
                    <h3 className="text-xl font-mincho font-bold text-slate-800 border-b-2 border-slate-800/10 pb-1 inline-block">
                      {char.name}
                    </h3>
                  </div>
                </div>

                {/* Arrows / Connections */}
                <div className="pl-6 border-l-2 border-dashed border-slate-300 ml-6 space-y-6">
                  {char.relationships.filter(r => ['love', 'complex'].includes(r.type)).map((rel, j) => {
                    const target = characters.find(c => c.id === rel.targetId);
                    return (
                      <div key={j} className="relative">
                        <div className="flex items-center gap-2 mb-1">
                          {rel.type === 'love' && <Heart className="w-4 h-4 text-rose-400 fill-rose-400 animate-pulse" />}
                          {rel.type === 'complex' && <HelpCircle className="w-4 h-4 text-purple-400" />}
                          <ArrowRight className="w-4 h-4 text-slate-400" />
                          <span className="font-mincho font-bold text-slate-700">{target?.name}</span>
                        </div>
                        <p className="text-lg font-k-hand text-slate-500 ml-6 -rotate-1">
                          "{rel.description}"
                        </p>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Doodle / Note at bottom - Removed as requested */}
          
        </div>
      </div>
    </section>
  );
}
