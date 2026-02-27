'use client';

import { useRef, useState, useCallback } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';
import { cn } from '@/lib/utils';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  variant?: 'primary' | 'outline' | 'ghost';
}

export default function MagneticButton({
  children,
  className,
  strength = 0.4,
  onClick,
  type = 'button',
  disabled = false,
  variant = 'primary',
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const x = useSpring(0, { stiffness: 150, damping: 15, mass: 0.1 });
  const y = useSpring(0, { stiffness: 150, damping: 15, mass: 0.1 });
  const innerX = useSpring(0, { stiffness: 250, damping: 20, mass: 0.1 });
  const innerY = useSpring(0, { stiffness: 250, damping: 20, mass: 0.1 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const deltaX = e.clientX - centerX;
      const deltaY = e.clientY - centerY;

      x.set(deltaX * strength);
      y.set(deltaY * strength);
      innerX.set(deltaX * (strength * 0.5));
      innerY.set(deltaY * (strength * 0.5));
    },
    [x, y, innerX, innerY, strength]
  );

  const handleMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
    innerX.set(0);
    innerY.set(0);
    setIsHovered(false);
  }, [x, y, innerX, innerY]);

  const variantStyles = {
    primary: cn(
      'relative overflow-hidden bg-gradient-to-r from-blue-600 to-violet-600 text-white',
      'hover:shadow-[0_0_30px_rgba(0,102,255,0.4),0_0_60px_rgba(136,0,255,0.2)]'
    ),
    outline: cn(
      'relative overflow-hidden bg-transparent text-white',
      'border border-white/20 hover:border-blue-500/60',
      'hover:shadow-[0_0_20px_rgba(0,102,255,0.2)]'
    ),
    ghost: 'relative overflow-hidden bg-white/[0.04] text-white hover:bg-white/[0.08]',
  };

  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={disabled}
      onClick={onClick}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.96 }}
      className={cn(
        'relative px-8 py-4 rounded-full font-medium text-base',
        'transition-all duration-300 cursor-pointer select-none',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        variantStyles[variant],
        className
      )}
    >
      {/* Shimmer effect on hover */}
      {variant === 'primary' && (
        <motion.span
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
          initial={{ x: '-100%' }}
          animate={isHovered ? { x: '200%' } : { x: '-100%' }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        />
      )}

      {/* Inner content with subtle parallax */}
      <motion.span
        style={{ x: innerX, y: innerY }}
        className="relative z-10 flex items-center gap-2"
      >
        {children}
      </motion.span>
    </motion.button>
  );
}
