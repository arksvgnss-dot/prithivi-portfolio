import { useState } from 'react';
import { imgNavAvatar, imgNavAvatarCircle } from '../assets';
import { ArrowLeftIcon } from './Icons';

interface NavbarProps {
  activeSection: string;
  onNavigateSection: (sectionId: string) => void;
  onReplayIntro?: () => void;
  caseStudyTitle?: string | null;
  onBackHome?: () => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'ai-works', label: 'How AI Works' },
  { id: 'awards', label: 'Awards' },
  { id: 'gallery', label: 'MY Gallery' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({
  activeSection,
  onNavigateSection,
  onReplayIntro,
  caseStudyTitle,
  onBackHome,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    if (caseStudyTitle && onBackHome) {
      onBackHome();
      window.setTimeout(() => onNavigateSection(id), 60);
      return;
    }
    onNavigateSection(id);
  };

  return (
    <div className="nav-sticky-track">
      <header className="nav-bar-wrapper" data-name="Component 75">
        <div className="nav-bg-strip" />
        <nav className="nav-pill" aria-label="Primary Navigation">
          <button
            type="button"
            className="nav-avatar-btn"
            onClick={() => handleNavClick('home')}
            aria-label="Go to top"
          >
            <img alt="" className="nav-avatar-circle" src={imgNavAvatarCircle} />
            <div className="nav-avatar-photo-wrap">
              <img alt="Prithivi Kannah" className="nav-avatar-photo" src={imgNavAvatar} />
            </div>
          </button>

          <span className="nav-mobile-brand">Prithivi Kannah</span>

          <div className="nav-links-group">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`nav-link-item ${activeSection === item.id && !caseStudyTitle ? 'is-active' : ''}`}
                onClick={() => handleNavClick(item.id)}
              >
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            className={`nav-dots-btn ${menuOpen ? 'is-open' : ''}`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle quick menu"
            aria-expanded={menuOpen}
          >
            <span className="nav-dot-bar nav-dot-bar-1" />
            <span className="nav-dot-bar nav-dot-bar-2" />
            <span className="nav-dot-bar nav-dot-bar-3" />
          </button>
        </nav>

        {menuOpen && (
          <div className="nav-quick-drawer" role="dialog" aria-label="Quick navigation">
            {caseStudyTitle && onBackHome && (
              <button
                type="button"
                className="nav-drawer-item nav-drawer-back"
                onClick={() => {
                  setMenuOpen(false);
                  onBackHome();
                }}
              >
                <ArrowLeftIcon className="inline-arrow-svg" />
                <span>Back to Main Portfolio</span>
              </button>
            )}
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`nav-drawer-item ${activeSection === item.id ? 'is-active' : ''}`}
                onClick={() => handleNavClick(item.id)}
              >
                {item.label}
              </button>
            ))}
            {onReplayIntro && (
              <button
                type="button"
                className="nav-drawer-item nav-drawer-replay"
                onClick={() => {
                  setMenuOpen(false);
                  onReplayIntro();
                }}
              >
                Replay Loading Intro
              </button>
            )}
          </div>
        )}
      </header>
    </div>
  );
}
