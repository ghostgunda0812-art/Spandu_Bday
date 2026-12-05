'use client';

import { motion } from 'framer-motion';

// 1. Full Body Cat
export function CatFullBody({ delay = 0.1 }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay, type: 'spring', stiffness: 220, damping: 18 }}
      className="flex flex-col items-center"
    >
      <motion.div
        animate={{ y: [0, -6, 0], rotate: [-1.5, 1.5, -1.5] }}
        transition={{ repeat: Infinity, duration: 2.2, delay, ease: 'easeInOut' }}
        className="w-16 h-24 md:w-20 md:h-28 relative filter drop-shadow-md"
      >
        <svg viewBox="0 0 100 140" className="w-full h-full">
          {/* Party Hat */}
          <polygon points="50,4 38,24 62,24" fill="#FF4081" stroke="#333" strokeWidth="2" />
          <circle cx="50" cy="4" r="3.5" fill="#FFD700" />
          {/* Ears */}
          <polygon points="30,34 20,16 42,26" fill="#FFA726" stroke="#333" strokeWidth="2" />
          <polygon points="70,34 80,16 58,26" fill="#FFA726" stroke="#333" strokeWidth="2" />
          {/* Head */}
          <circle cx="50" cy="42" r="24" fill="#FFA726" stroke="#333" strokeWidth="2" />
          {/* Eyes */}
          <circle cx="42" cy="38" r="3" fill="#333" />
          <circle cx="58" cy="38" r="3" fill="#333" />
          <polygon points="50,45 47,43 53,43" fill="#E91E63" />
          <path d="M 46 47 Q 50 51 54 47" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round" />
          {/* Body */}
          <ellipse cx="50" cy="85" rx="18" ry="24" fill="#FFA726" stroke="#333" strokeWidth="2" />
          <ellipse cx="50" cy="85" rx="11" ry="16" fill="#FFE0B2" />
          {/* Paws holding party noisemaker */}
          <ellipse cx="38" cy="74" rx="5" ry="7" fill="#FFA726" stroke="#333" strokeWidth="1.5" />
          <ellipse cx="62" cy="74" rx="5" ry="7" fill="#FFA726" stroke="#333" strokeWidth="1.5" />
          {/* Party Horn */}
          <path d="M 50 49 L 68 55 L 67 60 L 50 52 Z" fill="#FFD700" stroke="#333" strokeWidth="1.5" />
          {/* Legs & Feet */}
          <ellipse cx="40" cy="112" rx="7" ry="10" fill="#FFA726" stroke="#333" strokeWidth="2" />
          <ellipse cx="60" cy="112" rx="7" ry="10" fill="#FFA726" stroke="#333" strokeWidth="2" />
          {/* Tail */}
          <path d="M 66 95 Q 85 90 82 72" fill="none" stroke="#FFA726" strokeWidth="6" strokeLinecap="round" />
          <path d="M 66 95 Q 85 90 82 72" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </motion.div>
      <span className="text-[10px] md:text-xs font-bold text-pink-700 bg-white/90 px-1.5 py-0.5 rounded-full shadow-xs mt-0.5">Cat 🐱</span>
    </motion.div>
  );
}

// 2. Full Body Dog
export function DogFullBody({ delay = 0.15 }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay, type: 'spring', stiffness: 220, damping: 18 }}
      className="flex flex-col items-center"
    >
      <motion.div
        animate={{ y: [0, -7, 0], rotate: [1.5, -1.5, 1.5] }}
        transition={{ repeat: Infinity, duration: 2, delay, ease: 'easeInOut' }}
        className="w-16 h-24 md:w-20 md:h-28 relative filter drop-shadow-md"
      >
        <svg viewBox="0 0 100 140" className="w-full h-full">
          {/* Party Hat */}
          <polygon points="50,4 40,24 60,24" fill="#00E5FF" stroke="#333" strokeWidth="2" />
          <circle cx="50" cy="4" r="3.5" fill="#FFEA00" />
          {/* Floppy Ears */}
          <ellipse cx="28" cy="42" rx="7" ry="15" fill="#8D6E63" stroke="#333" strokeWidth="2" transform="rotate(20 28 42)" />
          <ellipse cx="72" cy="42" rx="7" ry="15" fill="#8D6E63" stroke="#333" strokeWidth="2" transform="rotate(-20 72 42)" />
          {/* Head */}
          <circle cx="50" cy="44" r="23" fill="#D7CCC8" stroke="#333" strokeWidth="2" />
          <ellipse cx="40" cy="40" rx="5" ry="7" fill="#8D6E63" opacity="0.4" />
          <circle cx="40" cy="40" r="3" fill="#333" />
          <circle cx="60" cy="40" r="3" fill="#333" />
          <ellipse cx="50" cy="50" rx="9" ry="7" fill="#FFF" stroke="#333" strokeWidth="1.5" />
          <ellipse cx="50" cy="47" rx="4" ry="2.5" fill="#3E2723" />
          <path d="M 48 53 Q 50 60 52 53" fill="#FF5252" />
          {/* Bow Tie */}
          <polygon points="43,67 57,67 50,71" fill="#FF1744" stroke="#333" strokeWidth="1" />
          <polygon points="43,75 57,75 50,71" fill="#FF1744" stroke="#333" strokeWidth="1" />
          <circle cx="50" cy="71" r="2.5" fill="#FFEA00" />
          {/* Body */}
          <ellipse cx="50" cy="88" rx="19" ry="22" fill="#D7CCC8" stroke="#333" strokeWidth="2" />
          <ellipse cx="50" cy="88" rx="11" ry="14" fill="#EFEBE9" />
          {/* Paws */}
          <circle cx="36" cy="80" r="5.5" fill="#D7CCC8" stroke="#333" strokeWidth="1.5" />
          <circle cx="64" cy="80" r="5.5" fill="#D7CCC8" stroke="#333" strokeWidth="1.5" />
          {/* Feet */}
          <ellipse cx="38" cy="113" rx="8" ry="10" fill="#D7CCC8" stroke="#333" strokeWidth="2" />
          <ellipse cx="62" cy="113" rx="8" ry="10" fill="#D7CCC8" stroke="#333" strokeWidth="2" />
          {/* Wagging Tail */}
          <path d="M 68 98 Q 88 100 84 80" fill="none" stroke="#D7CCC8" strokeWidth="6" strokeLinecap="round" />
          <path d="M 68 98 Q 88 100 84 80" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </motion.div>
      <span className="text-[10px] md:text-xs font-bold text-amber-800 bg-white/90 px-1.5 py-0.5 rounded-full shadow-xs mt-0.5">Dog 🐶</span>
    </motion.div>
  );
}

// 3. Full Body Rabbit
export function RabbitFullBody({ delay = 0.2 }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay, type: 'spring', stiffness: 220, damping: 18 }}
      className="flex flex-col items-center"
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8, delay, ease: 'easeInOut' }}
        className="w-16 h-24 md:w-20 md:h-28 relative filter drop-shadow-md"
      >
        <svg viewBox="0 0 100 140" className="w-full h-full">
          {/* Long Ears */}
          <ellipse cx="38" cy="20" rx="6" ry="18" fill="#FFF" stroke="#333" strokeWidth="2" transform="rotate(-10 38 20)" />
          <ellipse cx="38" cy="20" rx="3" ry="12" fill="#FF80AB" transform="rotate(-10 38 20)" />
          <ellipse cx="62" cy="20" rx="6" ry="18" fill="#FFF" stroke="#333" strokeWidth="2" transform="rotate(10 62 20)" />
          <ellipse cx="62" cy="20" rx="3" ry="12" fill="#FF80AB" transform="rotate(10 62 20)" />
          {/* Party Hat */}
          <polygon points="50,12 42,28 58,28" fill="#AB47BC" stroke="#333" strokeWidth="2" />
          <circle cx="50" cy="12" r="3" fill="#FFEB3B" />
          {/* Head */}
          <circle cx="50" cy="46" r="22" fill="#FFF" stroke="#333" strokeWidth="2" />
          <circle cx="42" cy="42" r="3" fill="#333" />
          <circle cx="58" cy="42" r="3" fill="#333" />
          <circle cx="36" cy="49" r="4" fill="#FF80AB" opacity="0.5" />
          <circle cx="64" cy="49" r="4" fill="#FF80AB" opacity="0.5" />
          <ellipse cx="50" cy="48" rx="2.5" ry="2" fill="#FF4081" />
          {/* Body */}
          <ellipse cx="50" cy="88" rx="18" ry="23" fill="#FFF" stroke="#333" strokeWidth="2" />
          <ellipse cx="50" cy="88" rx="11" ry="15" fill="#FFEBF0" />
          {/* Paws holding balloon string */}
          <circle cx="38" cy="78" r="5" fill="#FFF" stroke="#333" strokeWidth="1.5" />
          <circle cx="62" cy="78" r="5" fill="#FFF" stroke="#333" strokeWidth="1.5" />
          {/* Mini Balloon held by bunny */}
          <line x1="62" y1="78" x2="82" y2="35" stroke="#9E9E9E" strokeWidth="1.5" />
          <ellipse cx="84" cy="28" rx="9" ry="11" fill="#FF4081" />
          {/* Feet */}
          <ellipse cx="38" cy="115" rx="9" ry="8" fill="#FFF" stroke="#333" strokeWidth="2" />
          <ellipse cx="62" cy="115" rx="9" ry="8" fill="#FFF" stroke="#333" strokeWidth="2" />
        </svg>
      </motion.div>
      <span className="text-[10px] md:text-xs font-bold text-purple-700 bg-white/90 px-1.5 py-0.5 rounded-full shadow-xs mt-0.5">Rabbit 🐰</span>
    </motion.div>
  );
}

// 4. Full Body Elephant
export function ElephantFullBody({ delay = 0.25 }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay, type: 'spring', stiffness: 220, damping: 18 }}
      className="flex flex-col items-center"
    >
      <motion.div
        animate={{ y: [0, -5, 0], rotate: [-1, 1, -1] }}
        transition={{ repeat: Infinity, duration: 2.3, delay, ease: 'easeInOut' }}
        className="w-16 h-24 md:w-20 md:h-28 relative filter drop-shadow-md"
      >
        <svg viewBox="0 0 100 140" className="w-full h-full">
          {/* Giant Ears */}
          <ellipse cx="26" cy="42" rx="14" ry="16" fill="#90CAF9" stroke="#333" strokeWidth="2" />
          <ellipse cx="26" cy="42" rx="8" ry="10" fill="#F48FB1" opacity="0.6" />
          <ellipse cx="74" cy="42" rx="14" ry="16" fill="#90CAF9" stroke="#333" strokeWidth="2" />
          <ellipse cx="74" cy="42" rx="8" ry="10" fill="#F48FB1" opacity="0.6" />
          {/* Party Hat */}
          <polygon points="50,4 40,24 60,24" fill="#00E676" stroke="#333" strokeWidth="2" />
          <circle cx="50" cy="4" r="3.5" fill="#FF1744" />
          {/* Head */}
          <circle cx="50" cy="46" r="23" fill="#90CAF9" stroke="#333" strokeWidth="2" />
          <circle cx="42" cy="40" r="3" fill="#333" />
          <circle cx="58" cy="40" r="3" fill="#333" />
          {/* Raised Trunk spraying heart */}
          <path d="M 47 50 Q 48 64 56 64 Q 65 62 64 48 Q 63 38 72 38" fill="none" stroke="#90CAF9" strokeWidth="7" strokeLinecap="round" />
          <path d="M 47 50 Q 48 64 56 64 Q 65 62 64 48 Q 63 38 72 38" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round" />
          <text x="73" y="34" fontSize="12">💖</text>
          {/* Body */}
          <ellipse cx="50" cy="88" rx="22" ry="24" fill="#90CAF9" stroke="#333" strokeWidth="2" />
          <ellipse cx="50" cy="88" rx="13" ry="16" fill="#BBDEFB" />
          {/* Sturdy Legs */}
          <rect x="34" y="102" width="12" height="18" rx="5" fill="#90CAF9" stroke="#333" strokeWidth="2" />
          <rect x="54" y="102" width="12" height="18" rx="5" fill="#90CAF9" stroke="#333" strokeWidth="2" />
        </svg>
      </motion.div>
      <span className="text-[10px] md:text-xs font-bold text-sky-700 bg-white/90 px-1.5 py-0.5 rounded-full shadow-xs mt-0.5">Elephant 🐘</span>
    </motion.div>
  );
}

// 5. Full Body Panda
export function PandaFullBody({ delay = 0.3 }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay, type: 'spring', stiffness: 220, damping: 18 }}
      className="flex flex-col items-center"
    >
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ repeat: Infinity, duration: 2.1, delay, ease: 'easeInOut' }}
        className="w-16 h-24 md:w-20 md:h-28 relative filter drop-shadow-md"
      >
        <svg viewBox="0 0 100 140" className="w-full h-full">
          {/* Black Ears */}
          <circle cx="32" cy="28" r="8" fill="#212121" stroke="#333" strokeWidth="1.5" />
          <circle cx="68" cy="28" r="8" fill="#212121" stroke="#333" strokeWidth="1.5" />
          {/* Party Hat */}
          <polygon points="50,4 40,24 60,24" fill="#FF6D00" stroke="#333" strokeWidth="2" />
          <circle cx="50" cy="4" r="3" fill="#00E5FF" />
          {/* Head */}
          <circle cx="50" cy="44" r="23" fill="#FFF" stroke="#333" strokeWidth="2" />
          {/* Eye patches */}
          <ellipse cx="40" cy="42" rx="6" ry="7" fill="#212121" transform="rotate(-15 40 42)" />
          <ellipse cx="60" cy="42" rx="6" ry="7" fill="#212121" transform="rotate(15 60 42)" />
          <circle cx="41" cy="41" r="2" fill="#FFF" />
          <circle cx="59" cy="41" r="2" fill="#FFF" />
          <ellipse cx="50" cy="50" rx="3.5" ry="2.5" fill="#212121" />
          {/* Body */}
          <ellipse cx="50" cy="88" rx="20" ry="24" fill="#FFF" stroke="#333" strokeWidth="2" />
          <ellipse cx="50" cy="88" rx="14" ry="16" fill="#F5F5F5" />
          {/* Black Arms */}
          <ellipse cx="30" cy="78" rx="7" ry="11" fill="#212121" stroke="#333" strokeWidth="1.5" transform="rotate(25 30 78)" />
          <ellipse cx="70" cy="78" rx="7" ry="11" fill="#212121" stroke="#333" strokeWidth="1.5" transform="rotate(-25 70 78)" />
          {/* Feet */}
          <ellipse cx="38" cy="114" rx="8" ry="9" fill="#212121" stroke="#333" strokeWidth="1.5" />
          <ellipse cx="62" cy="114" rx="8" ry="9" fill="#212121" stroke="#333" strokeWidth="1.5" />
        </svg>
      </motion.div>
      <span className="text-[10px] md:text-xs font-bold text-gray-800 bg-white/90 px-1.5 py-0.5 rounded-full shadow-xs mt-0.5">Panda 🐼</span>
    </motion.div>
  );
}

// 6. Full Body Penguin
export function PenguinFullBody({ delay = 0.35 }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay, type: 'spring', stiffness: 220, damping: 18 }}
      className="flex flex-col items-center"
    >
      <motion.div
        animate={{ y: [0, -6, 0], rotate: [2, -2, 2] }}
        transition={{ repeat: Infinity, duration: 1.9, delay, ease: 'easeInOut' }}
        className="w-16 h-24 md:w-20 md:h-28 relative filter drop-shadow-md"
      >
        <svg viewBox="0 0 100 140" className="w-full h-full">
          {/* Party Hat */}
          <polygon points="50,6 40,24 60,24" fill="#E91E63" stroke="#333" strokeWidth="2" />
          <circle cx="50" cy="6" r="3" fill="#FFD700" />
          {/* Penguin Body (Tuxedo) */}
          <ellipse cx="50" cy="70" rx="23" ry="36" fill="#263238" stroke="#333" strokeWidth="2" />
          {/* White Belly */}
          <ellipse cx="50" cy="72" rx="15" ry="28" fill="#FFF" />
          {/* Eyes */}
          <circle cx="43" cy="42" r="3" fill="#333" />
          <circle cx="57" cy="42" r="3" fill="#333" />
          {/* Beak */}
          <polygon points="50,46 44,52 56,52" fill="#FF9800" stroke="#333" strokeWidth="1" />
          {/* Red Bow Tie */}
          <polygon points="44,57 56,57 50,61" fill="#D50000" />
          <polygon points="44,65 56,65 50,61" fill="#D50000" />
          <circle cx="50" cy="61" r="2" fill="#FFD600" />
          {/* Flippers */}
          <ellipse cx="25" cy="72" rx="5" ry="16" fill="#263238" stroke="#333" strokeWidth="1.5" transform="rotate(20 25 72)" />
          <ellipse cx="75" cy="72" rx="5" ry="16" fill="#263238" stroke="#333" strokeWidth="1.5" transform="rotate(-20 75 72)" />
          {/* Orange Feet */}
          <ellipse cx="40" cy="110" rx="8" ry="6" fill="#FF9800" stroke="#333" strokeWidth="1.5" />
          <ellipse cx="60" cy="110" rx="8" ry="6" fill="#FF9800" stroke="#333" strokeWidth="1.5" />
        </svg>
      </motion.div>
      <span className="text-[10px] md:text-xs font-bold text-slate-800 bg-white/90 px-1.5 py-0.5 rounded-full shadow-xs mt-0.5">Penguin 🐧</span>
    </motion.div>
  );
}

// 7. Full Body Lion
export function LionFullBody({ delay = 0.4 }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay, type: 'spring', stiffness: 220, damping: 18 }}
      className="flex flex-col items-center"
    >
      <motion.div
        animate={{ y: [0, -6, 0], rotate: [-1.5, 1.5, -1.5] }}
        transition={{ repeat: Infinity, duration: 2.2, delay, ease: 'easeInOut' }}
        className="w-16 h-24 md:w-20 md:h-28 relative filter drop-shadow-md"
      >
        <svg viewBox="0 0 100 140" className="w-full h-full">
          {/* Mane */}
          <circle cx="50" cy="44" r="28" fill="#E65100" stroke="#333" strokeWidth="2" />
          {/* Crown */}
          <polygon points="38,20 43,8 50,15 57,8 62,20" fill="#FFD700" stroke="#333" strokeWidth="1.5" />
          <circle cx="50" cy="15" r="2" fill="#E91E63" />
          {/* Head */}
          <circle cx="50" cy="44" r="20" fill="#FFB300" stroke="#333" strokeWidth="2" />
          <circle cx="42" cy="40" r="3" fill="#333" />
          <circle cx="58" cy="40" r="3" fill="#333" />
          <polygon points="50,47 47,44 53,44" fill="#3E2723" />
          <path d="M 46 49 Q 50 54 54 49" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round" />
          {/* Body */}
          <ellipse cx="50" cy="88" rx="19" ry="24" fill="#FFB300" stroke="#333" strokeWidth="2" />
          <ellipse cx="50" cy="88" rx="11" ry="16" fill="#FFE082" />
          {/* Paws */}
          <circle cx="36" cy="80" r="5.5" fill="#FFB300" stroke="#333" strokeWidth="1.5" />
          <circle cx="64" cy="80" r="5.5" fill="#FFB300" stroke="#333" strokeWidth="1.5" />
          {/* Feet */}
          <ellipse cx="38" cy="114" rx="8" ry="9" fill="#FFB300" stroke="#333" strokeWidth="2" />
          <ellipse cx="62" cy="114" rx="8" ry="9" fill="#FFB300" stroke="#333" strokeWidth="2" />
          {/* Tufted Tail */}
          <path d="M 66 98 Q 88 100 84 80" fill="none" stroke="#FFB300" strokeWidth="5" strokeLinecap="round" />
          <circle cx="84" cy="78" r="4.5" fill="#E65100" />
        </svg>
      </motion.div>
      <span className="text-[10px] md:text-xs font-bold text-orange-700 bg-white/90 px-1.5 py-0.5 rounded-full shadow-xs mt-0.5">Lion 🦁</span>
    </motion.div>
  );
}

// 8. Full Body Tiger
export function TigerFullBody({ delay = 0.45 }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay, type: 'spring', stiffness: 220, damping: 18 }}
      className="flex flex-col items-center"
    >
      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ repeat: Infinity, duration: 2, delay, ease: 'easeInOut' }}
        className="w-16 h-24 md:w-20 md:h-28 relative filter drop-shadow-md"
      >
        <svg viewBox="0 0 100 140" className="w-full h-full">
          {/* Party Hat */}
          <polygon points="50,4 40,24 60,24" fill="#00E5FF" stroke="#333" strokeWidth="2" />
          <circle cx="50" cy="4" r="3.5" fill="#FFD700" />
          {/* Ears */}
          <circle cx="32" cy="30" r="7" fill="#FF9800" stroke="#333" strokeWidth="2" />
          <circle cx="68" cy="30" r="7" fill="#FF9800" stroke="#333" strokeWidth="2" />
          {/* Head */}
          <circle cx="50" cy="44" r="23" fill="#FF9800" stroke="#333" strokeWidth="2" />
          {/* Stripes */}
          <path d="M 50 24 L 50 32 M 45 27 L 48 34 M 55 27 L 52 34" stroke="#212121" strokeWidth="2" strokeLinecap="round" />
          <path d="M 28 42 L 35 44 M 72 42 L 65 44" stroke="#212121" strokeWidth="2" strokeLinecap="round" />
          <circle cx="41" cy="41" r="3" fill="#333" />
          <circle cx="59" cy="41" r="3" fill="#333" />
          <ellipse cx="50" cy="51" rx="9" ry="6" fill="#FFF8E1" />
          <polygon points="50,48 47,46 53,46" fill="#E91E63" />
          {/* Body */}
          <ellipse cx="50" cy="88" rx="19" ry="24" fill="#FF9800" stroke="#333" strokeWidth="2" />
          <ellipse cx="50" cy="88" rx="11" ry="16" fill="#FFF8E1" />
          <path d="M 33 82 L 40 84 M 67 82 L 60 84" stroke="#212121" strokeWidth="2" strokeLinecap="round" />
          {/* Paws */}
          <circle cx="36" cy="80" r="5.5" fill="#FF9800" stroke="#333" strokeWidth="1.5" />
          <circle cx="64" cy="80" r="5.5" fill="#FF9800" stroke="#333" strokeWidth="1.5" />
          {/* Feet */}
          <ellipse cx="38" cy="114" rx="8" ry="9" fill="#FF9800" stroke="#333" strokeWidth="2" />
          <ellipse cx="62" cy="114" rx="8" ry="9" fill="#FF9800" stroke="#333" strokeWidth="2" />
        </svg>
      </motion.div>
      <span className="text-[10px] md:text-xs font-bold text-amber-700 bg-white/90 px-1.5 py-0.5 rounded-full shadow-xs mt-0.5">Tiger 🐯</span>
    </motion.div>
  );
}

// 9. Full Body Giraffe
export function GiraffeFullBody({ delay = 0.5 }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay, type: 'spring', stiffness: 220, damping: 18 }}
      className="flex flex-col items-center"
    >
      <motion.div
        animate={{ y: [0, -5, 0], rotate: [1, -1, 1] }}
        transition={{ repeat: Infinity, duration: 2.4, delay, ease: 'easeInOut' }}
        className="w-16 h-24 md:w-20 md:h-28 relative filter drop-shadow-md"
      >
        <svg viewBox="0 0 100 140" className="w-full h-full">
          {/* Party Hat */}
          <polygon points="50,2 42,18 58,18" fill="#E040FB" stroke="#333" strokeWidth="2" />
          <circle cx="50" cy="2" r="3" fill="#FFEB3B" />
          {/* Ossicones */}
          <line x1="43" y1="20" x2="38" y2="12" stroke="#333" strokeWidth="2" />
          <circle cx="38" cy="12" r="2.5" fill="#795548" />
          <line x1="57" y1="20" x2="62" y2="12" stroke="#333" strokeWidth="2" />
          <circle cx="62" cy="12" r="2.5" fill="#795548" />
          {/* Head */}
          <circle cx="50" cy="28" r="16" fill="#FFEE58" stroke="#333" strokeWidth="2" />
          <circle cx="44" cy="26" r="2.5" fill="#333" />
          <circle cx="56" cy="26" r="2.5" fill="#333" />
          <ellipse cx="50" cy="36" rx="8" ry="6" fill="#FFF59D" />
          {/* Long Neck */}
          <rect x="44" y="42" width="12" height="36" fill="#FFEE58" stroke="#333" strokeWidth="2" />
          {/* Spots on neck */}
          <circle cx="48" cy="50" r="3" fill="#D84315" />
          <circle cx="53" cy="62" r="3.5" fill="#D84315" />
          <circle cx="47" cy="72" r="3" fill="#D84315" />
          {/* Body */}
          <ellipse cx="50" cy="95" rx="18" ry="18" fill="#FFEE58" stroke="#333" strokeWidth="2" />
          <circle cx="55" cy="94" r="4" fill="#D84315" />
          {/* Long Legs */}
          <line x1="42" y1="110" x2="42" y2="128" stroke="#FFEE58" strokeWidth="5" strokeLinecap="round" />
          <line x1="42" y1="110" x2="42" y2="128" stroke="#333" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="58" y1="110" x2="58" y2="128" stroke="#FFEE58" strokeWidth="5" strokeLinecap="round" />
          <line x1="58" y1="110" x2="58" y2="128" stroke="#333" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </motion.div>
      <span className="text-[10px] md:text-xs font-bold text-yellow-700 bg-white/90 px-1.5 py-0.5 rounded-full shadow-xs mt-0.5">Giraffe 🦒</span>
    </motion.div>
  );
}

// 10. Full Body Monkey
export function MonkeyFullBody({ delay = 0.55 }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay, type: 'spring', stiffness: 220, damping: 18 }}
      className="flex flex-col items-center"
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8, delay, ease: 'easeInOut' }}
        className="w-16 h-24 md:w-20 md:h-28 relative filter drop-shadow-md"
      >
        <svg viewBox="0 0 100 140" className="w-full h-full">
          {/* Party Hat */}
          <polygon points="50,4 40,24 60,24" fill="#FF1744" stroke="#333" strokeWidth="2" />
          <circle cx="50" cy="4" r="3" fill="#FFEA00" />
          {/* Big Round Ears */}
          <circle cx="28" cy="42" r="9" fill="#8D6E63" stroke="#333" strokeWidth="2" />
          <circle cx="28" cy="42" r="5" fill="#D7CCC8" />
          <circle cx="72" cy="42" r="9" fill="#8D6E63" stroke="#333" strokeWidth="2" />
          <circle cx="72" cy="42" r="5" fill="#D7CCC8" />
          {/* Head */}
          <circle cx="50" cy="44" r="22" fill="#8D6E63" stroke="#333" strokeWidth="2" />
          <ellipse cx="43" cy="42" rx="7" ry="9" fill="#D7CCC8" />
          <ellipse cx="57" cy="42" rx="7" ry="9" fill="#D7CCC8" />
          <circle cx="43" cy="40" r="3" fill="#333" />
          <circle cx="57" cy="40" r="3" fill="#333" />
          <ellipse cx="50" cy="50" rx="9" ry="7" fill="#D7CCC8" />
          <path d="M 45 50 Q 50 56 55 50" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round" />
          {/* Body */}
          <ellipse cx="50" cy="88" rx="18" ry="23" fill="#8D6E63" stroke="#333" strokeWidth="2" />
          <ellipse cx="50" cy="88" rx="11" ry="15" fill="#D7CCC8" />
          {/* Cheering Arms Up */}
          <path d="M 33 80 Q 20 65 24 50" fill="none" stroke="#8D6E63" strokeWidth="6" strokeLinecap="round" />
          <path d="M 33 80 Q 20 65 24 50" fill="none" stroke="#333" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M 67 80 Q 80 65 76 50" fill="none" stroke="#8D6E63" strokeWidth="6" strokeLinecap="round" />
          <path d="M 67 80 Q 80 65 76 50" fill="none" stroke="#333" strokeWidth="1.5" strokeLinecap="round" />
          {/* Curled Tail */}
          <path d="M 66 98 Q 90 98 88 116 Q 84 126 72 120" fill="none" stroke="#8D6E63" strokeWidth="5" strokeLinecap="round" />
          {/* Feet */}
          <ellipse cx="38" cy="114" rx="8" ry="8" fill="#8D6E63" stroke="#333" strokeWidth="2" />
          <ellipse cx="62" cy="114" rx="8" ry="8" fill="#8D6E63" stroke="#333" strokeWidth="2" />
        </svg>
      </motion.div>
      <span className="text-[10px] md:text-xs font-bold text-amber-900 bg-white/90 px-1.5 py-0.5 rounded-full shadow-xs mt-0.5">Monkey 🐵</span>
    </motion.div>
  );
}

// 11. Full Body Snake
export function SnakeFullBody({ delay = 0.6 }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay, type: 'spring', stiffness: 220, damping: 18 }}
      className="flex flex-col items-center"
    >
      <motion.div
        animate={{ y: [0, -6, 0], rotate: [-2, 2, -2] }}
        transition={{ repeat: Infinity, duration: 2.2, delay, ease: 'easeInOut' }}
        className="w-16 h-24 md:w-20 md:h-28 relative filter drop-shadow-md"
      >
        <svg viewBox="0 0 100 140" className="w-full h-full">
          {/* Party Hat */}
          <polygon points="50,4 40,24 60,24" fill="#FF4081" stroke="#333" strokeWidth="2" />
          <circle cx="50" cy="4" r="3.5" fill="#FFEB3B" />
          {/* Coiled Body (bottom to top) */}
          <ellipse cx="50" cy="112" rx="28" ry="12" fill="#22C55E" stroke="#333" strokeWidth="2" />
          <ellipse cx="50" cy="114" rx="18" ry="5" fill="#BBF7D0" />
          <ellipse cx="50" cy="97" rx="23" ry="11" fill="#4ADE80" stroke="#333" strokeWidth="2" />
          <ellipse cx="50" cy="99" rx="14" ry="4.5" fill="#DCFCE7" />
          <ellipse cx="50" cy="83" rx="17" ry="10" fill="#22C55E" stroke="#333" strokeWidth="2" />
          {/* Cute Tail Tip */}
          <path d="M 76 112 Q 88 106 84 94" fill="none" stroke="#22C55E" strokeWidth="6" strokeLinecap="round" />
          <path d="M 76 112 Q 88 106 84 94" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round" />
          {/* Neck */}
          <rect x="42" y="56" width="16" height="22" rx="6" fill="#4ADE80" stroke="#333" strokeWidth="2" />
          <rect x="46" y="60" width="8" height="16" rx="3" fill="#DCFCE7" />
          {/* Head */}
          <ellipse cx="50" cy="44" rx="22" ry="18" fill="#4ADE80" stroke="#333" strokeWidth="2" />
          {/* Cute Spots */}
          <circle cx="35" cy="36" r="2.5" fill="#16A34A" />
          <circle cx="65" cy="36" r="2.5" fill="#16A34A" />
          <circle cx="34" cy="96" r="2.5" fill="#16A34A" />
          <circle cx="66" cy="96" r="2.5" fill="#16A34A" />
          {/* Eyes */}
          <circle cx="41" cy="41" r="3.5" fill="#333" />
          <circle cx="42" cy="39.5" r="1.2" fill="#FFF" />
          <circle cx="59" cy="41" r="3.5" fill="#333" />
          <circle cx="60" cy="39.5" r="1.2" fill="#FFF" />
          {/* Cheeks */}
          <circle cx="34" cy="47" r="3.5" fill="#FF80AB" opacity="0.65" />
          <circle cx="66" cy="47" r="3.5" fill="#FF80AB" opacity="0.65" />
          {/* Smile & Cute Forked Tongue */}
          <path d="M 44 49 Q 50 54 56 49" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round" />
          <path d="M 50 52 L 50 61 M 50 61 L 46 65 M 50 61 L 54 65" fill="none" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </motion.div>
      <span className="text-[10px] md:text-xs font-bold text-emerald-800 bg-white/90 px-1.5 py-0.5 rounded-full shadow-xs mt-0.5">Snake 🐍</span>
    </motion.div>
  );
}

// 12. Full Body Peacock
export function PeacockFullBody({ delay = 0.65 }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay, type: 'spring', stiffness: 220, damping: 18 }}
      className="flex flex-col items-center"
    >
      <motion.div
        animate={{ y: [0, -6, 0], rotate: [1.5, -1.5, 1.5] }}
        transition={{ repeat: Infinity, duration: 2.1, delay, ease: 'easeInOut' }}
        className="w-16 h-24 md:w-20 md:h-28 relative filter drop-shadow-md"
      >
        <svg viewBox="0 0 100 140" className="w-full h-full">
          {/* Fanned Peacock Tail Feathers */}
          <path d="M 50 92 L 10 56 A 42 42 0 0 1 90 56 Z" fill="#10B981" stroke="#333" strokeWidth="2" strokeLinejoin="round" />
          <path d="M 50 92 L 18 52 A 36 36 0 0 1 82 52 Z" fill="#059669" opacity="0.6" />
          {/* Feather Eye Spots */}
          <circle cx="22" cy="54" r="6" fill="#FBBF24" stroke="#333" strokeWidth="1" />
          <circle cx="22" cy="54" r="3" fill="#2563EB" />
          <circle cx="34" cy="38" r="6" fill="#FBBF24" stroke="#333" strokeWidth="1" />
          <circle cx="34" cy="38" r="3" fill="#2563EB" />
          <circle cx="50" cy="31" r="6" fill="#FBBF24" stroke="#333" strokeWidth="1" />
          <circle cx="50" cy="31" r="3" fill="#2563EB" />
          <circle cx="66" cy="38" r="6" fill="#FBBF24" stroke="#333" strokeWidth="1" />
          <circle cx="66" cy="38" r="3" fill="#2563EB" />
          <circle cx="78" cy="54" r="6" fill="#FBBF24" stroke="#333" strokeWidth="1" />
          <circle cx="78" cy="54" r="3" fill="#2563EB" />

          {/* Party Hat */}
          <polygon points="50,5 41,23 59,23" fill="#EC4899" stroke="#333" strokeWidth="2" />
          <circle cx="50" cy="5" r="3" fill="#FFD700" />

          {/* Peacock Crest Feathers */}
          <line x1="45" y1="26" x2="41" y2="18" stroke="#1D4ED8" strokeWidth="1.5" />
          <circle cx="41" cy="18" r="2" fill="#06B6D4" />
          <line x1="55" y1="26" x2="59" y2="18" stroke="#1D4ED8" strokeWidth="1.5" />
          <circle cx="59" cy="18" r="2" fill="#06B6D4" />

          {/* Neck & Head */}
          <rect x="44" y="48" width="12" height="20" rx="5" fill="#2563EB" stroke="#333" strokeWidth="2" />
          <circle cx="50" cy="38" r="16" fill="#2563EB" stroke="#333" strokeWidth="2" />
          {/* Eyes */}
          <circle cx="43" cy="35" r="3" fill="#333" />
          <circle cx="44" cy="34" r="1" fill="#FFF" />
          <circle cx="57" cy="35" r="3" fill="#333" />
          <circle cx="58" cy="34" r="1" fill="#FFF" />
          {/* Cheeks */}
          <circle cx="38" cy="41" r="3" fill="#F472B6" opacity="0.65" />
          <circle cx="62" cy="41" r="3" fill="#F472B6" opacity="0.65" />
          {/* Beak */}
          <polygon points="50,40 45,46 55,46" fill="#F59E0B" stroke="#333" strokeWidth="1.5" />

          {/* Body */}
          <ellipse cx="50" cy="84" rx="18" ry="23" fill="#1D4ED8" stroke="#333" strokeWidth="2" />
          <ellipse cx="50" cy="86" rx="11" ry="15" fill="#38BDF8" />
          {/* Cute Wings */}
          <ellipse cx="32" cy="82" rx="6" ry="13" fill="#0EA5E9" stroke="#333" strokeWidth="1.5" transform="rotate(12 32 82)" />
          <ellipse cx="68" cy="82" rx="6" ry="13" fill="#0EA5E9" stroke="#333" strokeWidth="1.5" transform="rotate(-12 68 82)" />

          {/* Legs & Feet */}
          <line x1="43" y1="106" x2="43" y2="120" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="41" cy="121" rx="6" ry="3" fill="#F59E0B" stroke="#333" strokeWidth="1" />
          <line x1="57" y1="106" x2="57" y2="120" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="59" cy="121" rx="6" ry="3" fill="#F59E0B" stroke="#333" strokeWidth="1" />
        </svg>
      </motion.div>
      <span className="text-[10px] md:text-xs font-bold text-teal-800 bg-white/90 px-1.5 py-0.5 rounded-full shadow-xs mt-0.5">Peacock 🦚</span>
    </motion.div>
  );
}

// Full Party Animals Side Columns Component
export function LeftPartyAnimals() {
  return (
    <div className="flex flex-col gap-3 items-center justify-center pointer-events-none">
      <CatFullBody delay={0.05} />
      <DogFullBody delay={0.12} />
      <RabbitFullBody delay={0.19} />
      <ElephantFullBody delay={0.26} />
      <PandaFullBody delay={0.33} />
      <PenguinFullBody delay={0.4} />
    </div>
  );
}

export function RightPartyAnimals() {
  return (
    <div className="flex flex-col gap-3 items-center justify-center pointer-events-none">
      <LionFullBody delay={0.08} />
      <TigerFullBody delay={0.15} />
      <GiraffeFullBody delay={0.22} />
      <MonkeyFullBody delay={0.29} />
      <SnakeFullBody delay={0.36} />
      <PeacockFullBody delay={0.43} />
    </div>
  );
}

// Bottom Gallery of All Standing Animals for responsive mobile / tablet
export function AllStandingAnimalsRow() {
  return (
    <div className="w-full max-w-lg mx-auto bg-white/90 backdrop-blur-md rounded-2xl border-2 border-pink-200/90 shadow-md p-2 mt-1 select-none">
      <div className="flex items-center justify-between px-2 mb-1">
        <span className="text-[11px] font-extrabold text-pink-700 flex items-center gap-1">
          <span>🐾</span>
          <span>Spandana's 12 Animal Friends Cheering!</span>
        </span>
        <span className="text-[10px] text-pink-500 font-bold">👉 Swipe</span>
      </div>

      <div className="flex items-end gap-2.5 overflow-x-auto pb-1 px-1 scrollbar-none snap-x">
        <div className="snap-start flex-shrink-0 scale-90 origin-bottom"><CatFullBody delay={0.05} /></div>
        <div className="snap-start flex-shrink-0 scale-90 origin-bottom"><DogFullBody delay={0.1} /></div>
        <div className="snap-start flex-shrink-0 scale-90 origin-bottom"><RabbitFullBody delay={0.15} /></div>
        <div className="snap-start flex-shrink-0 scale-90 origin-bottom"><ElephantFullBody delay={0.2} /></div>
        <div className="snap-start flex-shrink-0 scale-90 origin-bottom"><PandaFullBody delay={0.25} /></div>
        <div className="snap-start flex-shrink-0 scale-90 origin-bottom"><PenguinFullBody delay={0.3} /></div>
        <div className="snap-start flex-shrink-0 scale-90 origin-bottom"><LionFullBody delay={0.35} /></div>
        <div className="snap-start flex-shrink-0 scale-90 origin-bottom"><TigerFullBody delay={0.4} /></div>
        <div className="snap-start flex-shrink-0 scale-90 origin-bottom"><GiraffeFullBody delay={0.45} /></div>
        <div className="snap-start flex-shrink-0 scale-90 origin-bottom"><MonkeyFullBody delay={0.5} /></div>
        <div className="snap-start flex-shrink-0 scale-90 origin-bottom"><SnakeFullBody delay={0.55} /></div>
        <div className="snap-start flex-shrink-0 scale-90 origin-bottom"><PeacockFullBody delay={0.6} /></div>
      </div>
    </div>
  );
}

// 12. Animated Animal Arrival Parade - Clean 2-group animal arrival animation
export function AnimalArrivalParade() {
  return (
    <motion.div
      initial={{ x: -320, opacity: 0, scale: 0.9 }}
      animate={{ x: 0, opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.85 }}
      transition={{ duration: 2.2, ease: 'easeOut' }}
      className="flex flex-col items-center justify-center text-center gap-2 sm:gap-4 py-2 sm:py-4 my-auto z-40 w-full max-w-2xl px-1 sm:px-2"
    >
      {/* Clean Title Banner */}
      <div className="px-5 sm:px-7 py-2 rounded-full bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-600 text-white font-rounded font-extrabold text-sm sm:text-base shadow-2xl animate-bounce border-2 border-white flex items-center gap-2">
        <span>🐾</span>
        <span>Spandana's all friends are arrived!</span>
        <span>🎉</span>
      </div>

      {/* Row 1: First 6 Animals */}
      <div className="flex flex-col items-center w-full">
        <motion.div
          initial={{ x: -280, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1.8, ease: 'easeOut' }}
          className="flex items-end justify-center w-full overflow-visible py-0.5"
        >
          {/* 1. Cat */}
          <motion.div
            animate={{ y: [0, -12, 0], rotate: [-5, 5, -5] }}
            transition={{ repeat: Infinity, duration: 0.5, delay: 0.04, ease: 'easeInOut' }}
            className="scale-[0.52] xs:scale-[0.58] sm:scale-75 md:scale-85 origin-bottom -mx-1.5 xs:-mx-1 sm:mx-1 flex-shrink-0"
          >
            <CatFullBody delay={0.04} />
          </motion.div>

          {/* 2. Dog */}
          <motion.div
            animate={{ y: [0, -14, 0], rotate: [5, -5, 5] }}
            transition={{ repeat: Infinity, duration: 0.48, delay: 0.08, ease: 'easeInOut' }}
            className="scale-[0.52] xs:scale-[0.58] sm:scale-75 md:scale-85 origin-bottom -mx-1.5 xs:-mx-1 sm:mx-1 flex-shrink-0"
          >
            <DogFullBody delay={0.08} />
          </motion.div>

          {/* 3. Rabbit */}
          <motion.div
            animate={{ y: [0, -16, 0], scaleY: [1, 1.14, 1] }}
            transition={{ repeat: Infinity, duration: 0.46, delay: 0.12, ease: 'easeInOut' }}
            className="scale-[0.52] xs:scale-[0.58] sm:scale-75 md:scale-85 origin-bottom -mx-1.5 xs:-mx-1 sm:mx-1 flex-shrink-0"
          >
            <RabbitFullBody delay={0.12} />
          </motion.div>

          {/* 4. Elephant */}
          <motion.div
            animate={{ y: [0, -11, 0], rotate: [-4, 4, -4] }}
            transition={{ repeat: Infinity, duration: 0.54, delay: 0.16, ease: 'easeInOut' }}
            className="scale-[0.52] xs:scale-[0.58] sm:scale-75 md:scale-85 origin-bottom -mx-1.5 xs:-mx-1 sm:mx-1 flex-shrink-0"
          >
            <ElephantFullBody delay={0.16} />
          </motion.div>

          {/* 5. Panda */}
          <motion.div
            animate={{ y: [0, -13, 0], rotate: [4, -4, 4] }}
            transition={{ repeat: Infinity, duration: 0.52, delay: 0.2, ease: 'easeInOut' }}
            className="scale-[0.52] xs:scale-[0.58] sm:scale-75 md:scale-85 origin-bottom -mx-1.5 xs:-mx-1 sm:mx-1 flex-shrink-0"
          >
            <PandaFullBody delay={0.2} />
          </motion.div>

          {/* 6. Penguin */}
          <motion.div
            animate={{ y: [0, -14, 0], rotate: [-6, 6, -6] }}
            transition={{ repeat: Infinity, duration: 0.47, delay: 0.24, ease: 'easeInOut' }}
            className="scale-[0.52] xs:scale-[0.58] sm:scale-75 md:scale-85 origin-bottom -mx-1.5 xs:-mx-1 sm:mx-1 flex-shrink-0"
          >
            <PenguinFullBody delay={0.24} />
          </motion.div>
        </motion.div>
      </div>

      {/* Row 2: Second 6 Animals */}
      <div className="flex flex-col items-center w-full">
        <motion.div
          initial={{ x: -320, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 2.0, delay: 0.15, ease: 'easeOut' }}
          className="flex items-end justify-center w-full overflow-visible py-0.5"
        >
          {/* 7. Lion */}
          <motion.div
            animate={{ y: [0, -14, 0], rotate: [5, -5, 5] }}
            transition={{ repeat: Infinity, duration: 0.52, delay: 0.1, ease: 'easeInOut' }}
            className="scale-[0.52] xs:scale-[0.58] sm:scale-75 md:scale-85 origin-bottom -mx-1.5 xs:-mx-1 sm:mx-1 flex-shrink-0"
          >
            <LionFullBody delay={0.28} />
          </motion.div>

          {/* 8. Tiger */}
          <motion.div
            animate={{ y: [0, -13, 0], rotate: [-5, 5, -5] }}
            transition={{ repeat: Infinity, duration: 0.5, delay: 0.15, ease: 'easeInOut' }}
            className="scale-[0.52] xs:scale-[0.58] sm:scale-75 md:scale-85 origin-bottom -mx-1.5 xs:-mx-1 sm:mx-1 flex-shrink-0"
          >
            <TigerFullBody delay={0.32} />
          </motion.div>

          {/* 9. Giraffe */}
          <motion.div
            animate={{ y: [0, -12, 0], rotate: [3, -3, 3] }}
            transition={{ repeat: Infinity, duration: 0.56, delay: 0.2, ease: 'easeInOut' }}
            className="scale-[0.52] xs:scale-[0.58] sm:scale-75 md:scale-85 origin-bottom -mx-1.5 xs:-mx-1 sm:mx-1 flex-shrink-0"
          >
            <GiraffeFullBody delay={0.36} />
          </motion.div>

          {/* 10. Monkey */}
          <motion.div
            animate={{ y: [0, -17, 0], rotate: [-8, 8, -8] }}
            transition={{ repeat: Infinity, duration: 0.44, delay: 0.25, ease: 'easeInOut' }}
            className="scale-[0.52] xs:scale-[0.58] sm:scale-75 md:scale-85 origin-bottom -mx-1.5 xs:-mx-1 sm:mx-1 flex-shrink-0"
          >
            <MonkeyFullBody delay={0.4} />
          </motion.div>

          {/* 11. Snake */}
          <motion.div
            animate={{ y: [0, -14, 0], rotate: [4, -4, 4] }}
            transition={{ repeat: Infinity, duration: 0.52, delay: 0.3, ease: 'easeInOut' }}
            className="scale-[0.52] xs:scale-[0.58] sm:scale-75 md:scale-85 origin-bottom -mx-1.5 xs:-mx-1 sm:mx-1 flex-shrink-0"
          >
            <SnakeFullBody delay={0.44} />
          </motion.div>

          {/* 12. Peacock */}
          <motion.div
            animate={{ y: [0, -11, 0], rotate: [-4, 4, -4] }}
            transition={{ repeat: Infinity, duration: 0.58, delay: 0.35, ease: 'easeInOut' }}
            className="scale-[0.52] xs:scale-[0.58] sm:scale-75 md:scale-85 origin-bottom -mx-1.5 xs:-mx-1 sm:mx-1 flex-shrink-0"
          >
            <PeacockFullBody delay={0.48} />
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}

