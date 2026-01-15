
import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const Particle: React.FC<{ type: 'heart' | 'sparkle'; size: number; delay: number; left: string; duration: number }> = ({ type, size, delay, left, duration }) => {
  return (
    <motion.div
      initial={{ y: '110vh', opacity: 0, rotate: 0 }}
      animate={{ 
        y: '-10vh', 
        opacity: [0, 0.4, 0.4, 0],
        rotate: type === 'heart' ? [0, 45, -45, 0] : 0,
        x: ['-25px', '25px', '-12px']
      }}
      transition={{
        duration: duration,
        repeat: Infinity,
        delay: delay,
        ease: "linear"
      }}
      className={`absolute select-none pointer-events-none ${type === 'heart' ? 'text-rose-200/40' : 'text-amber-200/50'}`}
      style={{ fontSize: size, left: left }}
    >
      {type === 'heart' ? '❤️' : '✨'}
    </motion.div>
  );
};

const BackgroundEffects: React.FC = () => {
  const particles = useMemo(() => {
    return [...Array(30)].map((_, i) => ({
      id: i,
      type: i % 2 === 0 ? 'heart' as const : 'sparkle' as const,
      size: Math.random() * (i % 2 === 0 ? 15 : 10) + 10,
      delay: Math.random() * 20,
      left: `${Math.random() * 100}%`,
      duration: Math.random() * 20 + 15
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-gradient-to-br from-[#fff1f2] via-[#fffbf2] to-[#fff1f2]">
      {particles.map(p => (
        <Particle key={p.id} {...p} />
      ))}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.6)_0%,transparent_100%)] opacity-40" />
      <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')]" />
    </div>
  );
};

export default BackgroundEffects;
