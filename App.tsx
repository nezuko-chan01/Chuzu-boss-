
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Heart,
  ChevronRight,
  ChevronLeft,
  Volume2,
  VolumeX,
  Sparkles,
  Gift
} from 'lucide-react';
import confetti from 'canvas-confetti';
import Welcome from './components/Welcome';
import Challenge from './components/Challenge';
import GiftBox from './components/GiftBox';
import CakeSection from './components/CakeSection';
import Letter from './components/Letter';
import Ending from './components/Ending';
import BackgroundEffects from './components/BackgroundEffects';

export enum Section {
  WELCOME,
  CHALLENGE,
  GIFT,
  CAKE,
  LETTER,
  ENDING
}

const pageVariants = {
  initial: { opacity: 0, scale: 0.98, y: 15 },
  animate: { opacity: 1, scale: 1, y: 0 },
  exit: { opacity: 0, scale: 1.02, y: -15 }
};

const App: React.FC = () => {
  const [currentSection, setCurrentSection] = useState<Section>(Section.WELCOME);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (currentSection !== Section.WELCOME && currentSection !== Section.CHALLENGE) {
      const colors = ['#fcd34d', '#fb7185', '#f59e0b', '#ffffff'];
      confetti({
        particleCount: 40,
        spread: 70,
        origin: { y: 0.8 },
        colors: colors,
      });
    }
  }, [currentSection]);

  useEffect(() => {
    // Soft piano birthday instrumental
    audioRef.current = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3');
    audioRef.current.loop = true;
    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, []);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isMusicPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(() => { });
      }
      setIsMusicPlaying(!isMusicPlaying);
    }
  };

  const nextSection = () => {
    setCurrentSection((prev) => (prev < Section.ENDING ? prev + 1 : prev));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const prevSection = () => {
    setCurrentSection((prev) => (prev > Section.WELCOME ? prev - 1 : prev));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetJourney = () => {
    setCurrentSection(Section.WELCOME);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const playDolphinSound = useCallback(() => {
    const sound = new Audio('https://www.myinstants.com/media/sounds/dolphin.mp3');
    sound.volume = 0.5;
    sound.play().catch(() => { });
  }, []);

  const playClickSound = useCallback(() => {
    const sound = new Audio('https://www.myinstants.com/media/sounds/soft-click.mp3');
    sound.volume = 0.1;
    sound.play().catch(() => { });
  }, []);

  const progress = (currentSection / (Section.ENDING)) * 100;

  return (
    <div className="min-h-screen relative overflow-hidden text-rose-900 selection:bg-rose-100">
      <BackgroundEffects />

      <div className="fixed top-0 left-0 w-full h-1.5 z-50">
        <motion.div
          className="h-full bg-gradient-to-r from-orange-400 via-rose-400 to-amber-400 shadow-[0_0_15px_rgba(251,113,133,0.4)]"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.8 }}
        />
      </div>

      <div className="fixed top-6 right-6 z-50 flex gap-3">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggleMusic}
          className="bg-white/70 backdrop-blur-md p-3 rounded-2xl shadow-xl text-orange-500 border border-white/50"
        >
          {isMusicPlaying ? <Volume2 size={22} className="animate-pulse" /> : <VolumeX size={22} />}
        </motion.button>
      </div>

      <main className="relative z-10 max-w-lg mx-auto min-h-screen flex flex-col items-center px-6 pt-16 pb-40">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSection}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full"
          >
            {currentSection === Section.WELCOME && (
              <Welcome onStart={() => { playClickSound(); nextSection(); }} />
            )}
            {currentSection === Section.CHALLENGE && (
              <Challenge onComplete={nextSection} />
            )}
            {currentSection === Section.GIFT && (
              <GiftBox onComplete={nextSection} onSound={playDolphinSound} />
            )}
            {currentSection === Section.CAKE && (
              <CakeSection onComplete={nextSection} />
            )}
            {currentSection === Section.LETTER && (
              <Letter onComplete={nextSection} />
            )}
            {currentSection === Section.ENDING && (
              <Ending onReset={resetJourney} />
            )}
          </motion.div>
        </AnimatePresence>

        <AnimatePresence>
          {currentSection !== Section.WELCOME && currentSection !== Section.CHALLENGE && (
            <motion.div
              initial={{ y: 50, x: "-50%", opacity: 0 }}
              animate={{ y: 0, x: "-50%", opacity: 1 }}
              className="fixed bottom-4 md:bottom-8 left-1/2 flex items-center gap-3 md:gap-6 z-50 bg-white/70 backdrop-blur-2xl p-2.5 md:p-4 rounded-full md:rounded-3xl border border-white/80 shadow-[0_10px_40px_rgba(0,0,0,0.1)] max-w-[90vw]"
            >
              <button
                onClick={() => { playClickSound(); prevSection(); }}
                className={`p-3 rounded-full transition-all ${currentSection === Section.GIFT ? 'text-rose-200 opacity-20 cursor-not-allowed' : 'text-orange-500 hover:bg-orange-50'}`}
                disabled={currentSection === Section.GIFT}
              >
                <ChevronLeft size={24} strokeWidth={3} />
              </button>

              <div className="flex gap-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="flex flex-col items-center relative">
                    <motion.div
                      animate={{
                        scale: i === currentSection ? 1.4 : 1,
                        backgroundColor: i === currentSection ? '#fb7185' : '#ffe4e6',
                        boxShadow: i === currentSection ? '0 0 10px rgba(251,113,133,0.5)' : 'none'
                      }}
                      className="h-2.5 w-2.5 rounded-full"
                    />
                  </div>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => { playClickSound(); nextSection(); }}
                className="p-3 bg-gradient-to-br from-orange-400 to-rose-500 text-white rounded-full shadow-lg"
              >
                {currentSection === Section.ENDING ? <Gift size={24} /> : <ChevronRight size={24} strokeWidth={3} />}
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default App;
