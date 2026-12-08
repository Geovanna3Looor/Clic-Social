import { useState } from 'react';
import { motion } from 'motion/react';
import { soundEngine } from '../utils/soundEngine';

interface ClicSocialLogoProps {
  variant?: 'full' | 'compact';
  className?: string;
}

export function ClicSocialLogo({
  variant = 'full',
  className = '',
}: ClicSocialLogoProps) {
  const [clickBurstKey, setClickBurstKey] = useState(0);

  if (variant === 'compact') {
    return (
      <span
        className={`inline-flex items-center gap-2.5 bg-white px-3 py-1.5 rounded-xl border-2 border-[#0E1238] shadow-[0_3px_0_#0E1238] select-none ${className}`}
      >
        <svg
          width="32"
          height="28"
          viewBox="0 0 64 56"
          fill="none"
          aria-hidden="true"
          className="shrink-0 overflow-visible"
        >
          {/* Animated pink heart speech bubble */}
          <motion.g
            animate={{ rotate: [-12, -5, -12], scale: [1, 1.07, 1] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '15px', originY: '16px' }}
          >
            <rect x="4" y="4" width="22" height="20" rx="5" fill="#FF78C4" />
            <path d="M18 23 L23 29 L23 22 Z" fill="#FF78C4" />
            <path
              d="M15 18.5C15 18.5 10 15.2 10 12.1C10 10.4 11.3 9.2 12.9 9.2C13.9 9.2 14.6 9.7 15 10.4C15.4 9.7 16.1 9.2 17.1 9.2C18.7 9.2 20 10.4 20 12.1C20 15.2 15 18.5 15 18.5Z"
              fill="#FFFFFF"
            />
          </motion.g>

          {/* Animated click rays */}
          <motion.path
            d="M42 9 L40 4 M48 12 L52 8 M50 18 L55 18"
            stroke="#FF78C4"
            strokeWidth="2.8"
            strokeLinecap="round"
            animate={{ opacity: [0.35, 1, 0.35], scale: [0.85, 1.15, 0.85] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '44px', originY: '14px' }}
          />

          {/* Animated navy cursor arrow */}
          <motion.path
            d="M36 16 L40 34 L44.5 29 L50 35 L53 32 L47.5 26 L53 22 Z"
            fill="#FFFFFF"
            stroke="#0E1238"
            strokeWidth="3"
            strokeLinejoin="round"
            animate={{ scale: [1, 0.88, 1], x: [0, -1, 0], y: [0, -1, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '38px', originY: '18px' }}
          />

          {/* Orbit swoosh */}
          <path
            d="M10 38 C22 49, 46 47, 56 34"
            stroke="#FF78C4"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Dots bubble */}
          <g transform="rotate(8 48 44)">
            <rect x="37" y="38" width="20" height="13" rx="4" fill="#0E1238" />
            <motion.circle
              cx="43"
              cy="44.5"
              r="1.5"
              fill="#FF78C4"
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: 0 }}
            />
            <motion.circle
              cx="47"
              cy="44.5"
              r="1.5"
              fill="#FF78C4"
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: 0.25 }}
            />
            <motion.circle
              cx="51"
              cy="44.5"
              r="1.5"
              fill="#FF78C4"
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: 0.5 }}
            />
          </g>
        </svg>
        <span className="font-display font-extrabold text-lg leading-none tracking-tight whitespace-nowrap">
          <span className="text-[#0E1238]">Cl</span>
          <span className="relative text-[#0E1238]">
            i
            <span
              className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#FF78C4]"
              aria-hidden="true"
            />
          </span>
          <span className="text-[#0E1238]">c</span>{' '}
          <span className="text-[#FF78C4]">Social</span>
        </span>
      </span>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={() => {
        soundEngine.playClick();
        setClickBurstKey((k) => k + 1);
      }}
      title="Toca el logo para animarlo"
      initial={{ opacity: 0, scale: 0.92, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: [0, -5, 0] }}
      transition={{
        opacity: { duration: 0.4 },
        scale: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
        y: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' },
      }}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      className={`inline-flex items-center justify-center bg-white/95 px-6 py-4 sm:px-8 sm:py-5 rounded-[2rem] border-2 border-[#0E1238] shadow-[0_8px_0_#0E1238] select-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9DF3E2] ${className}`}
    >
      <svg
        key={clickBurstKey}
        viewBox="0 0 360 190"
        className="w-[230px] sm:w-[290px] h-auto overflow-visible"
        role="img"
        aria-label="Logo animado de Clic Social"
      >
        {/* Top-left pink speech bubble with pulsing heart */}
        <motion.g
          transform="translate(22, 16)"
          animate={{ rotate: [-14, -7, -14], y: [0, -3, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: '27px', originY: '24px' }}
        >
          <rect x="0" y="0" width="54" height="48" rx="12" fill="#FF78C4" />
          <path d="M36 45 L48 56 L46 42 Z" fill="#FF78C4" />
          <motion.path
            d="M27 36.5C27 36.5 14 27.6 14 19.6C14 15.2 17.4 12 21.6 12C24.2 12 26.2 13.4 27 15.3C27.8 13.4 29.8 12 32.4 12C36.6 12 40 15.2 40 19.6C40 27.6 27 36.5 27 36.5Z"
            fill="#FFFFFF"
            animate={{ scale: [1, 1.14, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '27px', originY: '24px' }}
          />
        </motion.g>

        {/* Orbiting pink swoosh drawing smoothly */}
        <motion.path
          d="M52 132 C108 176, 260 172, 326 98"
          fill="none"
          stroke="#FF78C4"
          strokeWidth="6.5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Wordmark line 1: Clic */}
        <text
          x="164"
          y="88"
          textAnchor="middle"
          fill="#0E1238"
          style={{
            fontFamily: 'Outfit, sans-serif',
            fontWeight: 800,
            fontSize: '74px',
            letterSpacing: '-0.03em',
          }}
        >
          Cl
          <tspan fill="#0E1238">ı</tspan>
          c
        </text>

        {/* Animated bouncing pink dot for the i */}
        <motion.circle
          cx="176"
          cy="36"
          r="6.8"
          fill="#FF78C4"
          animate={{ cy: [36, 30, 36], scale: [1, 1.18, 1] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Wordmark line 2: Social */}
        <motion.text
          x="180"
          y="144"
          textAnchor="middle"
          fill="#FF78C4"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12 }}
          style={{
            fontFamily: 'Outfit, sans-serif',
            fontWeight: 800,
            fontSize: '64px',
            letterSpacing: '-0.03em',
          }}
        >
          Social
        </motion.text>

        {/* Click burst rays flashing in sync with cursor tap */}
        <motion.g
          stroke="#FF78C4"
          strokeWidth="4.5"
          strokeLinecap="round"
          animate={{
            opacity: [0.35, 1, 0.35],
            scale: [0.85, 1.22, 0.85],
          }}
          transition={{
            duration: 2.4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ originX: '264px', originY: '42px' }}
        >
          <line x1="258" y1="30" x2="253" y2="16" />
          <line x1="274" y1="35" x2="283" y2="23" />
          <line x1="281" y1="49" x2="295" y2="45" />
        </motion.g>

        {/* Animated navy cursor arrow doing a live clic */}
        <motion.path
          d="M248 44 L256 96 L271 81 L287 99 L298 89 L282 71 L301 63 Z"
          fill="#FFFFFF"
          stroke="#0E1238"
          strokeWidth="6"
          strokeLinejoin="round"
          animate={{
            scale: [1, 0.88, 1],
            x: [0, -3, 0],
            y: [0, -3, 0],
          }}
          transition={{
            duration: 2.4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ originX: '252px', originY: '48px' }}
        />

        {/* Bottom-right navy speech bubble with typing wave dots */}
        <motion.g
          transform="translate(262, 134)"
          animate={{ rotate: [8, 4, 8] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: '27px', originY: '18px' }}
        >
          <rect x="0" y="0" width="54" height="36" rx="10" fill="#0E1238" />
          <path d="M12 4 L4 -6 L22 2 Z" fill="#0E1238" />
          <motion.circle
            cx="16"
            cy="18"
            r="3.4"
            fill="#FF78C4"
            animate={{ cy: [18, 14, 18], opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 1.4, repeat: Infinity, delay: 0 }}
          />
          <motion.circle
            cx="27"
            cy="18"
            r="3.4"
            fill="#FF78C4"
            animate={{ cy: [18, 14, 18], opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 1.4, repeat: Infinity, delay: 0.22 }}
          />
          <motion.circle
            cx="38"
            cy="18"
            r="3.4"
            fill="#FF78C4"
            animate={{ cy: [18, 14, 18], opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 1.4, repeat: Infinity, delay: 0.44 }}
          />
        </motion.g>
      </svg>
    </motion.button>
  );
}
