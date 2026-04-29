import React from 'react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hover?: boolean;
}

export function Card({ className, children, hover = true, ...props }: CardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -5 } : {}}
      className={cn(
        "glass-card p-6 md:p-8 flex flex-col",
        hover && "transition-colors hover:border-white/20 hover:bg-white/10",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}