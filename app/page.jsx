'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import BirthdaySurpriseScreen from '@/components/screens/BirthdaySurpriseScreen';
import MysteryBoxesScreen from '@/components/screens/MysteryBoxesScreen';
import PhotosScreen from '@/components/screens/PhotosScreen';
import MessageScreen from '@/components/screens/MessageScreen';

export default function Home() {
  // Main navigation phase: 'surprise' (First Page) | 'mystery' | 'photos' | 'message'
  const [phase, setPhase] = useState('surprise');

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 }
  };

  const pageTransition = {
    duration: 0.4
  };

  return (
    <main className="flex-1 flex flex-col justify-center items-center p-0 m-0 relative w-full min-h-screen overflow-x-hidden">
      <AnimatePresence mode="wait">
        {phase === 'surprise' && (
          <motion.div
            key="surprise"
            initial="initial"
            animate="animate"
            exit="exit"
            variants={pageVariants}
            transition={pageTransition}
            className="w-full flex-1 flex flex-col justify-center items-center p-0 m-0"
          >
            <BirthdaySurpriseScreen
              onGoToMysteryBoxes={() => setPhase('mystery')}
              onGoToPhotos={() => setPhase('photos')}
              onGoToMessage={() => setPhase('message')}
            />
          </motion.div>
        )}

        {phase === 'mystery' && (
          <motion.div
            key="mystery"
            initial="initial"
            animate="animate"
            exit="exit"
            variants={pageVariants}
            transition={pageTransition}
            className="w-full flex-1 flex flex-col justify-center items-center p-0 m-0"
          >
            <MysteryBoxesScreen
              onBack={() => setPhase('surprise')}
              onGoToPhotos={() => setPhase('photos')}
              onGoToMessage={() => setPhase('message')}
            />
          </motion.div>
        )}

        {phase === 'photos' && (
          <motion.div
            key="photos"
            initial="initial"
            animate="animate"
            exit="exit"
            variants={pageVariants}
            transition={pageTransition}
            className="w-full max-w-2xl mx-auto flex-1 flex flex-col justify-center items-center p-4"
          >
            <div className="w-full mb-3 flex justify-between items-center px-2">
              <button
                type="button"
                onClick={() => setPhase('surprise')}
                className="text-xs font-bold text-pink-700 bg-white/90 px-4 py-2 rounded-full shadow-md border border-pink-200 hover:bg-white active:scale-95"
              >
                ← Back to Birthday Surprise 🎂
              </button>
            </div>
            <PhotosScreen onNext={() => setPhase('message')} />
          </motion.div>
        )}

        {phase === 'message' && (
          <motion.div
            key="message"
            initial="initial"
            animate="animate"
            exit="exit"
            variants={pageVariants}
            transition={pageTransition}
            className="w-full max-w-2xl mx-auto flex-1 flex flex-col justify-center items-center p-4 animate-fade-in"
          >
            <div className="w-full mb-3 flex justify-between items-center px-2">
              <button
                type="button"
                onClick={() => setPhase('surprise')}
                className="text-xs font-bold text-pink-700 bg-white/90 px-4 py-2 rounded-full shadow-md border border-pink-200 hover:bg-white active:scale-95"
              >
                ← Back to Birthday Surprise 🎂
              </button>
            </div>
            <MessageScreen onRestart={() => setPhase('surprise')} />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
