import { FaFileAlt, FaAward } from "react-icons/fa";
import "./social.css";
import { useLanguage } from "../context/LanguageContext";

export const Social = () => {
  const { t } = useLanguage();

  return (
    <div className="hero-links">
      <a
        href="#"
        className="hero-link-icon"
        title={t.hero.cvTitle}
        aria-label={t.hero.cvAria}
      >
        <FaFileAlt />
      </a>
      <a
        href="#"
        className="hero-link-icon"
        title={t.hero.certTitle}
        aria-label={t.hero.certAria}
      >
        <FaAward />
      </a>
    </div>
  );
};
