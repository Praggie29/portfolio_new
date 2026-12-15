import { motion } from 'framer-motion';

interface PetalSpec {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  sway: number;
  opacity: number;
  rotateStart: number;
}

const petals: PetalSpec[] = [
  { id: 1, left: '6%', size: 14, duration: 18, delay: 0, sway: 28, opacity: 0.28, rotateStart: 15 },
  { id: 2, left: '14%', size: 10, duration: 22, delay: 3, sway: -22, opacity: 0.22, rotateStart: 45 },
  { id: 3, left: '24%', size: 12, duration: 19, delay: 6, sway: 24, opacity: 0.25, rotateStart: 90 },
  { id: 4, left: '35%', size: 15, duration: 24, delay: 1.5, sway: -30, opacity: 0.2, rotateStart: 120 },
  { id: 5, left: '46%', size: 11, duration: 20, delay: 8, sway: 20, opacity: 0.24, rotateStart: 10 },
  { id: 6, left: '58%', size: 14, duration: 23, delay: 4, sway: -25, opacity: 0.26, rotateStart: 70 },
  { id: 7, left: '68%', size: 10, duration: 17, delay: 2, sway: 22, opacity: 0.22, rotateStart: 140 },
  { id: 8, left: '77%', size: 15, duration: 25, delay: 5.5, sway: -28, opacity: 0.27, rotateStart: 35 },
  { id: 9, left: '86%', size: 12, duration: 21, delay: 0.8, sway: 24, opacity: 0.24, rotateStart: 110 },
  { id: 10, left: '93%', size: 11, duration: 19, delay: 7, sway: -20, opacity: 0.22, rotateStart: 60 },
];

export function SakuraPetals() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Ambient Midnight Sakura radial washes */}
      <div className="absolute -top-48 left-1/4 h-[520px] w-[520px] rounded-full bg-pink-400/10 blur-[140px]" />
      <div className="absolute top-1/3 -right-32 h-[420px] w-[420px] rounded-full bg-rose-300/8 blur-[130px]" />
      <div className="absolute bottom-0 left-1/3 h-[380px] w-[460px] rounded-full bg-pink-300/6 blur-[140px]" />

      {/* Gently drifting baby-pink blossom petals */}
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          initial={{
            y: -40,
            x: 0,
            rotate: petal.rotateStart,
            opacity: 0,
          }}
          animate={{
            y: ['0vh', '108vh'],
            x: [0, petal.sway, -petal.sway * 0.6, petal.sway * 0.5, 0],
            rotate: [petal.rotateStart, petal.rotateStart + 220],
            opacity: [0, petal.opacity, petal.opacity, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{ left: petal.left, top: '-24px' }}
          className="absolute"
        >
          <svg
            width={petal.size}
            height={petal.size}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12 2C14.8 4.8 18.5 8.8 18.5 13.5C18.5 17.6 15.6 21 12 21C8.4 21 5.5 17.6 5.5 13.5C5.5 8.8 9.2 4.8 12 2Z"
              fill="url(#sakuraPetalGrad)"
            />
            <defs>
              <linearGradient id="sakuraPetalGrad" x1="12" y1="2" x2="12" y2="21" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FCE7F3" />
                <stop offset="1" stopColor="#F9A8D4" stopOpacity="0.75" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
