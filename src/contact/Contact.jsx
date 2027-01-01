import "./contact.css";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";
import { FaThreads } from "react-icons/fa6";
import { useLanguage } from "../context/LanguageContext";

export const Contact = () => {
  const { t } = useLanguage();

  return (
    <section id="contact" className="contact-section">
      <div className="section-inner">
        {/* === HEADER === */}
        <div className="contact-header" data-aos="fade-up">
          <h2 className="section-heading">
            {t.contact.heading} <span>{t.contact.accent}</span>
          </h2>
          <p className="contact-subtitle">{t.contact.subtitle}</p>
        </div>

        {/* === CONTACT CARDS === */}
        <div className="contact-cards">
          <a
            href="mailto:muhkinsa081924@gmail.com"
            className="contact-card"
            data-aos="fade-up"
          >
            <span className="contact-card-logo">
              <FaEnvelope />
            </span>
            <span className="contact-card-body">
              <span className="contact-card-label">{t.contact.emailLabel}</span>
              <span className="contact-card-value">
                muhkinsa081924@gmail.com
              </span>
            </span>
          </a>

          <a
            href="https://wa.me/6285298325668"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <span className="contact-card-logo">
              <FaWhatsapp />
            </span>
            <span className="contact-card-body">
              <span className="contact-card-label">
                {t.contact.whatsappLabel}
              </span>
              <span className="contact-card-value">+62 852-9832-5668</span>
            </span>
          </a>

          <div
            className="contact-card contact-card-social"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <span className="contact-card-body">
              <span className="contact-card-label">{t.contact.followLabel}</span>
              <span className="contact-social-icons">
                <a
                  href="https://github.com/kinsa24"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-logo-btn"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <FaGithub />
                </a>
                <a
                  href="https://www.linkedin.com/in/muhammad-muhajirin-chinsa-143b73344/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-logo-btn"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <FaLinkedin />
                </a>
                <a
                  href="https://www.instagram.com/kinsaaaa_/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-logo-btn"
                  aria-label="Instagram"
                  title="Instagram"
                >
                  <FaInstagram />
                </a>
                <a
                  href="https://www.threads.com/@kinsaaaa_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-logo-btn"
                  aria-label="Threads"
                  title="Threads"
                >
                  <FaThreads />
                </a>
              </span>
            </span>
          </div>
        </div>

        {/* === MAP === */}
        <div className="map-container" data-aos="fade-up">
          <iframe
            title="Makassar Location"
            src="https://www.openstreetmap.org/export/embed.html?bbox=119.350000%2C-5.250000%2C119.600000%2C-5.000000&layer=mapnik"
            width="100%"
            height="380"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </section>
  );
};
