import "./Footer.css";
import { useLanguage } from "../context/LanguageContext";

export const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="site-footer">
      <p>{t.footer}</p>
    </footer>
  );
};
