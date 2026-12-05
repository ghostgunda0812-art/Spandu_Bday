'use client';

import { motion } from 'framer-motion';

// Cute Animated Cat with party hat
export function CatGuest({ delay = 0 }) {
  return (
    <motion.div
      initial={{ scale: 0, y: 30, opacity: 0 }}
      animate={{ scale: 1, y: 0, opacity: 1 }}
      transition={{ delay, type: 'spring', stiffness: 260, damping: 20 }}
      className="flex flex-col items-center"
    >
      <motion.div
        animate={{ y: [0, -6, 0], rotate: [-2, 2, -2] }}
        transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut', delay }}
        className="w-14 h-14 md:w-16 md:h-16 relative"
      >
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
          {/* Party Hat */}
          <polygon points="50,5 38,30 62,30" fill="#FF4081" stroke="#333" strokeWidth="2" />
          <circle cx="50" cy="5" r="4" fill="#FFD700" />
          <line x1="42" y1="20" x2="58" y2="20" stroke="#FFF" strokeWidth="2" />
          {/* Ears */}
          <polygon points="26,45 16,24 40,34" fill="#FFB74D" stroke="#333" strokeWidth="2.5" />
          <polygon points="25,41 20,29 34,35" fill="#FFE082" />
          <polygon points="74,45 84,24 60,34" fill="#FFB74D" stroke="#333" strokeWidth="2.5" />
          <polygon points="75,41 80,29 66,35" fill="#FFE082" />
          {/* Head */}
          <circle cx="50" cy="58" r="32" fill="#FFA726" stroke="#333" strokeWidth="2.5" />
          {/* Eyes (happy curves) */}
          <path d="M 36 54 Q 42 48 48 54" fill="none" stroke="#333" strokeWidth="3" strokeLinecap="round" />
          <path d="M 52 54 Q 58 48 64 54" fill="none" stroke="#333" strokeWidth="3" strokeLinecap="round" />
          {/* Blush */}
          <circle cx="34" cy="62" r="5" fill="#FF5252" opacity="0.6" />
          <circle cx="66" cy="62" r="5" fill="#FF5252" opacity="0.6" />
          {/* Nose & Mouth */}
          <polygon points="50,60 46,57 54,57" fill="#E91E63" />
          <path d="M 50 60 Q 46 66 43 64 M 50 60 Q 54 66 57 64" fill="none" stroke="#333" strokeWidth="2.5" strokeLinecap="round" />
          {/* Whiskers */}
          <line x1="22" y1="58" x2="32" y2="60" stroke="#333" strokeWidth="2" strokeLinecap="round" />
          <line x1="22" y1="64" x2="32" y2="63" stroke="#333" strokeWidth="2" strokeLinecap="round" />
          <line x1="78" y1="58" x2="68" y2="60" stroke="#333" strokeWidth="2" strokeLinecap="round" />
          <line x1="78" y1="64" x2="68" y2="63" stroke="#333" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </motion.div>
      <span className="text-[11px] font-bold text-pink-700 bg-pink-100/80 px-1.5 py-0.5 rounded-full mt-1">Cat 🐱</span>
    </motion.div>
  );
}

// Cute Dog with party hat
export function DogGuest({ delay = 0.1 }) {
  return (
    <motion.div
      initial={{ scale: 0, y: 30, opacity: 0 }}
      animate={{ scale: 1, y: 0, opacity: 1 }}
      transition={{ delay, type: 'spring', stiffness: 260, damping: 20 }}
      className="flex flex-col items-center"
    >
      <motion.div
        animate={{ y: [0, -7, 0], rotate: [2, -2, 2] }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut', delay }}
        className="w-14 h-14 md:w-16 md:h-16 relative"
      >
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
          {/* Party Hat */}
          <polygon points="50,6 40,28 60,28" fill="#00E5FF" stroke="#333" strokeWidth="2" />
          <circle cx="50" cy="6" r="3.5" fill="#FFEA00" />
          {/* Floppy Ears */}
          <ellipse cx="22" cy="52" rx="9" ry="18" fill="#8D6E63" stroke="#333" strokeWidth="2.5" transform="rotate(15 22 52)" />
          <ellipse cx="78" cy="52" rx="9" ry="18" fill="#8D6E63" stroke="#333" strokeWidth="2.5" transform="rotate(-15 78 52)" />
          {/* Head */}
          <circle cx="50" cy="56" r="30" fill="#D7CCC8" stroke="#333" strokeWidth="2.5" />
          {/* Eye patches */}
          <ellipse cx="40" cy="50" rx="7" ry="9" fill="#8D6E63" opacity="0.3" />
          {/* Eyes */}
          <circle cx="39" cy="50" r="4" fill="#333" />
          <circle cx="41" cy="48" r="1.5" fill="#FFF" />
          <circle cx="61" cy="50" r="4" fill="#333" />
          <circle cx="63" cy="48" r="1.5" fill="#FFF" />
          {/* Snout */}
          <ellipse cx="50" cy="64" rx="13" ry="10" fill="#EFEBE9" stroke="#333" strokeWidth="2" />
          <ellipse cx="50" cy="59" rx="5" ry="3.5" fill="#3E2723" />
          {/* Tongue sticking out */}
          <path d="M 47 68 Q 50 78 53 68 Z" fill="#FF5252" stroke="#333" strokeWidth="1.5" />
          {/* Smile line */}
          <path d="M 45 64 Q 50 67 55 64" fill="none" stroke="#333" strokeWidth="2" />
        </svg>
      </motion.div>
      <span className="text-[11px] font-bold text-amber-800 bg-amber-100/80 px-1.5 py-0.5 rounded-full mt-1">Dog 🐶</span>
    </motion.div>
  );
}

// Cute Rabbit with party hat
export function RabbitGuest({ delay = 0.2 }) {
  return (
    <motion.div
      initial={{ scale: 0, y: 30, opacity: 0 }}
      animate={{ scale: 1, y: 0, opacity: 1 }}
      transition={{ delay, type: 'spring', stiffness: 260, damping: 20 }}
      className="flex flex-col items-center"
    >
      <motion.div
        animate={{ y: [0, -8, 0], scale: [1, 1.05, 1] }}
        transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut', delay }}
        className="w-14 h-14 md:w-16 md:h-16 relative"
      >
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
          {/* Tall Ears */}
          <ellipse cx="36" cy="24" rx="7" ry="20" fill="#FFFFFF" stroke="#333" strokeWidth="2.5" transform="rotate(-10 36 24)" />
          <ellipse cx="36" cy="24" rx="3.5" ry="14" fill="#FF80AB" transform="rotate(-10 36 24)" />
          <ellipse cx="64" cy="24" rx="7" ry="20" fill="#FFFFFF" stroke="#333" strokeWidth="2.5" transform="rotate(10 64 24)" />
          <ellipse cx="64" cy="24" rx="3.5" ry="14" fill="#FF80AB" transform="rotate(10 64 24)" />
          {/* Party Hat */}
          <polygon points="50,10 42,32 58,32" fill="#7C4DFF" stroke="#333" strokeWidth="2" />
          <circle cx="50" cy="10" r="3" fill="#FFD700" />
          {/* Head */}
          <circle cx="50" cy="58" r="28" fill="#FFFFFF" stroke="#333" strokeWidth="2.5" />
          {/* Cheeks */}
          <circle cx="34" cy="62" r="5" fill="#FF80AB" opacity="0.6" />
          <circle cx="66" cy="62" r="5" fill="#FF80AB" opacity="0.6" />
          {/* Eyes */}
          <circle cx="40" cy="52" r="3.5" fill="#333" />
          <circle cx="41.5" cy="50.5" r="1.2" fill="#FFF" />
          <circle cx="60" cy="52" r="3.5" fill="#333" />
          <circle cx="61.5" cy="50.5" r="1.2" fill="#FFF" />
          {/* Nose & Mouth */}
          <ellipse cx="50" cy="59" rx="3" ry="2" fill="#FF4081" />
          <path d="M 50 61 Q 46 66 43 64 M 50 61 Q 54 66 57 64" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round" />
          {/* Teeth */}
          <rect x="48" y="64" width="4" height="4" rx="1" fill="#FFF" stroke="#333" strokeWidth="1" />
        </svg>
      </motion.div>
      <span className="text-[11px] font-bold text-purple-700 bg-purple-100/80 px-1.5 py-0.5 rounded-full mt-1">Rabbit 🐰</span>
    </motion.div>
  );
}

// Cute Elephant with party hat
export function ElephantGuest({ delay = 0.3 }) {
  return (
    <motion.div
      initial={{ scale: 0, y: 30, opacity: 0 }}
      animate={{ scale: 1, y: 0, opacity: 1 }}
      transition={{ delay, type: 'spring', stiffness: 260, damping: 20 }}
      className="flex flex-col items-center"
    >
      <motion.div
        animate={{ y: [0, -5, 0], rotate: [-1, 1, -1] }}
        transition={{ repeat: Infinity, duration: 2.4, ease: 'easeInOut', delay }}
        className="w-14 h-14 md:w-16 md:h-16 relative"
      >
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
          {/* Giant Ears */}
          <circle cx="22" cy="52" r="18" fill="#90CAF9" stroke="#333" strokeWidth="2.5" />
          <circle cx="23" cy="52" r="11" fill="#F48FB1" opacity="0.6" />
          <circle cx="78" cy="52" r="18" fill="#90CAF9" stroke="#333" strokeWidth="2.5" />
          <circle cx="77" cy="52" r="11" fill="#F48FB1" opacity="0.6" />
          {/* Party Hat */}
          <polygon points="50,6 40,28 60,28" fill="#00E676" stroke="#333" strokeWidth="2" />
          <circle cx="50" cy="6" r="3.5" fill="#FF1744" />
          {/* Head */}
          <circle cx="50" cy="56" r="28" fill="#90CAF9" stroke="#333" strokeWidth="2.5" />
          {/* Eyes */}
          <circle cx="39" cy="48" r="3.5" fill="#333" />
          <circle cx="40.5" cy="46.5" r="1.2" fill="#FFF" />
          <circle cx="61" cy="48" r="3.5" fill="#333" />
          <circle cx="62.5" cy="46.5" r="1.2" fill="#FFF" />
          {/* Cute Upward Trunk */}
          <path
            d="M 46 58 C 45 68, 48 76, 56 75 C 64 74, 62 64, 57 64"
            fill="none"
            stroke="#90CAF9"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M 46 58 C 45 68, 48 76, 56 75 C 64 74, 62 64, 57 64"
            fill="none"
            stroke="#333"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* Sparkles from trunk */}
          <text x="64" y="60" fontSize="10">✨</text>
        </svg>
      </motion.div>
      <span className="text-[11px] font-bold text-sky-700 bg-sky-100/80 px-1.5 py-0.5 rounded-full mt-1">Elephant 🐘</span>
    </motion.div>
  );
}

// Cute Lion with party crown
export function LionGuest({ delay = 0.4 }) {
  return (
    <motion.div
      initial={{ scale: 0, y: 30, opacity: 0 }}
      animate={{ scale: 1, y: 0, opacity: 1 }}
      transition={{ delay, type: 'spring', stiffness: 260, damping: 20 }}
      className="flex flex-col items-center"
    >
      <motion.div
        animate={{ y: [0, -6, 0], rotate: [1, -1, 1] }}
        transition={{ repeat: Infinity, duration: 2.1, ease: 'easeInOut', delay }}
        className="w-14 h-14 md:w-16 md:h-16 relative"
      >
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
          {/* Fluffy Mane */}
          <circle cx="50" cy="56" r="34" fill="#E65100" stroke="#333" strokeWidth="2.5" />
          {/* Crown */}
          <polygon points="38,28 43,14 50,22 57,14 62,28" fill="#FFD700" stroke="#333" strokeWidth="2" />
          <circle cx="43" cy="14" r="2" fill="#E91E63" />
          <circle cx="50" cy="22" r="2" fill="#2196F3" />
          <circle cx="57" cy="14" r="2" fill="#4CAF50" />
          {/* Head */}
          <circle cx="50" cy="56" r="24" fill="#FFB300" stroke="#333" strokeWidth="2.5" />
          {/* Ears */}
          <circle cx="30" cy="40" r="7" fill="#FFB300" stroke="#333" strokeWidth="2" />
          <circle cx="30" cy="40" r="4" fill="#FFE082" />
          <circle cx="70" cy="40" r="7" fill="#FFB300" stroke="#333" strokeWidth="2" />
          <circle cx="70" cy="40" r="4" fill="#FFE082" />
          {/* Eyes */}
          <circle cx="41" cy="52" r="3.5" fill="#333" />
          <circle cx="42.5" cy="50.5" r="1.2" fill="#FFF" />
          <circle cx="59" cy="52" r="3.5" fill="#333" />
          <circle cx="60.5" cy="50.5" r="1.2" fill="#FFF" />
          {/* Nose */}
          <polygon points="50,60 46,56 54,56" fill="#3E2723" />
          {/* Cheerful Smile */}
          <path d="M 45 61 Q 50 67 55 61" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </motion.div>
      <span className="text-[11px] font-bold text-orange-700 bg-orange-100/80 px-1.5 py-0.5 rounded-full mt-1">Lion 🦁</span>
    </motion.div>
  );
}

// Cute Tiger with party hat
export function TigerGuest({ delay = 0.5 }) {
  return (
    <motion.div
      initial={{ scale: 0, y: 30, opacity: 0 }}
      animate={{ scale: 1, y: 0, opacity: 1 }}
      transition={{ delay, type: 'spring', stiffness: 260, damping: 20 }}
      className="flex flex-col items-center"
    >
      <motion.div
        animate={{ y: [0, -7, 0], scale: [1, 1.04, 1] }}
        transition={{ repeat: Infinity, duration: 1.9, ease: 'easeInOut', delay }}
        className="w-14 h-14 md:w-16 md:h-16 relative"
      >
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
          {/* Party Hat */}
          <polygon points="50,6 40,28 60,28" fill="#FF6D00" stroke="#333" strokeWidth="2" />
          <circle cx="50" cy="6" r="3.5" fill="#00E5FF" />
          {/* Ears */}
          <circle cx="28" cy="40" r="8" fill="#FF9800" stroke="#333" strokeWidth="2.5" />
          <circle cx="28" cy="40" r="4" fill="#FFE0B2" />
          <circle cx="72" cy="40" r="8" fill="#FF9800" stroke="#333" strokeWidth="2.5" />
          <circle cx="72" cy="40" r="4" fill="#FFE0B2" />
          {/* Head */}
          <circle cx="50" cy="56" r="28" fill="#FF9800" stroke="#333" strokeWidth="2.5" />
          {/* Tiger Stripes */}
          <path d="M 50 30 L 50 38 M 45 33 L 48 40 M 55 33 L 52 40" stroke="#212121" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 24 52 L 32 54 M 24 60 L 33 60" stroke="#212121" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 76 52 L 68 54 M 76 60 L 67 60" stroke="#212121" strokeWidth="2.5" strokeLinecap="round" />
          {/* White Snout Area */}
          <ellipse cx="50" cy="64" rx="14" ry="10" fill="#FFF8E1" stroke="#333" strokeWidth="1.5" />
          {/* Eyes */}
          <circle cx="39" cy="50" r="3.5" fill="#333" />
          <circle cx="40.5" cy="48.5" r="1.2" fill="#FFF" />
          <circle cx="61" cy="50" r="3.5" fill="#333" />
          <circle cx="62.5" cy="48.5" r="1.2" fill="#FFF" />
          {/* Nose & Smile */}
          <polygon points="50,61 46,58 54,58" fill="#E91E63" />
          <path d="M 45 64 Q 50 68 55 64" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </motion.div>
      <span className="text-[11px] font-bold text-amber-700 bg-amber-100/80 px-1.5 py-0.5 rounded-full mt-1">Tiger 🐯</span>
    </motion.div>
  );
}

// All Animals Row Component
export function AllAnimalsRow() {
  return (
    <div className="w-full grid grid-cols-6 gap-1 md:gap-2 justify-items-center items-end py-2 px-1 bg-white/70 backdrop-blur-md rounded-2xl border border-pink-200/80 shadow-lg">
      <CatGuest delay={0.05} />
      <DogGuest delay={0.15} />
      <RabbitGuest delay={0.25} />
      <ElephantGuest delay={0.35} />
      <LionGuest delay={0.45} />
      <TigerGuest delay={0.55} />
    </div>
  );
}
