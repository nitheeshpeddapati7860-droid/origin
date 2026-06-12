"use client";

import { motion } from "framer-motion";
import React from "react";

interface FloatingProductProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function FloatingProduct({ children, delay = 0, className = "" }: FloatingProductProps) {
  return (
    <motion.div
      className={className}
      initial={{ y: 0, x: 0 }}
      animate={{ 
        y: [-4, 4, -4],
        x: [-2, 2, -2]
      }}
      transition={{
        duration: 8 + delay, // Slow luxury pacing
        ease: "easeInOut",
        repeat: Infinity,
        repeatType: "reverse",
      }}
      whileHover={{ scale: 1.02, transition: { duration: 0.6 } }}
    >
      {children}
    </motion.div>
  );
}
