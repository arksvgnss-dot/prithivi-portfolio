import {
  imgHeroBg,
  imgHeroPortrait,
  imgWavingHand,
  imgIdBadge,
  imgFireIcon,
  imgVariant36,
  imgContactLocation,
} from '../assets';
import { ArrowRightIcon, SparkleIcon } from './Icons';

interface HeroSectionProps {
  onGetInTouch: () => void;
}

const CV_URL =
  'https://drive.google.com/file/d/16mTazI9-xXntWsq483ceTYyr5mEvJfQe/view?usp=drivesdk';

export function HeroSection({ onGetInTouch }: HeroSectionProps) {
  return (
    <section id="home" className="hero-section" data-name="Component 77">
      <div className="hero-bg-wrap">
        <img alt="" className="hero-bg-img" src={imgHeroBg} />
      </div>

      <div className="hero-portrait-wrap">
        <img alt="Prithivi Kannah" className="hero-portrait-img" src={imgHeroPortrait} />
        <div className="hero-mobile-fade" aria-hidden="true" />
      </div>

      {/* Rotating circular badge top-right */}
      <div className="rotating-badge-outer" aria-hidden="true">
        <div className="rotating-badge-inner">
          <svg
            viewBox="0 0 180 180"
            className="rotating-badge-svg"
            aria-hidden="true"
          >
            <defs>
              <path
                id="heroCircleTextPath"
                d="M 90, 90 m -66, 0 a 66,66 0 1,1 132,0 a 66,66 0 1,1 -132,0"
              />
            </defs>
            <text
              fill="#ffffff"
              fontSize="11.5"
              fontFamily="Outfit, sans-serif"
              fontWeight="600"
              letterSpacing="2.4"
            >
              <textPath href="#heroCircleTextPath" startOffset="0%">
                •SOFTWARE • AI&amp;VISION • UI/UXDESIGN • IEDC LEAD •
              </textPath>
            </text>
          </svg>
        </div>
      </div>

      {/* Left Hero Copy & CTAs */}
      <div className="hero-left-group">
        <div className="hero-greeting-row">
          <p className="hero-hello">Hello, I&apos;m</p>
          <div className="hero-waving-hand-wrap">
            <div className="hero-waving-hand-flip">
              <img alt="Waving hand" className="hero-waving-hand-img" src={imgWavingHand} />
            </div>
          </div>
        </div>

        <div className="hero-name-block">
          <h1 className="hero-name-prithivi">Prithivi</h1>
          <div className="hero-name-kannah" aria-hidden="true">
            Kannah
          </div>
        </div>

        <div className="hero-roles">
          <p>UI/UX Designer • Product Designer </p>
          <p>• Crafting User digital Experience • AI Prompt Engineer</p>
        </div>

        <p className="hero-bio">
          UI/UX Designer with 4+ years of experience creating user-centered web and mobile
          experiences for B2B, B2C, and enterprise products. Skilled in UX research,
          prototyping, high-fidelity UI design, and design systems, with expertise in
          AI-assisted design and cross-functional collaboration.
        </p>

        <div className="hero-actions-row">
          <button
            type="button"
            className="shimmer-btn hero-cta-touch"
            onClick={onGetInTouch}
          >
            <span className="shimmer-btn-glow" />
            <span className="shimmer-btn-fill" />
            <span className="shimmer-btn-content">
              <span>GET IN TOUCH</span>
              <ArrowRightIcon className="hero-btn-arrow-svg" />
            </span>
          </button>

          <a
            className="shimmer-btn hero-cta-cv"
            href={CV_URL}
            target="_blank"
            rel="noreferrer"
          >
            <span className="shimmer-btn-glow" />
            <span className="shimmer-btn-fill" />
            <span className="shimmer-btn-content">
              <span>DOWNLOAD CV</span>
              <img alt="" src={imgVariant36} className="hero-cv-svg-icon" />
            </span>
          </a>

          <div className="hero-location-badge">
            <img alt="" src={imgContactLocation} className="hero-location-svg-icon" />
            <span className="hero-location-text">Chennai, INDIA</span>
          </div>
        </div>
      </div>

      {/* Right Hero ID Badge, Quote Card, and Stats */}
      <div className="hero-right-group">
        <div className="hero-id-badge-wrap">
          <div className="hero-id-badge-clip">
            <img alt="Prithivi Kannah ID Card" className="hero-id-badge-img" src={imgIdBadge} />
          </div>
        </div>

        <div className="hero-quote-card">
          <span className="hero-quote-star">
            <SparkleIcon className="hero-quote-star-svg" />
          </span>
          <p className="hero-quote-text">
            I design distinctive visual identities that turn brands and startups into memorable
            experiences.
          </p>
        </div>

        <div className="hero-stats-container">
          <div className="hero-stat-box hero-stat-box-1">
            <div className="hero-stat-number-wrap">
              <p className="hero-stat-number">
                <span>4+</span>
                <span>YRs</span>
              </p>
            </div>
            <div className="hero-stat-label-1">
              <p className="hero-stat-company">
                <span>NexTurn, </span>
                <span className="capitalize">India</span>
              </p>
              <a
                href="https://www.nexturn.com"
                target="_blank"
                rel="noreferrer"
                className="hero-stat-url"
              >
                www.nexturn.com
              </a>
            </div>
          </div>

          <div className="hero-stat-box hero-stat-box-2">
            <p className="hero-stat-number hero-stat-number-10">10+</p>
            <div className="hero-stat-fire-wrap">
              <img alt="" className="hero-stat-fire-img" src={imgFireIcon} />
            </div>
            <p className="hero-stat-label-2">
              <span>Projects</span>
              <span className="lowercase"> Shipped to real world.</span>
            </p>
          </div>

          <div className="hero-stat-box hero-stat-box-3">
            <p className="hero-stat-number hero-stat-number-aptech">APTECH</p>
            <p className="hero-stat-label-3">Certified UI/UX Designer</p>
          </div>
        </div>
      </div>
    </section>
  );
}
