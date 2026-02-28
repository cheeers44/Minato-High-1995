import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { worldInfo } from '../data';
import { X } from 'lucide-react';

export default function WorldSection() {
  const [showMemory, setShowMemory] = useState(false);

  return (
    <section className="py-24 px-6 bg-white relative overflow-hidden">
      {/* Background Texture - Removed for plain look */}
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="flex items-center gap-4">
                <div className="h-12 w-1 bg-pink-500/80" />
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 tracking-tight leading-relaxed">
                  그 시절, 우리가 머물던 곳
                </h2>
            </div>

            {/* Storytelling Text Box */}
            <div className="bg-slate-50 border border-slate-200 p-8 rounded-sm shadow-sm relative cursor-hover">
                
                <div className="space-y-8 text-slate-800 leading-loose text-lg font-serif">
                  <p>
                      {worldInfo.location}. 인구가 줄어드는 조용한 항구 마을. <br/>
                      <span className="text-slate-900 font-medium">고등학교는 미나토 고등학교 한 곳뿐이다.</span>
                  </p>
                  <p>
                      {worldInfo.era}. 스마트폰이 없던 시절. <br/>
                      <span className="text-slate-900 font-medium">우리는 접힌 쪽지와,</span> 집 전화, 그리고 교실 건너편에서 마주치는 눈빛으로 대화했다.
                  </p>
                  <div className="mt-8 pt-6 border-t border-dashed border-slate-400">
                      <p className="italic text-slate-600 font-serif text-xl">
                      "{worldInfo.atmosphere}"
                      </p>
                  </div>
                </div>
                
                {/* Decorative Stamp */}
                <div className="absolute -bottom-4 -right-4 w-24 h-24 border-4 border-red-800/30 rounded-full flex items-center justify-center transform -rotate-12 opacity-50 pointer-events-none">
                  <span className="text-red-800/50 font-black text-xs uppercase tracking-widest">Memories</span>
                </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95, rotate: 2 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative h-[500px] w-full group cursor-pointer flex items-center justify-center"
            onClick={() => setShowMemory(true)}
          >
            <img 
              src="https://i.postimg.cc/7YP8RCsJ/transparent-Photoroom-(7).png" 
              alt="1995년 여름" 
              className="w-full h-full object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
            />
          </motion.div>

        </div>
      </div>

      {/* Hidden Memory Modal */}
      <AnimatePresence>
        {showMemory && (
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowMemory(false)}
                className="fixed inset-0 z-[100] bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 cursor-pointer"
            >
                <motion.div
                    initial={{ scale: 0.9, y: 20, rotate: -2 }}
                    animate={{ scale: 1, y: 0, rotate: 0 }}
                    exit={{ scale: 0.9, y: 20, rotate: 2 }}
                    onClick={(e) => e.stopPropagation()}
                    className="bg-white p-4 pb-20 max-w-4xl w-full shadow-2xl relative"
                >
                    <div className="relative overflow-hidden aspect-video bg-blue-50">
                        <img 
                            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1920&auto=format&fit=crop" 
                            alt="Sparkling Sea Memory" 
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-blue-500/20 to-transparent mix-blend-overlay" />
                    </div>
                    
                    <div className="absolute bottom-6 right-8 text-right">
                        <p className="font-serif text-slate-800 text-2xl italic mb-2">"그날의 바다는 유난히 반짝였다."</p>
                        <p className="font-mono text-slate-400 text-sm">1995.08.14</p>
                    </div>

                    <button 
                        onClick={() => setShowMemory(false)}
                        className="absolute top-[-20px] right-[-20px] bg-slate-800 text-white p-3 rounded-full shadow-lg hover:bg-slate-700 transition-colors"
                    >
                        <X size={24} />
                    </button>
                </motion.div>
            </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
