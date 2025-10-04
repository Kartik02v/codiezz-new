'use client';

import { motion } from 'framer-motion';
import { TechStackItem } from '@/types';

const techStack: TechStackItem[] = [
  { name: 'React', logo: '⚛️', proficiency: 95, category: 'Frontend' },
  { name: 'Next.js', logo: '▲', proficiency: 90, category: 'Frontend' },
  { name: 'TypeScript', logo: 'TS', proficiency: 88, category: 'Language' },
  { name: 'Node.js', logo: '🟢', proficiency: 85, category: 'Backend' },
  { name: 'Python', logo: '🐍', proficiency: 80, category: 'Language' },
  { name: 'AWS', logo: '☁️', proficiency: 75, category: 'Cloud' },
  { name: 'Docker', logo: '🐳', proficiency: 70, category: 'DevOps' },
  { name: 'MongoDB', logo: '🍃', proficiency: 85, category: 'Database' },
];

export default function TechStack() {
  return (
    <section className="py-20 lg:py-32 relative bg-carbon-black">
      {/* Circuit Board Pattern Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            repeating-linear-gradient(0deg, transparent, transparent 35px, rgba(0,212,255,0.1) 35px, rgba(0,212,255,0.1) 36px),
            repeating-linear-gradient(90deg, transparent, transparent 35px, rgba(0,212,255,0.1) 35px, rgba(0,212,255,0.1) 36px)
          `,
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-space-grotesk text-white mb-4">
            Technology Stack
          </h2>
          <p className="text-xl text-silver max-w-2xl mx-auto">
            Powered by cutting-edge technologies to deliver exceptional results
          </p>
        </motion.div>

        {/* Logo Carousel */}
        <div className="relative overflow-hidden mb-16">
          <motion.div
            className="flex gap-12"
            animate={{ x: ['0%', '-50%'] }}
            transition={{
              x: {
                duration: 20,
                repeat: Infinity,
                ease: 'linear',
              },
            }}
          >
            {[...techStack, ...techStack].map((tech, index) => (
              <motion.div
                key={`${tech.name}-${index}`}
                className="flex-shrink-0 group"
                whileHover={{ scale: 1.2 }}
              >
                <div className="w-32 h-32 bg-midnight-black rounded-2xl flex flex-col items-center justify-center gap-2 border border-dark-gray group-hover:border-electric-cyan transition-all duration-300">
                  <span className="text-4xl filter grayscale group-hover:grayscale-0 transition-all">
                    {tech.logo}
                  </span>
                  <span className="text-sm text-silver group-hover:text-white transition-colors">
                    {tech.name}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Proficiency Bars */}
        <div className="grid md:grid-cols-2 gap-8">
          {techStack.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex justify-between mb-2">
                <span className="text-white font-medium">{tech.name}</span>
                <span className="text-electric-cyan">{tech.proficiency}%</span>
              </div>
              <div className="h-2 bg-midnight-black rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-primary rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${tech.proficiency}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}