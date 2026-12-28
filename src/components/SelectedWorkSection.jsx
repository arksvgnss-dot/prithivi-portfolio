import React from 'react';
import { motion } from 'framer-motion';
import { Reveal, staggerContainer, staggerItem } from './Motion';

function ShippedProjectCard({ project, onSelect }) {
  return (
    <motion.article
      variants={staggerItem}
      whileHover={{ y: -8, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
      tabIndex={0}
      role="button"
      aria-label={`${project.displayTitle || project.name} - View project details`}
      onClick={() => onSelect(project)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(project);
        }
      }}
      className="group relative aspect-[508/646] w-full rounded-[16px] overflow-hidden cursor-pointer border-0 bg-[#0d0809] shadow-[0_24px_56px_-18px_rgba(0,0,0,0.65)] hover:shadow-[0_28px_60px_-14px_rgba(0,0,0,0.78)] transition-shadow duration-700"
    >
      {/* Full-Bleed Mockup Image */}
      <img
        src={project.image}
        alt={`${project.displayTitle || project.name} preview`}
        loading="lazy"
        className="w-full h-full object-cover object-center transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
      />

      {/* Exact Figma Bottom Gradient Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.08) 35%, rgba(0,0,0,0.72) 70%, rgba(0,0,0,0.92) 100%)'
        }}
      />

      {/* Top-Right Frosted Glass Tags */}
      <div className="absolute top-5 right-5 sm:top-6 sm:right-6 z-20 flex flex-wrap justify-end gap-2">
        {(project.badges || []).slice(0, 3).map((badge) => (
          <span
            key={badge}
            className="px-3 py-1 rounded-full bg-white/[0.12] backdrop-blur-[8px] border border-white/20 font-heading font-semibold text-[11px] leading-[1.4] tracking-[0.02em] text-white whitespace-nowrap"
          >
            {badge}
          </span>
        ))}
      </div>

      {/* Bottom Interactive Content (Slides & Reveals on Hover) */}
      <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 z-20 pointer-events-none">
        {/* Title Row — Slides Up on Hover, Stays Pure White */}
        <div className="flex items-center gap-2.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-[56px]">
          <h3 className="font-heading font-semibold text-[18px] leading-none uppercase text-white tracking-[0.03em] whitespace-nowrap">
            {project.displayTitle || project.name}
          </h3>
          <img
            src="/assets/figma/arrow_tr.svg"
            alt=""
            aria-hidden="true"
            className="w-3.5 h-3.5 transition-opacity duration-300 group-hover:opacity-0"
          />
        </div>

        {/* Description — Hidden by Default, Reveals on Hover */}
        {project.shortSummary && (
          <p className="-mt-[42px] pr-14 font-heading font-normal text-[13.5px] leading-[20px] text-white/78 opacity-0 translate-y-4 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:translate-y-0 line-clamp-2">
            {project.shortSummary}
          </p>
        )}

        {/* Red Circular Action Pill — Appears on Hover */}
        <span
          aria-hidden="true"
          className="absolute right-6 bottom-6 w-10 h-10 rounded-full bg-[rgba(230,25,46,0.88)] border border-white/25 flex items-center justify-center opacity-0 scale-75 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:scale-100"
        >
          <img src="/assets/figma/arrow_tr.svg" alt="" className="w-3.5 h-3.5" />
        </span>
      </div>
    </motion.article>
  );
}

export default function SelectedWorkSection({ projects, onSelectProject }) {
  const gridCols =
    projects.length === 3
      ? 'grid-cols-1 md:grid-cols-3'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';

  return (
    <section
      id="projects"
      className="w-full px-6 sm:px-10 lg:px-[7.8125vw] py-10 sm:py-12 lg:py-[60px]"
    >
      <Reveal>
        <h2 className="text-center font-display text-[44px] sm:text-[60px] leading-none tracking-[2px] uppercase text-[#12090a] dark:text-white mb-20 sm:mb-[96px] lg:mb-[120px]">
          MY LATEST <span className="text-[#d91428] dark:text-[#ff1e1e]">SHIPPED PROJECTS</span>
        </h2>
      </Reveal>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className={`grid ${gridCols} gap-6 lg:gap-8`}
      >
        {projects.map((proj) => (
          <ShippedProjectCard
            key={proj.id}
            project={proj}
            onSelect={onSelectProject}
          />
        ))}
      </motion.div>
    </section>
  );
}
