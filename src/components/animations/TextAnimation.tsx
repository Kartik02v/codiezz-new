'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface TextAnimationProps {
  text: string;
  className?: string;
  typewriter?: boolean;
  glitch?: boolean;
  gradient?: boolean;
  delay?: number;
}

export default function TextAnimation({
  text,
  className,
  typewriter = false,
  glitch = false,
  gradient = false,
  delay = 0,
}: TextAnimationProps) {
  const [displayText, setDisplayText] = useState(typewriter ? '' : text);
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    if (typewriter) {
      let currentIndex = 0;
      const interval = setInterval(() => {
        if (currentIndex <= text.length) {
          setDisplayText(text.slice(0, currentIndex));
          currentIndex++;
        } else {
          clearInterval(interval);
        }
      }, 50);
      return () => clearInterval(interval);
    }
  }, [text, typewriter]);

  useEffect(() => {
    if (glitch) {
      const glitchInterval = setInterval(() => {
        setIsGlitching(true);
        setTimeout(() => setIsGlitching(false), 300);
      }, 5000);
      return () => clearInterval(glitchInterval);
    }
  }, [glitch]);

  const letterVariants = {
    hidden: { opacity: 0, y: 50, rotateX: -90 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        delay: delay + i * 0.05,
        duration: 0.5,
        ease: [0.6, 0.01, 0.05, 0.95], // ✅ FIXED: Changed -0.05 to 0.05
      },
    }),
  };

  return (
    <motion.div
      className={cn(
        className,
        gradient && 'bg-gradient-primary bg-clip-text text-transparent',
        isGlitching && 'text-glitch'
      )}
      data-text={displayText}
    >
      {displayText.split('').map((char, index) => (
        <motion.span
          key={`${char}-${index}`}
          custom={index}
          initial="hidden"
          animate="visible"
          variants={letterVariants}
          style={{ display: 'inline-block' }}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
      
      {typewriter && (
        <motion.span
          className="inline-block w-1 h-full bg-white ml-1"
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.5, repeat: Infinity, repeatType: 'reverse' }}
        />
      )}
    </motion.div>
  );
}