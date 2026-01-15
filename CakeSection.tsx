
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

interface CakeSectionProps {
  onComplete: () => void;
}

const CakeSection: React.FC<CakeSectionProps> = ({ onComplete }) => {
  const [candleLit, setCandleLit] = useState(true);
  const [celebrated, setCelebrated] = useState(false);

  const handleBlow = () => {
    if (candleLit) {
      setCandleLit(false);
      setCelebrated(true);
      confetti({
        particleCount: 150,
        spread: 120,
        origin: { y: 0.6 },
        colors: ['#f43f5e', '#fb7185', '#fda4af', '#fcd34d']
      });
      setTimeout(() => {
        onComplete();
      }, 3500);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] w-full text-center space-y-12">
      <motion.h2 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-handwritten font-bold text-rose-600"
      >
        A Wish For Us 🕯️
      </motion.h2>

      <div className="relative mt-24 scale-150">
        <div className="w-40 h-24 bg-rose-200 rounded-t-3xl border-b-8 border-rose-300 relative shadow-inner">
          <div className="absolute -top-2 left-0 right-0 flex justify-around px-1">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="w-6 h-8 bg-white/40 rounded-b-full shadow-sm" />
            ))}
          </div>
          <div className="absolute top-1/2 left-0 right-0 flex justify-center gap-4 text-xs opacity-80">🍓🍓🍓</div>

          <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-2.5 h-14 bg-white border-x border-rose-100 rounded-sm">
            <AnimatePresence>
              {candleLit && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  onClick={handleBlow}
                  className="absolute -top-10 left-1/2 -translate-x-1/2 cursor-pointer z-20"
                >
                  <motion.div 
                    animate={{ scale: [1, 1.2, 1], opacity: [0.8, 1, 0.8] }}
                    transition={{ repeat: Infinity, duration: 0.6 }}
                    className="w-5 h-8 bg-gradient-to-t from-orange-500 via-yellow-400 to-yellow-100 rounded-full shadow-[0_0_15px_#f59e0b]"
                  />
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-[8px] font-bold text-orange-500 uppercase tracking-widest animate-pulse whitespace-nowrap">
                    Blow Out
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            {!candleLit && (
               <motion.div initial={{ opacity: 0 }} animate={{ opacity: [0, 0.4, 0], y: -30 }} transition={{ duration: 1.5 }} className="absolute -top-5 left-1/2 -translate-x-1/2 w-4 h-6 bg-slate-400/20 rounded-full blur-md" />
            )}
          </div>
        </div>
        <div className="w-48 h-8 bg-rose-100 rounded-full mt-[-8px] border border-rose-200 shadow-xl" />
      </div>

      <div className="h-24">
        {celebrated ? (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
            <h3 className="text-3xl font-handwritten font-bold text-rose-500">Magic in the Air...</h3>
            <p className="text-rose-400 italic">May every heartbeat bring us closer.</p>
          </motion.div>
        ) : (
          <p className="text-rose-300 italic">"Whisper your wish to the stars, <br/> and tap the flame to set it free."</p>
        )}
      </div>
    </div>
  );
};

export default CakeSection;
