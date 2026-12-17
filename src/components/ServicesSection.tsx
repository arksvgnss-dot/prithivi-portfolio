import { SERVICE_ITEMS } from '../data/portfolioData';

export function ServicesSection() {
  return (
    <section className="services-section" data-name="Group 1171278184">
      <h2 className="section-heading services-heading">
        <span>From Ideas </span>
        <span className="text-accent-red">to Interface</span>
      </h2>

      <div className="services-grid" data-name="div.services-grid">
        {SERVICE_ITEMS.map((item) => (
          <article key={item.id} className="service-card" data-name={item.title}>
            <div
              className="service-icon-box"
              style={{
                left: `calc(${item.iconOffset.left} * var(--u))`,
                top: `calc(${item.iconOffset.top} * var(--u))`,
                width: `calc(${item.iconOffset.width} * var(--u))`,
                height: `calc(${item.iconOffset.height} * var(--u))`,
              }}
            >
              <img
                alt=""
                src={item.iconSrc}
                className="service-sprite-img"
                style={{
                  height: item.iconImgStyle.height,
                  left: item.iconImgStyle.left,
                  top: item.iconImgStyle.top,
                  width: item.iconImgStyle.width,
                }}
              />
            </div>

            <div
              className="service-title-box"
              style={{
                left: `calc(${item.titleOffset.left} * var(--u))`,
                top: `calc(${item.titleOffset.top} * var(--u))`,
              }}
            >
              <h3 className="service-title">{item.title}</h3>
            </div>

            <div
              className="service-desc-box"
              style={{
                left: `calc(${item.descOffset.left} * var(--u))`,
                top: `calc(${item.descOffset.top} * var(--u))`,
              }}
            >
              <p
                className="service-desc"
                style={{
                  width: `calc(${item.descOffset.width} * var(--u))`,
                }}
              >
                {item.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
