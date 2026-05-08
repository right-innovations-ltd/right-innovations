'use client';

import { HTMLAttributes } from 'react';
import { motion } from 'framer-motion';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
  gradient?: boolean;
}

const Card = ({ className = '', children, hover = true, gradient = false, ...props }: CardProps) => {
  const baseStyles = 'rounded-xl p-6 backdrop-blur-sm border';

  const gradientStyles = gradient
    ? 'bg-card-gradient border-primary-500/20'
    : 'bg-navy-900/50 border-gray-800';

  const hoverStyles = hover
    ? 'hover:border-primary-500/40 hover:shadow-xl hover:shadow-primary-500/10 transition-all duration-300'
    : '';

  return (
    <motion.div
      className={`${baseStyles} ${gradientStyles} ${hoverStyles} ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      {...(props as any)}
    >
      {children}
    </motion.div>
  );
};

export default Card;
