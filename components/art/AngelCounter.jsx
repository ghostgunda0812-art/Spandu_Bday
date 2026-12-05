'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import AngelPortrait from './AngelPortrait';

// Target start date: December 8, 2005 at 3:00:00 PM
const BIRTH_DATE = new Date(2005, 11, 8, 15, 0, 0);

export default function AngelCounter({ onReadyClick }) {
  const [diff, setDiff] = useState({
    years: 0,
    months: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    function updateDiff() {
      const now = new Date();
      let years = now.getFullYear() - BIRTH_DATE.getFullYear();
      let months = now.getMonth() - BIRTH_DATE.getMonth();
      let days = now.getDate() - BIRTH_DATE.getDate();
      let hours = now.getHours() - BIRTH_DATE.getHours();
      let minutes = now.getMinutes() - BIRTH_DATE.getMinutes();
      let seconds = now.getSeconds() - BIRTH_DATE.getSeconds();

      if (seconds < 0) {
        seconds += 60;
        minutes--;
      }
      if (minutes < 0) {
        minutes += 60;
        hours--;
      }
      if (hours < 0) {
        hours += 24;
        days--;
      }
      if (days < 0) {
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += prevMonth.getDate();
        months--;
      }
      if (months < 0) {
        months += 12;
        years--;
      }

      setDiff({ years, months, days, hours, minutes, seconds });
    }

    updateDiff();
    const interval = setInterval(updateDiff, 1000);
    return () => clearInterval(interval);
  }, []);

  const timeUnits = [
    { label: 'Years', value: diff.years, color: 'from-pink-500 to-rose-500' },
    { label: 'Months', value: diff.months, color: 'from-rose-500 to-pink-600' },
    { label: 'Days', value: diff.days, color: 'from-fuchsia-500 to-purple-600' },
    { label: 'Hours', value: diff.hours, color: 'from-purple-500 to-indigo-600' },
    { label: 'Minutes', value: diff.minutes, color: 'from-sky-500 to-blue-600' },
    { label: 'Seconds', value: diff.seconds, color: 'from-amber-500 to-pink-500', isLive: true },
  ];

  return (
    <div className="flex flex-col items-center justify-center w-full min-h-[85vh] text-center px-4 py-8 z-10 max-w-5xl mx-auto">
      {/* 1. Custom Angel Illustration with Glowing Halo & Wings */}
      <AngelPortrait />

      {/* 2. Date Badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="inline-flex items-center gap-2 px-5 py-2 mb-4 rounded-full bg-pink-100/90 text-pink-700 text-sm sm:text-base font-bold tracking-wider border-2 border-pink-300 shadow-sm"
      >
        <span>🗓️</span>
        <span>December 8, 2005 • 3:00 PM</span>
      </motion.div>

      {/* 3. BIG "AN ANGEL WAS BORN: SPANDANA" HEADLINE */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, type: 'spring', stiffness: 180 }}
        className="flex flex-col items-center gap-2 mb-6"
      >
        <h1 className="font-rounded font-extrabold text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-rose-500 to-purple-600 tracking-tight leading-none filter drop-shadow-sm select-none">
          AN ANGEL WAS BORN: SPANDANA ✨
        </h1>
        <p className="font-handwritten text-2xl sm:text-3xl md:text-4xl text-[#4A1525] font-bold mt-2">
          ...and the universe has never been the same! 💖
        </p>
      </motion.div>

      {/* 4. Large Live Counting Badges */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 sm:gap-4 w-full max-w-4xl my-4">
        {timeUnits.map((item, idx) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + idx * 0.08, type: 'spring', stiffness: 200 }}
            whileHover={{ scale: 1.05, y: -4 }}
            className={`flex flex-col items-center justify-center p-4 sm:p-5 rounded-3xl bg-white/90 backdrop-blur-md border-2 border-pink-200/90 shadow-xl transition-transform ${
              item.isLive ? 'border-pink-400 ring-2 ring-pink-300/50' : ''
            }`}
          >
            <span
              className={`font-rounded font-black text-3xl sm:text-4xl md:text-5xl text-transparent bg-clip-text bg-gradient-to-br ${item.color} ${
                item.isLive ? 'animate-pulse' : ''
              }`}
            >
              {mounted ? String(item.value).padStart(2, '0') : '--'}
            </span>
            <span className="text-xs sm:text-sm font-extrabold text-gray-500 uppercase tracking-widest mt-1">
              {item.label}
            </span>
          </motion.div>
        ))}
      </div>

      {/* 5. Heartwarming Caption */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="text-sm sm:text-base md:text-lg text-pink-900/80 font-medium max-w-xl my-4"
      >
        Every single year, month, hour, and second since that beautiful night has made this world a brighter, sweeter, and more magical place.
      </motion.p>

      {/* 6. Big "Ready for the Surprise?" Button */}
      {onReadyClick && (
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.1, type: 'spring', stiffness: 200 }}
          className="mt-4"
        >
          <motion.button
            type="button"
            onClick={onReadyClick}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            className="group relative px-10 py-5 rounded-full font-rounded font-extrabold text-xl sm:text-2xl text-white shadow-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 hover:shadow-pink-300/70 hover:shadow-[0_0_35px_rgba(236,72,153,0.5)] transition-all duration-300 flex items-center gap-4 animate-pulse"
          >
            <span>Ready for the Surprise?</span>
            <span className="text-3xl group-hover:rotate-12 transition-transform">🎁✨</span>
          </motion.button>
        </motion.div>
      )}
    </div>
  );
}
