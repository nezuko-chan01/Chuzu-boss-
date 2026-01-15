
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, Anchor } from 'lucide-react';

interface GiftBoxProps {
  onComplete: () => void;
  onSound: () => void;
}

const GiftBox: React.FC<GiftBoxProps> = ({ onComplete, onSound }) => {
  const [stage, setStage] = useState<'wrapped' | 'unwrapping' | 'opened'>('wrapped');
  const [tapCount, setTapCount] = useState(0);

  const handleInteract = () => {
    if (stage === 'wrapped') {
      setStage('unwrapping');
    } else if (stage === 'unwrapping') {
      setStage('opened');
      onSound(); // Play dolphin sound exactly when it pops
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 },
        colors: ['#0ea5e9', '#38bdf8', '#fcd34d', '#ffffff']
      });
    } else if (stage === 'opened' && tapCount < 5) {
      setTapCount(prev => prev + 1);
      if (tapCount + 1 === 5) {
        confetti({ particleCount: 60, colors: ['#f43f5e', '#ffffff'] });
      }
    }
  };

  const sideVariants = {
    closed: { rotateX: 0, opacity: 1 },
    openLeft: { rotateY: -110, x: -60, opacity: 0.4 },
    openRight: { rotateY: 110, x: 60, opacity: 0.4 },
    openFront: { rotateX: 95, y: 40, opacity: 0.7, z: 20 },
    openBack: { rotateX: -90, y: -40, opacity: 0 },
  };

  return (
    <motion.div className="flex flex-col items-center justify-center min-h-[70vh] w-full text-center space-y-12">
      <div className="space-y-3">
        <h2 className="text-4xl font-pacifico text-rose-600 drop-shadow-sm">
          {stage === 'opened' ? "Surprise Splash! 🐬" : "For Chuzu Boss"}
        </h2>
        <p className="text-rose-400 font-medium italic">
          {stage === 'wrapped' ? "A gift filled with love and water?" : "Tap the box to open your heart!"}
        </p>
      </div>

      <div className="relative w-72 h-72 flex items-center justify-center perspective-2000">
        <AnimatePresence>
          {stage === 'opened' && (
            <motion.div
              initial={{ scale: 0, y: 50, rotate: -20 }}
              animate={{ scale: 1.2, y: -130, rotate: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 12 }}
              className="absolute z-10 flex flex-col items-center"
            >
              {/* Splash Effect Elements */}
              <div className="absolute inset-0 flex items-center justify-center -z-10">
                {[...Array(8)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0, opacity: 1 }}
                    animate={{ scale: 3, opacity: 0, y: -80, x: (i - 3.5) * 25 }}
                    transition={{ duration: 0.8, delay: 0.1 * i }}
                    className="absolute w-5 h-5 bg-sky-300/60 rounded-full blur-md"
                  />
                ))}
              </div>

              <motion.div
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ repeat: Infinity, duration: 3 }}
                className="text-[11rem] mb-6 drop-shadow-[0_20px_40px_rgba(14,165,233,0.4)] select-none"
              >
                🐬
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="bg-white/95 backdrop-blur-md border-2 border-sky-100 px-10 py-5 rounded-[2.5rem] text-sky-600 font-bold shadow-2xl flex flex-col items-center gap-2"
              >
                <div className="flex items-center gap-2">
                  <Anchor size={16} className="text-sky-400" />
                  <span className="uppercase tracking-[0.3em] text-[10px] text-sky-400">Deep Sea Secret</span>
                  <Anchor size={16} className="text-sky-400" />
                </div>
                <div className="font-handwritten text-3xl text-rose-500 leading-tight">
                  "You're the joy in my every splash!"
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="relative w-56 h-56 cursor-pointer" onClick={handleInteract}>
          <div className="absolute inset-0 bg-rose-500/10 blur-3xl scale-150 translate-y-12" />

          {/* Main Box Base */}
          <div className="absolute inset-0 bg-rose-600 rounded-2xl shadow-inner border-b-[12px] border-rose-800" />

          <AnimatePresence>
            {stage === 'wrapped' && (
              <motion.div exit={{ opacity: 0, scale: 1.5, rotate: 45 }} className="absolute inset-0 z-40">
                {/* Ribbons */}
                <div className="absolute top-1/2 left-0 w-full h-10 bg-amber-300/90 -translate-y-1/2 shadow-sm border-y border-white/20" />
                <div className="absolute left-1/2 top-0 h-full w-10 bg-amber-300/90 -translate-x-1/2 shadow-sm border-x border-white/20" />

                {/* Ribbon Bow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="relative"
                  >
                    <Heart className="text-rose-500 drop-shadow-lg" fill="currentColor" size={48} />
                    <Sparkles className="absolute -top-2 -right-2 text-amber-500 animate-pulse" size={20} />
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Box Sides (Open animation) */}
          <motion.div variants={sideVariants} initial="closed" animate={stage === 'opened' ? 'openFront' : 'closed'} className="absolute inset-0 bg-rose-400 rounded-2xl z-30 origin-bottom border-t-2 border-white/30 shadow-xl" />
          <motion.div variants={sideVariants} initial="closed" animate={stage === 'opened' ? 'openLeft' : 'closed'} className="absolute inset-0 bg-rose-500 rounded-2xl z-20 origin-left border-r-2 border-black/10 shadow-lg" />
          <motion.div variants={sideVariants} initial="closed" animate={stage === 'opened' ? 'openRight' : 'closed'} className="absolute inset-0 bg-rose-500 rounded-2xl z-20 origin-right border-l-2 border-black/10 shadow-lg" />
          <motion.div variants={sideVariants} initial="closed" animate={stage === 'opened' ? 'openBack' : 'closed'} className="absolute inset-0 bg-rose-700 rounded-2xl z-0 origin-top shadow-inner" />

          {/* Unwrap Prompt */}
          <AnimatePresence>
            {stage === 'unwrapping' && (
              <motion.div
                initial={{ y: 20, x: "-50%", opacity: 0 }}
                animate={{ y: -90, x: "-50%", opacity: 1 }}
                exit={{ scale: 0, x: "-50%", opacity: 0 }}
                className="absolute left-1/2 w-[140%] min-h-[4rem] px-4 py-2 bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl z-[60] flex items-center justify-center font-bold text-rose-600 uppercase text-[10px] sm:text-[12px] tracking-[0.2em] sm:tracking-[0.3em] border-2 border-rose-200 text-center whitespace-normal leading-tight pointer-events-none"
              >
                Tap for the Secret Splash! 🌊
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="h-24 flex items-center justify-center">
        {stage === 'opened' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-3">
            <p className="text-rose-400 text-sm font-medium">
              {tapCount < 5 ? `Tap the Dolphin for more magic (${tapCount}/5)` : "You are the best Boss ever! 👑"}
            </p>
            {tapCount >= 5 && (
              <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.1 }}
                onClick={onComplete}
                className="text-xs font-bold text-sky-500 uppercase tracking-widest border-b border-sky-200 pb-1"
              >
                Continue to Wish...
              </motion.button>
            )}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default GiftBox;
