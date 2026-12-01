import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface LoaderProps {
  onComplete?: () => void;
}

const LETTERS = ['W', 'E', 'L', 'C', 'O', 'M', 'E'];

const getCharacterTransition = (index: number, isTextExiting: boolean) => ({
  duration: isTextExiting ? 0.42 : 0.72,
  delay: isTextExiting ? index * 0.03 : 0.08 + index * 0.055,
  ease: isTextExiting
    ? ([0.76, 0, 0.24, 1] as const)
    : ([0.16, 1, 0.3, 1] as const),
});

const Loader: React.FC<LoaderProps> = ({ onComplete }) => {
  const [isTextExiting, setIsTextExiting] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    // Allow WELCOME. to finish its staggered rise and hold cleanly before exiting
    const textExitTimer = setTimeout(() => {
      setIsTextExiting(true);
    }, 1650);

    const curtainExitTimer = setTimeout(() => {
      setIsExiting(true);
    }, 1950);

    return () => {
      clearTimeout(textExitTimer);
      clearTimeout(curtainExitTimer);
    };
  }, []);

  return (
    <motion.div
      role="status"
      aria-label="Loading"
      initial={{ y: '0%' }}
      animate={{ y: isExiting ? '-100%' : '0%' }}
      transition={{
        duration: 0.85,
        ease: [0.76, 0, 0.24, 1],
      }}
      onAnimationComplete={() => {
        if (isExiting && onComplete) {
          onComplete();
        }
      }}
      style={{
        backgroundColor: '#FFFFFF',
        backgroundImage:
          'repeating-linear-gradient(to bottom, #FFFFFF 0px, #FFFFFF 4px, #EBEBEB 4px, #EBEBEB 5px)',
      }}
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden select-none pointer-events-auto"
    >
      <span className="sr-only">Welcome</span>

      <div
        aria-hidden="true"
        className="overflow-hidden inline-flex items-baseline pt-[0.08em] pb-[0.22em] px-2 font-sans font-medium tracking-[-0.02em] leading-none text-[#141414] text-[clamp(2.25rem,4.5vw,4rem)]"
      >
        {LETTERS.map((letter, index) => (
          <motion.span
            key={index}
            initial={{ y: '140%' }}
            animate={{ y: isTextExiting ? '-150%' : '0%' }}
            transition={getCharacterTransition(index, isTextExiting)}
            className="inline-block"
          >
            {letter}
          </motion.span>
        ))}

        {/* Signature Amber/Orange Dot (uses zero-width space to share exact 1em line-box & baseline) */}
        <motion.span
          initial={{ y: '140%' }}
          animate={{ y: isTextExiting ? '-150%' : '0%' }}
          transition={getCharacterTransition(LETTERS.length, isTextExiting)}
          className="inline-block tracking-normal ml-[0.06em]"
        >
          {'\u200B'}
          <span className="inline-block w-[0.16em] h-[0.16em] rounded-full bg-[#F2B549]" />
        </motion.span>
      </div>
    </motion.div>
  );
};

export default Loader;
