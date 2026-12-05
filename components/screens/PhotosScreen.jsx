'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import GradientButton from '../GradientButton';

// CUSTOMIZABLE PHOTOS AND CAPTIONS
// You can edit captions or swap the images inside the public directory
const PHOTOS = [
  {
    src: '/moment1.png',
    caption: 'Holding hands under the stars ✨',
  },
  {
    src: '/moment2.png',
    caption: 'Cozy moments and cute smiles 🐱',
  },
  {
    src: '/moment3.png',
    caption: 'Dreamy picnics just for two 🌅',
  }
];

export default function PhotosScreen({ onNext }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 220 : -220,
      opacity: 0,
      rotate: direction > 0 ? 8 : -8,
      scale: 0.95
    }),
    center: {
      x: 0,
      opacity: 1,
      rotate: 0,
      scale: 1,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 28 },
        opacity: { duration: 0.35 }
      }
    },
    exit: (direction) => ({
      x: direction < 0 ? 220 : -220,
      opacity: 0,
      rotate: direction < 0 ? 8 : -8,
      scale: 0.95,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 28 },
        opacity: { duration: 0.35 }
      }
    })
  };

  const handleNextSlide = () => {
    setDirection(1);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % PHOTOS.length);
  };

  const handlePrevSlide = () => {
    setDirection(-1);
    setCurrentIndex((prevIndex) => (prevIndex - 1 + PHOTOS.length) % PHOTOS.length);
  };

  return (
    <div className="flex flex-col items-center justify-between min-h-[75vh] w-full text-center px-6 py-8">
      {/* Title */}
      <div className="flex flex-col gap-1">
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-rounded text-3xl font-bold text-accent-fuchsia select-none"
        >
          Some Sweet Moments
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-text-deep/70 text-xs md:text-sm select-none"
        >
          Swipe or click arrows to view our story
        </motion.p>
      </div>

      {/* Polaroid Container */}
      <div className="relative my-auto w-full max-w-[280px] h-[340px] flex items-center justify-center">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.65}
            onDragEnd={(e, { offset }) => {
              const swipeThreshold = 55;
              if (offset.x < -swipeThreshold) {
                handleNextSlide();
              } else if (offset.x > swipeThreshold) {
                handlePrevSlide();
              }
            }}
            className="absolute bg-white p-3.5 pb-6 rounded-md shadow-xl border border-pink-100 flex flex-col justify-between items-center w-full origin-center cursor-grab active:cursor-grabbing select-none"
          >
            {/* Polaroid Image slot */}
            <div className="relative w-full aspect-square bg-pink-50/30 rounded-xs overflow-hidden pointer-events-none">
              <img
                src={PHOTOS[currentIndex].src}
                alt={PHOTOS[currentIndex].caption}
                className="w-full h-full object-cover"
                draggable={false}
              />
              <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-xs p-1 rounded-full text-accent-pink shadow-xs">
                <Heart className="w-3.5 h-3.5 fill-current" />
              </div>
            </div>

            {/* Caption */}
            <p className="mt-3.5 font-handwritten text-text-deep text-lg md:text-xl font-bold tracking-wide text-center w-full px-1 line-clamp-2 leading-snug">
              {PHOTOS[currentIndex].caption}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Arrow Overlays */}
        <button
          onClick={handlePrevSlide}
          className="absolute -left-5 md:-left-8 top-1/2 -translate-y-1/2 bg-white text-accent-pink p-1.5 rounded-full shadow-md hover:bg-pink-50 transition-colors duration-200 z-20 cursor-pointer active:scale-90"
          aria-label="Previous image"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          onClick={handleNextSlide}
          className="absolute -right-5 md:-right-8 top-1/2 -translate-y-1/2 bg-white text-accent-pink p-1.5 rounded-full shadow-md hover:bg-pink-50 transition-colors duration-200 z-20 cursor-pointer active:scale-90"
          aria-label="Next image"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Carousel Navigation Indicators */}
      <div className="w-full flex flex-col items-center gap-6 mt-4">
        <div className="flex gap-2">
          {PHOTOS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setDirection(idx > currentIndex ? 1 : -1);
                setCurrentIndex(idx);
              }}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === currentIndex ? 'bg-accent-fuchsia w-6' : 'bg-pink-300'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Action Button */}
        <GradientButton onClick={onNext} className="w-full max-w-[280px]">
          Open My Message 💌
        </GradientButton>
      </div>
    </div>
  );
}
