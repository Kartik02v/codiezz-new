'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PortfolioCard from '@/components/ui/PortfolioCard';
import { PortfolioItem } from '@/types';

const portfolioItems: PortfolioItem[] = [
  {
    id: '1',
    title: 'E-Commerce Platform',
    description: 'Full-stack e-commerce solution with AI-powered recommendations',
    image: '/portfolio/ecommerce.jpg',
    tags: ['Next.js', 'Node.js', 'MongoDB', 'Stripe'],
    category: 'E-commerce',
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
  },
  {
    id: '2',
    title: 'AI Dashboard',
    description: 'Real-time analytics dashboard with machine learning insights',
    image: '/portfolio/dashboard.jpg',
    tags: ['React', 'Python', 'TensorFlow', 'D3.js'],
    category: 'AI/ML',
    liveUrl: 'https://example.com',
  },
  {
    id: '3',
    title: 'Mobile Banking App',
    description: 'Secure mobile banking application with biometric authentication',
    image: '/portfolio/banking.jpg',
    tags: ['React Native', 'Node.js', 'PostgreSQL'],
    category: 'Mobile Apps',
    liveUrl: 'https://example.com',
  },
  {
    id: '4',
    title: 'Social Media Platform',
    description: 'Next-generation social platform with real-time features',
    image: '/portfolio/social.jpg',
    tags: ['Next.js', 'Socket.io', 'Redis', 'AWS'],
    category: 'Web Development',
    githubUrl: 'https://github.com',
  },
  {
    id: '5',
    title: 'SaaS Management Tool',
    description: 'Enterprise resource planning system for modern businesses',
    image: '/portfolio/saas.jpg',
    tags: ['Vue.js', 'Laravel', 'MySQL', 'Docker'],
    category: 'Web Development',
    liveUrl: 'https://example.com',
  },
  {
    id: '6',
    title: 'Brand Identity Design',
    description: 'Complete brand redesign for tech startup',
    image: '/portfolio/branding.jpg',
    tags: ['Figma', 'Illustrator', 'After Effects'],
    category: 'Branding',
    liveUrl: 'https://example.com',
  },
];

const categories = ['All', 'Web Development', 'E-commerce', 'AI/ML', 'Mobile Apps', 'Branding'];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  const filteredItems = activeCategory === 'All'
    ? portfolioItems
    : portfolioItems.filter(item => item.category === activeCategory);

  return (
    <section id="portfolio" className="py-20 lg:py-32 relative bg-void-black">
      {/* Floating Shapes Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-64 h-64 bg-electric-cyan/10 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 15, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-cyber-purple/10 rounded-full blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity }}
        />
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
            Our Latest Work
          </h2>
          <p className="text-xl text-silver max-w-2xl mx-auto">
            Innovative Solutions Delivered with Precision and Creativity
          </p>
        </motion.div>

        {/* Filter Categories */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="relative flex gap-2 p-1 bg-carbon-black rounded-full">
            {/* Active Indicator */}
            <motion.div
              className="absolute top-1 h-[calc(100%-8px)] bg-gradient-primary rounded-full"
              layoutId="activeFilter"
              initial={false}
              animate={{
                x: categories.indexOf(activeCategory) * 140,
                width: 140,
              }}
              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            />

            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                onMouseEnter={() => setHoveredCategory(category)}
                onMouseLeave={() => setHoveredCategory(null)}
                className={`
                  relative z-10 px-6 py-2 rounded-full transition-all duration-300
                  ${activeCategory === category
                    ? 'text-white'
                    : 'text-dim-gray hover:text-white'
                  }
                `}
              >
                <span className="relative z-10">{category}</span>
                {hoveredCategory === category && activeCategory !== category && (
                  <motion.div
                    className="absolute inset-0 bg-white/10 rounded-full"
                    layoutId="hoverFilter"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  />
                )}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Portfolio Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {filteredItems.map((item, index) => (
              <PortfolioCard key={item.id} item={item} index={index} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Load More Button */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <motion.button
            className="group relative px-8 py-4 bg-transparent border-2 border-electric-cyan text-electric-cyan rounded-full font-semibold overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="relative z-10">Load More Projects</span>
            <motion.div
              className="absolute inset-0 bg-electric-cyan"
              initial={{ x: '-100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}