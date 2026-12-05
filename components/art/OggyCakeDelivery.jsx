'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DeeDeeCharacter, MarkyCharacter, JoeyCharacter } from './CockroachesCharacters';

export default function OggyCakeDelivery({
  hasDelivered,
  onDeliveryComplete,
  isLit,
  candlesLit = { left: true, center: true, right: true },
  onCandleTouch,
  isBlown,
  isCut,
  onSwipeCut,
}) {
  const [delivering, setDelivering] = useState(!hasDelivered);
  const [showCakeNotice, setShowCakeNotice] = useState(false);
  const swipeStartRef = useRef(null);

  useEffect(() => {
    if (!hasDelivered) {
      const timer = setTimeout(() => {
        setDelivering(false);
        setShowCakeNotice(true);
        setTimeout(() => setShowCakeNotice(false), 2800);
        if (onDeliveryComplete) {
          onDeliveryComplete();
        }
      }, 2400);
      return () => clearTimeout(timer);
    } else {
      setDelivering(false);
    }
  }, [hasDelivered, onDeliveryComplete]);

  // Touch & Mouse swipe detection on Cake area for slicing
  const handleTouchStart = (e) => {
    if (isCut) return;
    const touch = e.touches[0];
    swipeStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchMove = (e) => {
    if (!swipeStartRef.current || isCut) return;
    const touch = e.touches[0];
    const diffX = Math.abs(touch.clientX - swipeStartRef.current.x);
    const diffY = Math.abs(touch.clientY - swipeStartRef.current.y);
    if (diffX > 20 || diffY > 20) {
      if (onSwipeCut) {
        onSwipeCut();
      }
      swipeStartRef.current = null;
    }
  };

  const handleMouseDown = (e) => {
    if (isCut) return;
    swipeStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e) => {
    if (!swipeStartRef.current || isCut) return;
    const diffX = Math.abs(e.clientX - swipeStartRef.current.x);
    const diffY = Math.abs(e.clientY - swipeStartRef.current.y);
    if (diffX > 20 || diffY > 20) {
      if (onSwipeCut) {
        onSwipeCut();
      }
      swipeStartRef.current = null;
    }
  };

  return (
    <div className="relative flex flex-col items-center justify-center w-full max-w-4xl mx-auto py-1 z-30 select-none">
      {/* ------------------------------------------------------------- */}
      {/* 1. OGGY WALKING IN WITH THE CAKE                               */}
      {/* ------------------------------------------------------------- */}
      <AnimatePresence>
        {delivering && (
          <motion.div
            initial={{ x: -260, opacity: 0, scale: 0.9 }}
            animate={{ x: 0, opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 2.2, ease: 'easeOut' }}
            className="flex flex-col items-center justify-center z-40 my-3"
          >
            <div className="px-5 py-2 rounded-full bg-blue-600 text-white font-rounded font-bold text-sm sm:text-base shadow-xl mb-7 sm:mb-9 animate-bounce">
              🐱 Oggy & the Cockroaches are bringing Spandana's Cake! 🎂
            </div>

            <div className="relative flex items-end justify-center pt-8 sm:pt-12">
              <div className="flex flex-col items-center">
                <div className="w-40 h-44 sm:w-56 sm:h-60 relative flex items-center justify-center">
                  <img
                    src="/oggy.png"
                    alt="Oggy carrying cake"
                    className="w-full h-full object-contain filter drop-shadow-2xl"
                  />

                  {/* CAKE HELD PROUDLY HIGH ABOVE OGGY'S HEAD (NEVER COVERS OGGY'S FACE/NOSE) */}
                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{ repeat: Infinity, duration: 0.6 }}
                    className="absolute -top-22 sm:-top-28 left-1/2 -translate-x-1/2 w-28 sm:w-36 z-20 pointer-events-none"
                  >
                    {/* INLINE SELF-CONTAINED BIRTHDAY CAKE (100% RELIABLE OFFLINE & ON MOBILE) */}
                    <svg viewBox="0 0 160 140" className="w-full h-auto drop-shadow-2xl overflow-visible">
                      <defs>
                        <linearGradient id="deliveryCakeTier1" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#FF8DAA" />
                          <stop offset="100%" stopColor="#E24C8F" />
                        </linearGradient>
                        <linearGradient id="deliveryCakeTier2" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#FFC5D0" />
                          <stop offset="100%" stopColor="#FF7597" />
                        </linearGradient>
                        <filter id="deliveryFlameGlow" x="-50%" y="-50%" width="200%" height="200%">
                          <feGaussianBlur stdDeviation="2.5" result="blur" />
                          <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                          </feMerge>
                        </filter>
                      </defs>
                      
                      {/* Golden Platter */}
                      <ellipse cx="80" cy="125" rx="70" ry="12" fill="#FFD700" stroke="#B78103" strokeWidth="2" />
                      <ellipse cx="80" cy="123" rx="64" ry="9" fill="#FFF59D" />

                      {/* Tier 1 (Bottom Tier) */}
                      <path d="M 28 82 L 28 116 C 28 126, 132 126, 132 116 L 132 82 Z" fill="url(#deliveryCakeTier1)" stroke="#4A1525" strokeWidth="2" />
                      <ellipse cx="80" cy="82" rx="52" ry="10" fill="#FFB7C5" stroke="#4A1525" strokeWidth="1.5" />
                      {/* Frosting Drips Tier 1 */}
                      <path d="M 28 82 C 38 95, 52 93, 62 86 C 72 97, 88 95, 98 87 C 110 97, 124 94, 132 82" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
                      
                      {/* Cherries/Sprinkles on bottom */}
                      <circle cx="48" cy="102" r="3" fill="#FFEB3B" />
                      <circle cx="80" cy="104" r="3" fill="#00E5FF" />
                      <circle cx="112" cy="102" r="3" fill="#76FF03" />

                      {/* Tier 2 (Top Tier) */}
                      <path d="M 45 52 L 45 82 C 45 90, 115 90, 115 82 L 115 52 Z" fill="url(#deliveryCakeTier2)" stroke="#4A1525" strokeWidth="2" />
                      <ellipse cx="80" cy="52" rx="35" ry="8" fill="#FFE4E8" stroke="#4A1525" strokeWidth="1.5" />
                      {/* Frosting Drips Tier 2 */}
                      <path d="M 45 52 C 54 62, 64 60, 72 56 C 81 63, 91 61, 98 56 C 107 62, 112 58, 115 52" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />

                      {/* Cherries on top */}
                      <circle cx="58" cy="50" r="4" fill="#D50000" stroke="#880e4f" strokeWidth="1" />
                      <circle cx="80" cy="48" r="4" fill="#D50000" stroke="#880e4f" strokeWidth="1" />
                      <circle cx="102" cy="50" r="4" fill="#D50000" stroke="#880e4f" strokeWidth="1" />

                      {/* 3 Candles */}
                      {/* Left candle */}
                      <rect x="63" y="26" width="4.5" height="22" rx="2" fill="#00E5FF" stroke="#0097A7" strokeWidth="1" />
                      {/* Center candle */}
                      <rect x="78" y="20" width="4.5" height="28" rx="2" fill="#FFD600" stroke="#F57F17" strokeWidth="1" />
                      {/* Right candle */}
                      <rect x="93" y="26" width="4.5" height="22" rx="2" fill="#E040FB" stroke="#AA00FF" strokeWidth="1" />

                      {/* Candle flames with glow */}
                      <g filter="url(#deliveryFlameGlow)">
                        {/* Left flame */}
                        <ellipse cx="65.2" cy="18" rx="3.5" ry="6.5" fill="#FF9100" />
                        <ellipse cx="65.2" cy="19" rx="1.8" ry="3.5" fill="#FFFF00" />
                        {/* Center flame */}
                        <ellipse cx="80.2" cy="12" rx="4" ry="7.5" fill="#FF9100" />
                        <ellipse cx="80.2" cy="13" rx="2" ry="4" fill="#FFFF00" />
                        {/* Right flame */}
                        <ellipse cx="95.2" cy="18" rx="3.5" ry="6.5" fill="#FF9100" />
                        <ellipse cx="95.2" cy="19" rx="1.8" ry="3.5" fill="#FFFF00" />
                      </g>
                    </svg>
                  </motion.div>
                </div>
                <span className="text-xs font-extrabold text-blue-700 bg-white/95 px-3 py-0.5 rounded-full shadow-md mt-1 border border-blue-200">
                  Oggy 🐱
                </span>
              </div>

              <div className="flex items-end -ml-6 gap-1 mb-2">
                <MarkyCharacter className="w-14 h-24 sm:w-16 sm:h-28" />
                <DeeDeeCharacter className="w-14 h-20 sm:w-16 sm:h-22" />
                <JoeyCharacter className="w-12 h-20 sm:w-14 sm:h-24" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ------------------------------------------------------------- */}
      {/* 2. CAKE ON TABLE WITH OGGY & 3 SEPARATE COCKROACHES (NO BG)    */}
      {/* ------------------------------------------------------------- */}
      {!delivering && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative flex flex-col items-center justify-center w-full"
        >
          {/* Status banner (comes and auto-disappears) */}
          <AnimatePresence>
            {showCakeNotice && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/95 border-2 border-pink-300 shadow-md text-xs sm:text-sm font-bold text-pink-700 mb-1 pointer-events-none"
              >
                <span>✨</span>
                <span>Happy Birthday Spandana! Oggy placed the cake on the table!</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* MOBILE CHEERING ROW FOR CHARACTERS WITH OGGY'S NAME BADGE */}
          <div className="flex md:hidden items-end justify-between w-full max-w-sm px-2 mb-1 pointer-events-none">
            <div className="flex items-end gap-1">
              <DeeDeeCharacter className="w-12 h-18" />
              <MarkyCharacter className="w-14 h-22" />
            </div>
            <div className="flex items-end gap-1">
              <div className="flex flex-col items-center">
                <div className="w-16 h-22 relative">
                  <img
                    src="/oggy.png"
                    alt="Oggy cheering"
                    className="w-full h-full object-contain filter drop-shadow-md"
                  />
                </div>
                <span className="text-[10px] font-extrabold text-blue-700 bg-white/95 px-2 py-0.5 rounded-full shadow-xs mt-0.5 border border-blue-200">
                  Oggy 🐱
                </span>
              </div>
              <JoeyCharacter className="w-11 h-18" />
            </div>
          </div>

          {/* Room Center Scene: Desktop flanked, mobile centered */}
          <div className="flex items-end justify-center gap-1 sm:gap-3 md:gap-6 w-full">
            {/* DESKTOP LEFT SIDE: MARKY & DEE DEE */}
            <div className="hidden md:flex items-end gap-2 flex-shrink-0">
              <MarkyCharacter className="w-24 md:w-28 h-44 md:h-52" />
              <DeeDeeCharacter className="w-22 md:w-26 h-36 md:h-42" />
            </div>

            {/* CENTER: THE CELEBRATION PARTY TABLE & BIG CAKE */}
            <div
              className="flex flex-col items-center justify-end relative w-full max-w-[320px] sm:max-w-[360px] md:max-w-[400px] cursor-pointer px-1"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onClick={isBlown && !isCut ? onSwipeCut : undefined}
            >
              {/* ANIMATED CAKE CUTTING TUTORIAL & SWIPE GUIDE */}
              {!isCut && isBlown && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute -top-16 z-50 flex flex-col items-center gap-1 pointer-events-none"
                >
                  <div className="bg-gradient-to-r from-pink-600 via-rose-500 to-purple-600 text-white font-rounded font-black text-xs sm:text-sm px-4 py-1.5 rounded-full shadow-2xl border-2 border-white flex items-center gap-2 animate-pulse">
                    <span>👆</span>
                    <span>SWIPE HERE TO CUT CAKE!</span>
                    <span>🔪</span>
                  </div>

                  {/* Animated Hand / Knife swiping gesture tutorial */}
                  <div className="relative w-44 h-12 flex items-center justify-center">
                    <svg className="absolute w-full h-full overflow-visible">
                      <line
                        x1="20"
                        y1="10"
                        x2="160"
                        y2="40"
                        stroke="#FF1744"
                        strokeWidth="3.5"
                        strokeDasharray="6 4"
                      />
                    </svg>

                    <motion.div
                      animate={{
                        x: [-50, 50],
                        y: [-12, 12],
                        opacity: [0, 1, 1, 0],
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: 1.4,
                        ease: 'easeInOut',
                      }}
                      className="absolute flex items-center gap-1 filter drop-shadow-lg text-2xl"
                    >
                      <span>🔪</span>
                      <span className="text-xl">👉</span>
                    </motion.div>
                  </div>
                </motion.div>
              )}

              {/* TUTORIAL INDICATOR: TOUCH CANDLES TUTORIAL (WHEN CANDLES ARE BURNING) */}
              {isLit && !isBlown && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute -top-14 z-40 flex flex-col items-center pointer-events-none"
                >
                  <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white font-rounded font-black text-[11px] sm:text-xs px-3.5 py-1 rounded-full shadow-xl border-2 border-white flex items-center gap-1.5 animate-bounce">
                    <span>👆</span>
                    <span>Touch each candle to off it!</span>
                    <span>💨</span>
                  </div>
                </motion.div>
              )}

              {/* Glow behind cake when any flame is burning */}
              {isLit && !isBlown && (
                <div className="absolute w-72 h-72 bg-amber-300/50 blur-3xl rounded-full -top-14 z-0 pointer-events-none animate-pulse" />
              )}

              {/* Grand Birthday Cake SVG */}
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
                className="relative z-10 w-full flex justify-center"
              >
                <svg
                  viewBox="0 0 280 240"
                  className="w-full h-auto max-w-[300px] sm:max-w-[350px] md:max-w-[390px] drop-shadow-2xl overflow-visible"
                >
                  <defs>
                    <linearGradient id="cakeGradBase3" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FF7597" />
                      <stop offset="100%" stopColor="#E24C8F" />
                    </linearGradient>
                    <linearGradient id="cakeGradTop3" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FFB7C5" />
                      <stop offset="100%" stopColor="#FF8DAA" />
                    </linearGradient>
                    <filter id="flameGlow4" x="-50%" y="-50%" width="200%" height="200%">
                      <feGaussianBlur stdDeviation="3.5" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* CAKE STAND (GOLDEN) */}
                  <ellipse cx="140" cy="210" rx="100" ry="18" fill="#FFD700" stroke="#B78103" strokeWidth="2.5" />
                  <ellipse cx="140" cy="208" rx="92" ry="13" fill="#FFF59D" />
                  <path d="M 125 210 L 125 228 L 155 228 L 155 210 Z" fill="#FFD700" stroke="#B78103" strokeWidth="2" />
                  <ellipse cx="140" cy="228" rx="45" ry="8" fill="#FFC107" stroke="#B78103" strokeWidth="2" />

                  {/* BOTTOM TIER */}
                  <path
                    d="M 55 140 L 55 195 C 55 210, 225 210, 225 195 L 225 140 Z"
                    fill="url(#cakeGradBase3)"
                    stroke="#4A1525"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                  <ellipse cx="140" cy="140" rx="85" ry="16" fill="#FF8DAA" stroke="#4A1525" strokeWidth="2.5" />

                  {/* Frosting Drips on Bottom Tier */}
                  <path
                    d="M 55 140 C 65 158, 80 156, 95 148 C 110 162, 125 160, 140 150 C 155 164, 175 158, 190 148 C 205 162, 215 152, 225 140"
                    fill="none"
                    stroke="#FFF"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* TOP TIER (WHOLE OR CUT SLICE STATE) */}
                  {!isCut ? (
                    <g id="wholeTop">
                      <path
                        d="M 78 95 L 78 140 C 78 152, 202 152, 202 140 L 202 95 Z"
                        fill="url(#cakeGradTop3)"
                        stroke="#4A1525"
                        strokeWidth="3"
                        strokeLinejoin="round"
                      />
                      <ellipse cx="140" cy="95" rx="62" ry="14" fill="#FFC5D0" stroke="#4A1525" strokeWidth="2.5" />
                      {/* Frosting drips top */}
                      <path
                        d="M 78 95 C 90 110, 108 106, 120 100 C 135 112, 155 110, 168 102 C 185 114, 195 106, 202 95"
                        fill="none"
                        stroke="#FFF"
                        strokeWidth="8"
                        strokeLinecap="round"
                      />
                    </g>
                  ) : (
                    // Cut Cake Top Tier with Slice separated!
                    <g id="cutTop">
                      <path
                        d="M 78 95 L 78 140 C 78 152, 175 152, 175 140 L 175 95 Z"
                        fill="url(#cakeGradTop3)"
                        stroke="#4A1525"
                        strokeWidth="3"
                        strokeLinejoin="round"
                      />
                      <ellipse cx="125" cy="95" rx="47" ry="13" fill="#FFC5D0" stroke="#4A1525" strokeWidth="2.5" />

                      {/* Separated Slice */}
                      <motion.g
                        initial={{ x: 0, y: 0 }}
                        animate={{ x: 38, y: 8, rotate: 8 }}
                        transition={{ type: 'spring', stiffness: 180, damping: 14 }}
                      >
                        <polygon points="175,85 215,92 215,135 175,128" fill="#FF7597" stroke="#4A1525" strokeWidth="2.5" />
                        <line x1="175" y1="100" x2="215" y2="106" stroke="#FFF" strokeWidth="4" />
                        <line x1="175" y1="115" x2="215" y2="121" stroke="#FFE082" strokeWidth="3" />
                        <circle cx="196" cy="87" r="5" fill="#E91E63" />
                        <text x="210" y="112" fontSize="16">🍰</text>
                      </motion.g>
                    </g>
                  )}

                  {/* Cherries */}
                  <circle cx="105" cy="88" r="6" fill="#E24C8F" stroke="#4A1525" strokeWidth="2" />
                  <circle cx="175" cy="88" r="6" fill="#E24C8F" stroke="#4A1525" strokeWidth="2" />

                  {/* ==================================================== */}
                  {/* INDIVIDUAL TOUCHABLE CANDLES                         */}
                  {/* ==================================================== */}
                  
                  {/* 1. CENTER CANDLE */}
                  <g id="candleCenter">
                    <rect x="135" y="52" width="10" height="34" rx="2.5" fill="#E24C8F" stroke="#4A1525" strokeWidth="2" />
                    <line x1="140" y1="52" x2="140" y2="44" stroke="#4A1525" strokeWidth="2.5" />

                    {/* Flame when lit */}
                    {isLit && candlesLit?.center && (
                      <g filter="url(#flameGlow4)">
                        <path
                          d="M 140 44 C 132 34 133 22 140 10 C 147 22 148 34 140 44 Z"
                          fill="#FF9100"
                          className="animate-pulse"
                        />
                        <path
                          d="M 140 43 C 136 35 137 26 140 18 C 143 26 144 35 140 43 Z"
                          fill="#FFEA00"
                        />
                        {/* Finger tutorial pointer above center flame */}
                        <text x="132" y="4" fontSize="16" className="animate-bounce">👆</text>
                      </g>
                    )}

                    {/* Smoke Puff when center is off */}
                    {isLit && !candlesLit?.center && (
                      <motion.g
                        initial={{ opacity: 0.9, scale: 0.4, y: 0 }}
                        animate={{ opacity: 0, scale: 1.8, y: -30 }}
                        transition={{ duration: 1.6, ease: 'easeOut' }}
                      >
                        <circle cx="140" cy="38" r="5" fill="#9E9E9E" opacity="0.6" />
                        <circle cx="136" cy="30" r="4" fill="#BDBDBD" opacity="0.4" />
                        <circle cx="144" cy="24" r="3" fill="#E0E0E0" opacity="0.3" />
                      </motion.g>
                    )}

                    {/* Invisible Large Tap Hit Area for Center Candle */}
                    {isLit && candlesLit?.center && (
                      <rect
                        x="126"
                        y="5"
                        width="28"
                        height="80"
                        fill="transparent"
                        className="cursor-pointer"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (onCandleTouch) onCandleTouch('center');
                        }}
                      />
                    )}
                  </g>

                  {/* 2. LEFT CANDLE */}
                  <g id="candleLeft">
                    <rect x="114" y="60" width="8" height="28" rx="2" fill="#00E5FF" stroke="#4A1525" strokeWidth="2" />
                    <line x1="118" y1="60" x2="118" y2="53" stroke="#4A1525" strokeWidth="2" />
                    
                    {/* Flame when lit */}
                    {isLit && candlesLit?.left && (
                      <g filter="url(#flameGlow4)">
                        <path
                          d="M 118 53 C 112 44 113 34 118 24 C 123 34 124 44 118 53 Z"
                          fill="#FF9100"
                          className="animate-pulse"
                        />
                        <path
                          d="M 118 52 C 115 45 116 38 118 31 C 120 38 121 45 118 52 Z"
                          fill="#FFEA00"
                        />
                        {/* Finger tutorial pointer above left flame */}
                        <text x="110" y="16" fontSize="16" className="animate-bounce">👆</text>
                      </g>
                    )}

                    {/* Smoke Left when off */}
                    {isLit && !candlesLit?.left && (
                      <motion.g
                        initial={{ opacity: 0.9, scale: 0.4, y: 0 }}
                        animate={{ opacity: 0, scale: 1.6, y: -26 }}
                        transition={{ duration: 1.5, ease: 'easeOut' }}
                      >
                        <circle cx="118" cy="46" r="4" fill="#9E9E9E" opacity="0.5" />
                        <circle cx="116" cy="38" r="3" fill="#BDBDBD" opacity="0.4" />
                      </motion.g>
                    )}

                    {/* Invisible Large Tap Hit Area for Left Candle */}
                    {isLit && candlesLit?.left && (
                      <rect
                        x="105"
                        y="15"
                        width="26"
                        height="75"
                        fill="transparent"
                        className="cursor-pointer"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (onCandleTouch) onCandleTouch('left');
                        }}
                      />
                    )}
                  </g>

                  {/* 3. RIGHT CANDLE */}
                  <g id="candleRight">
                    <rect x="158" y="60" width="8" height="28" rx="2" fill="#76FF03" stroke="#4A1525" strokeWidth="2" />
                    <line x1="162" y1="60" x2="162" y2="53" stroke="#4A1525" strokeWidth="2" />
                    
                    {/* Flame when lit */}
                    {isLit && candlesLit?.right && (
                      <g filter="url(#flameGlow4)">
                        <path
                          d="M 162 53 C 156 44 157 34 162 24 C 167 34 168 44 162 53 Z"
                          fill="#FF9100"
                          className="animate-pulse"
                        />
                        <path
                          d="M 162 52 C 159 45 160 38 162 31 C 164 38 165 45 162 52 Z"
                          fill="#FFEA00"
                        />
                        {/* Finger tutorial pointer above right flame */}
                        <text x="154" y="16" fontSize="16" className="animate-bounce">👆</text>
                      </g>
                    )}

                    {/* Smoke Right when off */}
                    {isLit && !candlesLit?.right && (
                      <motion.g
                        initial={{ opacity: 0.9, scale: 0.4, y: 0 }}
                        animate={{ opacity: 0, scale: 1.6, y: -26 }}
                        transition={{ duration: 1.5, ease: 'easeOut' }}
                      >
                        <circle cx="162" cy="46" r="4" fill="#9E9E9E" opacity="0.5" />
                        <circle cx="164" cy="38" r="3" fill="#BDBDBD" opacity="0.4" />
                      </motion.g>
                    )}

                    {/* Invisible Large Tap Hit Area for Right Candle */}
                    {isLit && candlesLit?.right && (
                      <rect
                        x="149"
                        y="15"
                        width="26"
                        height="75"
                        fill="transparent"
                        className="cursor-pointer"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (onCandleTouch) onCandleTouch('right');
                        }}
                      />
                    )}
                  </g>
                </svg>
              </motion.div>

              {/* CELEBRATION PARTY TABLE */}
              <div className="w-full h-11 sm:h-12 bg-gradient-to-r from-pink-400 via-rose-300 to-pink-400 rounded-t-3xl shadow-xl border-t-4 border-amber-300 relative overflow-hidden -mt-2">
                <div className="absolute inset-0 flex justify-around items-center opacity-30 text-xs sm:text-sm">
                  <span>🎀</span>
                  <span>⭐</span>
                  <span>🎀</span>
                  <span>⭐</span>
                  <span>🎀</span>
                </div>
              </div>
            </div>

            {/* DESKTOP RIGHT SIDE: OGGY & JOEY WITH OGGY'S NAME BADGE */}
            <div className="hidden md:flex items-end gap-2 flex-shrink-0">
              <motion.div
                animate={{ y: [0, -5, 0], rotate: [-1, 2, -1] }}
                transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
                className="flex flex-col items-center w-28 md:w-36"
              >
                <div className="w-full h-40 md:h-50 relative">
                  <img
                    src="/oggy.png"
                    alt="Oggy cheering"
                    className="w-full h-full object-contain filter drop-shadow-xl"
                  />
                </div>
                <span className="text-[10px] md:text-xs font-extrabold text-blue-700 bg-white/95 px-2.5 py-0.5 rounded-full shadow-xs mt-1 border border-blue-200">
                  Oggy 🐱
                </span>
              </motion.div>

              <JoeyCharacter className="w-20 md:w-24 h-34 md:h-44" />
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
