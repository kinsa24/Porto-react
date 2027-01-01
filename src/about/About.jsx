import "./about.css";
import photo from "../assets/kinsa.jpg";
import { useLanguage } from "../context/LanguageContext";

export const About = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="about-section">
      <div className="section-inner about-inner">
        <div className="about-image-container" data-aos="fade-right">
          <div className="about-photo-frame">
            <img
              src={photo}
              alt="M. Muhajirin Chinsa"
              className="about-photo"
              loading="lazy"
            />
          </div>
        </div>

        <div className="about-text" data-aos="fade-left">
          <h2 className="section-heading">
            {t.about.heading} <span className="accent">{t.about.accent}</span>
          </h2>
          {t.about.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
};
