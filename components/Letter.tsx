
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, Heart, Stars, Award, TrendingUp } from 'lucide-react';

interface LetterProps {
  onComplete: () => void;
}

const PAGES = [
  {
    type: "stats",
    title: "Official Performance Review",
    content: "The annual report for our Favorite Boss is in, and the numbers are staggering!",
    stats: [
      { label: "Cuteness Quotient", value: 100 },
      { label: "Heart Stealing Efficiency", value: 100 },
      { label: "Bossy Vibes", value: 100 }
    ],
    decoration: "📊"
  },
  {
    type: "text",
    title: "To My Chuzu Boss 🐣💛",
    content: "Happy Birthday to the world's most incredible Boss! You rule every day with kindness, cuteness, and that special magic only you have.",
    decoration: "🎂"
  },
  {
    type: "text",
    title: "Someone Special",
    content: "You aren't just a boss; you're my someone special. My heart is so lucky to have you leading the way. Thank you for being uniquely you.",
    decoration: "💖"
  },
  {
    type: "text",
    title: "Forever Your Fan",
    content: "Cheers to another year of bossing life and being the most precious Chuzu. I'll always be here cheering for you. I love you!",
    decoration: "🐣"
  }
];

const WavyText: React.FC<{ text: string }> = ({ text }) => {
  const words = text.split(" ");
  
  return (
    <div className="flex flex-wrap justify-center gap-x-2">
      {words.map((word, i) => (
        <motion.span
          key={i}
          animate={{
            y: [0, -4, 0],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            delay: i * 0.1,
            ease: "easeInOut"
          }}
          className="inline-block"
        >
          {word}
        </motion.span>
      ))}
    </div>
  );
};

const Letter: React.FC<LetterProps> = ({ onComplete }) => {
  const [currentPage, setCurrentPage] = useState(0);
  const [direction, setDirection] = useState(0);

  const next = () => {
    if (currentPage < PAGES.length - 1) {
      setDirection(1);
      setCurrentPage(currentPage + 1);
    } else {
      onComplete();
    }
  };

  const prev = () => {
    if (currentPage > 0) {
      setDirection(-1);
      setCurrentPage(currentPage - 1);
    }
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 50 : -50,
      opacity: 0,
    }),
    center: { x: 0, opacity: 1 },
    exit: (direction: number) => ({
      x: direction < 0 ? 50 : -50,
      opacity: 0,
    })
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] w-full py-8">
      <div className="relative w-full max-w-[360px] aspect-[3/4.5] perspective-1000">
        <motion.div 
          className="w-full h-full bg-white shadow-2xl rounded-2xl border-t-8 border-amber-400 p-8 flex flex-col items-center justify-between text-center relative overflow-hidden"
          initial={{ rotate: -1 }}
          animate={{ rotate: 0 }}
        >
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Award size={100} className="text-amber-500" />
          </div>
          
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentPage}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="flex-1 flex flex-col items-center justify-center space-y-6 z-10 w-full"
            >
              {PAGES[currentPage].type === "stats" ? (
                <div className="w-full space-y-6">
                  <motion.div 
                    animate={{ rotate: [0, 10, -10, 0] }} 
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="text-6xl"
                  >
                    👑
                  </motion.div>
                  <h3 className="text-2xl font-pacifico text-rose-800">
                    {PAGES[currentPage].title}
                  </h3>
                  <div className="space-y-4 w-full px-2 text-left">
                    {PAGES[currentPage].stats?.map((stat, idx) => (
                      <div key={idx} className="space-y-1">
                        <div className="flex justify-between text-xs font-bold text-slate-500 uppercase tracking-widest">
                          <span>{stat.label}</span>
                          <span>{stat.value}%</span>
                        </div>
                        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${stat.value}%` }}
                            transition={{ delay: 0.5 + idx * 0.2, duration: 1 }}
                            className="h-full bg-gradient-to-r from-orange-400 to-rose-500"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="bg-amber-50 p-3 rounded-xl border border-amber-100 flex items-center gap-3">
                    <TrendingUp className="text-amber-600" size={20} />
                    <span className="text-amber-700 font-bold text-xs uppercase tracking-tighter">Status: Outstanding Leadership</span>
                  </div>
                </div>
              ) : (
                <>
                  <motion.span 
                    animate={{ y: [0, -10, 0] }} 
                    transition={{ repeat: Infinity, duration: 3 }}
                    className="text-6xl drop-shadow-md"
                  >
                    {PAGES[currentPage].decoration}
                  </motion.span>
                  <h3 className="text-2xl font-pacifico text-rose-800">
                    {PAGES[currentPage].title}
                  </h3>
                  <div className="font-handwritten text-2xl leading-relaxed text-slate-700 px-2 italic">
                    <WavyText text={PAGES[currentPage].content} />
                  </div>
                </>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="w-full flex items-center justify-between mt-8 z-10">
            <button 
              onClick={prev}
              disabled={currentPage === 0}
              className={`p-3 rounded-full transition-all ${currentPage === 0 ? 'text-slate-200 cursor-not-allowed opacity-30' : 'text-amber-500 hover:bg-amber-50 shadow-sm'}`}
            >
              <ChevronLeft size={24} />
            </button>
            
            <div className="flex gap-2">
              {PAGES.map((_, i) => (
                <div 
                  key={i} 
                  className={`h-2 rounded-full transition-all duration-300 ${i === currentPage ? 'w-8 bg-amber-400' : 'w-2 bg-amber-100'}`} 
                />
              ))}
            </div>

            <button 
              onClick={next}
              className="p-3 bg-gradient-to-br from-amber-400 to-orange-500 text-white rounded-full shadow-lg flex items-center justify-center"
            >
              {currentPage === PAGES.length - 1 ? <Heart size={20} fill="white" /> : <ChevronRight size={20} />}
            </button>
          </div>
        </motion.div>
        
        <div className="absolute inset-0 bg-rose-50/50 shadow-xl rounded-2xl -z-10 translate-x-1 translate-y-2 rotate-1" />
      </div>

      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mt-12 text-rose-300 font-bold uppercase tracking-[0.3em] text-[10px]"
      >
        Explore your Boss Metrics above
      </motion.p>
    </div>
  );
};

export default Letter;
