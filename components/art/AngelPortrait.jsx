'use client';

import { motion } from 'framer-motion';

export default function AngelPortrait() {
  return (
    <motion.div
      animate={{ y: [0, -10, 0] }}
      transition={{ repeat: Infinity, duration: 3.2, ease: 'easeInOut' }}
      className="relative flex items-center justify-center mb-4 select-none"
    >
      {/* Soft Celestial Aura Glow Behind Portrait */}
      <motion.div
        animate={{ scale: [1, 1.12, 1], opacity: [0.55, 0.85, 0.55] }}
        transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
        className="absolute w-36 h-36 sm:w-44 sm:h-44 md:w-48 md:h-48 rounded-full bg-gradient-to-tr from-pink-300/60 via-amber-200/70 to-purple-300/60 blur-xl pointer-events-none"
      />

      {/* Main Circular Framed Angel Illustration */}
      <div className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44 rounded-full p-1 bg-gradient-to-tr from-amber-300 via-pink-400 to-purple-400 shadow-[0_12px_35px_rgba(236,72,153,0.35)]">
        <div className="w-full h-full rounded-full overflow-hidden bg-gradient-to-b from-[#2A1B4E] via-[#6D3B8E] to-[#F9A8D4] relative flex items-center justify-center">
          <svg
            viewBox="0 0 200 200"
            className="w-full h-full"
            aria-label="Cute Angel Illustration for Spandana"
          >
            <defs>
              <radialGradient id="angelSkyGlow" cx="50%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#FFE4F2" stopOpacity="0.95" />
                <stop offset="45%" stopColor="#FBCFE8" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.9" />
              </radialGradient>
              <linearGradient id="haloGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FDE047" />
                <stop offset="50%" stopColor="#FFFBEB" />
                <stop offset="100%" stopColor="#F59E0B" />
              </linearGradient>
              <linearGradient id="wingLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="70%" stopColor="#FDF2F8" />
                <stop offset="100%" stopColor="#FBCFE8" />
              </linearGradient>
              <linearGradient id="dressGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFF5F8" />
                <stop offset="55%" stopColor="#FBCFE8" />
                <stop offset="100%" stopColor="#F472B6" />
              </linearGradient>
              <linearGradient id="hairGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#7C4A3A" />
                <stop offset="100%" stopColor="#4A251B" />
              </linearGradient>
            </defs>

            {/* Dreamy Pastel Sky Backdrop */}
            <circle cx="100" cy="100" r="100" fill="url(#angelSkyGlow)" />

            {/* Soft Twinkling Background Stars */}
            <circle cx="34" cy="48" r="2.2" fill="#FFFBEB" opacity="0.9" />
            <circle cx="166" cy="44" r="2.5" fill="#FFFBEB" opacity="0.9" />
            <circle cx="28" cy="112" r="1.8" fill="#FFF" opacity="0.8" />
            <circle cx="172" cy="108" r="2" fill="#FFF" opacity="0.8" />
            <path d="M 42 74 L 44 79 L 49 81 L 44 83 L 42 88 L 40 83 L 35 81 L 40 79 Z" fill="#FDE047" />
            <path d="M 158 66 L 160 70 L 164 72 L 160 74 L 158 78 L 156 74 L 152 72 L 156 70 Z" fill="#FDE047" />

            {/* Feathery Angel Wings (gently fluttering) */}
            <motion.g
              animate={{ rotate: [-3, 3, -3] }}
              transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
              style={{ transformOrigin: '86px 124px' }}
            >
              <path
                d="M 88 124 C 58 102, 24 84, 22 106 C 20 118, 34 124, 46 124 C 30 128, 26 140, 42 142 C 34 148, 42 158, 60 152 C 74 148, 84 138, 88 130 Z"
                fill="url(#wingLeft)"
                stroke="#F9A8D4"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </motion.g>

            <motion.g
              animate={{ rotate: [3, -3, 3] }}
              transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
              style={{ transformOrigin: '114px 124px' }}
            >
              <path
                d="M 112 124 C 142 102, 176 84, 178 106 C 180 118, 166 124, 154 124 C 170 128, 174 140, 158 142 C 166 148, 158 158, 140 152 C 126 148, 116 138, 112 130 Z"
                fill="url(#wingLeft)"
                stroke="#F9A8D4"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </motion.g>

            {/* Back Hair Volume */}
            <path
              d="M 55 86 C 50 112, 54 136, 68 142 L 132 142 C 146 136, 150 112, 145 86 C 140 52, 60 52, 55 86 Z"
              fill="url(#hairGrad)"
              stroke="#3B1D14"
              strokeWidth="2.2"
            />

            {/* Angel Dress / Gown */}
            <path
              d="M 76 126 L 124 126 L 138 176 C 115 184, 85 184, 62 176 Z"
              fill="url(#dressGrad)"
              stroke="#9D174D"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Golden Sash & Collar */}
            <path d="M 80 130 Q 100 138 120 130" fill="none" stroke="#FBBF24" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M 86 125 Q 100 132 114 125" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />

            {/* Cute Arms & Hands Holding Glowing Heart */}
            <path
              d="M 78 130 C 66 140, 74 156, 91 154"
              fill="none"
              stroke="#FDE6D8"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <path
              d="M 122 130 C 134 140, 126 156, 109 154"
              fill="none"
              stroke="#FDE6D8"
              strokeWidth="10"
              strokeLinecap="round"
            />
            {/* Little Heart Held in Center */}
            <path
              d="M 100 163 C 96 159, 89 155, 89 149 C 89 145, 92 142, 96 142 C 98 142, 99.5 143.5, 100 145 C 100.5 143.5, 102 142, 104 142 C 108 142, 111 145, 111 149 C 111 155, 104 159, 100 163 Z"
              fill="#F43F5E"
              stroke="#FFF"
              strokeWidth="1.5"
            />

            {/* Neck */}
            <rect x="93" y="114" width="14" height="14" rx="5" fill="#FDE6D8" />

            {/* Cute Rounded Face */}
            <ellipse cx="100" cy="88" rx="34" ry="31" fill="#FFE8D6" stroke="#3B1D14" strokeWidth="2.2" />

            {/* Cute Ears */}
            <circle cx="66" cy="91" r="6" fill="#FFE8D6" stroke="#3B1D14" strokeWidth="2" />
            <circle cx="134" cy="91" r="6" fill="#FFE8D6" stroke="#3B1D14" strokeWidth="2" />

            {/* Rosy Blush Cheeks */}
            <ellipse cx="77" cy="97" rx="7" ry="4" fill="#FB7185" opacity="0.5" />
            <ellipse cx="123" cy="97" rx="7" ry="4" fill="#FB7185" opacity="0.5" />

            {/* Big Sparkling Anime/Kawaii Eyes */}
            <ellipse cx="83" cy="88" rx="5.2" ry="6.2" fill="#2D1610" />
            <circle cx="81.5" cy="85.8" r="2" fill="#FFFFFF" />
            <circle cx="84.8" cy="90.5" r="1" fill="#FFFFFF" />
            <path d="M 76 84 Q 78 81 82 82" fill="none" stroke="#2D1610" strokeWidth="1.8" strokeLinecap="round" />

            <ellipse cx="117" cy="88" rx="5.2" ry="6.2" fill="#2D1610" />
            <circle cx="115.5" cy="85.8" r="2" fill="#FFFFFF" />
            <circle cx="118.8" cy="90.5" r="1" fill="#FFFFFF" />
            <path d="M 124 84 Q 122 81 118 82" fill="none" stroke="#2D1610" strokeWidth="1.8" strokeLinecap="round" />

            {/* Sweet Little Smile */}
            <path d="M 94 100 Q 100 106 106 100" fill="none" stroke="#7C2D12" strokeWidth="2.3" strokeLinecap="round" />

            {/* Soft Front Bangs & Hair Shine */}
            <path
              d="M 64 84 C 64 56, 86 48, 102 50 C 122 48, 138 58, 136 84 C 128 74, 120 70, 114 78 C 108 68, 96 68, 90 79 C 82 70, 72 74, 64 84 Z"
              fill="url(#hairGrad)"
              stroke="#3B1D14"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            {/* Hair Highlight Arc */}
            <path d="M 78 63 Q 92 57 104 61" fill="none" stroke="#A1624E" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />

            {/* Cute Pink Bow in Hair */}
            <g transform="translate(124, 61) rotate(18)">
              <path d="M 0 0 L -10 -6 L -8 6 Z" fill="#F43F5E" stroke="#881337" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M 0 0 L 10 -6 L 8 6 Z" fill="#F43F5E" stroke="#881337" strokeWidth="1.5" strokeLinejoin="round" />
              <circle cx="0" cy="0" r="3" fill="#FDE047" stroke="#881337" strokeWidth="1.2" />
            </g>

            {/* Glowing Golden Halo Above Head */}
            <motion.g
              animate={{ y: [-2, 2, -2], opacity: [0.9, 1, 0.9] }}
              transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
            >
              <ellipse
                cx="100"
                cy="34"
                rx="26"
                ry="7"
                fill="none"
                stroke="url(#haloGrad)"
                strokeWidth="5"
              />
              <ellipse
                cx="100"
                cy="34"
                rx="26"
                ry="7"
                fill="none"
                stroke="#FFFBEB"
                strokeWidth="1.5"
                opacity="0.85"
              />
            </motion.g>

            {/* Fluffy Soft Clouds at Bottom */}
            <circle cx="62" cy="184" r="20" fill="#FFFFFF" opacity="0.95" />
            <circle cx="88" cy="188" r="22" fill="#FFFFFF" opacity="0.98" />
            <circle cx="115" cy="188" r="22" fill="#FFFFFF" opacity="0.98" />
            <circle cx="140" cy="184" r="20" fill="#FFFFFF" opacity="0.95" />
          </svg>
        </div>
      </div>

      {/* Floating Sparkle Badges Around Frame */}
      <motion.span
        animate={{ scale: [0.9, 1.25, 0.9], opacity: [0.7, 1, 0.7] }}
        transition={{ repeat: Infinity, duration: 1.8 }}
        className="absolute -top-1 -right-2 text-2xl sm:text-3xl filter drop-shadow-md pointer-events-none"
      >
        ✨
      </motion.span>
      <motion.span
        animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ repeat: Infinity, duration: 2.1, delay: 0.4 }}
        className="absolute bottom-1 -left-2 text-xl sm:text-2xl filter drop-shadow-md pointer-events-none"
      >
        💖
      </motion.span>
    </motion.div>
  );
}
