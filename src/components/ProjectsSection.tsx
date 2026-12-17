import { imgArrowDiagonal } from '../assets';
import { PROJECT_ITEMS, type ProjectItem } from '../data/portfolioData';

interface ProjectsSectionProps {
  onSelectProject: (projectId: ProjectItem['id']) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  return (
    <section id="projects" className="projects-section">
      <h2 className="section-heading projects-heading">
        <span>MY Latest </span>
        <span className="text-accent-red">Shipped</span>
        <span> </span>
        <span className="text-accent-red">Projects</span>
      </h2>

      <div className="projects-grid">
        {PROJECT_ITEMS.map((project) => (
          <div
            key={project.id}
            role={project.hasCaseStudy ? 'button' : undefined}
            tabIndex={project.hasCaseStudy ? 0 : undefined}
            className={`project-card project-card-${project.id} ${
              project.hasCaseStudy ? 'cursor-pointer' : 'cursor-default'
            }`}
            onClick={() => {
              if (project.hasCaseStudy) {
                onSelectProject(project.id);
              }
            }}
            onKeyDown={(e) => {
              if (project.hasCaseStudy && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault();
                onSelectProject(project.id);
              }
            }}
          >
            <div
              className="project-card-img-wrap"
              style={{
                left: `calc(${project.imageWrapperStyle.left} * var(--u))`,
                top: `calc(${project.imageWrapperStyle.top} * var(--u))`,
                width: `calc(${project.imageWrapperStyle.width} * var(--u))`,
                height: `calc(${project.imageWrapperStyle.height} * var(--u))`,
              }}
            >
              <img
                alt={project.title}
                src={project.imageSrc}
                className={
                  project.useObjectCover
                    ? 'project-card-img-cover'
                    : 'project-card-img-cropped'
                }
                style={
                  project.useObjectCover
                    ? undefined
                    : {
                        height: project.imageInnerStyle.height,
                        left: project.imageInnerStyle.left,
                        top: project.imageInnerStyle.top,
                        width: project.imageInnerStyle.width,
                      }
                }
              />
            </div>

            <div className="project-card-overlay" />

            <div
              className="project-card-tags"
              style={{ left: `calc(${project.tagsLeft} * var(--u))` }}
            >
              {project.tags.map((tag) => (
                <span
                  key={tag.label}
                  className="project-tag"
                  style={{
                    left: `calc(${tag.left} * var(--u))`,
                    top: `calc(${tag.top} * var(--u))`,
                    width: `calc(${tag.width} * var(--u))`,
                    height: `calc(${tag.height} * var(--u))`,
                  }}
                >
                  <span className="project-tag-label">{tag.label}</span>
                </span>
              ))}
            </div>

            <div className="project-card-footer">
              <div className="project-card-title-row">
                <h3 className="project-card-title">{project.title}</h3>
                <span
                  className="project-card-arrow-inline"
                  style={{
                    left: `calc(50% + ${project.arrowLeftCalc} * var(--u))`,
                  }}
                >
                  <img alt="" src={imgArrowDiagonal} className="project-card-arrow-img" />
                </span>
              </div>

              <p className="project-card-hover-desc">{project.description}</p>
              <span className="project-card-hover-pill" aria-hidden="true">
                <img alt="" src={imgArrowDiagonal} className="project-card-arrow-img" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
