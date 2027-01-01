import { useEffect, useRef, useState } from "react";
import { FaGlobe, FaCheck } from "react-icons/fa";
import { useLanguage, languageNames } from "../../context/LanguageContext";
import "./LanguageSwitcher.css";

export const LanguageSwitcher = () => {
  const { lang, setLang, t, languages } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const selectLanguage = (code) => {
    setLang(code);
    setOpen(false);
  };

  return (
    <div className="lang-switcher" ref={ref}>
      <button
        type="button"
        className="lang-trigger"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={t.langLabel}
        aria-haspopup="menu"
        aria-expanded={open}
        title={t.langLabel}
      >
        <FaGlobe className="lang-globe" />
        <span className="lang-code">{lang.toUpperCase()}</span>
      </button>

      {open && (
        <div className="lang-dropdown" role="menu" aria-label={t.langLabel}>
          {languages.map((code) => (
            <button
              key={code}
              type="button"
              role="menuitemradio"
              aria-checked={lang === code}
              className={`lang-option ${lang === code ? "active" : ""}`}
              onClick={() => selectLanguage(code)}
            >
              <span>{languageNames[code]}</span>
              {lang === code && <FaCheck className="lang-check" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
