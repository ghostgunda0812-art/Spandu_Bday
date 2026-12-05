'use client';

import { motion } from 'framer-motion';

export default function CakeKnife({ onCut, disabled = false }) {
  return (
    <motion.button
      type="button"
      disabled={disabled}
      onClick={onCut}
      whileHover={{ scale: 1.08, rotate: -8 }}
      whileTap={{ scale: 0.92, rotate: 12 }}
      className={`group relative flex items-center gap-3 px-6 py-3.5 rounded-full font-rounded font-bold text-base md:text-lg text-white shadow-xl transition-all duration-300 ${
        disabled
          ? 'opacity-50 cursor-not-allowed bg-gray-400'
          : 'bg-gradient-to-r from-rose-500 via-pink-600 to-purple-600 hover:shadow-pink-400/50 hover:shadow-2xl active:scale-95'
      }`}
    >
      {/* Golden animated knife SVG */}
      <motion.div
        animate={{ rotate: [-4, 6, -4], y: [0, -2, 0] }}
        transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
        className="w-8 h-8 flex items-center justify-center filter drop-shadow-sm"
      >
        <svg viewBox="0 0 100 100" className="w-8 h-8">
          {/* Knife Blade (Shiny Silver/Gold) */}
          <path
            d="M 25 15 C 40 18, 75 35, 85 55 C 80 65, 55 50, 35 40 Z"
            fill="url(#bladeGrad)"
            stroke="#FFF"
            strokeWidth="1.5"
          />
          {/* Blade Spine highlight */}
          <path d="M 28 20 C 45 25, 75 42, 83 54" stroke="#FFF" strokeWidth="2" strokeLinecap="round" />
          {/* Handle */}
          <rect
            x="8"
            y="30"
            width="24"
            height="12"
            rx="3"
            transform="rotate(30 20 36)"
            fill="#D4AF37"
            stroke="#8C6D1F"
            strokeWidth="2"
          />
          <circle cx="18" cy="35" r="2" fill="#FFE082" />
          <circle cx="23" cy="38" r="2" fill="#FFE082" />
          {/* Ribbon on handle */}
          <circle cx="28" cy="40" r="4" fill="#FF4081" />
          <defs>
            <linearGradient id="bladeGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="50%" stopColor="#ECEFF1" />
              <stop offset="100%" stopColor="#B0BEC5" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>

      <span className="tracking-wide">Cut the Cake with Knife! 🔪✨</span>
    </motion.button>
  );
}
