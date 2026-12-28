import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, ExternalLink, X, Medal, Award, BadgeCheck } from 'lucide-react';
import { achievementsData } from '../data/resume';
import { PageShell, Reveal, EASE_OUT } from '../components/Motion';

const PHOTO_IDS = new Set(['best_team_player', 'best_team']);
const SHOW_HIGHLIGHT_CARDS = false;

const ORDERED_CARDS = [
  { id: 'great_learning_uiux', title: 'Certificate of Completion', issuer: 'Great Learning' },
  { id: 'accenture_ux', title: 'Certificate of Achievement', issuer: 'Digital Skills by Accenture' },
  { id: 'ibm_design_thinking', title: 'Professional Excellence', issuer: 'IBM Design Thinking' },
  { id: 'figma_lottie_cert', title: 'Certificate of Completion', issuer: 'Figma to Lottie Course' },
  { id: 'best_team_player', title: 'Best Team Player', issuer: 'NexTurn' },
  { id: 'figma_design_udemy', title: 'Certificate of Completion', issuer: 'Figma Design by Udemy' },
  { id: 'figma_ui_ux_udemy', title: 'Certificate of Completion', issuer: 'Figma for UI & UX by Udemy' },
  { id: 'best_team', title: 'Best Team', issuer: 'NexTurn' }
];

export default function Achievements() {
  const [previewImage, setPreviewImage] = useState(null);

  const highlights = [
    { icon: Trophy, value: 'Best Team', label: 'Team Player Award', sub: 'NexTurn · 2026' },
    { icon: Medal, value: 'Best Team', label: 'Delivery Excellence', sub: 'NexTurn · 2026' },
    { icon: Award, value: '6 Certs', label: 'UI/UX & Design', sub: 'IBM, Accenture, Udemy' },
    { icon: BadgeCheck, value: 'APTECH', label: 'Certified Designer', sub: 'UI/UX Specialization' }
  ];

  const cards = ORDERED_CARDS.map((cfg) => {
    const base = achievementsData.find((a) => a.id === cfg.id);
    if (!base) return null;
    return {
      ...base,
      displayTitle: cfg.title,
      displayIssuer: cfg.issuer
    };
  }).filter(Boolean);

  return (
    <PageShell className="space-y-12 w-full px-6 sm:px-10 lg:px-[7.8125vw] pt-28 pb-16">
      {/* Header */}
      <div className="space-y-2.5">
        <div className="text-[11px] font-semibold uppercase tracking-widest text-[#b45309] dark:text-[#ffd454]">
          Recognition
        </div>
        <h1 className="font-display text-4xl sm:text-6xl tracking-[2px] text-[#12090a] dark:text-white uppercase">
          ACHIEVEMENTS &amp;{' '}
          <span className="text-[#d91428] dark:text-[#e6192e]">HONORS</span>
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 dark:text-[#c6c6c6] max-w-2xl leading-relaxed">
          NexTurn team recognitions, UI/UX design certifications, and professional excellence credentials.
        </p>
      </div>

      {/* 4 Highlight Metric Cards (Hidden) */}
      {SHOW_HIGHLIGHT_CARDS && (
      <Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {highlights.map((item) => {
            const HighlightIcon = item.icon;
            return (
              <div
                key={item.label}
                className="p-5 sm:p-6 rounded-2xl glass-panel flex items-stretch gap-4 sm:gap-5"
              >
                <div className="aspect-square h-[68px] sm:h-[72px] rounded-2xl bg-zinc-900/[0.06] dark:bg-white/[0.06] border-0 text-[#d91428] dark:text-[#ffd454] flex items-center justify-center shrink-0">
                  <HighlightIcon className="w-7 h-7 sm:w-8 sm:h-8" strokeWidth={1.6} />
                </div>
                <div className="min-w-0 flex-1 flex flex-col justify-between h-[68px] sm:h-[72px] py-[1px]">
                  <div className="font-display text-[22px] sm:text-[24px] xl:text-[26px] leading-[0.9] tracking-wide text-zinc-950 dark:text-white uppercase whitespace-nowrap">
                    {item.value}
                  </div>
                  <div className="font-heading text-xs sm:text-sm leading-tight font-medium text-zinc-800 dark:text-zinc-200 whitespace-nowrap">
                    {item.label}
                  </div>
                  <div className="font-heading text-[11px] sm:text-xs leading-none text-zinc-500 dark:text-zinc-400 truncate">
                    {item.sub}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Reveal>
      )}

      {/* Figma 4x2 Professional Achievements Cards Grid */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 xl:gap-[30px]"
        style={{ '--card-u': 'clamp(0.68px, calc(100vw / 1920), 1px)' }}
      >
        {cards.map((item) => {
          const isPhoto = PHOTO_IDS.has(item.id);
          return (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }}
              onClick={() => setPreviewImage(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setPreviewImage(item);
                }
              }}
              className="group rounded-[15px] p-[clamp(16px,calc(26*var(--card-u)),26px)] bg-white/85 dark:bg-[rgba(18,10,10,0.78)] backdrop-blur-[15px] border border-zinc-900/10 dark:border-white/[0.08] hover:border-[rgba(255,30,30,0.55)] hover:shadow-[0_20px_42px_rgba(230,25,46,0.16)] flex flex-col gap-[clamp(10px,calc(15*var(--card-u)),16px)] cursor-pointer transition-all duration-500 focus:outline-none focus:ring-2 focus:ring-[#e6192e]/60"
            >
              {/* Card Thumbnail */}
              <div
                className={`relative w-full aspect-[314/165] rounded-[11px] overflow-hidden ${
                  isPhoto ? 'bg-zinc-950' : 'bg-white'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className={`w-full h-full ${
                    isPhoto ? 'object-cover object-top' : 'object-contain p-1.5'
                  } transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]`}
                />
              </div>

              {/* Card Text — exact Figma Outfit font & proportional scale, no ellipsis */}
              <div className="space-y-1.5 min-w-0">
                <h2 className="font-heading font-bold text-[clamp(11px,calc(16.6*var(--card-u)),16.6px)] tracking-[clamp(0.4px,calc(1.33*var(--card-u)),1.33px)] uppercase text-zinc-950 dark:text-white leading-snug whitespace-nowrap">
                  {item.displayTitle}
                </h2>
                <div className="flex items-center gap-1.5 font-heading text-[clamp(11px,calc(16*var(--card-u)),16px)] text-zinc-500 dark:text-[#a7a7a7] group-hover:text-[#d97706] dark:group-hover:text-[#ffd454] transition-colors duration-300 whitespace-nowrap">
                  <span className="font-semibold">{item.displayIssuer}</span>
                  <span className="font-bold shrink-0">{item.year}</span>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Full Image Preview Modal */}
      <AnimatePresence>
        {previewImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
            onClick={() => setPreviewImage(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.24, ease: EASE_OUT }}
              className="relative w-full max-w-3xl max-h-[90vh] glass-panel rounded-2xl overflow-hidden shadow-2xl flex flex-col text-zinc-900 dark:text-zinc-100"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Dedicated Modal Top Bar (Close button never overlaps content) */}
              <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-zinc-900/10 dark:border-white/[0.08] shrink-0">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#d91428] dark:text-[#ffd454] min-w-0">
                  <span>{previewImage.badge}</span>
                  <span className="text-zinc-400">·</span>
                  <span className="text-zinc-500 dark:text-zinc-400 truncate">
                    {previewImage.issuer || previewImage.organization}
                  </span>
                  <span className="text-zinc-400">·</span>
                  <span className="text-zinc-500 dark:text-zinc-400 shrink-0">
                    {previewImage.date || previewImage.year}
                  </span>
                </div>

                <button
                  onClick={() => setPreviewImage(null)}
                  className="p-2 rounded-lg glass-chip bg-white/85 dark:bg-white/[0.06] hover:bg-[#e6192e] hover:border-[#e6192e] text-zinc-700 dark:text-zinc-300 hover:text-white transition-colors cursor-pointer shrink-0"
                  aria-label="Close preview"
                >
                  <X className="w-4 h-4" strokeWidth={1.75} />
                </button>
              </div>

              <div className="modal-scroll overflow-y-auto flex-1 p-6 md:p-7 space-y-5">
                {previewImage.image && (
                  <div className="relative w-full max-h-[380px] rounded-xl overflow-hidden bg-zinc-950 border border-zinc-900/10 dark:border-white/[0.08] flex items-center justify-center">
                    <img
                      src={previewImage.image}
                      alt={previewImage.title}
                      className="w-full max-h-[380px] object-contain"
                    />
                  </div>
                )}

                <h3 className="text-2xl font-bold font-heading text-zinc-950 dark:text-white">
                  {previewImage.title}
                </h3>

                <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {previewImage.description}
                </p>

                {previewImage.links && previewImage.links.length > 0 && (
                  <div className="pt-4 border-t border-zinc-900/10 dark:border-white/[0.08] flex flex-wrap gap-2">
                    {previewImage.links.map((lnk, idx) => (
                      <a
                        key={idx}
                        href={lnk.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#e6192e] hover:bg-[#ff1e1e] text-white text-xs font-semibold transition-colors"
                      >
                        <span>{lnk.label}</span>
                        <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageShell>
  );
}
