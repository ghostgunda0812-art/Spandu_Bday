'use client';

import { motion } from 'framer-motion';
import GradientButton from '../GradientButton';

// CUSTOMIZABLE TEXT CONTENT
// Change these lines to tell your own story!
const INTRO_LINES = [
  "A few years ago, on this very day...",
  "The world got a little brighter, warmer, and sweeter.",
  "An absolute angel was born. ✨",
  "My favorite person, my laugh partner, my heart.",
  "And today, we celebrate everything you are.",
];

export default function IntroScreen({ onNext }) {
  // Container variants to coordinate staggered entry
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 1.2, // 1.2s delay between each line fading in
        delayChildren: 0.5,
      },
    },
  };

  // Individual line variants
  const lineVariants = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 18,
      },
    },
  };

  // Button fade-in variants
  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    show: {
      opacity: 1,
      scale: 1,
      transition: {
        delay: INTRO_LINES.length * 1.2 + 0.5, // appear right after the last line finishes
        type: 'spring',
        stiffness: 150,
        damping: 15,
      },
    },
  };

  return (
    <div className="flex flex-col items-center justify-between min-h-[75vh] w-full text-center px-6 py-8">
      {/* Sparkly decorative top element */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="text-4xl"
      >
        ✨💖✨
      </motion.div>

      {/* Main Text Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="flex flex-col gap-6 my-auto max-w-sm"
      >
        {INTRO_LINES.map((line, index) => (
          <motion.p
            key={index}
            variants={lineVariants}
            className={`text-xl md:text-2xl font-medium leading-relaxed ${
              index === 2 
                ? 'font-rounded text-accent-fuchsia text-2xl md:text-3xl font-bold' 
                : 'text-text-deep'
            }`}
          >
            {line}
          </motion.p>
        ))}
      </motion.div>

      {/* Action Button */}
      <motion.div
        variants={buttonVariants}
        initial="hidden"
        animate="show"
        className="w-full flex justify-center mt-6"
      >
        <GradientButton onClick={onNext} className="w-full max-w-[280px]">
          Let's Begin! 🚀
        </GradientButton>
      </motion.div>
    </div>
  );
}
