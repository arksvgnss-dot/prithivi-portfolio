import {
  imgContactMail,
  imgContactInsta,
  imgContactLinkedin,
  imgContactWhatsapp,
  imgContactLocation,
  imgContactShowcase,
} from '../assets';
import { ArrowRightIcon, SparkleIcon } from './Icons';

export function ContactSection() {
  return (
    <section id="contact" className="contact-section" data-name="div.contact-section">
      <div className="contact-grid" data-name="div.contact-grid">
        <div className="contact-left" data-name="div.contact-left">
          <h2 className="contact-heading">
            <span>LET&apos;S BUILD TOGETHER with your friendly chaos creator  </span>
            <SparkleIcon className="contact-sparkle-svg text-accent-red-bright" />
          </h2>

          <div className="contact-subtitle-wrap">
            <p className="contact-subtitle">Have an idea? Let&apos;s bring it to life!</p>
          </div>

          <a
            href="mailto:prithiviwork99@gmail.com"
            target="_blank"
            rel="noreferrer"
            className="shimmer-btn contact-cta-btn"
          >
            <span className="shimmer-btn-glow" />
            <span className="shimmer-btn-fill contact-btn-fill" />
            <span className="shimmer-btn-content contact-btn-content">
              <span>GET IN TOUCH</span>
              <ArrowRightIcon className="contact-btn-arrow-svg" />
            </span>
          </a>
        </div>

        <div className="contact-list" data-name="div.contact-list">
          <a href="mailto:prithiviwork99@gmail.com" className="contact-item">
            <span className="contact-icon-box">
              <img alt="" src={imgContactMail} className="contact-icon-img" />
            </span>
            <span className="contact-item-text">prithiviwork99@gmail.com</span>
          </a>

          <a
            href="https://www.instagram.com/_prithvikkk_?obrf=MXY5dTBzZWYzc3I5Mg%3D%3D&utm_source=qr"
            target="_blank"
            rel="noreferrer"
            className="contact-item"
          >
            <span className="contact-icon-box">
              <img alt="" src={imgContactInsta} className="contact-icon-img" />
            </span>
            <span className="contact-item-text">@_prithvikkk_</span>
          </a>

          <a
            href="https://www.linkedin.com/in/prithivi-k-390803262/"
            target="_blank"
            rel="noreferrer"
            className="contact-item"
          >
            <span className="contact-icon-box">
              <img alt="" src={imgContactLinkedin} className="contact-icon-img" />
            </span>
            <span className="contact-item-text">linkedin.com/in/prithivikannah</span>
          </a>

          <div className="contact-item">
            <span className="contact-icon-box">
              <img alt="" src={imgContactWhatsapp} className="contact-icon-img" />
            </span>
            <span className="contact-item-text">WhatsApp / Contact on Request</span>
          </div>

          <div className="contact-item">
            <span className="contact-icon-box">
              <img alt="" src={imgContactLocation} className="contact-icon-img" />
            </span>
            <span className="contact-item-text">Tamil Nadu, India</span>
          </div>
        </div>

        <div className="contact-mockup-preview" data-name="div.mockup-preview">
          <div className="contact-mockup-inner">
            <img
              alt="Showcase Project Mockup"
              src={imgContactShowcase}
              className="contact-mockup-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
