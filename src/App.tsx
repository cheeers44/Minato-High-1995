import Hero from './components/Hero';
import WorldSection from './components/WorldSection';
import CharacterGallery from './components/CharacterGallery';
import RelationshipMap from './components/RelationshipMap';
import FilmGrain from './components/FilmGrain';
import AnimeParticles from './components/AnimeParticles';
import CustomCursor from './components/CustomCursor';
import MusicPlayer from './components/MusicPlayer';
import { motion, useScroll, useSpring } from 'framer-motion';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-blue-100 selection:text-blue-900 cursor-none">
      <CustomCursor />
      <MusicPlayer />
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-blue-500 origin-left z-50"
        style={{ scaleX }}
      />
      
      <FilmGrain />
      <AnimeParticles />

      <main>
        <Hero />
        <WorldSection />
        <CharacterGallery />
        <RelationshipMap />
      </main>

      <footer className="py-20 bg-slate-100 text-slate-600 text-center font-serif border-t border-slate-200 relative overflow-hidden">
        <div className="relative z-10">
          <p className="text-lg font-bold tracking-widest mb-2">미나토 고등학교 1995년 졸업반</p>
          <div className="mt-8 text-xs text-slate-400 uppercase tracking-widest opacity-50">
            © Crack 슈크림붕어빵애에요 [잔존하는 소금향]
          </div>
        </div>
      </footer>
    </div>
  );
}
