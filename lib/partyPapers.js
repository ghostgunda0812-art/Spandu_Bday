import confetti from 'canvas-confetti';

export function firePartyPapers() {
  // 1. Center burst of wide party papers
  confetti({
    particleCount: 100,
    spread: 100,
    origin: { y: 0.6 },
    shapes: ['square', 'circle'],
    colors: ['#FF1744', '#FFEA00', '#00E676', '#00B0FF', '#D500F9', '#FF9100', '#FFFFFF'],
    scalar: 1.4, // larger party papers
  });

  // 2. Left and Right cannon blasts
  setTimeout(() => {
    confetti({
      particleCount: 80,
      angle: 60,
      spread: 75,
      origin: { x: 0, y: 0.65 },
      colors: ['#FF4081', '#FFD700', '#00E5FF', '#76FF03', '#E040FB'],
      scalar: 1.2,
    });
  }, 200);

  setTimeout(() => {
    confetti({
      particleCount: 80,
      angle: 120,
      spread: 75,
      origin: { x: 1, y: 0.65 },
      colors: ['#FF4081', '#FFD700', '#00E5FF', '#76FF03', '#E040FB'],
      scalar: 1.2,
    });
  }, 400);

  // 3. Falling party streamers / papers from top
  const end = Date.now() + 3500;
  const frame = () => {
    confetti({
      particleCount: 4,
      angle: 90,
      spread: 120,
      origin: { x: Math.random(), y: -0.1 },
      colors: ['#FF1744', '#FFD600', '#00E5FF', '#76FF03', '#E040FB', '#FF6D00'],
      scalar: 1.3,
      gravity: 0.7,
      ticks: 300,
    });
    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  };
  frame();
}
