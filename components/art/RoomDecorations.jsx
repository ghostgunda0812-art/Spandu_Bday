'use client';

import { motion } from 'framer-motion';

const BUNTING_FLAGS = [
  { text: 'H', bg: '#FF4081', textCol: '#FFF' },
  { text: 'A', bg: '#FF9100', textCol: '#FFF' },
  { text: 'P', bg: '#FFD600', textCol: '#333' },
  { text: 'P', bg: '#00E676', textCol: '#FFF' },
  { text: 'Y', bg: '#00B0FF', textCol: '#FFF' },
  { text: '★', bg: '#D500F9', textCol: '#FFF' },
  { text: 'B', bg: '#FF1744', textCol: '#FFF' },
  { text: 'I', bg: '#FF6D00', textCol: '#FFF' },
  { text: 'R', bg: '#76FF03', textCol: '#333' },
  { text: 'T', bg: '#00E5FF', textCol: '#333' },
  { text: 'H', bg: '#651FFF', textCol: '#FFF' },
  { text: 'D', bg: '#FF4081', textCol: '#FFF' },
  { text: 'A', bg: '#FFD600', textCol: '#333' },
  { text: 'Y', bg: '#00E676', textCol: '#FFF' },
  { text: '❤️', bg: '#FF1744', textCol: '#FFF' },
];

const SPANDANA_FLAGS = [
  { text: 'S', bg: '#E91E63', textCol: '#FFF' },
  { text: 'P', bg: '#9C27B0', textCol: '#FFF' },
  { text: 'A', bg: '#3F51B5', textCol: '#FFF' },
  { text: 'N', bg: '#03A9F4', textCol: '#FFF' },
  { text: 'D', bg: '#009688', textCol: '#FFF' },
  { text: 'A', bg: '#4CAF50', textCol: '#FFF' },
  { text: 'N', bg: '#FF9800', textCol: '#FFF' },
  { text: 'A', bg: '#E91E63', textCol: '#FFF' },
  { text: '👑', bg: '#FFD700', textCol: '#333' },
];

const BALLOONS = [
  { left: '2%', top: '6%', color: '#FF4081', delay: 0.1, size: 52 },
  { left: '7%', top: '16%', color: '#00E5FF', delay: 0.3, size: 46 },
  { left: '12%', top: '28%', color: '#FFD600', delay: 0.5, size: 50 },
  { left: '3%', top: '42%', color: '#E040FB', delay: 0.2, size: 54 },
  { left: '8%', top: '58%', color: '#76FF03', delay: 0.4, size: 48 },
  { left: '14%', top: '72%', color: '#FF6D00', delay: 0.6, size: 52 },
  { left: '4%', top: '82%', color: '#00B0FF', delay: 0.3, size: 46 },

  { left: '22%', top: '10%', color: '#FF80AB', delay: 0.15, size: 44 },
  { left: '28%', top: '22%', color: '#B388FF', delay: 0.45, size: 48 },
  { left: '20%', top: '68%', color: '#80D8FF', delay: 0.25, size: 46 },
  { left: '26%', top: '84%', color: '#A7FFEB', delay: 0.55, size: 50 },

  { left: '72%', top: '12%', color: '#FFE57F', delay: 0.2, size: 46 },
  { left: '78%', top: '26%', color: '#FF9E80', delay: 0.5, size: 50 },
  { left: '74%', top: '66%', color: '#EA80FC', delay: 0.35, size: 48 },
  { left: '80%', top: '82%', color: '#FF8A80', delay: 0.65, size: 44 },

  { left: '92%', top: '6%', color: '#FFD600', delay: 0.1, size: 52 },
  { left: '86%', top: '16%', color: '#76FF03', delay: 0.3, size: 48 },
  { left: '94%', top: '30%', color: '#FF4081', delay: 0.5, size: 54 },
  { left: '88%', top: '44%', color: '#00E5FF', delay: 0.2, size: 46 },
  { left: '93%', top: '58%', color: '#E040FB', delay: 0.4, size: 50 },
  { left: '86%', top: '72%', color: '#FF9100', delay: 0.6, size: 48 },
  { left: '92%', top: '85%', color: '#69F0AE', delay: 0.35, size: 52 },
];

export default function RoomDecorations() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-20 w-screen h-screen">
      {/* 1. Fairy Lights / Garlands across the entire ceiling */}
      <div className="absolute top-0 left-0 right-0 h-10 flex justify-between px-2 sm:px-6 z-30">
        {Array.from({ length: 26 }).map((_, i) => (
          <motion.div
            key={`light-${i}`}
            animate={{
              opacity: [0.4, 1, 0.4],
              scale: [0.85, 1.3, 0.85],
            }}
            transition={{
              repeat: Infinity,
              duration: 1.1 + (i % 4) * 0.3,
              delay: (i * 0.12) % 1,
              ease: 'easeInOut',
            }}
            className="w-3 h-3 md:w-4 md:h-4 rounded-full shadow-md"
            style={{
              backgroundColor: ['#FFEB3B', '#FF4081', '#00E5FF', '#76FF03', '#E040FB', '#FF9100'][i % 6],
              boxShadow: `0 0 12px ${['#FFEB3B', '#FF4081', '#00E5FF', '#76FF03', '#E040FB', '#FF9100'][i % 6]}`,
            }}
          />
        ))}
      </div>

      {/* 2. Full-Width Hanging Bunting Banners */}
      <div className="absolute top-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 z-30 w-full max-w-5xl px-2">
        {/* ROW 1: HAPPY BIRTHDAY ❤️ */}
        <motion.div
          initial={{ y: -70, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 18 }}
          className="flex items-start justify-center gap-1 sm:gap-2 drop-shadow-lg w-full"
        >
          {BUNTING_FLAGS.map((flag, idx) => (
            <motion.div
              key={idx}
              animate={{ rotate: [-3, 3, -3] }}
              transition={{
                repeat: Infinity,
                duration: 2.2,
                delay: idx * 0.1,
                ease: 'easeInOut',
              }}
              className="flex flex-col items-center origin-top flex-1 max-w-[40px]"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-amber-400 -mb-0.5" />
              <div
                className="w-full h-7 sm:h-10 md:h-11 flex items-center justify-center font-bold text-xs sm:text-sm md:text-base shadow-sm"
                style={{
                  backgroundColor: flag.bg,
                  color: flag.textCol,
                  clipPath: 'polygon(0 0, 100% 0, 100% 82%, 50% 100%, 0 82%)',
                }}
              >
                <span className="-mt-1 font-rounded">{flag.text}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* ROW 2: SPANDANA 👑 */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 220, damping: 18, delay: 0.15 }}
          className="flex items-start justify-center gap-1 sm:gap-2.5 drop-shadow-xl"
        >
          {SPANDANA_FLAGS.map((flag, idx) => (
            <motion.div
              key={`spandana-${idx}`}
              animate={{ rotate: [3, -3, 3] }}
              transition={{
                repeat: Infinity,
                duration: 2,
                delay: idx * 0.12,
                ease: 'easeInOut',
              }}
              className="flex flex-col items-center origin-top w-6 sm:w-9 md:w-11"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-amber-300 -mb-0.5" />
              <div
                className="w-full h-8 sm:h-11 md:h-12 flex items-center justify-center font-black text-xs sm:text-base md:text-lg shadow-md border-t-2 border-amber-300"
                style={{
                  backgroundColor: flag.bg,
                  color: flag.textCol,
                  clipPath: 'polygon(0 0, 100% 0, 100% 82%, 50% 100%, 0 82%)',
                }}
              >
                <span className="-mt-1 font-rounded">{flag.text}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* 3. Floating Pastel Balloons ALL OVER the screen */}
      {BALLOONS.map((b, i) => (
        <motion.div
          key={`balloon-${i}`}
          initial={{ y: 150, opacity: 0, scale: 0.5 }}
          animate={{
            y: [0, -18, 0],
            rotate: [-5, 5, -5],
            opacity: 1,
            scale: 1,
          }}
          transition={{
            y: { repeat: Infinity, duration: 3.2 + (i % 4) * 0.5, ease: 'easeInOut' },
            rotate: { repeat: Infinity, duration: 4 + (i % 3) * 0.6, ease: 'easeInOut' },
            default: { delay: b.delay, type: 'spring', stiffness: 180 },
          }}
          style={{
            position: 'absolute',
            left: b.left,
            top: b.top,
          }}
          className="flex flex-col items-center filter drop-shadow-xl"
        >
          <div
            className="rounded-full relative"
            style={{
              width: b.size,
              height: b.size * 1.3,
              backgroundColor: b.color,
              boxShadow: `inset -4px -4px 8px rgba(0,0,0,0.18), inset 4px 4px 8px rgba(255,255,255,0.7)`,
            }}
          >
            <div className="absolute top-2 left-2 w-2.5 h-4 bg-white/70 rounded-full rotate-[-25deg]" />
          </div>
          <div className="w-2.5 h-2 -mt-0.5 rounded-sm" style={{ backgroundColor: b.color }} />
          <svg width="16" height="42" viewBox="0 0 16 42">
            <path d="M 8 0 Q 2 14 14 28 Q 2 35 8 42" fill="none" stroke="#BDBDBD" strokeWidth="1.5" />
          </svg>
        </motion.div>
      ))}

      {/* 4. Streamers on corners */}
      <div className="absolute top-12 left-4 text-3xl select-none animate-bounce">🎊</div>
      <div className="absolute top-12 right-4 text-3xl select-none animate-bounce" style={{ animationDelay: '0.3s' }}>🎉</div>
    </div>
  );
}
