import { useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-scroll";
import "./Navbar.css";
import { useLanguage } from "../context/LanguageContext";
import { LanguageSwitcher } from "../components/LanguageSwitcher/LanguageSwitcher";
import { ThemeToggle } from "../components/ThemeToggle/ThemeToggle";

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { t } = useLanguage();

  const navLinks = [
    { to: "home", label: t.nav.home, offset: -70 },
    { to: "about", label: t.nav.about, offset: -70 },
    { to: "skills", label: t.nav.skills, offset: -70 },
    { to: "contact", label: t.nav.contact, offset: -70 },
  ];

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
      <Link
        to="home"
        smooth={true}
        duration={700}
        offset={-70}
        className="logo"
        onClick={closeMenu}
        aria-label="Chinsa — back to top"
      >
        Chinsa<span>.</span>
      </Link>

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

      <div className="header-actions">
        <LanguageSwitcher />
        <ThemeToggle />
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
