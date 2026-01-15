
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Stars } from 'lucide-react';

interface ChallengeProps {
  onComplete: () => void;
}

const Challenge: React.FC<ChallengeProps> = ({ onComplete }) => {
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [noCount, setNoCount] = useState(0);
  const [yesScale, setYesScale] = useState(1);
  const [message, setMessage] = useState("Do you love me a lot?");
  const noBtnRef = useRef<HTMLButtonElement>(null);

  const noResponses = [
    "Are you sure? 🥺",
    "Think again!!",
    "Don't be mean Boss... 💔",
    "One more chance to click Yes!",
    "I'll keep asking! 🐣",
    "No is not an option! 😂",
    "Okay, now you're just teasing me!",
    "YES IS RIGHT THERE! 👉"
  ];

  const handleNoHover = () => {
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 200 - 100;
    setNoButtonPos({ x, y });
    setNoCount(prev => prev + 1);
    setYesScale(prev => prev + 0.15);
    setMessage(noResponses[Math.min(noCount, noResponses.length - 1)]);
  };

  const handleYes = () => {
    onComplete();
  };

  // Chick images/states based on interaction
  const chickEmoji = noCount === 0 ? "🐣" : noCount < 4 ? "🥺" : noCount < 7 ? "😭" : "💢";

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] w-full text-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/80 backdrop-blur-xl border-2 border-rose-100 rounded-[3rem] p-8 shadow-2xl w-full max-w-sm relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-rose-400 to-orange-400" />
        
        <div className="mb-8">
          <motion.div
            key={chickEmoji}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="text-[120px] select-none mb-4"
          >
            {chickEmoji}
          </motion.div>
          <motion.h2 
            key={message}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-3xl font-bold text-rose-800 font-pacifico px-4 h-16 flex items-center justify-center"
          >
            {message}
          </motion.h2>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-8 relative min-h-[120px]">
          <motion.button
            style={{ scale: yesScale }}
            whileHover={{ scale: yesScale + 0.05 }}
            whileTap={{ scale: yesScale - 0.05 }}
            onClick={handleYes}
            className="px-10 py-4 bg-rose-500 text-white rounded-full font-bold shadow-lg shadow-rose-200 z-10 whitespace-nowrap"
          >
            Yes, I do! 💖
          </motion.button>

          {noCount < 10 && (
            <motion.button
              ref={noBtnRef}
              animate={{ x: noButtonPos.x, y: noButtonPos.y }}
              onMouseEnter={handleNoHover}
              onClick={handleNoHover}
              className="px-8 py-4 bg-slate-100 text-slate-400 rounded-full font-bold border border-slate-200 hover:bg-rose-50 transition-colors"
            >
              No...
            </motion.button>
          )}
        </div>

        <div className="mt-12 opacity-30 flex items-center justify-center gap-2">
          <Stars size={16} className="text-orange-400" />
          <span className="text-[10px] uppercase tracking-widest font-bold">A very important question</span>
          <Stars size={16} className="text-orange-400" />
        </div>
      </motion.div>
    </div>
  );
};

export default Challenge;
