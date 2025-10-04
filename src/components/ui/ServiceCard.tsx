'use client';

import { motion } from 'framer-motion';
import { Service } from '@/types';
import { cn } from '@/lib/utils';

interface ServiceCardProps {
  service: Service;
  index: number;
}

export default function ServiceCard({ service, index }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      viewport={{ once: true }}
      className="group relative"
    >
      <div className="absolute inset-0 bg-gradient-primary rounded-[20px] opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
      
      <div className="relative bg-carbon-black border border-transparent group-hover:border-white/10 rounded-[20px] p-10 transition-all duration-500 group-hover:-translate-y-2">
        {/* Gradient border on hover */}
        <div className="absolute inset-0 rounded-[20px] p-[1px] bg-gradient-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute inset-[1px] bg-carbon-black rounded-[19px]" />
        </div>
        
        {/* Icon */}
        <motion.div
          className="relative w-20 h-20 mb-6 bg-gradient-primary rounded-full flex items-center justify-center"
          whileHover={{ scale: 1.2, rotate: 360 }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-3xl">{service.icon}</span>
          
          {/* Particle effect on hover */}
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
          >
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-electric-cyan rounded-full"
                style={{
                  top: '50%',
                  left: '50%',
                }}
                animate={{
                  x: [0, Math.cos(i * 60 * Math.PI / 180) * 50],
                  y: [0, Math.sin(i * 60 * Math.PI / 180) * 50],
                  opacity: [1, 0],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  delay: i * 0.1,
                }}
              />
            ))}
          </motion.div>
        </motion.div>

        {/* Content */}
        <h3 className="text-2xl font-semibold font-space-grotesk text-white mb-4 group-hover:text-transparent group-hover:bg-gradient-primary group-hover:bg-clip-text transition-all duration-300">
          {service.title}
        </h3>
        
        <p className="text-silver group-hover:text-pearl-white transition-colors duration-300 mb-6 line-clamp-3">
          {service.description}
        </p>
        
        {/* Features */}
        <ul className="space-y-2">
          {service.features.slice(0, 3).map((feature, i) => (
            <motion.li
              key={i}
              className="flex items-center gap-2 text-sm text-silver group-hover:text-white"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
            >
              <motion.svg
                className="w-4 h-4 text-electric-cyan"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
              >
                <motion.path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </motion.svg>
              <span>{feature}</span>
            </motion.li>
          ))}
        </ul>
        
        {/* Learn More Link */}
        <motion.div
          className="mt-6 flex items-center gap-2 text-electric-cyan font-medium group/link"
          whileHover={{ x: 5 }}
        >
          <span>Learn More</span>
          <motion.svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </motion.svg>
        </motion.div>
      </div>
    </motion.div>
  );
}