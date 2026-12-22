import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { Reveal, staggerContainer, staggerItem } from './Motion';

const CARD_AMBIENT_BG = {
  muthoot:
    'radial-gradient(circle at 55% 42%, rgba(230, 25, 46, 0.24), rgba(14, 10, 18, 0.97) 72%)',
  'clean-earth':
    'radial-gradient(circle at 50% 38%, rgba(14, 165, 233, 0.22), rgba(9, 17, 26, 0.97) 72%)',
  apartworld:
    'radial-gradient(circle at 55% 40%, rgba(249, 115, 22, 0.24), rgba(22, 10, 12, 0.97) 72%)'
};

function ShippedProjectCard({ project, onSelect }) {
  const ambientBg =
    CARD_AMBIENT_BG[project.id] ||
    'radial-gradient(circle at 50% 40%, rgba(230, 25, 46, 0.26), rgba(12, 8, 9, 0.96) 74%)';

  return (
    <motion.article
      variants={staggerItem}
      whileHover={{ y: -6, transition: { type: 'spring', stiffness: 300, damping: 22 } }}
      whileTap={{ scale: 0.985 }}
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
      className="group relative h-[380px] sm:h-[420px] rounded-[16px] overflow-hidden cursor-pointer border border-zinc-900/15 dark:border-white/[0.1] hover:border-[#e6192e]/80 bg-[#0d0809] shadow-[0_22px_50px_-18px_rgba(17,11,12,0.28)] dark:shadow-[0_26px_60px_-18px_rgba(0,0,0,0.88)] hover:shadow-[0_24px_56px_-12px_rgba(230,25,46,0.3)] transition-colors duration-300"
      style={{ backgroundImage: ambientBg }}
    >
      {/* Top-Right Feature Pills */}
      <div className="absolute top-3.5 right-3.5 z-20 flex flex-wrap justify-end gap-1.5 max-w-[88%]">
        {(project.badges || []).slice(0, 3).map((badge) => (
          <span
            key={badge}
            className="px-2.5 py-0.5 rounded-full bg-black/45 backdrop-blur-md border border-white/25 font-heading font-medium text-[10px] tracking-[0.03em] text-white/95"
          >
            {badge}
          </span>
        ))}
      </div>

      {/* Full-Bleed Studio Mockup Image */}
      <div className="relative w-full h-full overflow-hidden">
        <img
          src={project.image}
          alt={`${project.displayTitle || project.name} preview`}
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        />
      </div>

      {/* Bottom Dark Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/95 via-black/60 to-transparent"
      />

      {/* Minimalist Bottom-Left Title + Description + Arrow */}
      <div className="absolute inset-x-0 bottom-0 p-5 z-20 space-y-1.5">
        <div className="inline-flex items-center gap-1.5 font-heading font-bold text-[15px] sm:text-[16px] tracking-[0.8px] uppercase text-white group-hover:text-[#ffd454] transition-colors">
          <span>{project.displayTitle || project.name}</span>
          <ArrowUpRight
            className="w-4 h-4 shrink-0 text-white/85 group-hover:text-[#ffd454] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={2}
          />
        </div>
        {project.shortSummary && (
          <p className="font-heading text-xs leading-relaxed text-white/75 line-clamp-2">
            {project.shortSummary}
          </p>
        )}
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
      className="max-w-[1620px] mx-auto px-6 sm:px-10 lg:px-[7.8125vw] py-14 sm:py-16 lg:py-20"
    >
      <Reveal>
        <h2 className="text-center font-display text-[44px] sm:text-[60px] leading-none tracking-[2px] uppercase text-[#12090a] dark:text-white mb-12 lg:mb-14">
          MY LATEST <span className="text-[#d91428] dark:text-[#ff1e1e]">SHIPPED PROJECTS</span>
        </h2>
      </Reveal>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className={`grid ${gridCols} gap-6 lg:gap-7`}
      >
        {projects.map((proj) => (
          <ShippedProjectCard
            key={proj.id}
            project={proj}
            onSelect={onSelectProject}
          />
        ))}
      </motion.div>

      <div className="mt-10 flex justify-center">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#110b0c] hover:bg-[#e6192e] dark:bg-white/[0.06] dark:hover:bg-[#e6192e] border border-[#110b0c] dark:border-white/15 hover:border-[#e6192e] text-white font-heading font-bold text-[11px] uppercase tracking-[1.6px] shadow-md transition-colors"
        >
          <span>View All Projects</span>
          <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.2} />
        </Link>
      </div>
    </section>
  );
}
