'use client';

import { motion } from 'framer-motion';

export default function GradientButton({ children, onClick, className = '', disabled = false, type = 'button' }) {
  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      className={`px-8 py-3.5 bg-gradient-to-r from-accent-pink to-accent-fuchsia text-white font-bold text-lg rounded-full shadow-lg hover:shadow-pink-300/50 transition-shadow duration-300 focus:outline-none focus:ring-2 focus:ring-accent-pink/50 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${className}`}
    >
      {children}
    </motion.button>
  );
}
