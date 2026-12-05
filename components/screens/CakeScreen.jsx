'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import GradientButton from '../GradientButton';

// CUSTOMIZABLE TEXT CONTENT
const HEADING_TEXT = "Happy Birthday, My Girl! ❤️";
const INSTRUCTION_TEXT = "Make a wish and tap the candle to blow it out!";
const SUCCESS_TEXT = "May all your wishes come true! ✨";

export default function CakeScreen({ onNext }) {
  const [isBlown, setIsBlown] = useState(false);

  const handleBlowOut = () => {
    if (isBlown) return;
    setIsBlown(true);

    // Trigger primary confetti explosion!
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 }
    });

    // Secondary side blasts for extra premium feel
    setTimeout(() => {
      confetti({
        particleCount: 60,
        angle: 60,
        spread: 60,
        origin: { x: 0, y: 0.7 }
      });
    }, 250);

    setTimeout(() => {
      confetti({
        particleCount: 60,
        angle: 120,
        spread: 60,
        origin: { x: 1, y: 0.7 }
      });
    }, 450);
  };

  return (
    <div className="flex flex-col items-center justify-between min-h-[75vh] w-full text-center px-6 py-8">
      {/* Title */}
      <div className="flex flex-col gap-2">
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-rounded text-3xl md:text-4xl font-bold text-accent-fuchsia select-none"
        >
          {HEADING_TEXT}
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-text-deep/80 font-medium text-sm md:text-base px-4 min-h-[40px] flex items-center justify-center select-none"
        >
          {isBlown ? SUCCESS_TEXT : INSTRUCTION_TEXT}
        </motion.p>
      </div>

      {/* Main Interactive Area */}
      <div className="relative my-auto flex flex-col items-center justify-center">
        {/* Glow behind cake when flame is lit */}
        <AnimatePresence>
          {!isBlown && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 0.45, scale: [1, 1.1, 1] }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
              className="absolute w-64 h-64 bg-amber-100 blur-3xl rounded-full -top-14 z-0 pointer-events-none"
            />
          )}
        </AnimatePresence>

        {/* Cake Container with bounce idle animation */}
        <motion.div
          animate={{
            y: [0, -6, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="relative z-10 cursor-pointer"
          onClick={handleBlowOut}
        >
          <svg viewBox="0 0 200 220" className="w-56 h-56 md:w-64 md:h-64 drop-shadow-lg">
            {/* Cake Plate */}
            <ellipse cx="100" cy="190" rx="80" ry="15" fill="#E24C8F" opacity="0.3" />
            <path d="M 30,190 C 30,205 170,205 170,190 Z" fill="#E24C8F" opacity="0.4" />
            <ellipse cx="100" cy="190" rx="70" ry="10" fill="#FFE9F1" stroke="#4A1525" strokeWidth="2.5" />

            {/* Cake Bottom Layer */}
            <path d="M 45,140 L 45,180 C 45,190 155,190 155,180 L 155,140 Z" fill="#FF7597" stroke="#4A1525" strokeWidth="2.5" strokeLinejoin="round" />
            <ellipse cx="100" cy="140" rx="55" ry="10" fill="#FF8DAA" stroke="#4A1525" strokeWidth="2.5" />

            {/* Frosting Drips Bottom */}
            <path d="M 45,140 C 45,140 55,152 65,145 C 75,138 85,155 95,142 C 105,130 115,150 125,143 C 135,136 145,150 155,140 C 155,140 150,138 145,138 C 135,138 125,138 100,138 C 75,138 55,138 45,140" fill="#FFF0F5" stroke="#4A1525" strokeWidth="2.5" strokeLinejoin="round" />

            {/* Cake Top Layer */}
            <path d="M 60,95 L 60,135 C 60,143 140,143 140,135 L 140,95 Z" fill="#FFB7C5" stroke="#4A1525" strokeWidth="2.5" strokeLinejoin="round" />
            <ellipse cx="100" cy="95" rx="40" ry="8" fill="#FFC5D0" stroke="#4A1525" strokeWidth="2.5" />

            {/* Frosting Drips Top */}
            <path d="M 60,95 C 60,95 70,105 80,99 C 90,93 100,107 110,97 C 120,87 130,102 140,95 C 140,95 130,93 120,93 C 100,93 80,93 60,95" fill="#FFF0F5" stroke="#4A1525" strokeWidth="2.5" strokeLinejoin="round" />

            {/* Cherries */}
            <circle cx="80" cy="90" r="5" fill="#E24C8F" stroke="#4A1525" strokeWidth="2" />
            <path d="M 80,85 Q 85,75 90,83" fill="none" stroke="#4A1525" strokeWidth="1.5" />

            <circle cx="120" cy="90" r="5" fill="#E24C8F" stroke="#4A1525" strokeWidth="2" />
            <path d="M 120,85 Q 115,75 110,83" fill="none" stroke="#4A1525" strokeWidth="1.5" />

            {/* Sprinkles */}
            <rect x="75" y="160" width="8" height="3" rx="1.5" fill="#FFE9F1" transform="rotate(15 75 160)" />
            <rect x="110" y="170" width="8" height="3" rx="1.5" fill="#FFE9F1" transform="rotate(-30 110 170)" />
            <rect x="130" y="155" width="8" height="3" rx="1.5" fill="#E24C8F" transform="rotate(45 130 155)" />

            {/* Candle */}
            <rect x="96" y="55" width="8" height="32" rx="2" fill="#E24C8F" stroke="#4A1525" strokeWidth="2.5" />
            {/* Candle Stripes */}
            <path d="M 96,62 L 104,58 M 96,72 L 104,68 M 96,82 L 104,78" stroke="#FFE9F1" strokeWidth="2.5" />
            {/* Wick */}
            <line x1="100" y1="55" x2="100" y2="48" stroke="#4A1525" strokeWidth="2.5" />

            {/* Candle Flame / Smoke */}
            <AnimatePresence>
              {!isBlown ? (
                <motion.path
                  key="flame"
                  d="M 100,48 C 94,40 94,30 100,20 C 106,30 106,40 100,48 Z"
                  fill="#FF9F1C"
                  stroke="#4A1525"
                  strokeWidth="2"
                  animate={{
                    scaleY: [1, 1.15, 0.95, 1.05, 1],
                    scaleX: [1, 0.9, 1.05, 0.95, 1],
                    y: [0, -1, 1, -0.5, 0],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 0.6,
                    ease: "easeInOut"
                  }}
                  className="origin-bottom"
                />
              ) : (
                <motion.g
                  key="smoke"
                  initial={{ opacity: 1, scale: 0.3, y: 0 }}
                  animate={{ opacity: 0, scale: 1.2, y: -25 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="origin-bottom text-slate-400"
                >
                  <circle cx="100" cy="40" r="5" fill="currentColor" opacity="0.6" />
                  <circle cx="96" cy="35" r="4" fill="currentColor" opacity="0.4" />
                  <circle cx="104" cy="32" r="3" fill="currentColor" opacity="0.3" />
                </motion.g>
              )}
            </AnimatePresence>
          </svg>
        </motion.div>

        {/* Tap Helper */}
        <AnimatePresence>
          {!isBlown && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute -bottom-10 bg-[#4A1525] text-white text-xs px-3.5 py-1.5 rounded-full font-bold shadow-md animate-bounce pointer-events-none select-none"
            >
              Tap to blow! 💨
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation Button */}
      <div className="w-full flex justify-center mt-6 min-h-[58px]">
        <AnimatePresence>
          {isBlown && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 120, damping: 14 }}
              className="w-full flex justify-center"
            >
              <GradientButton onClick={onNext} className="w-full max-w-[280px]">
                See the Moments! 📸
              </GradientButton>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
