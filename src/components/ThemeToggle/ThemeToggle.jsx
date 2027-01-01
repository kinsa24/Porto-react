import { FaMoon, FaSun } from "react-icons/fa";
import { useTheme } from "../../context/ThemeContext";
import { useLanguage } from "../../context/LanguageContext";
import "./ThemeToggle.css";

export const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme();
  const { t } = useLanguage();

  const label = isDark ? t.theme.toLight : t.theme.toDark;

  return (
    <button
      type="button"
      className="theme-toggle-btn"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
    >
      {isDark ? <FaSun /> : <FaMoon />}
    </button>
  );
};
