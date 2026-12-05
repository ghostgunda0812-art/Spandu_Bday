'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { sounds } from '@/lib/soundEffects';
import confetti from 'canvas-confetti';
import { DeeDeeCharacter, MarkyCharacter, JoeyCharacter } from './CockroachesCharacters';
import {
  CatFullBody,
  DogFullBody,
  RabbitFullBody,
  ElephantFullBody,
  PandaFullBody,
  PenguinFullBody,
  LionFullBody,
  TigerFullBody,
  GiraffeFullBody,
  MonkeyFullBody,
  SnakeFullBody,
  PeacockFullBody,
} from './FullBodyAnimals';

export default function OggyDJPartyScreen({ onBack }) {
  const [isPlayingMusic, setIsPlayingMusic] = useState(true);
  const [isScratching, setIsScratching] = useState(false);
  const [lightColorMode, setLightColorMode] = useState(0);

  // Start High Energy DJ Beat on open
  useEffect(() => {
    try {
      sounds.playDJBeat();
    } catch (e) {}

    // Initial big club confetti blast
    confetti({
      particleCount: 90,
      spread: 95,
      origin: { y: 0.5 },
      colors: ['#00E5FF', '#FF0055', '#FFE600', '#76FF03', '#D500F9'],
    });

    return () => {
      sounds.stopDJBeat();
    };
  }, []);

  const toggleMusic = () => {
    if (isPlayingMusic) {
      sounds.stopDJBeat();
      setIsPlayingMusic(false);
    } else {
      sounds.playDJBeat();
      setIsPlayingMusic(true);
    }
  };

  const handleScratchDeck = () => {
    setIsScratching(true);
    try {
      sounds.playDJScratch();
    } catch (e) {}

    setLightColorMode((prev) => (prev + 1) % 4);

    setTimeout(() => {
      setIsScratching(false);
    }, 450);
  };

  const handleFireConfetti = () => {
    confetti({
      particleCount: 110,
      spread: 110,
      origin: { y: 0.5 },
      colors: ['#FF0055', '#00E5FF', '#FFE600', '#76FF03', '#E040FB'],
    });
    try {
      sounds.playPop();
    } catch (e) {}
  };

  const lightGradients = [
    'from-fuchsia-600/35 via-cyan-500/20 to-purple-900/40',
    'from-emerald-500/35 via-yellow-400/20 to-blue-800/40',
    'from-rose-600/35 via-amber-400/20 to-indigo-900/40',
    'from-cyan-500/35 via-pink-500/20 to-emerald-700/40',
  ];

  return (
    <div className="relative w-full min-h-screen bg-[#070517] text-white flex flex-col justify-between items-center py-2 px-1 sm:px-4 select-none overflow-x-hidden">
      {/* ----------------------------------------------------------- */}
      {/* AMBIENT DANCE CLUB LIGHTS & LASER BEAMS                     */}
      {/* ----------------------------------------------------------- */}
      <div className={`fixed inset-0 bg-gradient-to-b ${lightGradients[lightColorMode]} pointer-events-none transition-colors duration-500`} />

      {/* Laser Light Beams across the screen */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <motion.div
          animate={{ rotate: [-35, 35, -35] }}
          transition={{ repeat: Infinity, duration: 2.4, ease: 'easeInOut' }}
          className="absolute -top-20 left-1/4 w-3 h-[130vh] bg-gradient-to-b from-cyan-400 via-cyan-400/50 to-transparent blur-xs origin-top"
        />
        <motion.div
          animate={{ rotate: [35, -35, 35] }}
          transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
          className="absolute -top-20 right-1/4 w-3 h-[130vh] bg-gradient-to-b from-pink-500 via-pink-500/50 to-transparent blur-xs origin-top"
        />
        <motion.div
          animate={{ rotate: [-45, 45, -45] }}
          transition={{ repeat: Infinity, duration: 2.1, ease: 'easeInOut', delay: 0.3 }}
          className="absolute -top-20 left-1/2 w-3.5 h-[130vh] bg-gradient-to-b from-yellow-400 via-yellow-400/40 to-transparent blur-xs origin-top"
        />
      </div>

      {/* ----------------------------------------------------------- */}
      {/* TOP NAVIGATION & CLUB CONTROLS                              */}
      {/* ----------------------------------------------------------- */}
      <div className="w-full max-w-6xl flex justify-between items-center gap-2 mb-1 z-30 px-2">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-xs sm:text-sm font-bold text-white border border-white/20 active:scale-95 transition-all cursor-pointer shadow-lg"
        >
          <span>←</span>
          <span>Mystery Boxes</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleMusic}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold transition-all shadow-md active:scale-95 cursor-pointer ${
              isPlayingMusic
                ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white animate-pulse'
                : 'bg-white/10 text-gray-300 border border-white/20'
            }`}
          >
            <span>{isPlayingMusic ? '🔊 Music ON' : '🔇 Muted'}</span>
          </button>

          <button
            type="button"
            onClick={handleFireConfetti}
            className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-gradient-to-r from-pink-500 to-rose-600 text-white shadow-md active:scale-95 transition-all cursor-pointer"
          >
            <span>🎉 Confetti</span>
          </button>
        </div>
      </div>

      {/* DISCO BALL & TITLE (COMPACT ON MOBILE SO OGGY HAS ROOM) */}
      <div className="w-full max-w-3xl flex flex-col items-center text-center z-20 my-0.5">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 6, ease: 'linear' }}
          className="text-4xl sm:text-5xl filter drop-shadow-[0_0_20px_#00E5FF] select-none"
        >
          🪩
        </motion.div>

        <h1 className="font-rounded font-black text-xl sm:text-3xl md:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-cyan-300 to-yellow-300 tracking-wide drop-shadow-md">
          🎧 DJ OGGY'S DANCE PARTY FOR SPANDANA! 🪩
        </h1>
      </div>

      {/* ----------------------------------------------------------- */}
      {/* DANCE ARENA: OGGY EXACTLY IN THE MIDDLE, ANIMALS ALL AROUND */}
      {/* ----------------------------------------------------------- */}
      <div className="w-full max-w-6xl flex-1 flex flex-col justify-between items-center z-20 relative my-auto py-1">
        
        {/* 1. TOP TIER (ANIMALS DANCING ABOVE OGGY) */}
        <div className="w-full flex items-end justify-around px-2 sm:px-8 my-1">
          <motion.div
            animate={{ y: [0, -14, 0], rotate: [-8, 8, -8] }}
            transition={{ repeat: Infinity, duration: 0.54, ease: 'easeInOut' }}
            className="flex flex-col items-center scale-75 sm:scale-95 origin-bottom"
          >
            <span className="text-xs">🐱</span>
            <CatFullBody delay={0.05} />
          </motion.div>

          <motion.div
            animate={{ y: [0, -18, 0], scaleY: [1, 1.12, 1] }}
            transition={{ repeat: Infinity, duration: 0.5, delay: 0.08, ease: 'easeInOut' }}
            className="flex flex-col items-center scale-75 sm:scale-95 origin-bottom"
          >
            <span className="text-xs">🐰</span>
            <RabbitFullBody delay={0.12} />
          </motion.div>

          <motion.div
            animate={{ y: [0, -16, 0], rotate: [8, -8, 8] }}
            transition={{ repeat: Infinity, duration: 0.56, delay: 0.15, ease: 'easeInOut' }}
            className="flex flex-col items-center scale-75 sm:scale-95 origin-bottom"
          >
            <span className="text-xs">🦁</span>
            <LionFullBody delay={0.15} />
          </motion.div>

          <motion.div
            animate={{ y: [0, -15, 0], rotate: [-6, 6, -6] }}
            transition={{ repeat: Infinity, duration: 0.58, delay: 0.2, ease: 'easeInOut' }}
            className="flex flex-col items-center scale-75 sm:scale-95 origin-bottom"
          >
            <span className="text-xs">🐯</span>
            <TigerFullBody delay={0.2} />
          </motion.div>
        </div>

        {/* 2. MIDDLE TIER: LEFT ANIMALS | DJ OGGY IN THE MIDDLE | RIGHT ANIMALS */}
        <div className="w-full flex items-center justify-between px-1 sm:px-4 my-1">
          {/* LEFT FLANK ANIMALS (DANCING ON THE LEFT OF OGGY) */}
          <div className="w-14 sm:w-20 flex flex-col items-center gap-1 sm:gap-3 flex-shrink-0">
            <motion.div
              animate={{ y: [0, -12, 0], rotate: [6, -6, 6] }}
              transition={{ repeat: Infinity, duration: 0.6, delay: 0.1, ease: 'easeInOut' }}
              className="flex flex-col items-center scale-[0.68] sm:scale-90 md:scale-95 origin-center"
            >
              <DogFullBody delay={0.1} />
            </motion.div>

            <motion.div
              animate={{ y: [0, -10, 0], rotate: [-5, 5, -5] }}
              transition={{ repeat: Infinity, duration: 0.65, delay: 0.2, ease: 'easeInOut' }}
              className="flex flex-col items-center scale-[0.62] sm:scale-85 md:scale-90 origin-center"
            >
              <ElephantFullBody delay={0.22} />
            </motion.div>
          </div>

          {/* ======================================================== */}
          {/* EXACT CENTER: DJ OGGY HERO AT THE COMPACT CONSOLE        */}
          {/* ======================================================== */}
          <div className="flex flex-col items-center justify-center my-auto px-0.5 sm:px-1 flex-shrink-0">
            {/* DJ OGGY */}
            <motion.div
              animate={{
                y: isScratching ? [-6, 6, -6] : [0, -10, 0],
                rotate: isScratching ? [-4, 4, -4] : [-2, 2, -2],
              }}
              transition={{
                repeat: Infinity,
                duration: isScratching ? 0.28 : 0.65,
                ease: 'easeInOut',
              }}
              className="relative flex flex-col items-center z-10 -mb-4 sm:-mb-6"
            >
              <div className="absolute -top-3 z-30 flex items-center justify-center w-full">
                <span className="text-2xl sm:text-4xl filter drop-shadow-[0_0_15px_#00E5FF] animate-pulse">🎧</span>
              </div>

              <div className="w-22 h-26 sm:w-36 sm:h-40 md:w-44 md:h-48 relative">
                <img
                  src="/oggy.png"
                  alt="DJ Oggy"
                  className="w-full h-full object-contain filter drop-shadow-[0_0_25px_rgba(0,229,255,0.7)]"
                />
              </div>

              <span className="text-[9px] sm:text-xs font-black text-cyan-300 bg-gray-950/90 px-2 py-0.5 rounded-full border border-cyan-400 shadow-[0_0_15px_#00E5FF] -mt-1.5">
                DJ OGGY 🎧
              </span>
            </motion.div>

            {/* COMPACT TURNTABLE CONSOLE ("RADIO") - SIZED TO NEVER CROWD GIRAFFE & PANDA */}
            <div className="relative z-20 w-[160px] xs:w-[178px] sm:w-[240px] md:w-84 lg:w-96 p-1.5 sm:p-3 bg-gradient-to-r from-gray-900 via-indigo-950 to-gray-900 rounded-xl sm:rounded-3xl border-2 sm:border-3 border-cyan-400/80 shadow-[0_0_22px_rgba(0,229,255,0.45)] flex flex-col items-center gap-1">
              <div className="flex items-center justify-between w-full px-0.5 sm:px-1">
                {/* Left Deck */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1.6, ease: 'linear' }}
                  className="w-8 h-8 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full bg-black border-2 sm:border-3 border-pink-500 shadow-[0_0_8px_#FF0055] flex items-center justify-center relative flex-shrink-0"
                >
                  <div className="w-2.5 h-2.5 sm:w-4 sm:h-4 rounded-full bg-pink-500 flex items-center justify-center">
                    <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-black" />
                  </div>
                </motion.div>

                {/* Equalizer */}
                <div className="flex flex-col items-center gap-0.5">
                  <div className="flex items-end gap-0.5 sm:gap-1 h-6 sm:h-9 px-1 sm:px-1.5 py-0.5 bg-black/60 rounded-md border border-cyan-500/40">
                    <motion.div animate={{ height: ['25%', '95%', '40%', '100%'] }} transition={{ repeat: Infinity, duration: 0.38 }} className="w-0.5 sm:w-1.5 bg-emerald-400 rounded-xs" />
                    <motion.div animate={{ height: ['40%', '100%', '65%', '85%'] }} transition={{ repeat: Infinity, duration: 0.32, delay: 0.1 }} className="w-0.5 sm:w-1.5 bg-yellow-400 rounded-xs" />
                    <motion.div animate={{ height: ['80%', '30%', '100%', '70%'] }} transition={{ repeat: Infinity, duration: 0.42, delay: 0.05 }} className="w-0.5 sm:w-1.5 bg-rose-500 rounded-xs" />
                    <motion.div animate={{ height: ['30%', '90%', '55%', '95%'] }} transition={{ repeat: Infinity, duration: 0.35 }} className="w-0.5 sm:w-1.5 bg-cyan-400 rounded-xs" />
                  </div>
                  <span className="text-[7px] sm:text-[9px] font-black text-cyan-300 tracking-wider">
                    134 BPM 🔥
                  </span>
                </div>

                {/* Right Deck */}
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ repeat: Infinity, duration: 1.6, ease: 'linear' }}
                  className="w-8 h-8 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full bg-black border-2 sm:border-3 border-cyan-400 shadow-[0_0_8px_#00E5FF] flex items-center justify-center relative flex-shrink-0"
                >
                  <div className="w-2.5 h-2.5 sm:w-4 sm:h-4 rounded-full bg-cyan-400 flex items-center justify-center">
                    <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-black" />
                  </div>
                </motion.div>
              </div>

              {/* Tap to Scratch Deck */}
              <motion.button
                type="button"
                onClick={handleScratchDeck}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.92 }}
                className="w-full py-1 sm:py-2 rounded-full font-rounded font-black text-[9px] sm:text-xs text-black bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 shadow-[0_0_12px_#FCD34D] transition-all flex items-center justify-center gap-1 cursor-pointer animate-pulse"
              >
                <span>🎛️</span>
                <span>Tap to Scratch!</span>
              </motion.button>
            </div>
          </div>

          {/* RIGHT FLANK ANIMALS (DANCING ON THE RIGHT OF OGGY - CLEARLY VISIBLE ON PHONE) */}
          <div className="w-14 sm:w-20 flex flex-col items-center gap-1 sm:gap-3 flex-shrink-0">
            <motion.div
              animate={{ y: [0, -12, 0], rotate: [-6, 6, -6] }}
              transition={{ repeat: Infinity, duration: 0.62, delay: 0.16, ease: 'easeInOut' }}
              className="flex flex-col items-center scale-[0.62] sm:scale-85 md:scale-90 origin-center"
            >
              <GiraffeFullBody delay={0.25} />
            </motion.div>

            <motion.div
              animate={{ y: [0, -12, 0], rotate: [8, -8, 8] }}
              transition={{ repeat: Infinity, duration: 0.54, delay: 0.12, ease: 'easeInOut' }}
              className="flex flex-col items-center scale-[0.68] sm:scale-90 md:scale-95 origin-center"
            >
              <PandaFullBody delay={0.2} />
            </motion.div>
          </div>
        </div>

        {/* 3. COCKROACHES BREAKDANCE CREW (RIGHT BENEATH OGGY'S TURNTABLE) */}
        <div className="flex items-end justify-center gap-4 sm:gap-8 my-1 z-20">
          <motion.div
            animate={{
              y: [0, -16, 0],
              rotate: [-14, 14, -14],
              scale: [1, 1.08, 1],
            }}
            transition={{ repeat: Infinity, duration: 0.55, ease: 'easeInOut' }}
            className="flex flex-col items-center filter drop-shadow-[0_0_12px_rgba(245,158,11,0.6)]"
          >
            <span className="text-xs">🕺</span>
            <DeeDeeCharacter className="w-14 sm:w-20 h-20 sm:h-26" />
          </motion.div>

          <motion.div
            animate={{
              y: [0, -20, 0],
              rotate: [0, 180, 360],
            }}
            transition={{ repeat: Infinity, duration: 1.05, ease: 'easeInOut' }}
            className="flex flex-col items-center filter drop-shadow-[0_0_12px_rgba(236,72,153,0.6)]"
          >
            <span className="text-xs">🤸</span>
            <JoeyCharacter className="w-12 sm:w-18 h-20 sm:h-26" />
          </motion.div>

          <motion.div
            animate={{
              y: [0, -18, 0],
              rotate: [16, -16, 16],
              scaleX: [1, 0.9, 1],
            }}
            transition={{ repeat: Infinity, duration: 0.6, ease: 'easeInOut', delay: 0.1 }}
            className="flex flex-col items-center filter drop-shadow-[0_0_12px_rgba(16,185,129,0.6)]"
          >
            <span className="text-xs">💃</span>
            <MarkyCharacter className="w-14 sm:w-20 h-26 sm:h-32" />
          </motion.div>
        </div>

        {/* 4. BOTTOM TIER: FRONT DANCERS ROW (ANIMALS DANCING BELOW OGGY) */}
        <div className="w-full flex items-end justify-around px-2 sm:px-8 my-1">
          <motion.div
            animate={{ y: [0, -15, 0], rotate: [-10, 10, -10] }}
            transition={{ repeat: Infinity, duration: 0.5, delay: 0.05, ease: 'easeInOut' }}
            className="flex flex-col items-center scale-75 sm:scale-90 origin-bottom"
          >
            <span className="text-xs">🐧</span>
            <PenguinFullBody delay={0.3} />
          </motion.div>

          <motion.div
            animate={{ y: [0, -22, 0], rotate: [-14, 14, -14] }}
            transition={{ repeat: Infinity, duration: 0.46, delay: 0.02, ease: 'easeInOut' }}
            className="flex flex-col items-center scale-75 sm:scale-90 origin-bottom"
          >
            <span className="text-xs">🐒</span>
            <MonkeyFullBody delay={0.35} />
          </motion.div>

          <motion.div
            animate={{ y: [0, -16, 0], rotate: [8, -8, 8] }}
            transition={{ repeat: Infinity, duration: 0.58, delay: 0.1, ease: 'easeInOut' }}
            className="flex flex-col items-center scale-75 sm:scale-90 origin-bottom"
          >
            <span className="text-xs">🐍</span>
            <SnakeFullBody delay={0.4} />
          </motion.div>

          <motion.div
            animate={{ y: [0, -14, 0], rotate: [-8, 8, -8] }}
            transition={{ repeat: Infinity, duration: 0.6, delay: 0.15, ease: 'easeInOut' }}
            className="flex flex-col items-center scale-75 sm:scale-90 origin-bottom"
          >
            <span className="text-xs">🦚</span>
            <PeacockFullBody delay={0.45} />
          </motion.div>
        </div>
      </div>

      {/* FOOTER ACTION BUTTON */}
      <div className="w-full max-w-sm flex flex-col items-center gap-1.5 mt-1 z-30">
        <button
          type="button"
          onClick={onBack}
          className="w-full py-2.5 rounded-full font-rounded font-bold text-xs sm:text-sm text-cyan-300 bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-400/50 shadow-lg transition-all active:scale-95 cursor-pointer text-center"
        >
          ← Back to Other Mystery Boxes
        </button>
      </div>
    </div>
  );
}
