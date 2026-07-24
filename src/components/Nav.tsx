import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import styles from "./Nav.module.css";
import buttons from "./Buttons.module.css";
import logo from "../assets/logo.png";

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#features" },
  { label: "Communities", href: "#features" },
  { label: "Exchange", href: "#exchange" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`${styles.nav} ${scrolled ? styles.scrolled : ""}`}>
      <div className={`container ${styles.inner}`}>
        <a href="#top" className={styles.logo}>
          <img src={logo} alt="SkillGraph" className={styles.logoImg} />
          <span className={styles.betaBadge}>BETA · Cork</span>
        </a>

        <nav className={styles.links} aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <Link to="/login" className={`${buttons.btn} ${buttons.ghost} ${buttons.small}`}>
            Log in
          </Link>
          <Link to="/login" className={`${buttons.btn} ${buttons.primary} ${buttons.small}`}>
            Get started
          </Link>
        </div>

        <button
          type="button"
          className={styles.toggle}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-panel"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div
        id="mobile-nav-panel"
        className={`container ${styles.mobilePanel} ${menuOpen ? styles.open : ""}`}
      >
        {NAV_LINKS.map((link) => (
          <a key={link.label} href={link.href} onClick={() => setMenuOpen(false)}>
            {link.label}
          </a>
        ))}
        <div className={styles.mobileActions}>
          <Link to="/login" className={`${buttons.btn} ${buttons.ghost} ${buttons.small}`}>
            Log in
          </Link>
          <Link to="/login" className={`${buttons.btn} ${buttons.primary} ${buttons.small}`}>
            Get started
          </Link>
        </div>
      </div>
    </header>
  );
}
