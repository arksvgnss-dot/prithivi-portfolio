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
        rotate: -2.5,
        scale: 1.02,
        transition: { type: 'spring', stiffness: 320, damping: 20 }
      }}
      style={{ transformOrigin: '50% 0%' }}
      className="relative w-full h-full select-none cursor-grab active:cursor-grabbing"
    >
      <div
        className="animate-lanyard relative w-full h-full overflow-hidden"
        style={{ transformOrigin: '50% 0%', willChange: 'transform' }}
      >
        <img
          src="/assets/prithivi/id_badge.png"
          alt={`${profile.name} ID Card`}
          className="absolute max-w-none pointer-events-none select-none"
          style={{
            height: '126.12%',
            left: '-22.02%',
            top: '-1.64%',
            width: '145.09%'
          }}
          draggable={false}
          loading="eager"
        />
      </div>
    </motion.div>
  );
}
