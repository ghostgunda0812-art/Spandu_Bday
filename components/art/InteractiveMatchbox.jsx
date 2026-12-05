'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function InteractiveMatchbox({ onLightCandles }) {
  const [isStruck, setIsStruck] = useState(false);

  const handleStrike = () => {
    if (isStruck) return;
    setIsStruck(true);

    // After match ignites, move matchstick to the candle to ignite it
    setTimeout(() => {
      if (onLightCandles) {
        onLightCandles();
      }
    }, 1200);
  };

  return (
    <div className="flex flex-col items-center justify-center gap-3 my-3 z-40">
      <div className="p-3 bg-white/95 backdrop-blur-md rounded-2xl border-2 border-amber-300 shadow-xl flex flex-col items-center gap-2">
        <p className="font-rounded font-bold text-sm sm:text-base text-amber-900">
          🔥 Strike the Matchbox to Light the Candles!
        </p>

        {/* Interactive Matchbox & Matchstick */}
        <div
          onClick={handleStrike}
          className="relative flex items-center justify-center gap-4 cursor-pointer p-2 hover:scale-105 active:scale-95 transition-transform"
        >
          {/* Matchbox */}
          <div className="relative w-28 h-18 bg-gradient-to-r from-red-600 via-rose-500 to-red-600 rounded-lg shadow-lg border-2 border-amber-400 flex flex-col justify-between p-1.5 overflow-hidden">
            {/* Box Label */}
            <div className="bg-amber-100 rounded text-center py-0.5 border border-amber-300">
              <span className="text-[10px] font-black tracking-widest text-red-700">MATCHES</span>
            </div>
            {/* Center Star / Flame Emblem */}
            <div className="text-center text-lg select-none">🔥</div>
            {/* Striking strip on edge */}
            <div className="h-2 w-full bg-stone-700 rounded-xs border-t border-stone-800 flex justify-around items-center opacity-80">
              <div className="w-1 h-1 bg-stone-500 rounded-full" />
              <div className="w-1 h-1 bg-stone-500 rounded-full" />
              <div className="w-1 h-1 bg-stone-500 rounded-full" />
            </div>
          </div>

          {/* Matchstick */}
          <motion.div
            animate={
              isStruck
                ? {
                    x: [0, -35, 10, 0],
                    y: [0, -20, -50, -80],
                    rotate: [0, -25, 15, -45],
                  }
                : {
                    x: [0, 5, 0],
                  }
            }
            transition={
              isStruck
                ? { duration: 1.2, ease: 'easeInOut' }
                : { repeat: Infinity, duration: 1.8 }
            }
            className="relative flex items-center"
          >
            {/* Match Head */}
            <div className="relative">
              <div className="w-4 h-5 bg-red-600 rounded-full border border-red-800 shadow-sm" />
              {/* Flame on Match when Struck */}
              <AnimatePresence>
                {isStruck && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{
                      scale: [1, 1.3, 1],
                      opacity: 1,
                      y: [0, -3, 0],
                    }}
                    transition={{ repeat: Infinity, duration: 0.4 }}
                    className="absolute -top-6 -left-1 flex flex-col items-center pointer-events-none"
                  >
                    <div className="w-6 h-8 bg-gradient-to-t from-yellow-300 via-orange-400 to-red-500 rounded-full blur-[1px] shadow-[0_0_15px_#FFD700]" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            {/* Wooden Stick */}
            <div className="w-14 h-2 bg-[#D7CCC8] border border-[#A1887F] rounded-r-sm shadow-xs" />
          </motion.div>
        </div>

        {/* Click to strike button */}
        <button
          type="button"
          onClick={handleStrike}
          disabled={isStruck}
          className="px-6 py-2 rounded-full font-rounded font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 hover:shadow-lg shadow-md transition-all active:scale-95"
        >
          {isStruck ? '🔥 Lighting Candles...' : '✨ Tap to Strike Match!'}
        </button>
      </div>
    </div>
  );
}
