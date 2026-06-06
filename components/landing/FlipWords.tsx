'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface FlipWordsProps {
  words: string[];
  className?: string;
}

export function FlipWords({ words, className }: FlipWordsProps) {
  const reduceMotion = useReducedMotion();
  const displayWords = words.length > 0 ? words : ['building'];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion || displayWords.length <= 1) return undefined;

    const interval = setInterval(() => {
      setIndex((current) => (current + 1) % displayWords.length);
    }, 2800);

    return () => clearInterval(interval);
  }, [displayWords.length, reduceMotion]);

  const word = displayWords[index];

  if (reduceMotion) {
    return <span className={cn('text-accent-green', className)}>{displayWords[0]}</span>;
  }

  return (
    <span className={cn('relative inline-block min-w-[10ch] text-accent-green', className)}>
      <AnimatePresence mode="wait">
        <motion.span
          key={word}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="inline-block"
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
