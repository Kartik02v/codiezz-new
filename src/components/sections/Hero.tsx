'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import ParticleNetwork from '@/components/ui/ParticleNetwork';
import GradientMesh from '@/components/ui/GradientMesh';
import AnimatedButton from '@/components/ui/AnimatedButton';
import TextAnimation from '@/components/animations/TextAnimation';

export default function Hero() {
  const [currentText, setCurrentText] = useState(0);
  const subtitles = [
    'Full-Stack Development',
    'AI Solutions',
    'Digital Transformation',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % subtitles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Layers */}
      <GradientMesh />
      <ParticleNetwork />
      
      {/* Geometric Shapes */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Triangle */}
        <motion.div
          className="absolute top-20 right-20 w-20 h-20"
          animate={{
            y: [-30, 30, -30],
            rotate: [0, 360],
          }}
          transition={{
            y: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
            rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
          }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <polygon
              points="50,10 90,90 10,90"
              fill="none"
              stroke="rgba(0,212,255,0.3)"
              strokeWidth="2"
            />
          </svg>
        </motion.div>

        {/* Circle */}
        <motion.div
          className="absolute bottom-20 left-20 w-16 h-16 rounded-full"
          style={{
            background: 'linear-gradient(135deg, rgba(123,47,255,0.3), rgba(255,0,110,0.3))',
          }}
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 360],
          }}
          transition={{
            scale: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
            rotate: { duration: 10, repeat: Infinity, ease: 'linear' },
          }}
        />

        {/* Hexagon */}
        <motion.div
          className="absolute top-1/3 left-32 w-24 h-24"
          animate={{
            clipPath: [
              'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
              'circle(50% at 50% 50%)',
              'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
            ],
            rotateY: [0, 180, 360],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <div className="w-full h-full border-2 border-electric-cyan/30" />
        </motion.div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <TextAnimation
            text="Code Your Vision Into Reality"
            className="text-5xl md:text-7xl lg:text-8xl font-bold font-space-grotesk text-white mb-6"
            glitch
          />
          
          <motion.div className="h-20 mb-8">
            <motion.p
              key={currentText}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="text-xl md:text-2xl text-silver"
            >
              {subtitles[currentText]}
            </motion.p>
          </motion.div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <AnimatedButton
              variant="primary"
              size="large"
              href="#services"
            >
              Explore Services
            </AnimatedButton>
            
            <AnimatedButton
              variant="secondary"
              size="large"
              href="#portfolio"
            >
              View Portfolio
            </AnimatedButton>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full relative">
          <motion.div
            className="absolute top-2 left-1/2 -translate-x-1/2 w-1 h-2 bg-white rounded-full"
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}