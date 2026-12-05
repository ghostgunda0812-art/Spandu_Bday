'use client';

import { motion, AnimatePresence } from 'framer-motion';

export default function OggyAndFriends({ isLit = false, isCut = false, onCandleTap }) {
  return (
    <div className="relative flex flex-col items-center justify-center w-full max-w-lg mx-auto py-2">
      {/* Glow behind cake and Oggy */}
      <AnimatePresence>
        {isLit && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.55, scale: [1, 1.15, 1] }}
            exit={{ opacity: 0 }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            className="absolute w-72 h-72 bg-gradient-to-tr from-amber-300 via-yellow-200 to-orange-300 blur-3xl rounded-full z-0 pointer-events-none"
          />
        )}
      </AnimatePresence>

      {/* Main SVG Scene with Oggy & Cockroaches */}
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
        className="relative z-10 w-full flex justify-center"
      >
        <svg
          viewBox="0 0 420 340"
          className="w-full max-w-[380px] md:max-w-[420px] h-auto drop-shadow-xl overflow-visible select-none"
        >
          {/* DEFINITIONS FOR GRADIENTS & GLOWS */}
          <defs>
            <linearGradient id="oggyBodyGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#42A5F5" />
              <stop offset="100%" stopColor="#1E88E5" />
            </linearGradient>
            <linearGradient id="cakeCreamGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFF0F5" />
              <stop offset="100%" stopColor="#FFDEE9" />
            </linearGradient>
            <linearGradient id="cakeBodyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FF7597" />
              <stop offset="100%" stopColor="#E24C8F" />
            </linearGradient>
            <filter id="flameGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* ==================================================== */}
          {/* COCKROACH 1: MARKY (Tall grey-green, on the left)    */}
          {/* ==================================================== */}
          <g id="marky" transform="translate(30, 110)">
            {/* Long bouncy antennae */}
            <path d="M 30 20 Q 15 -10 0 -5" fill="none" stroke="#2E7D32" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 34 20 Q 25 -15 15 -20" fill="none" stroke="#2E7D32" strokeWidth="2.5" strokeLinecap="round" />
            {/* Body */}
            <ellipse cx="32" cy="55" rx="14" ry="26" fill="#689F38" stroke="#1B5E20" strokeWidth="2" />
            {/* Party Hat */}
            <polygon points="32,10 24,28 40,28" fill="#FF4081" stroke="#333" strokeWidth="1.5" />
            <circle cx="32" cy="10" r="2.5" fill="#FFD700" />
            {/* Head */}
            <ellipse cx="32" cy="28" rx="12" ry="10" fill="#7CB342" stroke="#1B5E20" strokeWidth="2" />
            {/* Pink / Red Eyes */}
            <ellipse cx="26" cy="26" rx="5" ry="4" fill="#FF1744" stroke="#880E4F" strokeWidth="1.5" />
            <circle cx="27" cy="25" r="1.5" fill="#FFF" />
            <ellipse cx="38" cy="26" rx="5" ry="4" fill="#FF1744" stroke="#880E4F" strokeWidth="1.5" />
            <circle cx="39" cy="25" r="1.5" fill="#FFF" />
            {/* Mouth smirk */}
            <path d="M 28 32 Q 32 36 36 31" fill="none" stroke="#1B5E20" strokeWidth="2" strokeLinecap="round" />
            {/* Sparkler in hand */}
            <line x1="42" y1="50" x2="65" y2="40" stroke="#FFB300" strokeWidth="2" />
            <text x="63" y="40" fontSize="14">✨</text>
            <text x="12" y="95" fontSize="11" fontWeight="bold" fill="#2E7D32">Marky 🪳</text>
          </g>

          {/* ==================================================== */}
          {/* COCKROACH 2: JOEY (Leader, purple/pink, on top left) */}
          {/* ==================================================== */}
          <g id="joey" transform="translate(75, 45)">
            {/* Antennae */}
            <path d="M 25 15 Q 10 -5 5 0" fill="none" stroke="#4A148C" strokeWidth="2" strokeLinecap="round" />
            <path d="M 30 15 Q 40 -8 48 -2" fill="none" stroke="#4A148C" strokeWidth="2" strokeLinecap="round" />
            {/* Party Hat */}
            <polygon points="28,2 20,18 36,18" fill="#FFD600" stroke="#333" strokeWidth="1.5" />
            {/* Head (Pink) */}
            <circle cx="28" cy="22" r="10" fill="#EC407A" stroke="#880E4F" strokeWidth="2" />
            {/* Red Eyes */}
            <circle cx="24" cy="20" r="4" fill="#D50000" />
            <circle cx="25" cy="19" r="1.2" fill="#FFF" />
            <circle cx="32" cy="20" r="4" fill="#D50000" />
            <circle cx="33" cy="19" r="1.2" fill="#FFF" />
            {/* Mischievous smile */}
            <path d="M 24 26 Q 28 30 33 26" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round" />
            {/* Purple Body */}
            <ellipse cx="28" cy="42" rx="11" ry="16" fill="#8E24AA" stroke="#4A148C" strokeWidth="2" />
            {/* Flag banner held in hand */}
            <line x1="38" y1="36" x2="55" y2="15" stroke="#333" strokeWidth="2" />
            <polygon points="55,15 75,22 55,30" fill="#FF1744" stroke="#333" strokeWidth="1.5" />
            <text x="57" y="24" fontSize="8" fill="#FFF" fontWeight="bold">HBD</text>
            <text x="14" y="68" fontSize="11" fontWeight="bold" fill="#6A1B9A">Joey 👑</text>
          </g>

          {/* ==================================================== */}
          {/* COCKROACH 3: DEE DEE (Chubby orange/brown, right)    */}
          {/* ==================================================== */}
          <g id="deedee" transform="translate(325, 120)">
            {/* Antennae */}
            <path d="M 22 18 Q 12 -2 5 2" fill="none" stroke="#D84315" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 28 18 Q 38 -5 45 0" fill="none" stroke="#D84315" strokeWidth="2.5" strokeLinecap="round" />
            {/* Party Hat */}
            <polygon points="25,5 16,22 34,22" fill="#00E676" stroke="#333" strokeWidth="1.5" />
            <circle cx="25" cy="5" r="2.5" fill="#FF1744" />
            {/* Head */}
            <ellipse cx="25" cy="24" rx="12" ry="10" fill="#FF7043" stroke="#BF360C" strokeWidth="2" />
            {/* Big Blue Eyes */}
            <circle cx="20" cy="22" r="4.5" fill="#00B0FF" stroke="#01579B" strokeWidth="1.5" />
            <circle cx="21" cy="21" r="1.5" fill="#FFF" />
            <circle cx="30" cy="22" r="4.5" fill="#00B0FF" stroke="#01579B" strokeWidth="1.5" />
            <circle cx="31" cy="21" r="1.5" fill="#FFF" />
            {/* Happy open foodie mouth */}
            <ellipse cx="25" cy="30" rx="4" ry="3" fill="#D50000" />
            {/* Chubby Body */}
            <ellipse cx="25" cy="54" rx="16" ry="22" fill="#FF8A65" stroke="#BF360C" strokeWidth="2" />
            {/* Party Horn */}
            <path d="M 16 32 L -5 38 L -3 44 L 16 34 Z" fill="#FFD600" stroke="#333" strokeWidth="1.5" />
            <text x="5" y="90" fontSize="11" fontWeight="bold" fill="#D84315">Dee Dee 🍰</text>
          </g>

          {/* ==================================================== */}
          {/* OGGY (THE BLUE CAT)                                 */}
          {/* ==================================================== */}
          <g id="oggy" transform="translate(130, 20)">
            {/* Tail waving behind */}
            <path
              d="M 125 180 Q 170 160 160 120 Q 155 90 175 80"
              fill="none"
              stroke="#1976D2"
              strokeWidth="9"
              strokeLinecap="round"
            />

            {/* Left Cat Ear */}
            <polygon points="35,55 20,20 55,38" fill="#1E88E5" stroke="#0D47A1" strokeWidth="3" strokeLinejoin="round" />
            <polygon points="34,50 25,26 48,39" fill="#FFCDD2" />

            {/* Right Cat Ear */}
            <polygon points="125,55 140,20 105,38" fill="#1E88E5" stroke="#0D47A1" strokeWidth="3" strokeLinejoin="round" />
            <polygon points="126,50 135,26 112,39" fill="#FFCDD2" />

            {/* Party Hat on Oggy */}
            <polygon points="80,5 62,35 98,35" fill="#FF4081" stroke="#880E4F" strokeWidth="2.5" />
            <circle cx="80" cy="5" r="4.5" fill="#FFEA00" />
            <path d="M 68 25 L 92 25 M 72 15 L 88 15" stroke="#FFF" strokeWidth="2.5" strokeLinecap="round" />

            {/* Oggy Head */}
            <ellipse cx="80" cy="72" rx="48" ry="38" fill="url(#oggyBodyGrad)" stroke="#0D47A1" strokeWidth="3" />

            {/* White Face / Muzzle Area */}
            <ellipse cx="80" cy="85" rx="36" ry="22" fill="#FFFFFF" stroke="#0D47A1" strokeWidth="2.5" />

            {/* Big Green Eyes with black pupils */}
            <ellipse cx="62" cy="62" rx="10" ry="14" fill="#76FF03" stroke="#1B5E20" strokeWidth="2.5" />
            <circle cx="64" cy="62" r="5" fill="#111" />
            <circle cx="66" cy="60" r="2" fill="#FFF" />

            <ellipse cx="98" cy="62" rx="10" ry="14" fill="#76FF03" stroke="#1B5E20" strokeWidth="2.5" />
            <circle cx="96" cy="62" r="5" fill="#111" />
            <circle cx="98" cy="60" r="2" fill="#FFF" />

            {/* Oggy's Signature Big Round RED Nose! */}
            <circle cx="80" cy="74" r="12" fill="#FF1744" stroke="#B71C1C" strokeWidth="2.5" />
            <ellipse cx="77" cy="70" rx="3.5" ry="2" fill="#FF8A80" />

            {/* Broad Cute Cat Smile */}
            <path d="M 58 88 Q 80 102 102 88" fill="none" stroke="#0D47A1" strokeWidth="3" strokeLinecap="round" />
            <path d="M 80 82 L 80 89" stroke="#0D47A1" strokeWidth="2.5" />

            {/* Whiskers */}
            <line x1="32" y1="80" x2="48" y2="82" stroke="#0D47A1" strokeWidth="2" strokeLinecap="round" />
            <line x1="30" y1="88" x2="48" y2="87" stroke="#0D47A1" strokeWidth="2" strokeLinecap="round" />
            <line x1="112" y1="82" x2="128" y2="80" stroke="#0D47A1" strokeWidth="2" strokeLinecap="round" />
            <line x1="112" y1="87" x2="130" y2="88" stroke="#0D47A1" strokeWidth="2" strokeLinecap="round" />

            {/* Oggy Body */}
            <ellipse cx="80" cy="155" rx="42" ry="48" fill="url(#oggyBodyGrad)" stroke="#0D47A1" strokeWidth="3" />
            {/* White Tummy */}
            <ellipse cx="80" cy="158" rx="28" ry="32" fill="#FFFFFF" opacity="0.95" />

            {/* Oggy Paws holding the Golden Cake Platter */}
            <ellipse cx="25" cy="150" rx="12" ry="10" fill="#FFFFFF" stroke="#0D47A1" strokeWidth="2.5" />
            <ellipse cx="135" cy="150" rx="12" ry="10" fill="#FFFFFF" stroke="#0D47A1" strokeWidth="2.5" />
          </g>

          {/* ==================================================== */}
          {/* GOLDEN TRAY / PLATTER HELD BY OGGY                   */}
          {/* ==================================================== */}
          <g id="tray" transform="translate(100, 155)">
            <ellipse cx="110" cy="115" rx="105" ry="18" fill="#FFD700" stroke="#B78103" strokeWidth="3" />
            <ellipse cx="110" cy="113" rx="98" ry="14" fill="#FFF59D" />
          </g>

          {/* ==================================================== */}
          {/* THE BIRTHDAY CAKE                                   */}
          {/* ==================================================== */}
          <g
            id="cake"
            transform="translate(115, 125)"
            className="cursor-pointer"
            onClick={onCandleTap}
          >
            {/* CAKE BASE (BOTTOM TIER) */}
            <g id="bottomTier">
              {/* Main Body */}
              <path
                d="M 35 110 L 35 140 C 35 152, 155 152, 155 140 L 155 110 Z"
                fill="url(#cakeBodyGrad)"
                stroke="#4A1525"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <ellipse cx="95" cy="110" rx="60" ry="12" fill="#FF8DAA" stroke="#4A1525" strokeWidth="2" />

              {/* Frosting drips */}
              <path
                d="M 35 110 C 40 122, 50 120, 60 114 C 70 124, 80 122, 90 115 C 100 126, 115 120, 125 113 C 135 125, 145 118, 155 110"
                fill="none"
                stroke="url(#cakeCreamGrad)"
                strokeWidth="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 35 110 C 40 122, 50 120, 60 114 C 70 124, 80 122, 90 115 C 100 126, 115 120, 125 113 C 135 125, 145 118, 155 110"
                fill="none"
                stroke="#FFF"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </g>

            {/* CAKE TOP TIER (SLICED STATE OR WHOLE) */}
            <g id="topTier">
              {/* If cut, show a separated delicious slice with cream layers */}
              {!isCut ? (
                // Whole top tier
                <g>
                  <path
                    d="M 52 75 L 52 105 C 52 114, 138 114, 138 105 L 138 75 Z"
                    fill="#FFB7C5"
                    stroke="#4A1525"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                  <ellipse cx="95" cy="75" rx="43" ry="10" fill="#FFC5D0" stroke="#4A1525" strokeWidth="2" />
                  {/* Top tier frosting */}
                  <path
                    d="M 52 75 C 60 85, 72 82, 80 77 C 90 86, 105 84, 115 78 C 125 86, 133 80, 138 75"
                    fill="none"
                    stroke="#FFF0F5"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                </g>
              ) : (
                // Cut top tier with slice pulled out!
                <g>
                  {/* Main cake with slice missing */}
                  <path
                    d="M 52 75 L 52 105 C 52 114, 120 114, 120 105 L 120 75 Z"
                    fill="#FFB7C5"
                    stroke="#4A1525"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                  <ellipse cx="85" cy="75" rx="33" ry="9" fill="#FFC5D0" stroke="#4A1525" strokeWidth="2" />

                  {/* Cut slice moving outward */}
                  <motion.g
                    initial={{ x: 0, y: 0 }}
                    animate={{ x: 26, y: 6, rotate: 6 }}
                    transition={{ type: 'spring', stiffness: 180, damping: 14 }}
                  >
                    {/* Slice wedge */}
                    <polygon points="120,70 148,74 148,102 120,98" fill="#FF7597" stroke="#4A1525" strokeWidth="2" />
                    {/* Inner cream layers */}
                    <line x1="120" y1="80" x2="148" y2="84" stroke="#FFF" strokeWidth="3" />
                    <line x1="120" y1="90" x2="148" y2="94" stroke="#FFE082" strokeWidth="2.5" />
                    <circle cx="134" cy="72" r="4" fill="#E91E63" />
                    <text x="146" y="90" fontSize="12">🍰</text>
                  </motion.g>
                </g>
              )}

              {/* Cherries & Sprinkles */}
              <circle cx="72" cy="70" r="4.5" fill="#E24C8F" stroke="#4A1525" strokeWidth="1.5" />
              <path d="M 72 66 Q 76 58 80 64" fill="none" stroke="#4A1525" strokeWidth="1.5" />
              <circle cx="118" cy="70" r="4.5" fill="#E24C8F" stroke="#4A1525" strokeWidth="1.5" />
              <path d="M 118 66 Q 114 58 110 64" fill="none" stroke="#4A1525" strokeWidth="1.5" />

              {/* Colorful sprinkles */}
              <rect x="70" y="125" width="6" height="2.5" rx="1" fill="#FFD700" transform="rotate(20 70 125)" />
              <rect x="100" y="130" width="6" height="2.5" rx="1" fill="#00E5FF" transform="rotate(-30 100 130)" />
              <rect x="125" y="122" width="6" height="2.5" rx="1" fill="#76FF03" transform="rotate(45 125 122)" />
            </g>

            {/* CANDLES */}
            {/* Candle 1 (Center Main) */}
            <g id="candle1">
              <rect x="91" y="42" width="8" height="26" rx="2" fill="#E24C8F" stroke="#4A1525" strokeWidth="2" />
              <path d="M 91 48 L 99 45 M 91 56 L 99 53 M 91 64 L 99 61" stroke="#FFF" strokeWidth="1.5" />
              <line x1="95" y1="42" x2="95" y2="36" stroke="#4A1525" strokeWidth="2" />

              {/* Flame 1 */}
              <AnimatePresence>
                {isLit && (
                  <motion.g
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{
                      scale: [1, 1.15, 0.95, 1.05, 1],
                      opacity: 1,
                      y: [0, -1, 1, 0],
                    }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ repeat: Infinity, duration: 0.6, ease: 'easeInOut' }}
                    filter="url(#flameGlow)"
                    className="origin-bottom"
                  >
                    <path
                      d="M 95 36 C 89 28 90 20 95 10 C 100 20 101 28 95 36 Z"
                      fill="#FF9100"
                      stroke="#FF3D00"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M 95 35 C 92 29 93 23 95 16 C 97 23 98 29 95 35 Z"
                      fill="#FFEA00"
                    />
                  </motion.g>
                )}
              </AnimatePresence>
            </g>

            {/* Candle 2 (Left) */}
            <g id="candle2">
              <rect x="75" y="47" width="6" height="22" rx="1.5" fill="#00E5FF" stroke="#4A1525" strokeWidth="1.5" />
              <line x1="78" y1="47" x2="78" y2="42" stroke="#4A1525" strokeWidth="1.5" />
              <AnimatePresence>
                {isLit && (
                  <motion.g
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{
                      scale: [1, 1.1, 0.9, 1],
                      opacity: 1,
                      y: [0, -1, 0.5, 0],
                    }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ repeat: Infinity, duration: 0.55, ease: 'easeInOut', delay: 0.1 }}
                    filter="url(#flameGlow)"
                  >
                    <path
                      d="M 78 42 C 73 35 74 28 78 20 C 82 28 83 35 78 42 Z"
                      fill="#FF9100"
                    />
                    <path d="M 78 41 C 75 36 76 30 78 24 C 80 30 81 36 78 41 Z" fill="#FFEA00" />
                  </motion.g>
                )}
              </AnimatePresence>
            </g>

            {/* Candle 3 (Right) */}
            <g id="candle3">
              <rect x="109" y="47" width="6" height="22" rx="1.5" fill="#76FF03" stroke="#4A1525" strokeWidth="1.5" />
              <line x1="112" y1="47" x2="112" y2="42" stroke="#4A1525" strokeWidth="1.5" />
              <AnimatePresence>
                {isLit && (
                  <motion.g
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{
                      scale: [1, 1.15, 0.92, 1],
                      opacity: 1,
                      y: [0, -0.8, 0.8, 0],
                    }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ repeat: Infinity, duration: 0.58, ease: 'easeInOut', delay: 0.2 }}
                    filter="url(#flameGlow)"
                  >
                    <path
                      d="M 112 42 C 107 35 108 28 112 20 C 116 28 117 35 112 42 Z"
                      fill="#FF9100"
                    />
                    <path d="M 112 41 C 109 36 110 30 112 24 C 114 30 115 36 112 41 Z" fill="#FFEA00" />
                  </motion.g>
                )}
              </AnimatePresence>
            </g>
          </g>
        </svg>
      </motion.div>

      {/* Caption badge */}
      <div className="flex items-center gap-2 mt-1 px-3 py-1 bg-white/80 backdrop-blur-md rounded-full shadow-sm border border-pink-200">
        <span className="text-xs font-bold text-sky-700">Oggy & Cockroaches are here with the Cake! 🎂</span>
      </div>
    </div>
  );
}
