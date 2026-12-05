'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { sounds } from '@/lib/soundEffects';
import confetti from 'canvas-confetti';

export default function GundaLetterSurprise({ onBack }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenEnvelope = () => {
    try {
      sounds.playChime();
    } catch (e) {}

    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#EC4899', '#F43F5E', '#FB7185', '#FDE047', '#A855F7'],
    });

    setIsOpen(true);
  };

  const handleCloseEnvelope = () => {
    setIsOpen(false);
  };

  return (
    <div className="w-full flex flex-col items-center justify-center my-auto py-2 z-20">
      <AnimatePresence mode="wait">
        {!isOpen ? (
          /* ======================================================== */
          /* 1. CLOSED ENVELOPE WITH WAX SEAL ANIMATION               */
          /* ======================================================== */
          <motion.div
            key="envelope-closed"
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -20 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center gap-6 max-w-md w-full px-4 text-center"
          >
            <div className="flex flex-col items-center gap-1.5">
              <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-emerald-800 bg-emerald-100/90 px-4 py-1 rounded-full border border-emerald-300">
                Gunda's Special Surprise ✉️
              </span>
              <h2 className="font-rounded font-black text-2xl sm:text-4xl text-emerald-800">
                A Letter Just For You ❤️
              </h2>
              <p className="font-handwritten text-lg sm:text-xl text-[#4A1525] font-bold">
                Tap the sealed envelope below to open your letter!
              </p>
            </div>

            {/* Interactive 3D Envelope */}
            <motion.div
              onClick={handleOpenEnvelope}
              whileHover={{ scale: 1.05, y: -6 }}
              whileTap={{ scale: 0.95 }}
              className="cursor-pointer relative w-72 sm:w-80 h-48 sm:h-52 bg-gradient-to-br from-amber-100 via-rose-50 to-amber-200 rounded-2xl shadow-2xl border-2 border-amber-300/80 flex items-center justify-center overflow-hidden group select-none"
              style={{
                boxShadow: '0 20px 40px -15px rgba(217, 70, 239, 0.25), 0 10px 20px -10px rgba(0,0,0,0.15)'
              }}
            >
              {/* Envelope flap folds (SVG / geometric) */}
              <div 
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'linear-gradient(135deg, transparent 50%, rgba(245, 158, 11, 0.08) 50%), linear-gradient(225deg, transparent 50%, rgba(245, 158, 11, 0.08) 50%)',
                }}
              />

              {/* Triangle top flap visual */}
              <div 
                className="absolute top-0 left-0 right-0 h-24 border-b-2 border-amber-300/60"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  background: 'linear-gradient(to bottom, #FEF3C7, #FDE68A)',
                }}
              />

              {/* Decorative side fold lines */}
              <div 
                className="absolute bottom-0 left-0 w-36 h-28 pointer-events-none"
                style={{
                  clipPath: 'polygon(0 0, 0 100%, 100% 100%)',
                  background: 'linear-gradient(to top right, #FDE68A44, transparent)',
                }}
              />
              <div 
                className="absolute bottom-0 right-0 w-36 h-28 pointer-events-none"
                style={{
                  clipPath: 'polygon(100% 0, 0 100%, 100% 100%)',
                  background: 'linear-gradient(to top left, #FDE68A44, transparent)',
                }}
              />

              {/* Red Wax Seal in center */}
              <motion.div
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                className="relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-tr from-rose-700 via-red-600 to-rose-500 shadow-lg border-2 border-rose-300 flex flex-col items-center justify-center text-white text-center filter drop-shadow-[0_4px_10px_rgba(225,29,72,0.4)]"
              >
                <span className="text-2xl sm:text-3xl select-none leading-none">💌</span>
                <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-tighter mt-0.5">OPEN ME</span>
              </motion.div>

              {/* Shimmer pulse effect */}
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </motion.div>

            {/* Tap instruction badge */}
            <motion.button
              type="button"
              onClick={handleOpenEnvelope}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              className="flex items-center gap-2 px-8 py-3.5 rounded-full font-rounded font-extrabold text-base sm:text-lg text-white bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 shadow-xl hover:shadow-emerald-200/50 transition-all border border-emerald-300/40"
            >
              <span>💌</span>
              <span>Tap to Open Letter</span>
              <span>✨</span>
            </motion.button>
          </motion.div>
        ) : (
          /* ======================================================== */
          /* 2. OPEN LETTER DISPLAY WITH PARCHMENT & POEM             */
          /* ======================================================== */
          <motion.div
            key="letter-opened"
            initial={{ opacity: 0, scale: 0.8, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ type: 'spring', stiffness: 180, damping: 18 }}
            className="w-full max-w-2xl px-2 sm:px-4 flex flex-col items-center"
          >
            {/* Top action bar */}
            <div className="w-full flex justify-between items-center mb-2 px-2">
              <span className="text-xs sm:text-sm font-bold text-emerald-800 bg-white/90 px-3 py-1 rounded-full shadow-xs border border-emerald-200">
                ✨ Letter from Gunda
              </span>

              <button
                type="button"
                onClick={handleCloseEnvelope}
                className="text-xs font-bold text-pink-700 hover:text-pink-900 bg-white/90 px-3 py-1 rounded-full shadow-xs border border-pink-200 active:scale-95 transition-all"
              >
                ✉️ Fold Letter Back
              </button>
            </div>

            {/* Parchment Styled Letter Card */}
            <div 
              className="relative w-full bg-[#FFFDF9] rounded-3xl p-6 sm:p-10 shadow-2xl border-3 border-amber-200/90 flex flex-col gap-6 text-left select-none overflow-hidden"
              style={{
                boxShadow: '0 25px 60px -15px rgba(217, 70, 239, 0.2), 0 10px 25px -10px rgba(0, 0, 0, 0.12)',
                backgroundImage: 'radial-gradient(#4a152511 1.2px, transparent 1.2px)',
                backgroundSize: '18px 18px',
              }}
            >
              {/* Decorative top ribbon */}
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-rose-400 via-pink-500 to-amber-400" />

              {/* Corner sparkles */}
              <div className="absolute top-4 right-4 text-2xl opacity-60">✨</div>
              <div className="absolute top-4 left-4 text-2xl opacity-60">💖</div>
              <div className="absolute bottom-4 right-4 text-2xl opacity-60">🌸</div>
              <div className="absolute bottom-4 left-4 text-2xl opacity-60">✨</div>

              {/* Header Title */}
              <div className="flex flex-col items-center text-center gap-1 border-b pb-4 border-amber-200/80">
                <span className="text-3xl sm:text-4xl">💌</span>
                <h3 className="font-rounded font-black text-2xl sm:text-3xl text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-rose-600 to-purple-600">
                  Dearest Spandana,
                </h3>
                <span className="text-xs font-bold text-amber-700/80 tracking-widest uppercase">
                  A letter from my heart
                </span>
              </div>

              {/* PARAGRAPH 1: Main Heartfelt Text */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="font-handwritten text-lg sm:text-2xl leading-relaxed sm:leading-loose text-[#38101C] font-semibold tracking-wide"
              >
                <p className="mb-2">
                  <span className="font-bold text-pink-700 underline decoration-pink-300 decoration-wavy">Spandana Shetty C</span> the name that changed my life.
                </p>
                <p className="mb-2">
                  The day that i saw you i will never forget aa udha koodlu, chudidhar, kumkuma, aa cute smile aduna yavathu mariyake agalla.
                </p>
                <p className="mb-2">
                  An angel from Heaven simple agi helbeku andre <span className="font-bold text-purple-700">Devathe</span>.
                </p>
                <p className="mb-2">
                  There are no words to describe you my dear <span className="font-bold text-rose-600">Spandu Bandhu</span>. In one word if i want to say you are <span className="font-bold text-indigo-600">My World 🌍</span>.
                </p>
                <p className="mb-2">
                  Thank you Spandu Bandhu for making me happy everyday. I would be grateful for you forever.
                </p>
                <p className="mb-2">
                  Neev yavaglu Nagtha irbeku. I will be always there for you. Please aa nagu mathra yavathu kalko bedi.
                </p>
                <p className="font-bold text-rose-600 mt-3">
                  Wishing you a many more happy returns of the day❤️🎂🥳.
                </p>
              </motion.div>

              {/* PARAGRAPH 2: Special Kannada Kavithe (Poem) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="w-full bg-gradient-to-br from-rose-50 via-pink-50/80 to-amber-50 p-5 sm:p-7 rounded-2xl border-2 border-dashed border-rose-300 shadow-inner flex flex-col gap-3 my-2"
              >
                <div className="flex items-center gap-2 border-b border-rose-200 pb-2">
                  <span className="text-2xl">✍️✨</span>
                  <h4 className="font-rounded font-extrabold text-base sm:text-xl text-rose-700">
                    A special Kavithe for my special Person
                  </h4>
                </div>

                <div className="space-y-2 text-base sm:text-xl text-[#3A1020] font-medium leading-relaxed font-sans">
                  <p className="flex flex-wrap items-center gap-1.5">
                    <span>ಸ್ಪಂದು Shetty ಸ್ಪಂದು Shetty ಸ್ಪಂದು</span>
                    <span className="font-black text-rose-600 bg-rose-100/80 px-2 py-0.5 rounded-md border border-rose-200">Shetty</span>
                  </p>
                  <p className="flex flex-wrap items-center gap-1.5">
                    <span>You are such a</span>
                    <span className="font-black text-rose-600 bg-rose-100/80 px-2 py-0.5 rounded-md border border-rose-200">cutie</span>
                  </p>
                  <p className="flex flex-wrap items-center gap-1.5">
                    <span>ಆದಿಕೆ ನಿಮ್ನ ನೋಡಿದವರು ಎಲ್ಲಾ ಹೇಳ್ತಾರೆ wow! what a</span>
                    <span className="font-black text-rose-600 bg-rose-100/80 px-2 py-0.5 rounded-md border border-rose-200">beauty</span>
                  </p>
                  <p className="flex flex-wrap items-center gap-1.5">
                    <span>ನೀವು ಅಂತು ನನ್ನ ಪಾಲಿಗೆ favourite</span>
                    <span className="font-black text-rose-600 bg-rose-100/80 px-2 py-0.5 rounded-md border border-rose-200">ನಟಿ</span>
                  </p>
                  <p className="flex flex-wrap items-center gap-1.5">
                    <span>ನಿಮ್ಮ favourite ತಿಂಡಿ</span>
                    <span className="font-black text-rose-600 bg-rose-100/80 px-2 py-0.5 rounded-md border border-rose-200">ರೊಟ್ಟಿ</span>
                  </p>
                  <p className="flex flex-wrap items-center gap-1.5">
                    <span>ಆಟ ಪಾಠ ಅಂತ ಬಂದ್ರೆ ನೀವು ಫುಲ್</span>
                    <span className="font-black text-rose-600 bg-rose-100/80 px-2 py-0.5 rounded-md border border-rose-200">ಚೂಟಿ</span>
                  </p>
                  <p className="flex flex-wrap items-center gap-1.5 font-bold text-rose-800">
                    <span>Happy Birthday to you</span>
                    <span className="font-black text-white bg-gradient-to-r from-rose-500 to-pink-600 px-2.5 py-0.5 rounded-md shadow-xs">ಸ್ಪಂದು ಪುಟ್ಟಿ</span>
                  </p>
                </div>
              </motion.div>

              {/* SIGN OFF */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="w-full flex flex-col items-end text-right pt-2 border-t border-amber-200/80"
              >
                <span className="font-handwritten text-lg sm:text-xl text-gray-700 font-semibold">
                  From your
                </span>
                <span className="font-rounded font-black text-2xl sm:text-3xl text-rose-600 mt-1 flex items-center gap-1">
                  Ollevre ❤️
                </span>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
