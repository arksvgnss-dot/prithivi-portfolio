import { useState } from 'react';
import {
  ACHIEVEMENTS_ROW_1,
  ACHIEVEMENTS_ROW_2,
  type AchievementItem,
} from '../data/portfolioData';
import { CloseIcon } from './Icons';

export function AchievementsSection() {
  const [selectedCert, setSelectedCert] = useState<AchievementItem | null>(null);

  const renderCard = (item: AchievementItem) => (
    <article
      key={item.id}
      className="achievement-card"
      onClick={() => setSelectedCert(item)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setSelectedCert(item);
        }
      }}
    >
      <div className="achievement-thumb-margin">
        <div className="achievement-thumb-clip">
          <div className="achievement-thumb-inner">
            <div
              className="achievement-thumb-frame"
              style={{
                height: `calc(${item.frameStyle.height} * var(--u))`,
                left: `calc(${item.frameStyle.left} * var(--u))`,
                top: `calc(${item.frameStyle.top} * var(--u))`,
                width: `calc(${item.frameStyle.width} * var(--u))`,
              }}
            >
              {item.objectCover ? (
                <img
                  alt={item.title}
                  src={item.imageSrc}
                  className="achievement-img-cover"
                />
              ) : (
                <div className="achievement-img-crop-wrap">
                  <img
                    alt={item.title}
                    src={item.imageSrc}
                    className="achievement-img-cropped"
                    style={
                      item.imgCrop
                        ? {
                            height: item.imgCrop.height,
                            left: item.imgCrop.left,
                            top: item.imgCrop.top,
                            width: item.imgCrop.width,
                          }
                        : undefined
                    }
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <h3 className="achievement-title">{item.title}</h3>

      <div className="achievement-issuer-row">
        <span className="achievement-issuer">{item.issuer}</span>
        <span className="achievement-year">{item.year}</span>
      </div>
    </article>
  );

  return (
    <section id="awards" className="achievements-section">
      <h2 className="section-heading achievements-heading">
        <span>Professional </span>
        <span className="text-accent-red-bright">Achievements</span>
      </h2>

      <div className="achievements-row achievements-row-1">
        {ACHIEVEMENTS_ROW_1.map(renderCard)}
      </div>

      <div className="achievements-row achievements-row-2">
        {ACHIEVEMENTS_ROW_2.map(renderCard)}
      </div>

      {selectedCert && (
        <div
          className="cert-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.title}
          onClick={() => setSelectedCert(null)}
        >
          <div className="cert-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="cert-modal-close"
              onClick={() => setSelectedCert(null)}
              aria-label="Close certificate preview"
            >
              <CloseIcon className="cert-modal-close-svg" />
            </button>
            <img
              alt={selectedCert.title}
              src={selectedCert.imageSrc}
              className="cert-modal-img"
            />
            <div className="cert-modal-meta">
              <p className="cert-modal-title">{selectedCert.title}</p>
              <p className="cert-modal-issuer">
                {selectedCert.issuer} · {selectedCert.year}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
