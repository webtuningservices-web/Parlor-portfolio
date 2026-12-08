import React from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';

export const FloatingAtmosphere: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const ribbonY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const petalFastY = useTransform(scrollYProgress, [0, 1], [0, -240]);
  const petalSlowY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 120]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle warm ambient velvet glow */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: glowY }}
        className="absolute -top-24 right-[-10%] h-[540px] w-[540px] rounded-full bg-[radial-gradient(circle,rgba(218,123,144,0.14)_0%,rgba(128,44,66,0.06)_48%,transparent_72%)] blur-3xl"
      />
      <motion.div
        style={shouldReduceMotion ? undefined : { y: ribbonY }}
        className="absolute top-[42%] -left-32 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(196,102,126,0.12)_0%,transparent_70%)] blur-3xl"
      />

      {/* Flowing translucent rose-silk ribbon wave */}
      <motion.svg
        style={shouldReduceMotion ? undefined : { y: ribbonY }}
        viewBox="0 0 1440 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="animate-silk-drift absolute top-[340px] left-0 w-full opacity-40"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="silkStrokeA" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E593A2" stopOpacity="0" />
            <stop offset="30%" stopColor="#F1B4BF" stopOpacity="0.24" />
            <stop offset="68%" stopColor="#D87B8E" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#F5C6CE" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="silkFillA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E593A2" stopOpacity="0.02" />
            <stop offset="50%" stopColor="#D67589" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#12080B" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-60 270C180 185 360 120 620 205C880 290 1120 140 1500 72L1500 220C1150 285 880 390 610 295C340 200 155 280 -60 355Z"
          fill="url(#silkFillA)"
        />
        <path
          d="M-60 270C180 185 360 120 620 205C880 290 1120 140 1500 72"
          stroke="url(#silkStrokeA)"
          strokeWidth="1.5"
        />
        <path
          d="M-40 318C210 230 410 175 680 250C945 322 1175 200 1500 132"
          stroke="url(#silkStrokeA)"
          strokeWidth="0.9"
          opacity="0.65"
        />
      </motion.svg>

      {/* Soft floating rose petals */}
      <motion.svg
        style={shouldReduceMotion ? undefined : { y: petalFastY }}
        viewBox="0 0 60 60"
        className="animate-float-petal absolute top-[24%] left-[37%] h-9 w-9 opacity-65"
      >
        <defs>
          <radialGradient id="petalGrad1" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#F6BAC4" />
            <stop offset="58%" stopColor="#C85F76" />
            <stop offset="100%" stopColor="#5D1B2A" />
          </radialGradient>
        </defs>
        <path
          d="M12 36C8 24 20 8 38 12C48 15 47 34 36 42C26 49 16 46 12 36Z"
          fill="url(#petalGrad1)"
          opacity="0.72"
        />
      </motion.svg>

      <motion.svg
        style={
          shouldReduceMotion
            ? undefined
            : { y: petalSlowY, animationDelay: '2.4s' }
        }
        viewBox="0 0 60 60"
        className="animate-float-petal absolute top-[54%] right-[9%] h-8 w-8 opacity-55"
      >
        <defs>
          <radialGradient id="petalGrad2" cx="40%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#F3B7C0" />
            <stop offset="62%" stopColor="#B94E66" />
            <stop offset="100%" stopColor="#4B1421" />
          </radialGradient>
        </defs>
        <path
          d="M16 14C29 8 46 17 44 34C42 46 24 49 15 39C7 30 8 18 16 14Z"
          fill="url(#petalGrad2)"
          opacity="0.65"
        />
      </motion.svg>

      <motion.svg
        style={shouldReduceMotion ? undefined : { y: petalFastY }}
        viewBox="0 0 50 50"
        className="animate-float-petal absolute top-[78%] left-[12%] h-7 w-7 opacity-45"
      >
        <path
          d="M10 26C12 13 26 8 37 16C44 21 40 36 28 39C18 41 9 35 10 26Z"
          fill="url(#petalGrad1)"
          opacity="0.6"
        />
      </motion.svg>
    </div>
  );
};
