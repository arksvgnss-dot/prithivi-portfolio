import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { clientProjects, coreProjects } from '../data/resume';
import ProjectCard from '../components/ui/ProjectCard';
import { PageShell, EASE_OUT } from '../components/Motion';

export default function Projects() {
  const navigate = useNavigate();
  const allProjects = [...clientProjects, ...coreProjects];

  return (
    <PageShell className="space-y-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-28 pb-16">
      {/* Header */}
      <div className="space-y-2.5">
        <div className="text-[11px] font-semibold uppercase tracking-widest text-[#b45309] dark:text-[#ffd454]">
          Selected Work
        </div>
        <h1 className="font-display text-4xl sm:text-6xl tracking-[2px] text-[#12090a] dark:text-white uppercase">
          PROJECTS &amp;{' '}
          <span className="text-[#d91428] dark:text-[#e6192e]">CLIENT WORK</span>
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 dark:text-[#c6c6c6] max-w-2xl leading-relaxed">
          User-centered B2B web and mobile product designs spanning banking workflows, industrial scanning, and apartment booking platforms.
        </p>
      </div>

      {/* Cards Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {allProjects.map((proj) => (
          <motion.div
            layout
            key={proj.id || proj.name || proj.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
          >
            <ProjectCard
              project={proj}
              onSelect={(item) => {
                if (item?.id) {
                  navigate(`/projects/${item.id}`, { state: { from: 'projects' } });
                }
              }}
            />
          </motion.div>
        ))}
      </motion.div>
    </PageShell>
  );
}
