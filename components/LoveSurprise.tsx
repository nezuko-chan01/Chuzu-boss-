
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Stars, Sparkles } from 'lucide-react';

interface LoveSurpriseProps {
  onComplete: () => void;
  onInteraction: () => void;
}

const LoveSurprise: React.FC<LoveSurpriseProps> = ({ onComplete, onInteraction }) => {
  const [isOpened, setIsOpened] = useState(false);

  // 💖 Sentimental, cute GIF (replacing dolphin)
  const magicGifUrl = "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3NueG50YThzZnN5eHd5bmx6bmx6bmx6bmx6bmx6bmx6bmx6bmx6bmx6JmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/M90mJvCqxJ0SxtLdTb/giphy.gif"; 

  const handleOpen = () => {
    if(!isOpened) {
      setIsOpened(true);
      onInteraction();
    }
  };

  return (
    <motion.div className="flex flex-col items-center justify-center min-h-[75vh] w-full text-center space-y-12">
      <div className="space-y-3">
        <Stars className="text-rose-400 mx-auto" size={32} />
        <h2 className="text-4xl font-handwritten font-bold text-rose-600">The Enchanted Spark</h2>
        <p className="text-rose-400 font-medium italic">"A moment frozen in stardust, just for you."</p>
      </div>

      <div className="relative w-80 h-[26rem] perspective-2000">
        <AnimatePresence mode="wait">
          {!isOpened ? (
            <motion.div
              key="locket-closed"
              onClick={handleOpen}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full h-full bg-gradient-to-br from-rose-500 to-rose-700 rounded-[3rem] shadow-2xl flex flex-col items-center justify-center p-10 cursor-pointer border-4 border-rose-200/30 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.2),transparent)]" />
              <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 2 }}>
                <Heart size={100} fill="white" className="text-white drop-shadow-2xl" />
              </motion.div>
              <div className="mt-8 space-y-2">
                <p className="text-white font-handwritten text-3xl">Touch to Light Up</p>
                <div className="h-0.5 w-12 bg-white/40 mx-auto rounded-full" />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="locket-opened"
              initial={{ rotateY: 90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              className="w-full h-full bg-white rounded-[2rem] shadow-2xl border-4 border-rose-50 p-4 flex flex-col"
            >
              <div className="flex-1 bg-rose-50 rounded-[1.5rem] overflow-hidden relative border border-rose-100 shadow-inner group">
                <img src={magicGifUrl} alt="Love Magic" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-rose-500/20 to-transparent" />
                <div className="absolute top-4 right-4 bg-white/80 p-2 rounded-full shadow-lg">
                  <Sparkles size={20} className="text-rose-500" />
                </div>
              </div>
              <div className="h-20 flex flex-col items-center justify-center gap-1">
                <p className="font-handwritten text-3xl text-rose-600">Pure Joy ✨</p>
                <p className="text-[10px] font-bold text-rose-300 uppercase tracking-widest">My Heart's Favorite View</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="h-20">
        {isOpened && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={onComplete}
            className="px-10 py-4 bg-rose-500 text-white rounded-full font-bold shadow-xl flex items-center gap-2 group"
          >
            Read Our Truth <Heart size={18} fill="currentColor" className="group-hover:scale-125 transition-transform" />
          </motion.button>
        )}
      </div>
    </motion.div>
  );
};

export default LoveSurprise;
