
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Stars } from 'lucide-react';

interface WelcomeProps {
  onStart: () => void;
}

type Stage = 'heart' | 'dropping' | 'growing' | 'ready';

const Welcome: React.FC<WelcomeProps> = ({ onStart }) => {
  const [stage, setStage] = useState<Stage>('heart');

  const handleHeartClick = () => {
    if (stage === 'heart') {
      setStage('dropping');
      setTimeout(() => setStage('growing'), 850);
    }
  };

  const textLines = [
    "Happy Birthday",
    "My Chuzu Boss 🧡🐣✨",
    "To the light of my life,",
    "the one whose smile makes every",
    "moment feel like a masterpiece."
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { 
        staggerChildren: 0.6, 
        delayChildren: 1.8 
      }
    }
  };

  const lineVariants = {
    hidden: { opacity: 0, y: 15, filter: 'blur(8px)' },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: 'blur(0px)',
      transition: { duration: 1, ease: [0.22, 1, 0.36, 1] }
    }
  };

  // Define branch structure for the tree
  const branches = [
    { id: 1, angle: -45, length: 80, delay: 0.2 },
    { id: 2, angle: -20, length: 110, delay: 0.4 },
    { id: 3, angle: 0, length: 130, delay: 0.6 },
    { id: 4, angle: 25, length: 100, delay: 0.3 },
    { id: 5, angle: 50, length: 90, delay: 0.5 },
    { id: 6, angle: -65, length: 70, delay: 0.7 },
  ];

  // Generate varied heart "petals" for each branch
  const generateHeartsForBranch = (branchAngle: number, branchLength: number, branchDelay: number) => {
    return Array.from({ length: 4 }).map((_, i) => {
      const spread = (i - 1.5) * 15;
      const dist = branchLength * (0.6 + Math.random() * 0.4);
      const angleRad = (branchAngle + spread) * (Math.PI / 180);
      
      return {
        x: Math.sin(angleRad) * dist,
        y: -Math.cos(angleRad) * dist,
        size: 14 + Math.random() * 12,
        type: i % 2 === 0 ? '🧡' : '💖',
        delay: branchDelay + 0.5 + (i * 0.15),
        floatDuration: 2.5 + Math.random() * 2,
        rotation: Math.random() * 40 - 20
      };
    });
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[85vh] w-full relative overflow-visible">
      <AnimatePresence mode="wait">
        {stage === 'heart' && (
          <motion.div
            key="initial-heart"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ 
              y: 700, 
              opacity: [1, 1, 0],
              scale: [1, 0.8, 0.4],
              transition: { duration: 0.9, ease: "anticipate" } 
            }}
            whileHover={{ scale: 1.1, rotate: [0, -3, 3, 0] }}
            onClick={handleHeartClick}
            className="cursor-pointer group flex flex-col items-center gap-6"
          >
            <div className="relative">
               <motion.div
                animate={{ 
                  scale: [1, 1.15, 1],
                  filter: ["drop-shadow(0 0 10px rgba(249,115,22,0.3))", "drop-shadow(0 0 25px rgba(249,115,22,0.6))", "drop-shadow(0 0 10px rgba(249,115,22,0.3))"]
                }}
                transition={{ repeat: Infinity, duration: 2.5 }}
                className="text-[10rem] select-none"
              >
                🧡
              </motion.div>
              <motion.div 
                className="absolute -inset-10 bg-orange-400/15 rounded-full blur-3xl z-[-1]"
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ repeat: Infinity, duration: 4 }}
              />
            </div>
            <div className="space-y-2 text-center">
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-orange-500 font-bold tracking-[0.4em] uppercase text-[11px] animate-pulse"
              >
                Touch to Bloom
              </motion.p>
              <p className="text-rose-300 text-[9px] uppercase tracking-widest font-medium">Watch the love grow</p>
            </div>
          </motion.div>
        )}

        {(stage === 'growing' || stage === 'ready') && (
          <motion.div
            key="tree-stage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center w-full"
          >
            {/* The Heart Tree with Log Branches */}
            <div className="relative w-72 h-80 flex items-end justify-center mb-16">
              {/* Main Trunk (Log texture) */}
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: 160 }}
                transition={{ duration: 1.4, ease: "circOut" }}
                className="w-4 bg-gradient-to-t from-[#5d4037] via-[#8d6e63] to-[#a1887f] rounded-t-full relative z-10 shadow-lg border-x border-black/10"
              >
                {/* Branch Nodes */}
                {branches.map((branch) => (
                  <motion.div
                    key={branch.id}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: branch.length, opacity: 1 }}
                    transition={{ delay: branch.delay, duration: 1, ease: "easeOut" }}
                    style={{ 
                      transformOrigin: 'bottom center',
                      rotate: `${branch.angle}deg`,
                      bottom: `${20 + (branch.id * 15)}px`,
                      left: '50%',
                    }}
                    className="absolute w-2.5 bg-gradient-to-t from-[#8d6e63] to-[#bcaaa4] rounded-full z-0 shadow-sm"
                  >
                    {/* Heart Petals on this branch */}
                    {generateHeartsForBranch(branch.angle, branch.length, branch.delay).map((h, i) => (
                      <motion.div
                        key={`heart-${branch.id}-${i}`}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: h.delay, duration: 0.6, type: "spring" }}
                        style={{ 
                          position: 'absolute',
                          left: h.x,
                          top: h.y,
                        }}
                      >
                        <motion.div
                          animate={{ 
                            y: [0, -5, 0],
                            rotate: [h.rotation, h.rotation + 5, h.rotation - 5, h.rotation],
                            scale: [1, 1.1, 1]
                          }}
                          transition={{ repeat: Infinity, duration: h.floatDuration, ease: "easeInOut" }}
                          style={{ fontSize: h.size }}
                          className="drop-shadow-md filter brightness-110 select-none cursor-default"
                        >
                          {h.type}
                        </motion.div>
                      </motion.div>
                    ))}
                  </motion.div>
                ))}
              </motion.div>

              {/* Center Golden Chick (The Boss) - Nestled in the tree */}
              <motion.div
                initial={{ scale: 0, y: 20 }}
                animate={{ scale: 2.2, y: -120 }}
                transition={{ delay: 2.2, duration: 1.4, type: "spring", bounce: 0.4 }}
                onAnimationComplete={() => setStage('ready')}
                className="absolute z-20 select-none"
              >
                🐣
                <motion.div 
                  className="absolute -top-4 -right-2 text-2xl"
                  animate={{ scale: [1, 1.3, 1], rotate: [0, 8, -8, 0] }}
                  transition={{ repeat: Infinity, duration: 2.5 }}
                >
                  👑
                </motion.div>
              </motion.div>

              {/* Stardust Aura */}
              <div className="absolute inset-0 pointer-events-none overflow-visible">
                {[...Array(15)].map((_, i) => (
                  <motion.div
                    key={`sparkle-${i}`}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ 
                      opacity: [0, 1, 0],
                      scale: [0, 1.2, 0],
                      x: (Math.random() - 0.5) * 260,
                      y: (Math.random() * -240) - 20
                    }}
                    transition={{ 
                      delay: 2.5 + Math.random() * 3,
                      duration: 2 + Math.random() * 2,
                      repeat: Infinity
                    }}
                    className="absolute top-1/2 left-1/2"
                  >
                    <Stars className="text-yellow-300" size={10 + Math.random() * 10} />
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Emotional Birthday Wishes - Handwritten Animation */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-6 px-8 max-w-sm text-center"
            >
              <div className="space-y-2">
                <motion.h1 
                  variants={lineVariants}
                  className="text-4xl md:text-5xl font-pacifico text-rose-900 leading-tight drop-shadow-sm"
                >
                  {textLines[0]}
                </motion.h1>
                <motion.h2 
                  variants={lineVariants}
                  className="text-3xl md:text-4xl font-pacifico text-orange-500 drop-shadow-sm"
                >
                  {textLines[1]}
                </motion.h2>
              </div>
              
              <div className="space-y-2 py-2">
                <motion.p 
                  variants={lineVariants}
                  className="font-handwritten text-2xl text-rose-400 italic leading-snug"
                >
                  "{textLines[2]}"
                </motion.p>
                <motion.p 
                  variants={lineVariants}
                  className="font-handwritten text-2xl text-rose-400 italic leading-snug"
                >
                  {textLines[3]}
                </motion.p>
                <motion.p 
                  variants={lineVariants}
                  className="font-handwritten text-2xl text-rose-400 italic leading-snug"
                >
                  {textLines[4]}
                </motion.p>
              </div>

              {stage === 'ready' && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.8 }}
                  className="pt-6"
                >
                  <motion.button
                    whileHover={{ scale: 1.05, boxShadow: "0 15px 35px rgba(249,115,22,0.3)" }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onStart}
                    className="group relative bg-gradient-to-br from-orange-500 via-rose-500 to-amber-500 px-12 py-5 rounded-[2.5rem] font-bold text-xl text-white shadow-2xl overflow-hidden border border-white/20"
                  >
                    <span className="relative z-10 flex items-center gap-3">
                      Unlock Your Magic <Sparkles size={22} className="group-hover:rotate-12 transition-transform" />
                    </span>
                    <motion.div 
                      className="absolute inset-0 bg-white/10 -translate-x-full group-hover:translate-x-0 transition-transform duration-600"
                    />
                  </motion.button>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Welcome;
