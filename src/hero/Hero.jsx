import "./hero.css";
import { Social } from "./Social";
import { useLanguage } from "../context/LanguageContext";

export const Hero = () => {
  const { t } = useLanguage();

  const handleGetInTouch = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-wrapper" data-aos="fade-up">
        <span className="hero-badge">{t.hero.badge}</span>

        <h1 className="hero-title">
          {t.hero.titleLine1}
          <span className="hero-name">{t.hero.titleName}</span>
        </h1>

        <p className="hero-description">{t.hero.description}</p>

        <div className="hero-cta">
          <button className="btn-contact" onClick={handleGetInTouch}>
            {t.hero.contactBtn}
          </button>
        </div>

        <Social />
      </div>
    </section>
  );
};
