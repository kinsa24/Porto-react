import { useEffect, useState } from "react";
import { FaBars, FaTimes, FaMoon, FaSun } from "react-icons/fa";
import { Link } from "react-scroll";
import "./Navbar.css";
import Logo from "../assets/Otak.png";
import { useTheme } from "../context/ThemeContext";

const navLinks = [
  { to: "home", label: "Home", offset: -50 },
  { to: "about", label: "About", offset: -20 },
  { to: "skills", label: "Skills", offset: -30 },
  { to: "contact", label: "Contact", offset: 0 },
];

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  const closeMenu = () => setMenuOpen(false);

  // Lock scroll + close menu dengan tombol Escape saat menu mobile terbuka
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <header>
      <img src={Logo} alt="logo" className="logo" />
      <nav className={`navbar ${menuOpen ? "responsive_nav" : ""}`}>
        {navLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className="nav-group"
            activeClass="active"
            spy={true}
            smooth={true}
            offset={link.offset}
            duration={800}
            onClick={closeMenu}
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <div className="header-right">
        <button
          className="theme-toggle-nav-btn"
          onClick={toggleTheme}
          title={`Switch to ${isDark ? "light" : "dark"} mode`}
          aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
        >
          <span className="theme-toggle-nav-icon">
            {isDark ? <FaMoon /> : <FaSun />}
          </span>
        </button>
        <button
          onClick={() => setMenuOpen((open) => !open)}
          className="nav-btn"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>
    </header>
  );
};
