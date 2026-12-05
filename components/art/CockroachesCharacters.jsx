'use client';

import { motion } from 'framer-motion';

// 1. DEE DEE (Chubby purple body, big orange head, big toothy grin)
export function DeeDeeCharacter({ className = '', style = {} }) {
  return (
    <motion.div
      animate={{ y: [0, -6, 0], rotate: [-2, 2, -2] }}
      transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
      className={`relative filter drop-shadow-lg select-none ${className}`}
      style={style}
    >
      <svg viewBox="0 0 160 200" className="w-full h-full overflow-visible">
        {/* Antennas */}
        <path d="M 50 50 Q 20 20 0 35" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" />
        <path d="M 60 50 Q 55 10 35 5" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" />
        <path d="M 45 60 Q 15 70 -5 95" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" />

        {/* Eyes (Cyan in yellow ovals) */}
        <ellipse cx="60" cy="50" rx="9" ry="8" fill="#FFD54F" stroke="#000" strokeWidth="2" />
        <ellipse cx="60" cy="50" rx="4.5" ry="4" fill="#00E5FF" stroke="#000" strokeWidth="1.5" />
        <circle cx="61" cy="49" r="1.5" fill="#FFF" />

        {/* Chubby Purple Body */}
        <ellipse cx="75" cy="140" rx="36" ry="32" fill="#9FA8DA" stroke="#000" strokeWidth="3" />
        {/* Horizontal Body Segments */}
        <line x1="42" y1="130" x2="108" y2="130" stroke="#000" strokeWidth="2.5" />
        <line x1="44" y1="145" x2="106" y2="145" stroke="#000" strokeWidth="2.5" />
        <line x1="52" y1="160" x2="98" y2="160" stroke="#000" strokeWidth="2.5" />

        {/* Big Orange Smiling Head */}
        <path
          d="M 40 60 C 35 85, 45 110, 80 110 C 115 110, 125 85, 120 60 C 115 50, 45 50, 40 60 Z"
          fill="#FFB74D"
          stroke="#000"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />

        {/* Giant White Toothy Smile */}
        <path
          d="M 48 70 C 48 100, 112 100, 112 70 Z"
          fill="#FFFFFF"
          stroke="#000"
          strokeWidth="3"
        />
        {/* Teeth Vertical Lines */}
        <line x1="60" y1="70" x2="60" y2="95" stroke="#000" strokeWidth="2" />
        <line x1="72" y1="70" x2="72" y2="98" stroke="#000" strokeWidth="2" />
        <line x1="84" y1="70" x2="84" y2="98" stroke="#000" strokeWidth="2" />
        <line x1="96" y1="70" x2="96" y2="96" stroke="#000" strokeWidth="2" />
        <line x1="104" y1="70" x2="104" y2="88" stroke="#000" strokeWidth="2" />

        {/* Thin Arms with White Cartoon Gloves */}
        <path d="M 42 135 Q 25 145 28 160" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="26" cy="164" rx="8" ry="7" fill="#FFF" stroke="#000" strokeWidth="2" />

        <path d="M 108 135 Q 125 145 122 160" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="124" cy="164" rx="8" ry="7" fill="#FFF" stroke="#000" strokeWidth="2" />

        {/* Thin Black Legs & Feet */}
        <path d="M 60 172 L 58 188 L 44 192" fill="none" stroke="#000" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 90 172 L 95 188 L 108 192" fill="none" stroke="#000" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="block text-center text-[10px] md:text-xs font-bold text-amber-800 bg-white/90 px-1.5 py-0.5 rounded-full shadow-xs -mt-1">
        Dee Dee 🍰
      </span>
    </motion.div>
  );
}

// 2. MARKY (Tall slender grey body, green face with fangs, wavy antenna)
export function MarkyCharacter({ className = '', style = {} }) {
  return (
    <motion.div
      animate={{ y: [0, -7, 0], rotate: [1.5, -1.5, 1.5] }}
      transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut', delay: 0.2 }}
      className={`relative filter drop-shadow-lg select-none ${className}`}
      style={style}
    >
      <svg viewBox="0 0 160 250" className="w-full h-full overflow-visible">
        {/* Long Wavy Antenna with Smoke/Curly Tip */}
        <path
          d="M 75 40 Q 65 20 85 5 Q 75 -15 88 -25 Q 98 -15 90 0"
          fill="none"
          stroke="#000"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Antenna Wisps */}
        <path d="M 85 5 Q 95 8 92 14" fill="none" stroke="#000" strokeWidth="1.5" />
        <path d="M 75 -15 Q 65 -12 70 -5" fill="none" stroke="#000" strokeWidth="1.5" />
        <path d="M 68 55 Q 35 45 -5 65" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" />

        {/* Tall Skinny Segmented Grey Torso */}
        <path
          d="M 66 100 L 52 205 C 52 215, 98 215, 98 205 L 82 100 Z"
          fill="#ECEFF1"
          stroke="#000"
          strokeWidth="3"
        />
        {/* Horizontal Body Lines */}
        {Array.from({ length: 9 }).map((_, idx) => (
          <line
            key={idx}
            x1={66 - idx * 1.5}
            y1={110 + idx * 10}
            x2={82 + idx * 1.6}
            y2={110 + idx * 10}
            stroke="#000"
            strokeWidth="2"
          />
        ))}

        {/* Green Head with Mischievous Smirk & Fangs */}
        <path
          d="M 55 70 C 50 95, 105 95, 100 70 C 95 55, 60 55, 55 70 Z"
          fill="#80CBC4"
          stroke="#000"
          strokeWidth="3"
        />

        {/* Red / Pink Eyes */}
        <ellipse cx="70" cy="55" rx="6" ry="5" fill="#FF1744" stroke="#000" strokeWidth="1.5" />
        <circle cx="70" cy="55" r="2" fill="#000" />
        <ellipse cx="82" cy="55" rx="6" ry="5" fill="#FF1744" stroke="#000" strokeWidth="1.5" />
        <circle cx="82" cy="55" r="2" fill="#000" />

        {/* Mouth with Fangs */}
        <path d="M 58 75 Q 75 90 94 72" fill="none" stroke="#000" strokeWidth="2.5" strokeLinecap="round" />
        {/* Fangs */}
        <polygon points="68,76 72,84 74,77" fill="#FFF" stroke="#000" strokeWidth="1" />
        <polygon points="82,76 84,84 87,76" fill="#FFF" stroke="#000" strokeWidth="1" />

        {/* Hands on Hips */}
        <path d="M 60 145 Q 40 160 46 175" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="48" cy="178" rx="7" ry="6" fill="#FFF" stroke="#000" strokeWidth="2" />

        <path d="M 88 145 Q 108 160 102 175" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="100" cy="178" rx="7" ry="6" fill="#FFF" stroke="#000" strokeWidth="2" />

        {/* Feet */}
        <path d="M 60 215 L 56 230 L 40 234" fill="none" stroke="#000" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 90 215 L 94 230 L 110 234" fill="none" stroke="#000" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="block text-center text-[10px] md:text-xs font-bold text-teal-800 bg-white/90 px-1.5 py-0.5 rounded-full shadow-xs -mt-1">
        Marky 🪳
      </span>
    </motion.div>
  );
}

// 3. JOEY (Purple leader with big grin, sharp black antennas)
export function JoeyCharacter({ className = '', style = {} }) {
  return (
    <motion.div
      animate={{ y: [0, -6, 0], rotate: [-2, 2, -2] }}
      transition={{ repeat: Infinity, duration: 1.9, ease: 'easeInOut', delay: 0.1 }}
      className={`relative filter drop-shadow-lg select-none ${className}`}
      style={style}
    >
      <svg viewBox="0 0 160 220" className="w-full h-full overflow-visible">
        {/* Sharp Black Antennas */}
        <path d="M 65 35 Q 45 5 15 -15" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" />
        <path d="M 75 35 Q 90 0 110 -25" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" />
        <path d="M 50 60 Q 20 80 -10 95" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" />

        {/* Eyes (Yellow with black dot in pink base) */}
        <ellipse cx="66" cy="46" rx="6.5" ry="5.5" fill="#FFEB3B" stroke="#000" strokeWidth="1.5" />
        <circle cx="67" cy="46" r="2" fill="#000" />
        <ellipse cx="79" cy="46" rx="6.5" ry="5.5" fill="#FFEB3B" stroke="#000" strokeWidth="1.5" />
        <circle cx="78" cy="46" r="2" fill="#000" />

        {/* Purple Head with Big Open Smirk */}
        <path
          d="M 50 50 C 45 75, 95 75, 92 50 C 90 40, 52 40, 50 50 Z"
          fill="#CE93D8"
          stroke="#000"
          strokeWidth="3"
        />

        {/* Grinning Teeth */}
        <path d="M 56 56 C 56 70, 88 70, 88 56 Z" fill="#FFF" stroke="#000" strokeWidth="2" />
        <line x1="64" y1="56" x2="64" y2="67" stroke="#000" strokeWidth="1.5" />
        <line x1="72" y1="56" x2="72" y2="69" stroke="#000" strokeWidth="1.5" />
        <line x1="80" y1="56" x2="80" y2="67" stroke="#000" strokeWidth="1.5" />

        {/* Purple Ribbed Body */}
        <ellipse cx="72" cy="120" rx="22" ry="32" fill="#F48FB1" stroke="#000" strokeWidth="3" />
        {/* Horizontal Body Lines */}
        <line x1="53" y1="108" x2="91" y2="108" stroke="#000" strokeWidth="2" />
        <line x1="51" y1="120" x2="93" y2="120" stroke="#000" strokeWidth="2" />
        <line x1="54" y1="132" x2="90" y2="132" stroke="#000" strokeWidth="2" />
        <line x1="60" y1="144" x2="84" y2="144" stroke="#000" strokeWidth="2" />

        {/* Thin Arms with White Gloves */}
        <path d="M 50 115 Q 35 125 36 142" fill="none" stroke="#000" strokeWidth="2.5" strokeLinecap="round" />
        <ellipse cx="34" cy="146" rx="7" ry="6" fill="#FFF" stroke="#000" strokeWidth="2" />

        <path d="M 94 115 Q 109 125 106 142" fill="none" stroke="#000" strokeWidth="2.5" strokeLinecap="round" />
        <ellipse cx="108" cy="146" rx="7" ry="6" fill="#FFF" stroke="#000" strokeWidth="2" />

        {/* Feet */}
        <path d="M 62 152 L 58 168 L 46 172" fill="none" stroke="#000" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 82 152 L 86 168 L 98 172" fill="none" stroke="#000" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="block text-center text-[10px] md:text-xs font-bold text-purple-800 bg-white/90 px-1.5 py-0.5 rounded-full shadow-xs -mt-1">
        Joey 👑
      </span>
    </motion.div>
  );
}
