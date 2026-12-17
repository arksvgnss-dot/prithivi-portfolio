import { AI_WORKFLOW_ITEMS } from '../data/portfolioData';

export function AiWorkflowSection() {
  return (
    <section
      id="ai-works"
      className="ai-section"
      data-name="Group 1171278152 - Animated"
    >
      <h2 className="section-heading ai-heading">
        <span>Prithivi Intelligence x </span>
        <span className="text-accent-red-bright">artificial intelligence</span>
      </h2>

      <p className="ai-description">
        <span className="capitalize">AI</span>
        <span> integration accelerates </span>
        <span className="ai-description-highlight">UX research</span>
        <span>
          , synthesise insights, identify user behaviour patterns, and explore design
          possibilities. From defining problem statements and refining information architecture to
          developing concepts and interaction patterns, AI streamlines my workflow and supports
          informed decision-making. This allows me to focus on human-centered design, usability,
          accessibility, and iterative problem-solving, ensuring every design decision aligns with
          user needs, research insights, and business objectives.
        </span>
      </p>

      <div className="ai-cards-row">
        {AI_WORKFLOW_ITEMS.map((card) => (
          <article
            key={card.id}
            className="ai-card"
            style={{
              left: `calc(${card.left} * var(--u))`,
              top: `calc(${card.top} * var(--u))`,
              paddingBottom: `calc(${card.pb} * var(--u))`,
            }}
          >
            <div
              className="ai-icon-wrap"
              style={{
                paddingBottom: card.iconSize.pbBottom
                  ? `calc(${card.iconSize.pbBottom} * var(--u))`
                  : undefined,
              }}
            >
              <div
                className="ai-icon-box"
                style={{
                  width: `calc(${card.iconSize.width} * var(--u))`,
                  height: `calc(${card.iconSize.height} * var(--u))`,
                }}
              >
                <img
                  alt=""
                  src={card.iconSrc}
                  className="service-sprite-img"
                  style={{
                    height: card.iconCrop.height,
                    left: card.iconCrop.left,
                    top: card.iconCrop.top,
                    width: card.iconCrop.width,
                  }}
                />
              </div>
            </div>

            <h3 className="ai-card-title">{card.title}</h3>

            <ul className="ai-card-list">
              {card.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
