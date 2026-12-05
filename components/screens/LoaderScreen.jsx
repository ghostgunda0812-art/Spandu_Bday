'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';

export default function LoaderScreen({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 3200);

    return () => clearTimeout(timer);
  }, [onComplete]);

  const stars = [
    { x: -45, y: -45, delay: 0.1, scale: 0.8 },
    { x: 45, y: -35, delay: 0.3, scale: 1 },
    { x: -55, y: 35, delay: 0.5, scale: 0.9 },
    { x: 50, y: 45, delay: 0.2, scale: 0.7 },
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-6">
      {/* Icon Wrapper */}
      <div className="relative mb-8">
        {/* Glow behind character */}
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute inset-0 bg-pink-200 blur-2xl rounded-full"
        />

        {/* Sparkles floating around */}
        {stars.map((star, idx) => (
          <motion.div
            key={idx}
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: [0, star.scale, 0],
              opacity: [0, 1, 0],
              y: [star.y, star.y - 12, star.y],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              delay: star.delay,
              ease: "easeInOut"
            }}
            className="absolute text-accent-fuchsia"
            style={{ left: `calc(50% + ${star.x}px)`, top: `calc(50% + ${star.y}px)` }}
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" />
            </svg>
          </motion.div>
        ))}

        {/* Cute Animated Cat Heart Character SVG */}
        <motion.div
          animate={{
            y: [0, -10, 0],
            scale: [1, 1.04, 1],
          }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="relative z-10"
        >
          <svg viewBox="0 0 100 100" className="w-36 h-36 drop-shadow-md">
            {/* Left Ear */}
            <path d="M 28 32 C 22 18 12 22 18 36 Z" fill="#FF7597" stroke="#4A1525" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M 25 31 C 21 23 15 25 19 33 Z" fill="#FFE9F1" />
            
            {/* Right Ear */}
            <path d="M 72 32 C 78 18 88 22 82 36 Z" fill="#FF7597" stroke="#4A1525" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M 75 31 C 79 23 85 25 81 33 Z" fill="#FFE9F1" />
            
            {/* Heart Body */}
            <path 
              d="M 12,35 C 12,15 38,15 50,30 C 62,15 88,15 88,35 C 88,60 50,85 50,85 C 50,85 12,60 12,35 Z" 
              fill="#FF7597" 
              stroke="#4A1525" 
              strokeWidth="2.5" 
              strokeLinejoin="round" 
            />
            
            {/* Eyes */}
            <circle cx="38" cy="40" r="3" fill="#4A1525" />
            <circle cx="62" cy="40" r="3" fill="#4A1525" />
            
            {/* Cheeks */}
            <ellipse cx="28" cy="46" rx="4" ry="2.5" fill="#E24C8F" opacity="0.6" />
            <ellipse cx="72" cy="46" rx="4" ry="2.5" fill="#E24C8F" opacity="0.6" />
            
            {/* Smile */}
            <path d="M 45,46 Q 50,51 55,46" fill="none" stroke="#4A1525" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </motion.div>
      </div>

      {/* Loading Text */}
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="font-handwritten text-4xl text-accent-fuchsia font-bold tracking-wide select-none"
      >
        Loading your birthday surprise...
      </motion.h1>
      
      {/* Progress Dots */}
      <div className="flex gap-2 mt-5 justify-center">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            animate={{
              scale: [0.8, 1.3, 0.8],
              backgroundColor: ["#FF7597", "#E24C8F", "#FF7597"]
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              delay: i * 0.2,
              ease: "easeInOut"
            }}
            className="w-2.5 h-2.5 rounded-full"
          />
        ))}
      </div>
    </div>
  );
}
