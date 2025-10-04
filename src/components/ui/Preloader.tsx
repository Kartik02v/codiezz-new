'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsExiting(true);
            setTimeout(onComplete, 500); // Match exit transition duration
          }, 500);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 200);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          className="fixed inset-0 z-50 bg-void-black flex items-center justify-center"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative">
            {/* Logo with Glitch Effect (unchanged) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="relative"
            >
              <h1 
                className="text-6xl font-bold font-space-grotesk text-white relative"
                data-text="Codiezz"
              >
                {/* Glitch layers (unchanged) */}
                <motion.span
                  className="relative z-10"
                  animate={{
                    textShadow: [
                      '0 0 0px rgba(0,212,255,0)',
                      '0 0 30px rgba(0,212,255,0.8)',
                      '0 0 0px rgba(0,212,255,0)',
                    ],
                  }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  Codiezz
                </motion.span>
                <motion.span
                  className="absolute inset-0 text-electric-cyan"
                  animate={{
                    x: [-2, 0, 2, 0, -2],
                    opacity: [0, 1, 0, 1, 0],
                  }}
                  transition={{ duration: 0.3, repeat: Infinity, repeatDelay: 2 }}
                >
                  Codiezz
                </motion.span>
                <motion.span
                  className="absolute inset-0 text-neon-pink"
                  animate={{
                    x: [2, 0, -2, 0, 2],
                    opacity: [0, 1, 0, 1, 0],
                  }}
                  transition={{ duration: 0.3, repeat: Infinity, repeatDelay: 2, delay: 0.1 }}
                >
                  Codiezz
                </motion.span>
              </h1>
            </motion.div>

            {/* Progress Bar (unchanged) */}
            <motion.div
              className="mt-8 w-64 h-1 bg-carbon-black rounded-full overflow-hidden"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <motion.div
                className="h-full bg-gradient-primary rounded-full"
                style={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>

            {/* Loading Text (unchanged) */}
            <motion.p
              className="text-center mt-4 text-silver text-sm tracking-widest"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              INITIALIZING...
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}