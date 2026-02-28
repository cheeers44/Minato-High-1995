import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={ref} className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-slate-50">
      {/* Background with parallax */}
      <motion.div 
        style={{ y, opacity }}
        className="absolute inset-0 z-0"
      >
        <img 
            src="https://i.postimg.cc/7YP8RCsJ/transparent-Photoroom-(7).png" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-10" 
        />
      </motion.div>

      {/* Content */}
      <div className="relative z-20 w-full h-full flex flex-col justify-center items-center p-8">
        
        {/* Vertical Japanese Text (Right side) - Traditional Style */}
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          transition={{ duration: 2, ease: "easeInOut" }}
          className="absolute right-12 md:right-32 top-1/3 writing-vertical-rl text-slate-800 font-serif font-medium text-3xl md:text-5xl tracking-[0.3em] drop-shadow-sm border-r border-slate-800/50 pr-6"
          style={{ writingMode: 'vertical-rl' }}
        >
          青春の影
        </motion.div>

        {/* Main Title - Retro Typography */}
        <div className="relative text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mb-6 text-slate-700 font-serif italic tracking-widest text-lg"
          >
            1995, 그 해 여름
          </motion.p>

          <motion.h1 
            className="text-6xl md:text-9xl font-cute text-pink-500 tracking-tighter leading-none mix-blend-hard-light drop-shadow-[4px_4px_0px_rgba(255,255,255,0.8)]"
          >
            <motion.span
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 1.2, ease: "backOut", delay: 0.5 }}
                className="inline-block"
            >
                みなと
            </motion.span>
            <br />
            <motion.span
                initial={{ x: 100, opacity: 0, rotate: 15 }}
                animate={{ x: 0, opacity: 1, rotate: -3 }}
                transition={{ duration: 1.2, ease: "backOut", delay: 0.8 }}
                className="text-4xl md:text-7xl font-cute text-pink-400 inline-block mt-2 drop-shadow-[2px_2px_0px_rgba(255,255,255,0.8)]"
            >
                高校
            </motion.span>
          </motion.h1>
        </div>

        {/* Subtitle / Stamp */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1.8 }}
          className="mt-16 md:mt-24 text-center"
        >
          <p className="text-slate-800 font-serif text-lg md:text-xl tracking-widest leading-loose">
            파도 소리와<br/>
            분필 가루 냄새가 나던 교실
          </p>
        </motion.div>

      </div>

      {/* Scroll Indicator - Retro Mouse */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2"
      >
        <div className="w-[1px] h-16 bg-slate-800/50" />
        <span className="text-slate-800 font-serif text-xs tracking-widest">SCROLL</span>
      </motion.div>
    </section>
  );
}
