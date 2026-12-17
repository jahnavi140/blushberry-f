import confetti from "canvas-confetti";

export const triggerSparkleConfetti = () => {
  confetti({
    particleCount: 95,
    spread: 80,
    origin: { y: 0.6 },
    colors: ["#ff4d8d", "#ff85a1", "#fbb1bd", "#ffd166", "#ffffff"]
  });
};

export const triggerMiniBurst = () => {
  confetti({
    particleCount: 38,
    spread: 55,
    origin: { y: 0.7 },
    colors: ["#ff4d8d", "#ffccd5", "#ffe5ec"]
  });
};
