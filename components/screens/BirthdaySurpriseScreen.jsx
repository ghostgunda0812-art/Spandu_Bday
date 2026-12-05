'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AngelCounter from '../art/AngelCounter';
import RoomDecorations from '../art/RoomDecorations';
import { LeftPartyAnimals, RightPartyAnimals, AllStandingAnimalsRow, AnimalArrivalParade } from '../art/FullBodyAnimals';
import OggyCakeDelivery from '../art/OggyCakeDelivery';
import InteractiveMatchbox from '../art/InteractiveMatchbox';
import CakeKnife from '../art/CakeKnife';
import { sounds } from '@/lib/soundEffects';
import { firePartyPapers } from '@/lib/partyPapers';

export default function BirthdaySurpriseScreen({ onGoToPhotos, onGoToMessage, onGoToMysteryBoxes }) {
  // Stages: 'intro' | 'dark' | 'lightsOn' | 'decorations' | 'guests' | 'oggy' | 'music' | 'lit' | 'blown' | 'celebration'
  const [stage, setStage] = useState('intro');
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [cakePlaced, setCakePlaced] = useState(false);
  const [showGuestNotice, setShowGuestNotice] = useState(false);
  const [isAnimalsArriving, setIsAnimalsArriving] = useState(false);

  // Individual candle blowing state: left, center, right
  const [candlesLit, setCandlesLit] = useState({ left: true, center: true, right: true });

  // Clean up music on unmount
  useEffect(() => {
    return () => {
      sounds.stopHappyBirthday();
    };
  }, []);

  // 1. Ready for surprise -> Turn Completely Dark (Full Screen)
  const handleReadyForSurprise = () => {
    sounds.init();
    setStage('dark');
  };

  // 2. Turn Lights On
  const handleTurnLightsOn = () => {
    sounds.playLightSwitch();
    setStage('lightsOn');
  };

  // 3. Add Decorations
  const handleAddDecorations = () => {
    sounds.playChime();
    setStage('decorations');
  };

  // 4. Welcome Guests (Full Body Animals arrive marching across screen, then settle down!)
  const handleWelcomeGuests = () => {
    sounds.playCartoonFanfare();
    setIsAnimalsArriving(true);
    setShowGuestNotice(true);
    setStage('guests');

    setTimeout(() => {
      setIsAnimalsArriving(false);
      setShowGuestNotice(false);
    }, 3000);
  };

  // 5. Oggy & Cockroaches arrive with Cake
  const handleWelcomeOggy = () => {
    sounds.playCartoonFanfare();
    setStage('oggy');
  };

  const handleDeliveryComplete = () => {
    setCakePlaced(true);
  };

  // 6. Play Birthday Music -> Matchbox Appears
  const handlePlayMusic = () => {
    sounds.playHappyBirthday();
    setIsMusicPlaying(true);
    setStage('music');
  };

  // 7. Matchbox struck -> Lights the 3 candles on the cake
  const handleLightCandlesWithMatch = () => {
    try {
      sounds.playIgnite();
    } catch (e) {
      console.log('Ignite error:', e);
    }
    setCandlesLit({ left: true, center: true, right: true });
    setStage('lit');
  };

  // 8. Touch/Tap individual candle to blow it out!
  const handleCandleTouch = (key) => {
    if (!candlesLit[key]) return;

    try {
      sounds.playBlowCandle();
    } catch (err) {
      console.log('Blow sound error:', err);
    }

    setCandlesLit((prev) => {
      const updated = { ...prev, [key]: false };
      const remaining = Object.values(updated).filter(Boolean).length;
      if (remaining === 0) {
        // All 3 candles extinguished!
        setTimeout(() => {
          setStage('blown');
          try {
            sounds.playChime();
          } catch (e) {}
        }, 400);
      }
      return updated;
    });
  };

  // 9. Cut the Cake (via Swipe on cake or Knife click)
  const handleCutCake = () => {
    if (stage === 'celebration') return;
    try {
      sounds.playKnifeSlice();
    } catch (e) {
      console.log('Slice sound error:', e);
    }

    // Trigger massive party papers explosion!
    setTimeout(() => {
      firePartyPapers();
      try {
        sounds.playCelebration();
      } catch (err) {
        console.log('Fanfare error:', err);
      }
    }, 150);

    setStage('celebration');
  };

  // Toggle music on/off
  const toggleMusic = () => {
    if (isMusicPlaying) {
      sounds.stopHappyBirthday();
      setIsMusicPlaying(false);
    } else {
      sounds.playHappyBirthday();
      setIsMusicPlaying(true);
    }
  };

  // Reset / Replay
  const handleRestart = () => {
    sounds.stopHappyBirthday();
    setIsMusicPlaying(false);
    setCakePlaced(false);
    setCandlesLit({ left: true, center: true, right: true });
    setStage('intro');
  };

  // State flags
  const isDark = stage === 'dark';
  const hasLights = stage !== 'dark' && stage !== 'intro';
  const hasDecorations = ['decorations', 'guests', 'oggy', 'music', 'lit', 'blown', 'celebration'].includes(stage);
  const hasGuests = ['guests', 'oggy', 'music', 'lit', 'blown', 'celebration'].includes(stage);
  const hasOggy = ['oggy', 'music', 'lit', 'blown', 'celebration'].includes(stage);
  const isCandleLit = ['lit', 'blown', 'celebration'].includes(stage);
  const isCandleBlown = ['blown', 'celebration'].includes(stage);
  const isCakeCut = stage === 'celebration';
  const remainingCandles = Object.values(candlesLit).filter(Boolean).length;

  return (
    <div
      className={`relative w-full min-h-screen flex flex-col justify-between items-center transition-colors duration-700 select-none overflow-x-hidden ${
        isDark
          ? 'bg-[#050508] text-white'
          : hasLights
          ? 'bg-gradient-to-b from-[#FFF5E4] via-[#FFE3EC] to-[#FFD1DC] text-[#4A1525]'
          : 'bg-[#FFE9F1] text-[#4A1525]'
      }`}
    >
      {/* Sound toggle button */}
      {isMusicPlaying && (
        <button
          onClick={toggleMusic}
          type="button"
          className="fixed top-4 right-4 z-50 flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/90 backdrop-blur-md shadow-lg text-xs md:text-sm font-bold text-pink-700 hover:bg-white transition-all active:scale-95 cursor-pointer"
        >
          <span>{isMusicPlaying ? '🔊 Birthday Music' : '🔇 Muted'}</span>
          <span className="animate-spin text-sm">🎵</span>
        </button>
      )}

      {/* FULL SCREEN DECORATIONS OVERLAY WITH DOZENS OF BALLOONS & SPANDANA BUNTING */}
      {hasDecorations && <RoomDecorations />}

      {/* ----------------------------------------------------------- */}
      {/* 1. FIRST SCREEN: BIG "AN ANGEL WAS BORN: SPANDANA" & COUNTER */}
      {/* ----------------------------------------------------------- */}
      {stage === 'intro' && (
        <div className="w-full flex-1 flex flex-col justify-center items-center">
          <AngelCounter onReadyClick={handleReadyForSurprise} />
        </div>
      )}

      {/* ----------------------------------------------------------- */}
      {/* 2. FULL SCREEN DARK ROOM STAGE ("LIGHTS ON" BUTTON)         */}
      {/* ----------------------------------------------------------- */}
      {stage === 'dark' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 w-screen h-screen z-50 bg-[#050508] flex flex-col items-center justify-center text-center p-6 gap-8"
        >
          <motion.div
            animate={{ opacity: [0.3, 0.9, 0.3], scale: [0.95, 1.05, 0.95] }}
            transition={{ repeat: Infinity, duration: 2.5 }}
            className="text-7xl filter drop-shadow-[0_0_20px_rgba(255,255,255,0.4)]"
          >
            🌙✨
          </motion.div>

          <div className="flex flex-col gap-3 max-w-md">
            <h2 className="font-rounded font-extrabold text-3xl sm:text-5xl text-white tracking-wide">
              Shhh... It's Pitch Dark! 🤫
            </h2>
            <p className="text-base sm:text-lg text-gray-300">
              Can somebody turn on the lights for Spandana's surprise?
            </p>
          </div>

          <motion.button
            type="button"
            onClick={handleTurnLightsOn}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.92 }}
            className="flex items-center gap-4 px-10 py-5 rounded-full font-rounded font-extrabold text-xl sm:text-2xl text-gray-950 bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 shadow-[0_0_45px_#FCD34D] hover:shadow-[0_0_60px_#FCD34D] transition-all duration-300 cursor-pointer"
          >
            <span className="text-3xl animate-bounce">💡</span>
            <span>Turn Lights On!</span>
          </motion.button>
        </motion.div>
      )}

      {/* ----------------------------------------------------------- */}
      {/* 3. LIGHTS ON STAGE (FULL SCREEN WARM LIGHTS)                */}
      {/* ----------------------------------------------------------- */}
      {stage === 'lightsOn' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex-1 w-full flex flex-col items-center justify-center text-center p-6 gap-8 z-10 my-auto"
        >
          <div className="text-7xl sm:text-8xl animate-bounce">💡✨</div>

          <div className="flex flex-col gap-3 max-w-lg">
            <h2 className="font-rounded font-extrabold text-3xl sm:text-5xl text-[#4A1525]">
              Lights Are On! 💡
            </h2>
            <p className="text-base sm:text-xl text-pink-900/80 font-medium">
              Much better! Let's decorate the whole room for Spandana!
            </p>
          </div>

          <motion.button
            type="button"
            onClick={handleAddDecorations}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            className="flex items-center gap-4 px-10 py-5 rounded-full font-rounded font-extrabold text-xl sm:text-2xl text-white bg-gradient-to-r from-pink-500 via-fuchsia-500 to-rose-500 shadow-2xl hover:shadow-pink-300/60 transition-all duration-300 cursor-pointer"
          >
            <span className="text-3xl">🎈✨</span>
            <span>Hang Up Decorations!</span>
          </motion.button>
        </motion.div>
      )}

      {/* ----------------------------------------------------------- */}
      {/* 4. DECORATIONS ACTIVE -> WELCOME GUESTS                     */}
      {/* ----------------------------------------------------------- */}
      {stage === 'decorations' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex-1 w-full flex flex-col items-center justify-center text-center p-6 gap-8 z-30 my-auto"
        >
          <div className="flex flex-col gap-3 max-w-lg mt-14">
            <h2 className="font-rounded font-extrabold text-3xl sm:text-5xl text-pink-700">
              Happy Birthday Spandana! 🎈✨
            </h2>
            <p className="text-base sm:text-xl text-pink-900/80 font-medium">
              Look at the banners and balloons! Now let's welcome all the guests!
            </p>
          </div>

          <motion.button
            type="button"
            onClick={handleWelcomeGuests}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            className="flex items-center gap-4 px-10 py-5 rounded-full font-rounded font-extrabold text-xl sm:text-2xl text-white bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-600 shadow-2xl hover:shadow-teal-300/60 transition-all duration-300 cursor-pointer"
          >
            <span className="text-3xl">🐾🎉</span>
            <span>Welcome All The Guests!</span>
          </motion.button>
        </motion.div>
      )}

      {/* ----------------------------------------------------------- */}
      {/* 5. GUESTS HAVE ARRIVED (FULL BODY ANIMALS STANDING AT SIDES) */}
      {/* ----------------------------------------------------------- */}
      {hasGuests && (
        <div className="w-full flex-1 flex flex-col justify-between items-center z-30 relative px-2 sm:px-4 pt-16 sm:pt-20">
          {/* Status banner (comes and auto-disappears) */}
          <AnimatePresence>
            {showGuestNotice && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 border-2 border-pink-300 shadow-md text-xs sm:text-sm font-extrabold text-pink-700 mb-1 pointer-events-none"
              >
                <span>🐾</span>
                <span>Spandana's all friends are arrived!</span>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="w-full flex items-center justify-between gap-2 max-w-7xl mx-auto my-auto">
            {/* LEFT FLANK: Full Body Standing Animals */}
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.2, type: 'spring', damping: 18 }}
              className="hidden lg:flex flex-col justify-center items-center w-28 xl:w-36 flex-shrink-0"
            >
              <LeftPartyAnimals />
            </motion.div>

            {/* CENTER STAGE: Oggy Bringing Cake / Cake on Table / Actions */}
            <div className="flex-1 flex flex-col items-center justify-center w-full px-1 sm:px-4">
              {/* Stage: Guests prompt to call Oggy (Marching Arrival first, then Settle Down) */}
              {stage === 'guests' && (
                <AnimatePresence mode="wait">
                  {isAnimalsArriving ? (
                    <AnimalArrivalParade key="animals-arrival" />
                  ) : (
                    <motion.div
                      key="animals-settled"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5 }}
                      className="flex flex-col items-center justify-center text-center gap-6 py-6"
                    >
                      <div className="flex flex-col gap-2 max-w-md">
                        <h3 className="font-rounded font-extrabold text-2xl sm:text-4xl text-[#4A1525]">
                          All The Animals Are Cheering! 🥳
                        </h3>
                        <p className="text-sm sm:text-base text-pink-900/80 font-medium">
                          Now let's bring in Oggy and the Cockroaches with Spandana's cake!
                        </p>
                      </div>

                      <motion.button
                        type="button"
                        onClick={handleWelcomeOggy}
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.94 }}
                        className="flex items-center gap-3 px-8 py-4 rounded-full font-rounded font-extrabold text-lg sm:text-xl text-white bg-gradient-to-r from-blue-500 via-indigo-600 to-purple-600 shadow-2xl hover:shadow-indigo-300/60 transition-all duration-300 animate-pulse cursor-pointer"
                      >
                        <span className="text-2xl">🐱🪳🎂</span>
                        <span>Bring In Oggy & Cockroaches with Cake!</span>
                      </motion.button>
                    </motion.div>
                  )}
                </AnimatePresence>
              )}

              {/* OGGY & 3 SEPARATE COCKROACHES (NO BG) PLACING CAKE */}
              {hasOggy && (
                <OggyCakeDelivery
                  hasDelivered={cakePlaced}
                  onDeliveryComplete={handleDeliveryComplete}
                  isLit={isCandleLit}
                  candlesLit={candlesLit}
                  onCandleTouch={handleCandleTouch}
                  isBlown={isCandleBlown}
                  isCut={isCakeCut}
                  onSwipeCut={stage === 'blown' ? handleCutCake : undefined}
                />
              )}

              {/* STAGE: Oggy placed cake -> Play Music */}
              {stage === 'oggy' && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="w-full flex flex-col items-center justify-center gap-4 py-4"
                >
                  <motion.button
                    type="button"
                    onClick={handlePlayMusic}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.94 }}
                    className="flex items-center gap-3 px-9 py-4 rounded-full font-rounded font-extrabold text-lg sm:text-xl text-white bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 shadow-2xl hover:shadow-pink-300/60 transition-all duration-300 cursor-pointer"
                  >
                    <span className="text-2xl animate-spin">🎵</span>
                    <span>Play Birthday Music!</span>
                  </motion.button>
                </motion.div>
              )}

              {/* STAGE: Music Playing -> MATCHBOX TO LIGHT CANDLES */}
              {stage === 'music' && (
                <InteractiveMatchbox onLightCandles={handleLightCandlesWithMatch} />
              )}

              {/* STAGE: Candles Burning -> TOUCH EACH CANDLE TUTORIAL & CONTROLS */}
              {stage === 'lit' && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="w-full flex flex-col items-center justify-center gap-2.5 py-2 text-center max-w-md"
                >
                  <div className="p-4 bg-white/95 backdrop-blur-md rounded-3xl border-2 border-amber-300 shadow-xl w-full flex flex-col items-center gap-2">
                    <span className="text-3xl animate-bounce">🎂💨</span>
                    <h3 className="font-rounded font-black text-lg sm:text-xl text-amber-900">
                      Touch each candle to off it!
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-700">
                      Tap the candles directly on the cake above, or tap the buttons below:
                    </p>

                    {/* 3 Touch Buttons to Off Each Candle */}
                    <div className="grid grid-cols-3 gap-2 w-full mt-1">
                      {/* Left Candle Button */}
                      <button
                        type="button"
                        onClick={() => handleCandleTouch('left')}
                        disabled={!candlesLit.left}
                        className={`py-2 px-1 rounded-xl text-xs font-bold transition-all border ${
                          candlesLit.left
                            ? 'bg-amber-100 border-amber-400 text-amber-900 animate-pulse hover:bg-amber-200 shadow-sm cursor-pointer'
                            : 'bg-gray-100 border-gray-300 text-gray-400 cursor-default opacity-60'
                        }`}
                      >
                        {candlesLit.left ? '🕯️ Left (Touch!)' : '💨 Off'}
                      </button>

                      {/* Center Candle Button */}
                      <button
                        type="button"
                        onClick={() => handleCandleTouch('center')}
                        disabled={!candlesLit.center}
                        className={`py-2 px-1 rounded-xl text-xs font-bold transition-all border ${
                          candlesLit.center
                            ? 'bg-rose-100 border-rose-400 text-rose-900 animate-pulse hover:bg-rose-200 shadow-sm cursor-pointer'
                            : 'bg-gray-100 border-gray-300 text-gray-400 cursor-default opacity-60'
                        }`}
                      >
                        {candlesLit.center ? '🕯️ Center (Touch!)' : '💨 Off'}
                      </button>

                      {/* Right Candle Button */}
                      <button
                        type="button"
                        onClick={() => handleCandleTouch('right')}
                        disabled={!candlesLit.right}
                        className={`py-2 px-1 rounded-xl text-xs font-bold transition-all border ${
                          candlesLit.right
                            ? 'bg-emerald-100 border-emerald-400 text-emerald-900 animate-pulse hover:bg-emerald-200 shadow-sm cursor-pointer'
                            : 'bg-gray-100 border-gray-300 text-gray-400 cursor-default opacity-60'
                        }`}
                      >
                        {candlesLit.right ? '🕯️ Right (Touch!)' : '💨 Off'}
                      </button>
                    </div>

                    <span className="text-[11px] font-bold text-pink-600 mt-1">
                      {remainingCandles > 0
                        ? `🔥 ${remainingCandles} of 3 candles remaining`
                        : '✨ All candles extinguished! Ready to cut!'}
                    </span>
                  </div>
                </motion.div>
              )}

              {/* STAGE: Candles Blown -> SWIPE NEAR CAKE TO CUT USING KNIFE */}
              {stage === 'blown' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="w-full flex flex-col items-center justify-center gap-3 py-3 text-center"
                >
                  <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-pink-100 border-2 border-pink-300 text-pink-900 font-extrabold text-sm sm:text-base shadow-md animate-pulse">
                    <span>👉</span>
                    <span>Swipe across the cake above to slice it (or tap below)!</span>
                  </div>

                  <CakeKnife onCut={handleCutCake} />
                </motion.div>
              )}

              {/* STAGE: Cake Cut -> Celebration & READY FOR NEXT SURPRISE BUTTON */}
              {stage === 'celebration' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="w-full flex flex-col items-center justify-center gap-5 py-4 text-center max-w-lg z-40"
                >
                  <div className="p-6 bg-white/95 backdrop-blur-md rounded-3xl border-4 border-pink-400 shadow-2xl flex flex-col items-center gap-2 w-full">
                    <span className="text-4xl animate-bounce">🎉🎊🎂</span>
                    <h2 className="font-rounded font-black text-3xl sm:text-4xl text-pink-600">
                      HAPPY BIRTHDAY, SPANDANA! ❤️
                    </h2>
                    <p className="font-handwritten text-2xl text-[#4A1525] font-bold">
                      The cake is sliced and party papers are showering everywhere!
                    </p>
                  </div>

                  {/* PROMINENT BUTTON: READY FOR NEXT SURPRISE (MYSTERY BOXES) */}
                  {onGoToMysteryBoxes && (
                    <motion.button
                      type="button"
                      onClick={onGoToMysteryBoxes}
                      whileHover={{ scale: 1.06 }}
                      whileTap={{ scale: 0.94 }}
                      className="w-full flex items-center justify-center gap-3 px-8 py-5 rounded-full font-rounded font-black text-xl sm:text-2xl text-white bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 shadow-2xl hover:shadow-[0_0_35px_rgba(236,72,153,0.6)] transition-all animate-pulse border-2 border-white cursor-pointer"
                    >
                      <span>Ready for Next Surprise?</span>
                      <span className="text-3xl">🎁✨</span>
                    </motion.button>
                  )}

                  <button
                    type="button"
                    onClick={handleRestart}
                    className="text-xs sm:text-sm font-bold text-pink-700 hover:text-pink-900 underline mt-1 cursor-pointer"
                  >
                    🔁 Replay Birthday Surprise Experience
                  </button>
                </motion.div>
              )}
            </div>

            {/* RIGHT FLANK: Full Body Standing Animals */}
            <motion.div
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.2, type: 'spring', damping: 18 }}
              className="hidden lg:flex flex-col justify-center items-center w-28 xl:w-36 flex-shrink-0"
            >
              <RightPartyAnimals />
            </motion.div>
          </div>

          {/* Bottom Standing Animals Row on smaller screens */}
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.3, type: 'spring', damping: 18 }}
            className="lg:hidden w-full mt-2 pb-2"
          >
            <AllStandingAnimalsRow />
          </motion.div>
        </div>
      )}
    </div>
  );
}
