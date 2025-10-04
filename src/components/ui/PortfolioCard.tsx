'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { PortfolioItem } from '@/types';

interface PortfolioCardProps {
  item: PortfolioItem;
  index: number;
}

export default function PortfolioCard({ item, index }: PortfolioCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 20,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 20,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      viewport={{ once: true }}
      className="group relative rounded-2xl overflow-hidden bg-carbon-black"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
      style={{
        transform: isHovered
          ? `perspective(1000px) rotateX(${-mousePosition.y}deg) rotateY(${mousePosition.x}deg)`
          : 'perspective(1000px) rotateX(0deg) rotateY(0deg)',
        transition: 'transform 0.2s ease-out',
      }}
    >
      {/* Image Container */}
      <div className="relative h-64 md:h-80 overflow-hidden">
        <motion.div
          className="absolute inset-0"
          animate={{
            scale: isHovered ? 1.1 : 1,
          }}
          transition={{ duration: 0.4 }}
        >
          <Image
            src={item.image || `/portfolio/${item.id}.jpg`}
            alt={item.title}
            fill
            className="object-cover"
            style={{
              filter: isHovered ? 'brightness(1)' : 'brightness(0.9)',
              transition: 'filter 0.3s',
            }}
          />
        </motion.div>

        {/* Gradient Overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent"
          initial={{ opacity: 0.3 }}
          animate={{ opacity: isHovered ? 0.9 : 0.3 }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Content */}
      <AnimatePresence>
        <motion.div
          className="absolute inset-0 flex flex-col justify-end p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Project Title */}
          <motion.h3
            className="text-2xl font-bold font-space-grotesk text-white mb-2"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: isHovered ? 0 : 20, opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            {item.title}
          </motion.h3>

          {/* Project Description */}
          <motion.p
            className="text-silver mb-4 line-clamp-2"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: isHovered ? 0 : 20, opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3, delay: 0.15 }}
          >
            {item.description}
          </motion.p>

          {/* Tech Stack */}
          <motion.div
            className="flex flex-wrap gap-2 mb-4"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: isHovered ? 0 : 20, opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            {item.tags.map((tag, i) => (
              <motion.span
                key={tag}
                className="px-3 py-1 text-xs bg-white/10 backdrop-blur-xl text-white rounded-full border border-white/20"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: isHovered ? 1 : 0, opacity: isHovered ? 1 : 0 }}
                transition={{ duration: 0.3, delay: 0.25 + i * 0.05 }}
              >
                {tag}
              </motion.span>
            ))}
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            className="flex gap-4"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: isHovered ? 0 : 20, opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
          >
            {item.liveUrl && (
              <motion.a
                href={item.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-gradient-primary text-white rounded-lg font-medium text-sm hover:scale-105 transition-transform"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Project
              </motion.a>
            )}
            {item.githubUrl && (
              <motion.a
                href={item.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-white/10 backdrop-blur-xl text-white rounded-lg font-medium text-sm hover:bg-white/20 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Source Code
              </motion.a>
            )}
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Always visible minimal info */}
      {!isHovered && (
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <h3 className="text-xl font-bold font-space-grotesk text-white mb-1">
            {item.title}
          </h3>
          <div className="flex gap-2">
            {item.tags.slice(0, 2).map((tag) => (
              <span key={tag} className="text-xs text-silver">
                {tag}
              </span>
            ))}
            {item.tags.length > 2 && (
              <span className="text-xs text-silver">+{item.tags.length - 2}</span>
            )}
          </div>
        </div>
      )}
    </motion.div>
  );
}