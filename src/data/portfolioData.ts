import {
  imgImage945,
  imgImage949,
  imgImage955,
  imgImage937,
  imgImage938,
  imgImage939,
  imgImage940,
  imgImage941,
  imgImage942,
  imgImage943,
  imgImage944,
  imgMuthootMockup,
  imgCleanEarthMockup,
  imgApartworldMockup,
} from '../assets';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconSrc: string;
  iconWrapClass: string;
  iconImgStyle: {
    height: string;
    left: string;
    top: string;
    width: string;
  };
  iconOffset: { left: number; top: number; width: number; height: number };
  titleOffset: { left: number; top: number };
  descOffset: { left: number; top: number; width: number; textLeft?: number; textTop?: number };
}

export const SERVICE_ITEMS: ServiceItem[] = [
  {
    id: 'understand',
    title: 'Understand',
    description:
      'Discover business goals, user needs, and product vision to define the right design direction.',
    iconSrc: imgImage945,
    iconWrapClass: 'understand-icon',
    iconImgStyle: {
      height: '312.32%',
      left: '-20.47%',
      top: '-90.14%',
      width: '595.3%',
    },
    iconOffset: { left: 24.45, top: 40.9, width: 50, height: 50 },
    titleOffset: { left: 30.45, top: 105.9 },
    descOffset: { left: 30.45, top: 140.9, width: 245.109 },
  },
  {
    id: 'research',
    title: 'Research',
    description:
      'Uncover user behaviours, pain points, and market insights to build meaningful experiences.',
    iconSrc: imgImage945,
    iconWrapClass: 'research-icon',
    iconImgStyle: {
      height: '337.26%',
      left: '-150.54%',
      top: '-105.32%',
      width: '635.84%',
    },
    iconOffset: { left: 24, top: 40.9, width: 50, height: 50 },
    titleOffset: { left: 31, top: 105.9 },
    descOffset: { left: 31, top: 140.9, width: 233, textLeft: -0.34, textTop: 34.98 },
  },
  {
    id: 'wireframe',
    title: 'Wireframe',
    description:
      'Map user flows and structure intuitive layouts through low-fidelity wireframes.',
    iconSrc: imgImage949,
    iconWrapClass: 'wireframe-icon',
    iconImgStyle: {
      height: '346.48%',
      left: '-238.89%',
      top: '-110.94%',
      width: '579.74%',
    },
    iconOffset: { left: 19, top: 45.9, width: 56, height: 50 },
    titleOffset: { left: 31, top: 105.9 },
    descOffset: { left: 31, top: 140.9, width: 233, textLeft: -0.34, textTop: 34.98 },
  },
  {
    id: 'ui-craft',
    title: 'UI Craft & Interaction',
    description:
      'Transform ideas into engaging interfaces & interactive prototypes that bring experiences to life.',
    iconSrc: imgImage945,
    iconWrapClass: 'ui-craft-icon',
    iconImgStyle: {
      height: '380.69%',
      left: '-404.44%',
      top: '-128.33%',
      width: '657.04%',
    },
    iconOffset: { left: 20.45, top: 44.9, width: 50, height: 50 },
    titleOffset: { left: 27.45, top: 107.81 },
    descOffset: { left: 27.45, top: 141.72, width: 245.109 },
  },
  {
    id: 'handoff',
    title: 'Handoff & Support',
    description:
      'Deliver developer-ready designs, clear specifications, and ongoing support for a seamless launch.',
    iconSrc: imgImage945,
    iconWrapClass: 'handoff-icon',
    iconImgStyle: {
      height: '360.57%',
      left: '-472.33%',
      top: '-117.07%',
      width: '591.33%',
    },
    iconOffset: { left: 23.45, top: 43.9, width: 52, height: 52 },
    titleOffset: { left: 27.45, top: 107.81 },
    descOffset: { left: 27.45, top: 141.72, width: 245.109 },
  },
];

export interface ProjectItem {
  id: 'muthoot' | 'clean-earth' | 'apartworld';
  title: string;
  description: string;
  tags: { label: string; left: number; top: number; width: number; height: number }[];
  tagsLeft: number;
  arrowLeftCalc: string;
  imageSrc: string;
  imageWrapperStyle: {
    left: number;
    top: number;
    width: number;
    height: number;
  };
  imageInnerStyle: {
    height: string;
    left: string;
    top: string;
    width: string;
  };
  useObjectCover?: boolean;
  cardLeft: number;
  hasCaseStudy: boolean;
}

export const PROJECT_ITEMS: ProjectItem[] = [
  {
    id: 'muthoot',
    title: 'Muthoot Finance',
    description:
      'Revamped Muthoot Finance’s digital experience by enhancing usability, optimizing branch loan workflows, and creating intuitive, user-centric enterprise solutions.',
    tagsLeft: 305.84,
    tags: [
      { label: 'Product', left: -8.83, top: 2.21, width: 63.358, height: 28.498 },
      { label: 'B2B', left: 66.27, top: 2.76, width: 44.141, height: 27.588 },
      { label: 'Web', left: 121.45, top: 2.76, width: 45.245, height: 27.588 },
    ],
    arrowLeftCalc: '-29.94',
    imageSrc: imgMuthootMockup,
    imageWrapperStyle: { left: -118, top: 0, width: 712.661, height: 646 },
    imageInnerStyle: { height: '100%', left: '-7.95%', top: '0.01%', width: '120.86%' },
    cardLeft: 167,
    hasCaseStudy: true,
  },
  {
    id: 'clean-earth',
    title: 'Clean Earth',
    description:
      'An internal mobile scanning application optimizing incoming waste transportation, truck identification, and hazardous container documentation.',
    tagsLeft: 295.84,
    tags: [
      { label: 'Product', left: -8.83, top: 2.21, width: 63.358, height: 28.498 },
      { label: 'B2B', left: 66.27, top: 2.76, width: 44.141, height: 27.588 },
      { label: 'Mobile', left: 121.16, top: 2.5, width: 55, height: 28 },
    ],
    arrowLeftCalc: '-80.94',
    imageSrc: imgCleanEarthMockup,
    imageWrapperStyle: { left: 0, top: 0, width: 508, height: 646 },
    imageInnerStyle: { height: '100%', left: '-49.22%', top: '0%', width: '190.79%' },
    cardLeft: 715,
    hasCaseStudy: true,
  },
  {
    id: 'apartworld',
    title: 'Apartworld',
    description:
      'ApartWorld is an apartment booking platform designed to help users discover, compare, and book apartments with ease.',
    tagsLeft: 305.84,
    tags: [
      { label: 'Product', left: -8.83, top: 2.21, width: 63.358, height: 28.498 },
      { label: 'B2B', left: 66.27, top: 2.76, width: 44.141, height: 27.588 },
      { label: 'WEB', left: 121.16, top: 2.5, width: 47, height: 28 },
    ],
    arrowLeftCalc: '-80.94',
    imageSrc: imgApartworldMockup,
    imageWrapperStyle: { left: -51, top: -53.47, width: 559, height: 689.064 },
    imageInnerStyle: { height: '100%', left: '0%', top: '0%', width: '100%' },
    useObjectCover: true,
    cardLeft: 1264,
    hasCaseStudy: false,
  },
];

export interface AiWorkflowItem {
  id: string;
  title: string;
  bullets: string[];
  iconSrc: string;
  iconSize: { width: number; height: number; pbBottom?: number };
  iconCrop: { height: string; left: string; top: string; width: string };
  left: number;
  top: number;
  pb: number;
}

export const AI_WORKFLOW_ITEMS: AiWorkflowItem[] = [
  {
    id: 'ux-research',
    title: 'UX Research',
    bullets: ['Analyse user feedback', 'Identify user needs', 'Explore competitor insights'],
    iconSrc: imgImage945,
    iconSize: { width: 39, height: 40, pbBottom: 1.307 },
    iconCrop: { height: '454.48%', left: '-228.88%', top: '-161.32%', width: '878.81%' },
    left: 0,
    top: 283.99,
    pb: 54.891,
  },
  {
    id: 'insight-synthesis',
    title: 'Insight Synthesis',
    bullets: [
      'Identify patterns & pain points',
      'Organise research findings',
      'Define problem statements',
    ],
    iconSrc: imgImage955,
    iconSize: { width: 58.629, height: 45.1 },
    iconCrop: { height: '1058.3%', left: '-305.22%', top: '-436.38%', width: '1221.11%' },
    left: 330.01,
    top: 284,
    pb: 56.198,
  },
  {
    id: 'ideation-design',
    title: 'Ideation & Design',
    bullets: [
      'Explore design concepts',
      'Generate alternative solutions',
      'Refine user flows',
    ],
    iconSrc: imgImage955,
    iconSize: { width: 45.381, height: 47.1 },
    iconCrop: { height: '747.45%', left: '-527.06%', top: '-284.47%', width: '1163.64%' },
    left: 660,
    top: 283.99,
    pb: 56.198,
  },
  {
    id: 'ux-writing',
    title: 'UX Writing',
    bullets: [
      'Refine interface copy',
      'Improve microcopy clarity',
      'Structure design narratives',
    ],
    iconSrc: imgImage955,
    iconSize: { width: 48.555, height: 45.791 },
    iconCrop: { height: '882.76%', left: '-807.86%', top: '-349.55%', width: '1248.78%' },
    left: 990,
    top: 283.99,
    pb: 56.198,
  },
  {
    id: 'prototyping-testing',
    title: ' Prototyping & Testing',
    bullets: [
      'Explore UI variations',
      'Validate interaction patterns',
      'Iterate based on feedback',
    ],
    iconSrc: imgImage955,
    iconSize: { width: 42, height: 45 },
    iconCrop: { height: '835.56%', left: '-1127.54%', top: '-329.65%', width: '1342.86%' },
    left: 1320,
    top: 284.01,
    pb: 56.198,
  },
];

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  imageSrc: string;
  frameStyle: { height: number; left: number; top: number; width: number };
  imgCrop?: { height: string; left: string; top: string; width: string };
  objectCover?: boolean;
}

export const ACHIEVEMENTS_ROW_1: AchievementItem[] = [
  {
    id: 'great-learning',
    title: 'Certificate of Completion',
    issuer: 'Great Learning',
    year: '2023',
    imageSrc: imgImage942,
    frameStyle: { height: 242.94, left: 0, top: -14.21, width: 314 },
    imgCrop: { height: '100%', left: '-5.74%', top: '-4.79%', width: '111.48%' },
  },
  {
    id: 'accenture',
    title: 'Certificate of achievement',
    issuer: 'Digital Skills by Accenture',
    year: '2023',
    imageSrc: imgImage941,
    frameStyle: { height: 264.53, left: -13, top: -35.8, width: 341.906 },
    imgCrop: { height: '181.98%', left: '0%', top: '-30.42%', width: '100%' },
  },
  {
    id: 'ibm',
    title: 'Professional excellence',
    issuer: 'IBM Design Thinking',
    year: '2025',
    imageSrc: imgImage940,
    frameStyle: { height: 242.94, left: 0, top: -14.21, width: 314 },
    imgCrop: { height: '101.49%', left: '0.07%', top: '6.14%', width: '100%' },
  },
  {
    id: 'figma-lottie',
    title: 'Certificate of Completion',
    issuer: 'Figma to Lottie Course',
    year: '2025',
    imageSrc: imgImage939,
    frameStyle: { height: 242.94, left: 0, top: -14.21, width: 314 },
    imgCrop: { height: '126.68%', left: '0.02%', top: '-0.18%', width: '100%' },
  },
];

export const ACHIEVEMENTS_ROW_2: AchievementItem[] = [
  {
    id: 'best-team-player',
    title: 'Best Team player',
    issuer: 'NexTurn\u00A0',
    year: '2026',
    imageSrc: imgImage938,
    frameStyle: { height: 254.095, left: 0.49, top: -25.36, width: 328.417 },
    imgCrop: { height: '94.72%', left: '-6.49%', top: '-7.83%', width: '125.81%' },
  },
  {
    id: 'figma-design-udemy',
    title: 'Certificate of Completion',
    issuer: 'Figma Design by Udemy',
    year: '2026',
    imageSrc: imgImage943,
    frameStyle: { height: 242.94, left: 0, top: -14.21, width: 314 },
    imgCrop: { height: '100%', left: '-3.02%', top: '3.43%', width: '106.15%' },
  },
  {
    id: 'figma-ui-ux-udemy',
    title: 'Certificate of Completion',
    issuer: 'Figma for UI & UX  by Udemy',
    year: '2026',
    imageSrc: imgImage944,
    frameStyle: { height: 242.94, left: 0, top: -14.21, width: 314 },
    objectCover: true,
  },
  {
    id: 'best-team',
    title: 'Best Team ',
    issuer: 'NexTurn\u00A0',
    year: '2026',
    imageSrc: imgImage937,
    frameStyle: { height: 254.095, left: 0.49, top: -25.36, width: 328.417 },
    imgCrop: { height: '100%', left: '-8.82%', top: '-13.71%', width: '134.84%' },
  },
];
