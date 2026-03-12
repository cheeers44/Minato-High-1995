import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { characters, Character } from '../data';
import { cn } from '../lib/utils';
import { X, Heart, Users, Zap, Sparkles } from 'lucide-react';

export default function CharacterGallery() {
  const [selectedChar, setSelectedChar] = useState<Character | null>(null);

  return (
    <section className="py-24 px-4 bg-slate-50 min-h-screen relative overflow-hidden">
      {/* Decorative Background Elements - Removed for plain look */}
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="inline-block border-b-4 border-pink-400 pb-2"
            >
              <h2 className="text-4xl md:text-6xl font-serif font-bold text-slate-800 tracking-tight">
                등장인물
              </h2>
            </motion.div>
            <p className="mt-4 text-slate-600 font-serif italic">1995년의 우리들</p>
        </div>

        {/* Character Grid - Polaroid Style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
          {characters.map((char, index) => (
            <CharacterCard 
              key={char.id} 
              character={char} 
              index={index} 
              onClick={() => setSelectedChar(char)} 
            />
          ))}
        </div>
      </div>

      {/* Modal Overlay */}
      <AnimatePresence>
        {selectedChar && (
          <CharacterModal 
            character={selectedChar} 
            onClose={() => setSelectedChar(null)} 
          />
        )}
      </AnimatePresence>
    </section>
  );
}

import React from 'react';

interface CharacterCardProps {
  character: Character;
  index: number;
  onClick: () => void;
}

const CharacterCard: React.FC<CharacterCardProps> = ({ character, index, onClick }) => {
  // Random rotation for "messy desk" feel
  const rotation = Math.random() * 4 - 2; 

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotate: rotation }}
      whileInView={{ opacity: 1, y: 0, rotate: rotation }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ scale: 1.05, rotate: 0, zIndex: 10, transition: { duration: 0.2 } }}
      onClick={onClick}
      className="group cursor-pointer relative bg-white p-4 pb-12 shadow-md hover:shadow-2xl transition-all duration-300 transform cursor-hover"
    >
      {/* Tape effect */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-8 bg-yellow-100/80 rotate-[-2deg] shadow-sm z-20 backdrop-blur-[1px]" />

      {/* Image Area Placeholder */}
      <div className={cn("w-full aspect-[4/5] mb-4 relative overflow-hidden bg-slate-100 border border-slate-200", character.color)}>
        <div className="absolute inset-0 opacity-20 mix-blend-multiply bg-[url('https://www.transparenttextures.com/patterns/noise-lines.png')]" />
        
        {character.image ? (
            <img src={character.image} alt={character.name} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
        ) : (
            <div className="absolute inset-0 flex items-center justify-center">
                <character.icon className="w-16 h-16 text-slate-800/20" />
            </div>
        )}
        
        <div className="absolute bottom-2 right-2 font-mono text-xs text-slate-500 opacity-50 bg-white/80 px-1">NO.0{index+1}</div>
      </div>

      <div className="text-center">
        <h3 className="text-2xl font-serif font-bold text-slate-800 mb-1 group-hover:text-pink-600 transition-colors">
            {character.name}
        </h3>
        <p className="text-sm font-serif text-slate-500 italic mb-2">{character.kanji}</p>
        
        {character.clubRole && (
          <span className="inline-block bg-slate-800 text-white text-xs font-bold px-2 py-1 rounded-sm tracking-wider">
            {character.clubRole}
          </span>
        )}
      </div>

      {/* Handwritten Note */}
      <div className="absolute bottom-4 right-4 transform rotate-[-5deg]">
        <span className="font-serif text-xs text-slate-400 border border-slate-300 px-2 py-1 rounded-full">
            Class {character.class}
        </span>
      </div>
    </motion.div>
  );
}

function CharacterModal({ character, onClose }: { character: Character, onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-[#fdfbf7] w-full max-w-5xl max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col md:flex-row overflow-hidden border-8 border-white rounded-sm relative"
      >
        {/* Paper Texture */}
        <div className="absolute inset-0 pointer-events-none opacity-50 bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')]" />

        {/* Left: Visual & Quick Stats - Retro Notebook Style */}
        <div className={cn("w-full md:w-2/5 p-0 text-slate-800 bg-slate-100/50 flex flex-col justify-between relative border-r-2 border-dashed border-slate-300", character.color)}>
          
          {/* Character Image Full Cover */}
          <div className="absolute inset-0 z-0">
             {character.image && (
                 <img src={character.image} alt={character.name} className="w-full h-full object-cover opacity-30 mix-blend-multiply grayscale" />
             )}
             <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-100/90" />
          </div>

          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-white hover:bg-slate-100 rounded-full transition-colors md:hidden z-20 shadow-sm"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="relative z-10 p-8">
            <div className="border-b-2 border-slate-800 pb-4 mb-6">
                <motion.h2 
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className="text-4xl font-serif font-black tracking-tight mb-1"
                >
                    {character.name}
                </motion.h2>
                <p className="text-slate-500 font-serif text-xl mb-3">{character.kanji}</p>
                {character.clubRole && (
                  <span className="inline-block bg-slate-800 text-white text-xs font-bold px-2 py-1 rounded-sm tracking-wider">
                    {character.clubRole}
                  </span>
                )}
            </div>
            
            <div className="space-y-4 font-serif">
                <div className="bg-white p-4 shadow-sm rotate-1 border border-slate-200">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                            <span className="block text-slate-400 text-xs uppercase tracking-wider">Age</span>
                            <span className="text-lg font-bold">{character.age}</span>
                        </div>
                        <div>
                            <span className="block text-slate-400 text-xs uppercase tracking-wider">Height</span>
                            <span className="text-lg font-bold">{character.height}</span>
                        </div>
                        <div className="col-span-2">
                            <span className="block text-slate-400 text-xs uppercase tracking-wider">MBTI</span>
                            <span className="text-lg font-bold">{character.mbti}</span>
                        </div>
                    </div>
                </div>
            </div>
          </div>

          <div className="mt-12 relative z-10">
            <div className="text-6xl absolute -top-6 -left-2 opacity-10 font-serif text-slate-900">"</div>
            <p className="font-serif italic text-xl text-slate-700 leading-relaxed pl-6 relative border-l-4 border-pink-300 py-2">
              {character.quote}
            </p>
          </div>
        </div>

        {/* Right: Detailed Info */}
        <div className="w-full md:w-3/5 p-8 md:p-12 bg-transparent relative">
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 p-2 hover:bg-slate-100 rounded-full transition-colors hidden md:block cursor-hover"
          >
            <X className="w-8 h-8 text-slate-400" />
          </button>

          <div className="space-y-10 font-serif">
            {/* Seat & Personality */}
            <div className="grid grid-cols-1 gap-8">
              <div className="relative">
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 bg-slate-900 rounded-full" /> 자리
                </h4>
                <p className="text-slate-700 leading-relaxed text-lg">{character.seat}</p>
              </div>
              <div className="relative">
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 bg-slate-900 rounded-full" /> 성격
                </h4>
                <p className="text-slate-700 leading-relaxed text-lg">{character.personality}</p>
              </div>
            </div>

            {/* Likes / Dislikes */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white p-6 shadow-sm border border-slate-100 rotate-[-1deg]">
                <h4 className="text-xs font-black text-emerald-700 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Heart className="w-4 h-4 fill-emerald-100 text-emerald-600" /> 좋아함
                </h4>
                <ul className="space-y-2">
                  {character.likes.map(l => <li key={l} className="text-sm font-medium text-slate-700 flex items-start gap-2">
                    <span className="text-emerald-400 mt-1">●</span> {l}
                  </li>)}
                </ul>
              </div>
              <div className="bg-white p-6 shadow-sm border border-slate-100 rotate-[1deg]">
                <h4 className="text-xs font-black text-rose-700 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Zap className="w-4 h-4 fill-rose-100 text-rose-600" /> 싫어함
                </h4>
                <ul className="space-y-2">
                  {character.dislikes.map(d => <li key={d} className="text-sm font-medium text-slate-700 flex items-start gap-2">
                    <span className="text-rose-400 mt-1">●</span> {d}
                  </li>)}
                </ul>
              </div>
            </div>

            {/* Relationships */}
            <div>
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-6 border-b border-slate-200 pb-2 inline-block">
                관계
              </h4>
              <div className="grid grid-cols-1 gap-3">
                {character.relationships.map((rel, i) => {
                  const target = characters.find(c => c.id === rel.targetId);
                  return (
                    <div key={i} className="flex items-center gap-4 p-4 border-b border-dashed border-slate-300 hover:bg-slate-50 transition-colors">
                      <div className={cn(
                        "w-3 h-3 rounded-full shrink-0",
                        rel.type === 'love' ? 'bg-rose-400' : 
                        rel.type === 'complex' ? 'bg-purple-400' : 'bg-blue-400'
                      )} />
                      <div className="flex-1">
                        <div className="flex items-baseline gap-2">
                            <span className="font-bold text-slate-900">{target?.name}</span>
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{rel.type}</span>
                        </div>
                        <p className="text-sm text-slate-600 mt-1">{rel.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
