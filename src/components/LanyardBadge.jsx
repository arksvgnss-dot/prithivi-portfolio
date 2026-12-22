import React from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/resume';

export default function LanyardBadge() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{
        scale: 1.03,
        y: 4,
        transition: { type: 'spring', stiffness: 320, damping: 20 }
      }}
      whileTap={{ scale: 0.98 }}
      style={{ transformOrigin: 'top center' }}
      className="relative flex flex-col items-center select-none cursor-grab active:cursor-grabbing"
    >
      <div
        className="animate-lanyard flex flex-col items-center"
        style={{ transformOrigin: 'top center', willChange: 'transform' }}
      >
        <img
          src="/assets/prithivi/id_badge.png"
          alt={`${profile.name} ID Card`}
          className="w-[260px] sm:w-[290px] h-auto object-contain drop-shadow-[0_24px_45px_rgba(0,0,0,0.65)] pointer-events-none select-none"
          draggable={false}
          loading="eager"
        />
      </div>
    </motion.div>
  );
}
