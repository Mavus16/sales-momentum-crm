import React, { useEffect, useRef } from 'react';
import { useSpring, motion } from 'framer-motion';

export const AnimatedCounter: React.FC<{ value: number; prefix?: string }> = ({ value, prefix = '₹' }) => {
  const ref = useRef<HTMLSpanElement>(null);
  
  // Create a spring value for smooth transitions
  const spring = useSpring(value, {
    mass: 0.8,
    stiffness: 75,
    damping: 15,
  });

  // Keep spring updated
  useEffect(() => {
    spring.set(value);
  }, [spring, value]);

  // Update DOM manually to avoid React state re-renders during animation
  useEffect(() => {
    return spring.on('change', (latest) => {
      if (ref.current) {
        ref.current.textContent = `${prefix}${Math.round(latest).toLocaleString('en-IN')}`;
      }
    });
  }, [spring, prefix]);

  return <motion.span ref={ref}>{prefix}{value.toLocaleString('en-IN')}</motion.span>;
};
