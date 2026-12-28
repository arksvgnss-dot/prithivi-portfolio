import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Compass, LayoutGrid, Server, Zap, Rocket,
  Cpu, FileSearch, Layers, Wand2,
  X, ExternalLink, Copy, Check, Building2, Calendar,
  ArrowRight, FileDown
} from 'lucide-react';
import {
  profile,
  clientProjects,
  coreProjects,
  achievementsData,
  certificationsData
} from '../data/resume';
import LanyardBadge from '../components/LanyardBadge';
import RotatingCircleBadge from '../components/RotatingCircleBadge';
import LifeBeyondWorkBoard from '../components/LifeBeyondWorkBoard';
import SelectedWorkSection from '../components/SelectedWorkSection';
import StackUnwrapSection from '../components/StackUnwrapSection';
import { Reveal, staggerContainer, staggerItem, EASE_OUT } from '../components/Motion';
import { useTheme } from '../context/ThemeContext';

const SHOW_HOME_ACHIEVEMENTS = false;
const HERO_NAME_FIRST = 'PRITHIVI';
const HERO_NAME_LAST = 'KANNAH';
const HERO_NAME_TOTAL = HERO_NAME_FIRST.length + HERO_NAME_LAST.length;
const HERO_QUOTE_TEXT =
  'I design distinctive visual identities that turn brands and startups into memorable experiences.';

export default function Home({ onToast, preloaderDone = true }) {
  const navigate = useNavigate();
  const { isDark } = useTheme();
  const [previewAchievement, setPreviewAchievement] = useState(null);
  const [copiedKey, setCopiedKey] = useState(null);
  const [typedChars, setTypedChars] = useState(0);
  const [quoteChars, setQuoteChars] = useState(0);
  const heroStageRef = useRef(null);
  const [heroScale, setHeroScale] = useState(0.72);

  useEffect(() => {
    if (!preloaderDone) return;
    setTypedChars(0);
    let intervalId;
    const startDelay = setTimeout(() => {
      setTypedChars(1);
      intervalId = setInterval(() => {
        setTypedChars((prev) => {
          if (prev >= HERO_NAME_TOTAL) {
            clearInterval(intervalId);
            return prev;
          }
          return prev + 1;
        });
      }, 55);
    }, 150);

    return () => {
      clearTimeout(startDelay);
      if (intervalId) clearInterval(intervalId);
    };
  }, [preloaderDone]);

  useEffect(() => {
    if (!preloaderDone) return;
    setQuoteChars(0);
    let intervalId;
    const startDelay = setTimeout(() => {
      setQuoteChars(1);
      intervalId = setInterval(() => {
        setQuoteChars((prev) => {
          if (prev >= HERO_QUOTE_TEXT.length) {
            clearInterval(intervalId);
            return prev;
          }
          return prev + 1;
        });
      }, 36);
    }, 650);

    return () => {
      clearTimeout(startDelay);
      if (intervalId) clearInterval(intervalId);
    };
  }, [preloaderDone]);

  useEffect(() => {
    const updateHeroScale = () => {
      if (!heroStageRef.current) return;
      const wScale = heroStageRef.current.clientWidth / 1920;
      const hScale = window.innerHeight / 1200;
      setHeroScale(Math.max(0.5, Math.min(wScale, hScale)));
    };
    updateHeroScale();
    window.addEventListener('resize', updateHeroScale);
    return () => window.removeEventListener('resize', updateHeroScale);
  }, []);

  const handleCopy = (value, label, key) => {
    navigator.clipboard.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
    onToast?.({ message: `${label} copied to clipboard!` });
  };

  // 5 Workflow Cards ("FROM IDEAS TO INTERFACE" - exact Figma sprites & copy)
  const processSteps = [
    {
      title: 'Understand',
      desc: 'Discover business goals, user needs, and product vision to define the right design direction.',
      iconSrc: '/assets/prithivi/services_sprite.png',
      iconClass: 'figma-info-card-icon',
      iconStyle: { height: '312.32%', left: '-20.47%', top: '-90.14%', width: '595.3%' }
    },
    {
      title: 'Research',
      desc: 'Uncover user behaviours, pain points, and market insights to build meaningful experiences.',
      iconSrc: '/assets/prithivi/services_sprite.png',
      iconClass: 'figma-info-card-icon',
      iconStyle: { height: '337.26%', left: '-150.54%', top: '-105.32%', width: '635.84%' }
    },
    {
      title: 'Wireframe',
      desc: 'Map user flows and structure intuitive layouts through low-fidelity wireframes.',
      iconSrc: '/assets/prithivi/wireframe_sprite.png',
      iconClass: 'figma-info-card-icon figma-info-card-icon-wide',
      iconStyle: { height: '346.48%', left: '-238.89%', top: '-110.94%', width: '579.74%' }
    },
    {
      title: 'UI Craft & Interaction',
      desc: 'Transform ideas into engaging interfaces & interactive prototypes that bring experiences to life.',
      iconSrc: '/assets/prithivi/services_sprite.png',
      iconClass: 'figma-info-card-icon',
      iconStyle: { height: '380.69%', left: '-404.44%', top: '-128.33%', width: '657.04%' }
    },
    {
      title: 'Handoff & Support',
      desc: 'Deliver developer-ready designs, clear specifications, and ongoing support for a seamless launch.',
      iconSrc: '/assets/prithivi/services_sprite.png',
      iconClass: 'figma-info-card-icon',
      iconStyle: { height: '360.57%', left: '-472.33%', top: '-117.07%', width: '591.33%' }
    }
  ];

  // Shipped Flagship Projects (3 Featured Projects from prithvi-portfolio)
  const muthoot = clientProjects.find((p) => p.id === 'muthoot');
  const cleanEarth = clientProjects.find((p) => p.id === 'clean-earth');
  const apartworld = clientProjects.find((p) => p.id === 'apartworld');

  const shippedProjects = [
    muthoot && {
      ...muthoot,
      displayTitle: 'Muthoot Finance',
      badges: ['Product', 'B2B', 'Web'],
      shortSummary:
        "Revamped Muthoot Finance's digital experience by enhancing usability, optimizing branch loan workflows, and creating intuitive enterprise solutions."
    },
    cleanEarth && {
      ...cleanEarth,
      displayTitle: 'Clean Earth',
      badges: ['Product', 'B2B', 'Mobile'],
      shortSummary:
        'An internal mobile scanning application optimizing incoming waste transportation, truck identification, and hazardous container documentation.'
    },
    apartworld && {
      ...apartworld,
      displayTitle: 'Apartworld',
      badges: ['Product', 'B2B', 'Web'],
      shortSummary:
        'ApartWorld is an apartment booking platform designed to help users discover, compare, and book apartments with ease.'
    }
  ].filter(Boolean);

  // 5 AI Capabilities Cards ("PRITHIVI INTELLIGENCE X ARTIFICIAL INTELLIGENCE" - exact Figma sprites)
  const aiPillars = [
    {
      title: 'UX Research',
      bullets: [
        'Analyse user feedback',
        'Identify user needs',
        'Explore competitor insights'
      ],
      iconSrc: '/assets/prithivi/services_sprite.png',
      iconClass: 'figma-info-card-icon figma-info-card-icon-ai',
      iconStyle: { height: '454.48%', left: '-228.88%', top: '-161.32%', width: '878.81%' }
    },
    {
      title: 'Insight Synthesis',
      bullets: [
        'Identify patterns & pain points',
        'Organise research findings',
        'Define problem statements'
      ],
      iconSrc: '/assets/prithivi/ai_icons_sprite.png',
      iconClass: 'figma-info-card-icon figma-info-card-icon-ai',
      iconStyle: { height: '1058.3%', left: '-305.22%', top: '-436.38%', width: '1221.11%' }
    },
    {
      title: 'Ideation & Design',
      bullets: [
        'Explore design concepts',
        'Generate alternative solutions',
        'Refine user flows'
      ],
      iconSrc: '/assets/prithivi/ai_icons_sprite.png',
      iconClass: 'figma-info-card-icon figma-info-card-icon-ai',
      iconStyle: { height: '747.45%', left: '-527.06%', top: '-284.47%', width: '1163.64%' }
    },
    {
      title: 'UX Writing',
      bullets: [
        'Refine interface copy',
        'Improve microcopy clarity',
        'Structure design narratives'
      ],
      iconSrc: '/assets/prithivi/ai_icons_sprite.png',
      iconClass: 'figma-info-card-icon figma-info-card-icon-ai',
      iconStyle: { height: '882.76%', left: '-807.86%', top: '-349.55%', width: '1248.78%' }
    },
    {
      title: 'Prototyping & Testing',
      bullets: [
        'Explore UI variations',
        'Validate interaction patterns',
        'Iterate based on feedback'
      ],
      iconSrc: '/assets/prithivi/ai_icons_sprite.png',
      iconClass: 'figma-info-card-icon figma-info-card-icon-ai',
      iconStyle: { height: '835.56%', left: '-1127.54%', top: '-329.65%', width: '1342.86%' }
    }
  ];

  // 8 Achievement Cards (4x2 Grid from prithvi-portfolio)
  const topAchievements = [
    {
      title: 'Certificate of Completion',
      issuer: 'Great Learning',
      year: '2024',
      image: achievementsData.find((a) => a.id === 'great_learning_uiux')?.image,
      data: achievementsData.find((a) => a.id === 'great_learning_uiux')
    },
    {
      title: 'Certificate of Achievement',
      issuer: 'Digital Skills by Accenture',
      year: '2024',
      image: achievementsData.find((a) => a.id === 'accenture_ux')?.image,
      data: achievementsData.find((a) => a.id === 'accenture_ux')
    },
    {
      title: 'Professional Excellence',
      issuer: 'IBM Design Thinking',
      year: '2023',
      image: achievementsData.find((a) => a.id === 'ibm_design_thinking')?.image,
      data: achievementsData.find((a) => a.id === 'ibm_design_thinking')
    },
    {
      title: 'Certificate of Completion',
      issuer: 'Figma to Lottie Course',
      year: '2024',
      image: achievementsData.find((a) => a.id === 'figma_lottie_cert')?.image,
      data: achievementsData.find((a) => a.id === 'figma_lottie_cert')
    },
    {
      title: 'Best Team Player',
      issuer: 'NexTurn',
      year: '2026',
      image: achievementsData.find((a) => a.id === 'best_team_player')?.image,
      data: achievementsData.find((a) => a.id === 'best_team_player')
    },
    {
      title: 'Certificate of Completion',
      issuer: 'Figma Design by Udemy',
      year: '2024',
      image: achievementsData.find((a) => a.id === 'figma_design_udemy')?.image,
      data: achievementsData.find((a) => a.id === 'figma_design_udemy')
    },
    {
      title: 'Certificate of Completion',
      issuer: 'Figma for UI & UX by Udemy',
      year: '2024',
      image: achievementsData.find((a) => a.id === 'figma_ui_ux_udemy')?.image,
      data: achievementsData.find((a) => a.id === 'figma_ui_ux_udemy')
    },
    {
      title: 'Best Team',
      issuer: 'NexTurn',
      year: '2026',
      image: achievementsData.find((a) => a.id === 'best_team')?.image,
      data: achievementsData.find((a) => a.id === 'best_team')
    }
  ].filter((item) => item.image);

  const showcasePreviewImage = certificationsData[0]?.logo || '/assets/prithivi/contact_showcase.png';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: EASE_OUT }}
      className="w-full overflow-x-clip"
    >
      {/* ================================================================== */}
      {/* 1. HERO SECTION (Proportional Cross-Device Desktop + Current Mobile) */}
      {/* ================================================================== */}
      <section
        id="hero"
        ref={heroStageRef}
        className="dark hero-stage relative w-full min-h-[640px] lg:min-h-[600px] overflow-hidden bg-[#0a0404] text-white"
      >
        {/* Dark Mode: Exact Reference Crimson Studio Background */}
        <img
          src="/assets/prithivi/hero_bg.png"
          alt=""
          aria-hidden="true"
          className="hidden dark:block absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
          style={{
            maskImage: 'linear-gradient(to bottom, black 72%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 72%, transparent 100%)'
          }}
        />
        {/* Light Mode: Crisp Studio Ivory Base */}
        <div
          aria-hidden="true"
          className="dark:hidden absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 65% 55% at 50% 42%, rgba(217, 20, 40, 0.055) 0%, rgba(247, 246, 245, 0.75) 55%, #f7f6f5 100%)'
          }}
        />

        {/* Shared Desktop Full Suit Portrait (Both Dark & Light Mode) */}
        <div
          aria-hidden="true"
          className="hero-portrait-desktop hidden lg:block absolute pointer-events-none select-none"
        >
          <img
            src="/assets/prithivi/hero_portrait.png?v=3"
            alt={profile.name}
            className="w-full h-full object-contain object-bottom block"
          />
        </div>

        {/* Light Mode Edge Fades for Crisp Text Contrast */}
        <div
          aria-hidden="true"
          className="dark:hidden hidden lg:block absolute inset-y-0 left-0 w-[40%] pointer-events-none"
          style={{
            background: 'linear-gradient(90deg, #f7f6f5 42%, rgba(247,246,245,0.85) 72%, rgba(247,246,245,0) 100%)'
          }}
        />
        <div
          aria-hidden="true"
          className="dark:hidden hidden lg:block absolute inset-y-0 right-0 w-[28%] pointer-events-none"
          style={{
            background: 'linear-gradient(270deg, #f7f6f5 38%, rgba(247,246,245,0.82) 72%, rgba(247,246,245,0) 100%)'
          }}
        />
        <div
          aria-hidden="true"
          className="dark:hidden absolute inset-x-0 top-0 h-20 pointer-events-none"
          style={{
            background: 'linear-gradient(180deg, rgba(247,246,245,0.92) 0%, rgba(247,246,245,0) 100%)'
          }}
        />
        <div
          aria-hidden="true"
          className="dark:hidden absolute inset-x-0 bottom-0 h-20 pointer-events-none"
          style={{
            background: 'linear-gradient(180deg, rgba(247,246,245,0) 0%, #f7f6f5 100%)'
          }}
        />

        {/* Desktop & Mobile Hero Container */}
        <div className="hero-container-desktop relative z-20 w-full mx-auto h-full px-6 sm:px-10 pt-24 pb-24">
          {/* 1) LEFT ZONE */}
          <div className="hero-left-zone w-full space-y-3 lg:space-y-0 text-left">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
              className="flex items-center gap-2.5"
            >
              <span className="hero-hello-txt font-script text-[28px] sm:text-[32px] leading-none text-[#12090a] dark:text-white">
                Hello, I&apos;m
              </span>
              <motion.img
                src="/assets/prithivi/waving_hand.png"
                alt="Wave"
                animate={{ rotate: [0, 14, -8, 12, 0] }}
                transition={{ repeat: Infinity, repeatDelay: 2.8, duration: 1.1, ease: 'easeInOut' }}
                style={{ transformOrigin: '70% 80%' }}
                className="hero-wave-img w-7 h-8 object-contain"
              />
            </motion.div>

            <h1 className="hero-title-txt relative font-display text-[42px] sm:text-[56px] leading-[0.92] tracking-[1.2px] sm:tracking-[1.8px] text-[#12090a] dark:text-white uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.08)] dark:drop-shadow-[0_4px_20px_rgba(0,0,0,0.65)]">
              {/* Invisible placeholder reserves 2-line height so layout never shifts while typing */}
              <span aria-hidden="true" className="block whitespace-nowrap invisible select-none">
                {HERO_NAME_FIRST}
                <br />
                {HERO_NAME_LAST}
              </span>
              <span className="absolute inset-0 block whitespace-nowrap">
                {HERO_NAME_FIRST.slice(0, Math.min(typedChars, HERO_NAME_FIRST.length))}
                {typedChars <= HERO_NAME_FIRST.length && typedChars < HERO_NAME_TOTAL && (
                  <span
                    aria-hidden="true"
                    className="inline-block w-[3px] h-[0.78em] bg-[#ffd454] align-baseline ml-1 animate-pulse"
                  />
                )}
                <br />
                <span className="text-[#d91428] dark:text-white">
                  {typedChars > HERO_NAME_FIRST.length
                    ? HERO_NAME_LAST.slice(0, typedChars - HERO_NAME_FIRST.length)
                    : ''}
                </span>
                {typedChars > HERO_NAME_FIRST.length && typedChars < HERO_NAME_TOTAL && (
                  <span
                    aria-hidden="true"
                    className="inline-block w-[3px] h-[0.78em] bg-[#ffd454] align-baseline ml-1 animate-pulse"
                  />
                )}
              </span>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: EASE_OUT }}
              className="hero-role-txt font-heading font-bold text-[#b45309] dark:text-[#ffd454] text-[10.5px] sm:text-[12px] tracking-[1.4px] uppercase leading-[19px]"
            >
              <p>UI/UX Designer • Product Designer</p>
              <p>• Crafting User Digital Experience • AI Prompt Engineer</p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: EASE_OUT }}
              className="hero-summary-txt font-heading font-normal text-zinc-700 dark:text-[#d4d4d4] text-[12px] sm:text-[13px] leading-[19px] max-w-[420px]"
            >
              {profile.summary}
            </motion.p>

            {/* Mobile Portrait Preview */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.28, ease: EASE_OUT }}
              className="lg:hidden flex justify-center py-2"
            >
              <div className="relative w-full max-w-[340px] h-[230px] rounded-2xl overflow-hidden border border-zinc-900/10 dark:border-white/15 shadow-lg bg-[radial-gradient(ellipse_70%_70%_at_50%_40%,#6d0407_0%,#0a0404_100%)] flex items-end justify-center">
                <img
                  src="/assets/prithivi/hero_portrait.png?v=3"
                  alt={profile.name}
                  className="w-full h-full object-contain object-bottom pt-2"
                />
              </div>
            </motion.div>

            {/* Single-Row CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32, ease: EASE_OUT }}
              className="hero-actions-zone flex flex-wrap items-center gap-3 pt-1"
            >
              <motion.a
                href="#contact"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="hero-cta-pill shimmer-btn h-[38px] px-4 text-white font-heading font-bold text-[10.5px] tracking-[1.2px] uppercase whitespace-nowrap shrink-0"
              >
                <span>GET IN TOUCH</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.2} />
              </motion.a>

              <motion.a
                href={profile.socials.resume}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="hero-cta-pill shimmer-btn h-[38px] px-4 text-white font-heading font-bold text-[10.5px] tracking-[1.2px] uppercase whitespace-nowrap shrink-0"
              >
                <span>DOWNLOAD CV</span>
                <FileDown className="w-3.5 h-3.5" strokeWidth={2} />
              </motion.a>

              <div className="hero-location-pill h-[38px] px-3.5 inline-flex items-center gap-2 rounded-[8px] bg-white/85 dark:bg-[rgba(18,10,10,0.78)] border border-zinc-900/10 dark:border-white/[0.08] backdrop-blur-[10px] text-zinc-900 dark:text-white font-heading font-bold text-[10.5px] tracking-[1px] uppercase whitespace-nowrap shrink-0">
                <img
                  src="/assets/figma/contact_location.svg"
                  alt=""
                  className="hero-location-icon w-3.5 h-3.5 invert dark:invert-0 opacity-85"
                />
                <span>Chennai, INDIA</span>
              </div>
            </motion.div>
          </div>

          {/* 2) TOP-RIGHT: Rotating Circle Badge + Hanging Lanyard ID Card */}
          <div className="hero-badge-zone hidden lg:flex items-center justify-center z-20 pointer-events-none">
            <RotatingCircleBadge className="hero-badge-inner" />
          </div>

          <div className="hero-lanyard-zone hidden lg:block z-20 pointer-events-auto">
            <LanyardBadge />
          </div>

          {/* 3) MID-RIGHT QUOTE BOX (Static) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: EASE_OUT }}
            className={`hero-quote-zone mt-6 lg:mt-0 rounded-[12px] flex items-start gap-2.5 backdrop-blur-[12px] border transition-colors duration-300 ${
              isDark
                ? 'bg-[rgba(18,10,10,0.78)] border-white/[0.08] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.55)]'
                : 'bg-white/92 border-white/85 shadow-[0_16px_38px_-10px_rgba(10,4,4,0.45)]'
            }`}
          >
            <span className="hero-quote-star text-[#e6192e] leading-none shrink-0">✦</span>
            <p
              className={`hero-quote-txt relative font-heading ${
                isDark ? 'text-white/75' : 'text-zinc-900 font-medium'
              }`}
            >
              {/* Invisible placeholder prevents box height shifting while typing */}
              <span aria-hidden="true" className="invisible select-none">
                {HERO_QUOTE_TEXT}
              </span>
              <span className="absolute inset-0">
                {HERO_QUOTE_TEXT.slice(0, quoteChars)}
                {quoteChars > 0 && quoteChars < HERO_QUOTE_TEXT.length && (
                  <span
                    aria-hidden="true"
                    className="inline-block w-[2px] h-[0.95em] bg-[#e6192e] align-middle ml-0.5 rounded-full animate-pulse"
                  />
                )}
              </span>
            </p>
          </motion.div>

          {/* 4) RIGHT STATS (4+ YRS, 10+ 🔥, APTECH) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3, ease: EASE_OUT }}
            className="hero-stats-zone relative z-30 mt-6 lg:mt-0 w-full sm:w-[253px] space-y-2.5 lg:space-y-0"
          >
            <div className="hero-stat-row pb-2 border-b border-zinc-900/15 dark:border-white/10 flex items-center">
              <div className="hero-stat-num font-display leading-none text-[#e6192e] shrink-0">
                4+YRS
              </div>
              <div className="hero-stat-copy font-heading font-bold">
                <div className="text-zinc-900 dark:text-white">NexTurn, India</div>
                <a
                  href="https://www.nexturn.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0284c7] dark:text-[#2ab8ff] hover:underline lowercase block cursor-pointer"
                  title="NexTurn"
                >
                  www.nexturn.com
                </a>
              </div>
            </div>

            <div className="hero-stat-row pb-2 border-b border-zinc-900/15 dark:border-white/10 flex items-center">
              <div className="hero-stat-num font-display leading-none text-[#e6192e] shrink-0 inline-flex items-center gap-1">
                <span>10+</span>
                <img
                  src="/assets/prithivi/fire_icon.png"
                  alt=""
                  aria-hidden="true"
                  className="hero-stat-fire w-6 h-8 object-contain -mt-1.5"
                  draggable={false}
                />
              </div>
              <div className="hero-stat-copy font-heading font-medium text-zinc-700 dark:text-white">
                Projects shipped to real world.
              </div>
            </div>

            <div className="hero-stat-row pb-2 border-b border-zinc-900/15 dark:border-white/10 flex items-center">
              <div className="hero-stat-num hero-stat-num-sm font-display leading-none text-[#e6192e] shrink-0">
                APTECH
              </div>
              <div className="hero-stat-copy font-heading font-semibold text-zinc-700 dark:text-white">
                Certified UI/UX Designer
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 2. FROM IDEAS TO INTERFACE                                         */}
      {/* ================================================================== */}
      <section className="w-full px-6 sm:px-10 lg:px-[7.8125vw] pt-20 sm:pt-[96px] lg:pt-[120px] pb-10 sm:pb-12 lg:pb-[60px]">
        <Reveal>
          <h2 className="text-center font-display text-[44px] sm:text-[60px] leading-none tracking-[2px] uppercase text-[#12090a] dark:text-white mb-20 sm:mb-[96px] lg:mb-[120px]">
            FROM IDEAS <span className="text-[#d91428] dark:text-[#e60000]">TO INTERFACE</span>
          </h2>
        </Reveal>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="figma-cards-grid"
        >
          {processSteps.map((step) => (
            <motion.div
              key={step.title}
              variants={staggerItem}
              whileHover={{ y: -8, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
              className="figma-info-card bg-white/85 dark:bg-[rgba(18,10,10,0.78)] hover:bg-white dark:hover:bg-[rgba(26,11,12,0.92)] backdrop-blur-[16px] border border-zinc-900/10 dark:border-white/[0.08] hover:border-[rgba(230,25,46,0.6)] hover:shadow-[0_20px_44px_rgba(230,25,46,0.16)] transition-all duration-500"
            >
              <div className={step.iconClass}>
                <img
                  src={step.iconSrc}
                  alt=""
                  aria-hidden="true"
                  className="absolute max-w-none invert dark:invert-0 pointer-events-none select-none"
                  style={step.iconStyle}
                />
              </div>

              <h3 className="figma-info-card-title text-[#12090a] dark:text-white">
                {step.title}
              </h3>

              <p className="figma-info-card-desc text-zinc-600 dark:text-white/65">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ================================================================== */}
      {/* 3. SELECTED WORK & EXPLORATIONS + CLIENT ECOSYSTEM MARQUEE        */}
      {/* ================================================================== */}
      <SelectedWorkSection
        projects={shippedProjects}
        onSelectProject={(proj) => {
          if (proj?.id) {
            navigate(`/projects/${proj.id}`, { state: { from: 'home' } });
          }
        }}
      />

      {/* ================================================================== */}
      {/* 4. PRITHIVI INTELLIGENCE X ARTIFICIAL INTELLIGENCE                 */}
      {/* ================================================================== */}
      <section id="ai-works" className="w-full px-6 sm:px-10 lg:px-[7.8125vw] py-10 sm:py-12 lg:py-[60px]">
        <Reveal>
          <h2 className="w-full text-center font-display text-[36px] sm:text-[52px] xl:text-[60px] leading-none tracking-[2px] uppercase text-[#12090a] dark:text-white mb-8 lg:mb-[36px]">
            PRITHIVI INTELLIGENCE X <span className="text-[#d91428] dark:text-[#ff1e1e]">ARTIFICIAL INTELLIGENCE</span>
          </h2>

          <p className="w-full max-w-none text-center font-heading text-sm sm:text-[16.5px] lg:text-[17.5px] leading-[28px] lg:leading-[33px] text-zinc-600 dark:text-[#aba9a9]">
            AI integration accelerates UX research, synthesises insights, identifies user behaviour patterns, and explores design possibilities. From defining problem statements and refining information architecture to developing concepts and interaction patterns, AI streamlines my workflow and supports informed decision-making. This allows me to focus on human-centered design, usability, accessibility, and iterative problem-solving, ensuring every design decision aligns with user needs, research insights, and business objectives.
          </p>
        </Reveal>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="figma-cards-grid mt-14 sm:mt-16 lg:mt-[72px]"
        >
          {aiPillars.map((pillar) => (
            <motion.div
              key={pillar.title}
              variants={staggerItem}
              whileHover={{ y: -8, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
              className="figma-info-card bg-white/85 dark:bg-[rgba(18,10,10,0.78)] hover:bg-white dark:hover:bg-[rgba(26,11,12,0.92)] backdrop-blur-[16px] border border-zinc-900/10 dark:border-white/[0.08] hover:border-[rgba(255,30,30,0.6)] hover:shadow-[0_20px_44px_rgba(230,25,46,0.16)] transition-all duration-500"
            >
              <div className={pillar.iconClass}>
                <img
                  src={pillar.iconSrc}
                  alt=""
                  aria-hidden="true"
                  className="absolute max-w-none invert dark:invert-0 pointer-events-none select-none"
                  style={pillar.iconStyle}
                />
              </div>

              <h3 className="figma-info-card-title text-[#12090a] dark:text-white">
                {pillar.title}
              </h3>

              <ul className="figma-info-card-list text-zinc-600 dark:text-white/65">
                {pillar.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ================================================================== */}
      {/* 5. MY STACK - UNWRAPPED                                            */}
      {/* ================================================================== */}
      <StackUnwrapSection />

      {/* ================================================================== */}
      {/* 6. KEY ACHIEVEMENTS (Hidden on Home; showcased on /achievements)   */}
      {/* ================================================================== */}
      {SHOW_HOME_ACHIEVEMENTS && (
      <section id="achievements" className="w-full px-6 sm:px-10 lg:px-[7.8125vw] py-6 sm:py-7 lg:py-[26px]">
        <Reveal>
          <h2 className="text-center font-display text-[44px] sm:text-[60px] leading-none tracking-[2px] uppercase text-[#12090a] dark:text-white mb-12 sm:mb-14 lg:mb-[52px]">
            KEY <span className="text-[#d91428] dark:text-[#ff1e1e]">ACHIEVEMENTS</span>
          </h2>
        </Reveal>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7"
        >
          {topAchievements.map((item) => (
            <motion.div
              key={item.title}
              role="button"
              tabIndex={0}
              variants={staggerItem}
              whileHover={{ y: -5, scale: 1.015, transition: { type: 'spring', stiffness: 320, damping: 22 } }}
              whileTap={{ scale: 0.985 }}
              onClick={() => setPreviewAchievement(item)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setPreviewAchievement(item);
                }
              }}
              aria-label={`View details for ${item.title}`}
              className="glass-surface rounded-[15px] p-6 flex flex-col justify-between gap-4 cursor-pointer group focus:outline-none focus:ring-2 focus:ring-[#e6192e]/60"
            >
              <div className="space-y-4">
                <div className="w-full h-[150px] rounded-[10px] overflow-hidden bg-zinc-900/90 dark:bg-black/60 border border-zinc-900/10 dark:border-white/10">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>

                <h3 className="font-heading font-bold text-[15.5px] tracking-[1.2px] uppercase text-[#12090a] dark:text-white leading-snug line-clamp-2">
                  {item.title}
                </h3>
              </div>

              <div className="pt-3 border-t border-zinc-900/10 dark:border-white/[0.08] flex items-center justify-between gap-2">
                <div className="font-heading font-semibold text-[13px] text-zinc-500 dark:text-[#a7a7a7] group-hover:text-[#d97706] dark:group-hover:text-[#ffd454] transition-colors flex items-center gap-1.5 min-w-0 truncate">
                  <span className="truncate">{item.issuer}</span>
                  <span>•</span>
                  <span className="font-bold shrink-0">{item.year}</span>
                </div>

                <span className="w-7 h-7 rounded-full shrink-0 flex items-center justify-center bg-[#110b0c] dark:bg-white/10 group-hover:bg-[#e6192e] text-white border border-[#110b0c] dark:border-white/15 group-hover:border-[#e6192e] transition-colors duration-300">
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.2} />
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <Reveal delay={0.1} className="mt-10 flex justify-center">
          <Link
            to="/achievements"
            className="shimmer-btn h-[42px] px-7 text-white font-heading font-bold text-[11px] tracking-[1.54px] uppercase"
          >
            <span>View All {achievementsData.length} Honors &amp; Certifications</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.2} />
          </Link>
        </Reveal>
      </section>
      )}

      {/* ================================================================== */}
      {/* 6. LIFE BEYOND WORK                                                */}
      {/* ================================================================== */}
      <section id="beyond-work" className="w-full px-6 sm:px-10 lg:px-[7.8125vw] py-10 sm:py-12 lg:py-[60px]">
        <Reveal>
          <h2 className="text-center font-display text-[44px] sm:text-[60px] leading-none tracking-[2px] uppercase text-[#12090a] dark:text-white mb-20 sm:mb-[96px] lg:mb-[120px]">
            LIFE <span className="text-[#d91428] dark:text-[#ff1e1e]">BEYOND WORK</span>
          </h2>
        </Reveal>

        <LifeBeyondWorkBoard />
      </section>

      {/* ================================================================== */}
      {/* 7. CONTACT CTA CARD                                                */}
      {/* ================================================================== */}
      <section id="contact" className="w-full px-6 sm:px-10 lg:px-[7.8125vw] pt-10 sm:pt-12 lg:pt-[60px] pb-20 sm:pb-[96px] lg:pb-[120px]">
        <Reveal>
          <div className="glass-panel rounded-[21px] px-6 sm:px-12 lg:px-14 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left 5 Cols */}
            <div className="lg:col-span-5 space-y-5">
              <h2 className="font-display text-[40px] sm:text-[48px] leading-[1.18] tracking-[1px] uppercase text-zinc-800 dark:text-[#bebebe]">
                LET&apos;S BUILD TOGETHER WITH YOUR FRIENDLY CHAOS CREATOR{' '}
                <span className="text-[#d91428] dark:text-[#ff1e1e]">✦</span>
              </h2>

              <p className="font-heading font-light text-lg sm:text-[20px] tracking-[0.6px] text-zinc-600 dark:text-[#b4b4b4]">
                Have an idea? Let&apos;s bring it to life!
              </p>

              <div className="pt-3 flex flex-wrap gap-3">
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="shimmer-btn h-[50px] px-7 text-white font-heading font-bold text-[13px] tracking-[2px] uppercase"
                >
                  <span>GET IN TOUCH</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={2.2} />
                </a>
                <Link
                  to="/contact"
                  className="shimmer-btn h-[50px] px-6 text-white font-heading font-bold text-[13px] tracking-[2px] uppercase"
                >
                  <span>CONTACT FORM</span>
                </Link>
              </div>
            </div>

            {/* Center 4 Cols: Contact Items */}
            <div className="lg:col-span-4 space-y-4">
              <button
                type="button"
                onClick={() => handleCopy(profile.contact.email, 'Email', 'email')}
                className="w-full flex items-center gap-4 text-left group cursor-pointer transition-transform duration-200 hover:translate-x-1"
              >
                <span className="w-12 h-12 rounded-full border border-zinc-900/15 dark:border-white/15 flex items-center justify-center shrink-0">
                  <img src="/assets/figma/contact_email.svg" alt="Email" className="w-5 h-5 invert dark:invert-0" />
                </span>
                <span className="font-heading text-base sm:text-[18px] text-[#12090a] dark:text-white flex items-center gap-2 truncate">
                  <span className="truncate">{profile.contact.email}</span>
                  {copiedKey === 'email' ? (
                    <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 opacity-40 group-hover:opacity-80 shrink-0 transition-opacity" />
                  )}
                </span>
              </button>

              <a
                href={profile.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group transition-transform duration-200 hover:translate-x-1"
              >
                <span className="w-12 h-12 rounded-full border border-zinc-900/15 dark:border-white/15 flex items-center justify-center shrink-0">
                  <img src="/assets/figma/contact_insta.svg" alt="Instagram" className="w-5 h-5 invert dark:invert-0" />
                </span>
                <span className="font-heading text-base sm:text-[18px] text-[#12090a] dark:text-white">
                  {profile.socials.instagramLabel}
                </span>
              </a>

              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group transition-transform duration-200 hover:translate-x-1"
              >
                <span className="w-12 h-12 rounded-full border border-zinc-900/15 dark:border-white/15 flex items-center justify-center shrink-0">
                  <img src="/assets/figma/contact_linkedin.svg" alt="LinkedIn" className="w-5 h-5 invert dark:invert-0" />
                </span>
                <span className="font-heading text-base sm:text-[18px] text-[#12090a] dark:text-white truncate">
                  {profile.socials.linkedinLabel}
                </span>
              </a>

              <div className="flex items-center gap-4">
                <span className="w-12 h-12 rounded-full border border-zinc-900/15 dark:border-white/15 flex items-center justify-center shrink-0">
                  <img src="/assets/figma/contact_whatsapp.svg" alt="WhatsApp" className="w-5 h-5 invert dark:invert-0" />
                </span>
                <span className="font-heading text-base sm:text-[18px] text-[#12090a] dark:text-white">
                  WhatsApp / Contact on Request
                </span>
              </div>

              <div className="flex items-center gap-4">
                <span className="w-12 h-12 rounded-full border border-zinc-900/15 dark:border-white/15 flex items-center justify-center shrink-0">
                  <img src="/assets/figma/contact_location.svg" alt="Location" className="w-5 h-5 invert dark:invert-0" />
                </span>
                <span className="font-heading text-base sm:text-[18px] text-[#12090a] dark:text-white">
                  {profile.contact.location}
                </span>
              </div>
            </div>

            {/* Right 3 Cols: Showcase Preview Card */}
            <div className="lg:col-span-3">
              <Link
                to="/about"
                aria-label="Explore About and Engineering Journey"
                className="block relative h-[220px] rounded-[13px] bg-[#06112b] border border-zinc-900/15 dark:border-white/15 overflow-hidden group shadow-lg"
              >
                <img
                  src="/assets/prithivi/avatar.png"
                  alt={profile.name}
                  className="absolute right-0 -bottom-[2px] h-[calc(96%+2px)] w-auto max-w-[68%] object-contain object-bottom block"
                  loading="lazy"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    backgroundImage:
                      'linear-gradient(95deg, #050c22 0%, rgba(5,12,34,0.92) 38%, rgba(5,12,34,0.35) 62%, rgba(5,12,34,0.08) 100%), linear-gradient(180deg, rgba(5,12,34,0.08) 55%, rgba(5,12,34,0.8) 100%)'
                  }}
                />
                <div className="relative z-10 p-5 h-full flex flex-col justify-between max-w-[62%]">
                  <div>
                    <div className="font-script text-lg text-[#ffd454]">Prithivi Kannah</div>
                    <div className="font-display text-2xl leading-[0.95] tracking-[0.5px] text-white mt-1 uppercase">
                      DESIGN DEEP.
                      <br />
                      CRAFT BOLD.
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-[11px] font-heading font-bold uppercase tracking-wider text-white/90">
                    <span>Explore Journey</span>
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.2} />
                  </span>
                </div>
                {showcasePreviewImage && <span className="sr-only">{showcasePreviewImage}</span>}
              </Link>
            </div>
          </div>
          </div>
        </Reveal>
      </section>

      {/* Achievement Lightbox Modal */}
      <AnimatePresence>
        {previewAchievement && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewAchievement(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full rounded-2xl bg-white dark:bg-[#120a0a] border border-zinc-900/15 dark:border-white/15 overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.45)] dark:shadow-[0_24px_80px_rgba(0,0,0,0.9)]"
            >
              <button
                type="button"
                onClick={() => setPreviewAchievement(null)}
                aria-label="Close preview"
                className="absolute top-3.5 right-3.5 z-10 p-2 rounded-lg bg-black/70 hover:bg-[#e6192e] text-white border border-white/15 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="w-full max-h-[380px] bg-zinc-950 flex items-center justify-center overflow-hidden border-b border-zinc-900/10 dark:border-white/10">
                <img
                  src={previewAchievement.image}
                  alt={previewAchievement.title}
                  className="w-full max-h-[380px] object-contain"
                />
              </div>

              <div className="p-6 space-y-3">
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#d91428] dark:text-[#ffd454] font-heading font-semibold uppercase tracking-wider">
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5" />
                    {previewAchievement.issuer}
                  </span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {previewAchievement.year}
                  </span>
                </div>

                <h3 className="font-heading font-bold text-xl text-zinc-950 dark:text-white">
                  {previewAchievement.title}
                </h3>

                {previewAchievement.data?.description && (
                  <p className="text-sm text-zinc-600 dark:text-white/70 leading-relaxed">
                    {previewAchievement.data.description}
                  </p>
                )}

                {previewAchievement.data?.links?.length > 0 && (
                  <div className="pt-2 flex flex-wrap gap-2">
                    {previewAchievement.data.links.map((lnk, idx) => (
                      <a
                        key={idx}
                        href={lnk.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-zinc-900/[0.05] dark:bg-white/[0.06] hover:bg-[#e6192e] border border-zinc-900/15 dark:border-white/15 hover:border-[#e6192e] text-xs font-medium text-zinc-800 dark:text-white hover:text-white transition-colors"
                      >
                        <span>{lnk.label}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
