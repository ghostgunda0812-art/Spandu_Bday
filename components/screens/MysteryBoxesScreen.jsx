'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { sounds } from '@/lib/soundEffects';
import confetti from 'canvas-confetti';
import GundaLetterSurprise from '../art/GundaLetterSurprise';
import OggyDJPartyScreen from '../art/OggyDJPartyScreen';

export default function MysteryBoxesScreen({ onBack, onGoToPhotos, onGoToMessage }) {
  // selectedBox: null | 'gunda' | 'sachhu' | 'chintla' | 'oggy'
  const [selectedBox, setSelectedBox] = useState(null);
  const [isImmersiveVideo, setIsImmersiveVideo] = useState(false);
  const videoRef = useRef(null);

  const handleOpenBox = (boxId) => {
    try {
      sounds.playChime();
    } catch (e) { }

    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 },
    });

    setSelectedBox(boxId);
  };

  const handleTriggerNativeFullScreen = () => {
    const video = videoRef.current;
    if (video) {
      if (video.requestFullscreen) {
        video.requestFullscreen().catch(() => { });
      } else if (video.webkitRequestFullscreen) {
        video.webkitRequestFullscreen();
      } else if (video.webkitEnterFullscreen) {
        // iOS Safari native fullscreen method
        video.webkitEnterFullscreen();
      }
      try {
        video.play();
      } catch (e) { }
    }
  };

  // If in DJ dance party, render full-bleed party screen
  if (selectedBox === 'oggy') {
    return <OggyDJPartyScreen onBack={() => setSelectedBox(null)} />;
  }

  return (
    <div className="relative w-full min-h-screen flex flex-col justify-between items-center py-6 px-3 sm:px-4 bg-gradient-to-b from-[#FFF5E4] via-[#FFE3EC] to-[#FFD1DC] text-[#4A1525] select-none overflow-x-hidden">
      {/* Top Navigation */}
      <div className="w-full max-w-5xl flex justify-between items-center mb-3 z-20">
        <button
          type="button"
          onClick={selectedBox ? () => { setSelectedBox(null); setIsImmersiveVideo(false); } : onBack}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/95 backdrop-blur-md shadow-md text-xs sm:text-sm font-bold text-pink-700 hover:bg-white active:scale-95 transition-all border border-pink-200 cursor-pointer"
        >
          <span>←</span>
          <span>{selectedBox ? 'Back to Mystery Boxes' : 'Back to Cake & Party'}</span>
        </button>

        <span className="text-xs sm:text-sm font-extrabold text-pink-600 bg-pink-100/90 px-3 py-1 rounded-full border border-pink-200">
          Spandana's Mystery Surprises 🎁
        </span>
      </div>

      {/* ----------------------------------------------------------- */}
      {/* 1. FOUR MYSTERY BOXES SELECTION VIEW (GUNDA, SACHHU, CHINTLA, OGGY) */}
      {/* ----------------------------------------------------------- */}
      {!selectedBox && (
        <div className="flex-1 w-full max-w-6xl flex flex-col justify-center items-center text-center my-auto z-10 py-3">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center gap-2 mb-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100/90 border border-pink-300 text-pink-800 text-xs sm:text-sm font-bold shadow-xs">
              <span>✨</span>
              <span>Next Surprise Level Unlocked!</span>
            </div>
            <h1 className="font-rounded font-black text-3xl sm:text-5xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-rose-500 to-purple-600">
              Pick a Mystery Box! 🎁
            </h1>
            <p className="font-handwritten text-xl sm:text-2xl text-pink-950 font-bold max-w-md">
              Tap any mystery box below to reveal what's waiting for you!
            </p>
          </motion.div>

          {/* 4 Mystery Boxes Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 w-full max-w-6xl my-2">
            {/* BOX 1: GUNDA */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
              whileHover={{ scale: 1.05, y: -6 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => handleOpenBox('gunda')}
              className="cursor-pointer group flex flex-col items-center p-4 sm:p-6 rounded-3xl bg-white/95 backdrop-blur-md border-3 border-emerald-300 shadow-xl hover:shadow-2xl hover:border-emerald-400 transition-all relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-100 rounded-bl-full -z-0 opacity-40 group-hover:scale-110 transition-transform" />

              <motion.div
                animate={{ y: [0, -8, 0], rotate: [-2, 2, -2] }}
                transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
                className="w-20 sm:w-26 h-20 sm:h-26 relative flex items-center justify-center my-2 filter drop-shadow-lg"
              >
                <div className="text-5xl sm:text-6xl select-none">🎁</div>
                <div className="absolute -top-1 -right-1 text-xl sm:text-2xl animate-spin" style={{ animationDuration: '4s' }}>✨</div>
              </motion.div>

              <h2 className="font-rounded font-black text-xl sm:text-2xl text-emerald-700 tracking-wide mt-1">
                Gunda
              </h2>
              <span className="text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-widest mt-0.5">
                Mystery Box #1
              </span>
              <span className="mt-3 px-4 py-1.5 rounded-full font-rounded font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-emerald-500 to-teal-600 shadow-md group-hover:shadow-lg">
                Open 💌
              </span>
            </motion.div>

            {/* BOX 2: SACHHU */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              whileHover={{ scale: 1.05, y: -6 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => handleOpenBox('sachhu')}
              className="cursor-pointer group flex flex-col items-center p-4 sm:p-6 rounded-3xl bg-white/95 backdrop-blur-md border-3 border-rose-300 shadow-xl hover:shadow-2xl hover:border-rose-400 transition-all relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-20 h-20 bg-rose-100 rounded-bl-full -z-0 opacity-40 group-hover:scale-110 transition-transform" />

              <motion.div
                animate={{ y: [0, -8, 0], rotate: [2, -2, 2] }}
                transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut', delay: 0.2 }}
                className="w-20 sm:w-26 h-20 sm:h-26 relative flex items-center justify-center my-2 filter drop-shadow-lg"
              >
                <div className="text-5xl sm:text-6xl select-none">🎀</div>
                <div className="absolute -top-1 -right-1 text-xl sm:text-2xl animate-bounce">💖</div>
              </motion.div>

              <h2 className="font-rounded font-black text-xl sm:text-2xl text-rose-600 tracking-wide mt-1">
                Sachhu
              </h2>
              <span className="text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-widest mt-0.5">
                Mystery Box #2
              </span>
              <span className="mt-3 px-4 py-1.5 rounded-full font-rounded font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-pink-500 to-rose-600 shadow-md group-hover:shadow-lg">
                Open ✨
              </span>
            </motion.div>

            {/* BOX 3: CHINTLA */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
              whileHover={{ scale: 1.05, y: -6 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => handleOpenBox('chintla')}
              className="cursor-pointer group flex flex-col items-center p-4 sm:p-6 rounded-3xl bg-white/95 backdrop-blur-md border-3 border-purple-300 shadow-xl hover:shadow-2xl hover:border-purple-400 transition-all relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-20 h-20 bg-purple-100 rounded-bl-full -z-0 opacity-40 group-hover:scale-110 transition-transform" />

              <motion.div
                animate={{ y: [0, -8, 0], scale: [1, 1.06, 1] }}
                transition={{ repeat: Infinity, duration: 2.4, ease: 'easeInOut', delay: 0.4 }}
                className="w-20 sm:w-26 h-20 sm:h-26 relative flex items-center justify-center my-2 filter drop-shadow-lg"
              >
                <div className="text-5xl sm:text-6xl select-none">🎬</div>
                <div className="absolute -top-1 -right-1 text-xl sm:text-2xl animate-spin" style={{ animationDuration: '3s' }}>⭐</div>
              </motion.div>

              <h2 className="font-rounded font-black text-xl sm:text-2xl text-purple-700 tracking-wide mt-1">
                Chintla
              </h2>
              <span className="text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-widest mt-0.5">
                Mystery Box #3
              </span>
              <span className="mt-3 px-4 py-1.5 rounded-full font-rounded font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-purple-500 to-indigo-600 shadow-md group-hover:shadow-lg">
                Watch 🎬
              </span>
            </motion.div>

            {/* BOX 4: OGGY (DJ DANCE PARTY) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.4, type: 'spring', stiffness: 200 }}
              whileHover={{ scale: 1.05, y: -6 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => handleOpenBox('oggy')}
              className="cursor-pointer group flex flex-col items-center p-4 sm:p-6 rounded-3xl bg-gradient-to-br from-indigo-950/90 via-purple-900/90 to-blue-950/90 backdrop-blur-md border-3 border-cyan-400 shadow-[0_0_25px_rgba(0,229,255,0.4)] hover:shadow-[0_0_35px_rgba(0,229,255,0.7)] hover:border-cyan-300 transition-all relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-400/20 rounded-bl-full -z-0 group-hover:scale-120 transition-transform" />

              <motion.div
                animate={{ y: [0, -8, 0], rotate: [-4, 4, -4] }}
                transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
                className="w-20 sm:w-26 h-20 sm:h-26 relative flex items-center justify-center my-2 filter drop-shadow-[0_0_15px_#00E5FF]"
              >
                <div className="text-5xl sm:text-6xl select-none">🪩</div>
                <div className="absolute -top-1 -right-1 text-2xl animate-spin" style={{ animationDuration: '3s' }}>🎧</div>
              </motion.div>

              <h2 className="font-rounded font-black text-xl sm:text-2xl text-cyan-300 tracking-wide mt-1">
                Oggy
              </h2>
              <span className="text-[10px] sm:text-xs font-bold text-cyan-400/80 uppercase tracking-widest mt-0.5">
                Mystery Box #4
              </span>
              <span className="mt-3 px-4 py-1.5 rounded-full font-rounded font-black text-xs sm:text-sm text-gray-950 bg-gradient-to-r from-cyan-400 via-teal-300 to-yellow-300 shadow-md group-hover:shadow-[0_0_15px_#00E5FF] animate-pulse">
                DJ Party! 🪩
              </span>
            </motion.div>
          </div>
        </div>
      )}

      {/* ----------------------------------------------------------- */}
      {/* 2. CHINTLA SURPRISE: FULLSCREEN VIDEO PLAYER                */}
      {/* ----------------------------------------------------------- */}
      {selectedBox === 'chintla' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35 }}
          className="flex-1 w-full max-w-4xl flex flex-col items-center justify-center text-center my-auto z-20 py-2"
        >
          {isImmersiveVideo ? (
            <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center p-2 sm:p-4">
              <div className="absolute top-4 right-4 z-50 flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleTriggerNativeFullScreen}
                  className="px-4 py-2 rounded-full bg-white/20 hover:bg-white/40 text-white font-bold text-xs sm:text-sm backdrop-blur-md transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <span>⛶</span>
                  <span>Native Fullscreen</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsImmersiveVideo(false)}
                  className="px-4 py-2 rounded-full bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs sm:text-sm shadow-xl transition-all cursor-pointer"
                >
                  ✕ Exit Fullscreen
                </button>
              </div>

              <video
                ref={videoRef}
                src="/chintla_video.mp4"
                controls
                autoPlay
                playsInline
                className="w-full h-full max-h-[92vh] object-contain rounded-xl"
              >
                Your browser does not support the video tag.
              </video>
            </div>
          ) : (
            <div className="p-4 sm:p-6 bg-white/95 backdrop-blur-md rounded-3xl border-3 border-purple-400 shadow-2xl w-full flex flex-col items-center gap-3.5">
              <div className="flex flex-col sm:flex-row items-center justify-between w-full gap-2 border-b border-purple-100 pb-3">
                <div className="flex items-center gap-2">
                  <span className="text-3xl animate-bounce">🎬</span>
                  <h2 className="font-rounded font-black text-xl sm:text-2xl text-purple-700">
                    Chintla's Special Surprise Video! ❤️
                  </h2>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleTriggerNativeFullScreen}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-full font-rounded font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:shadow-lg active:scale-95 transition-all shadow-md cursor-pointer"
                  >
                    <span>⛶</span>
                    <span>Watch Fullscreen</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsImmersiveVideo(true)}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-full font-rounded font-bold text-xs text-purple-700 bg-purple-100 hover:bg-purple-200 border border-purple-300 active:scale-95 transition-all cursor-pointer"
                  >
                    <span>📱 Expand</span>
                  </button>
                </div>
              </div>

              <p className="font-handwritten text-base sm:text-lg text-pink-900 font-bold">
                Tap fullscreen above or rotate your phone to watch the edit neatly! 🍿✨
              </p>

              <div className="w-full rounded-2xl overflow-hidden shadow-2xl border-2 border-purple-300 bg-black aspect-video sm:aspect-video max-h-[65vh] relative flex items-center justify-center">
                <video
                  ref={videoRef}
                  src="/chintla_video.mp4"
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full object-contain"
                >
                  Your browser does not support the video tag.
                </video>
              </div>

              <div className="flex items-center gap-3 mt-1">
                <button
                  type="button"
                  onClick={handleTriggerNativeFullScreen}
                  className="px-5 py-2.5 rounded-full font-rounded font-bold text-xs sm:text-sm text-white bg-purple-600 hover:bg-purple-700 shadow-md transition-all active:scale-95 flex items-center gap-2 cursor-pointer"
                >
                  <span>⛶</span>
                  <span>Click for Fullscreen Mode</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedBox(null)}
                  className="px-5 py-2.5 rounded-full font-rounded font-bold text-xs sm:text-sm text-purple-700 bg-purple-100 hover:bg-purple-200 border border-purple-300 transition-all active:scale-95 shadow-xs cursor-pointer"
                >
                  ← Other Boxes
                </button>
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* ----------------------------------------------------------- */}
      {/* 3. SACHHU SURPRISE: MEET AT COLLEGE 9:00 AM                 */}
      {/* ----------------------------------------------------------- */}
      {selectedBox === 'sachhu' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="flex-1 w-full max-w-lg flex flex-col items-center justify-center text-center my-auto z-20 py-4"
        >
          <div className="p-6 sm:p-8 bg-white/95 backdrop-blur-md rounded-3xl border-3 border-rose-400 shadow-2xl w-full flex flex-col items-center gap-5 relative overflow-hidden">
            <div className="text-6xl animate-bounce select-none">🎀💌</div>

            <h2 className="font-rounded font-black text-2xl sm:text-3xl text-rose-600">
              Sachhu's Secret Message!
            </h2>

            <div className="p-5 sm:p-6 bg-gradient-to-br from-rose-50 to-pink-100 rounded-2xl border-2 border-dashed border-rose-300 shadow-inner w-full flex flex-col items-center gap-3">
              <span className="text-3xl select-none">🏫✨</span>
              <p className="font-rounded font-extrabold text-xl sm:text-2xl text-[#4A1525] leading-snug">
                "To get this surprise, you meet me in college at 9:00 am!"
              </p>
              <span className="text-xs font-bold text-rose-500 uppercase tracking-widest mt-1">
                Don't be late! 🤫💖
              </span>
            </div>

            <button
              type="button"
              onClick={() => setSelectedBox(null)}
              className="mt-2 px-6 py-2.5 rounded-full font-rounded font-bold text-sm text-rose-700 bg-rose-100 hover:bg-rose-200 border border-rose-300 transition-all active:scale-95 shadow-sm cursor-pointer"
            >
              ← Back to Other Mystery Boxes
            </button>
          </div>
        </motion.div>
      )}

      {/* ----------------------------------------------------------- */}
      {/* 4. GUNDA SURPRISE: ANIMATED LETTER & KANNADA KAVITHE        */}
      {/* ----------------------------------------------------------- */}
      {selectedBox === 'gunda' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35 }}
          className="flex-1 w-full max-w-2xl flex flex-col items-center justify-center text-center my-auto z-20 py-2"
        >
          <GundaLetterSurprise onBack={() => setSelectedBox(null)} />

          <button
            type="button"
            onClick={() => setSelectedBox(null)}
            className="mt-4 px-6 py-2.5 rounded-full font-rounded font-bold text-sm text-emerald-800 bg-emerald-100 hover:bg-emerald-200 border border-emerald-300 transition-all shadow-md active:scale-95 cursor-pointer"
          >
            ← Back to Other Mystery Boxes
          </button>
        </motion.div>
      )}

      {/* Bottom links to sweet memories & letter */}
      <div className="w-full max-w-md flex justify-center gap-3 mt-4 z-20">
        <button
          type="button"
          onClick={onGoToPhotos}
          className="text-xs font-bold text-pink-700 hover:underline cursor-pointer"
        >
          📸 Photos & Memories
        </button>
        <span className="text-pink-300">•</span>
        <button
          type="button"
          onClick={onGoToMessage}
          className="text-xs font-bold text-pink-700 hover:underline cursor-pointer"
        >
          💌 Heartfelt Letter
        </button>
      </div>
    </div>
  );
}
