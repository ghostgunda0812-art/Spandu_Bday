'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import GradientButton from '../GradientButton';

// CUSTOMIZABLE TEXT CONTENT
// Customize the message below to say exactly what you'd like!
const HEADING_TEXT = "A Special Message 💝";

const LETTER_PARAGRAPHS = [
  "My dearest,",
  "Happy Birthday! Today is a celebration of you—the beautiful, kind, and radiant person you are.",
  "Every single moment spent with you is a treasure, and I am so grateful to share life's journey with you. Your laughter is my favorite song, and your warmth makes everything better.",
  "I hope this year brings you infinite joy, laughter, and all the dreams your heart desires. I'll always be here cheering you on, in every moment.",
  "With all my love, always,",
  "❤️ [Your Name]"
];

export default function MessageScreen({ onRestart }) {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    // Generate floating hearts parameters on the client side to avoid hydration mismatch
    const generated = Array.from({ length: 16 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // percentage of screen width
      size: Math.random() * 18 + 12, // size between 12px and 30px
      delay: Math.random() * 5,
      duration: Math.random() * 4 + 4, // duration 4s to 8s
    }));
    setHearts(generated);
  }, []);

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 80,
        damping: 15,
        delay: 0.2
      }
    }
  };

  const paragraphVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.6 + i * 0.4, // sequential fade-in
        duration: 0.8
      }
    })
  };

  return (
    <div className="relative flex flex-col items-center justify-between min-h-[80vh] w-full text-center px-6 py-6 overflow-hidden">
      
      {/* Floating Hearts Background */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {hearts.map((heart) => (
          <motion.div
            key={heart.id}
            initial={{ y: '90vh', x: `${heart.x}%`, opacity: 0, scale: 0.5 }}
            animate={{
              y: '-10vh',
              opacity: [0, 0.7, 0.7, 0],
              scale: [0.5, 1, 1, 0.8],
              x: [
                `${heart.x}%`,
                `${heart.x + (heart.id % 2 === 0 ? 8 : -8)}%`,
                `${heart.x}%`
              ]
            }}
            transition={{
              duration: heart.duration,
              repeat: Infinity,
              delay: heart.delay,
              ease: 'linear'
            }}
            className="absolute text-accent-pink/30"
          >
            <Heart fill="currentColor" size={heart.size} />
          </motion.div>
        ))}
      </div>

      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-rounded text-3xl font-bold text-accent-fuchsia z-10 select-none"
      >
        {HEADING_TEXT}
      </motion.h1>

      {/* Styled Letter Card */}
      <motion.div
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 my-auto w-full max-w-sm bg-[#FFFDF9] p-6 md:p-8 rounded-lg shadow-xl border border-pink-100/50 flex flex-col gap-4 text-left font-handwritten select-none"
        style={{
          backgroundImage: 'radial-gradient(#4a152511 1px, transparent 1px)',
          backgroundSize: '16px 16px',
        }}
      >
        {/* Soft lined-paper style top border decoration */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-accent-pink via-accent-fuchsia to-accent-pink rounded-t-lg" />
        
        {/* Sparkle icons in corners */}
        <div className="absolute top-3 right-3 text-amber-400 opacity-60">✨</div>
        <div className="absolute bottom-3 left-3 text-amber-400 opacity-60">✨</div>

        {LETTER_PARAGRAPHS.map((paragraph, index) => {
          const isSignature = index >= LETTER_PARAGRAPHS.length - 2;
          return (
            <motion.p
              key={index}
              custom={index}
              variants={paragraphVariants}
              initial="hidden"
              animate="visible"
              className={`text-lg md:text-xl leading-relaxed text-text-deep ${
                isSignature 
                  ? 'text-right font-bold mt-2 text-accent-fuchsia' 
                  : 'text-left'
              }`}
            >
              {paragraph}
            </motion.p>
          );
        })}
      </motion.div>

      {/* Replay/Restart flow button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: LETTER_PARAGRAPHS.length * 0.4 + 1 }}
        className="w-full flex justify-center mt-6 z-10"
      >
        <GradientButton onClick={onRestart} className="w-full max-w-[280px] opacity-90">
          Replay Surprise 🔄
        </GradientButton>
      </motion.div>
    </div>
  );
}
