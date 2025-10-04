'use client';

import { motion, HTMLMotionProps } from 'framer-motion';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface AnimatedButtonProps extends HTMLMotionProps<"button"> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  href?: string;
  children: React.ReactNode;
  className?: string;
}

export default function AnimatedButton({
  variant = 'primary',
  size = 'medium',
  href,
  children,
  className,
  ...props
}: AnimatedButtonProps) {
  const sizeClasses = {
    small: 'px-4 py-2 text-sm',
    medium: 'px-6 py-3 text-base',
    large: 'px-8 py-4 text-lg',
  };

  const variantClasses = {
    primary: 'bg-gradient-primary text-white',
    secondary: 'bg-transparent border-2 border-electric-cyan text-electric-cyan hover:bg-electric-cyan hover:text-white',
    ghost: 'bg-transparent text-white hover:bg-white/10',
  };

  const buttonContent = (
    <motion.button
      className={cn(
        'relative font-semibold rounded-full overflow-hidden transition-all duration-300',
        sizeClasses[size],
        variantClasses[variant],
        className
      )}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      
      {/* Hover overlay */}
      <motion.div
        className="absolute inset-0 bg-white"
        initial={{ scale: 0, opacity: 0 }}
        whileHover={{ scale: 2, opacity: 0.2 }}
        transition={{ duration: 0.4 }}
      />
      
      {/* Pulse animation for primary variant */}
      {variant === 'primary' && (
        <motion.div
          className="absolute inset-0 bg-gradient-primary"
          animate={{
            scale: [1, 1.05, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ filter: 'blur(20px)' }}
        />
      )}
    </motion.button>
  );

  if (href) {
    return <Link href={href}>{buttonContent}</Link>;
  }

  return buttonContent;
}