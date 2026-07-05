import { useState } from "react";
import styles from "./Navbar.module.css";
import logo from "../../src/assets/logo.png"

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "About",    href: "#about"    },
  { label: "Why Us",   href: "#why"      },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className={styles.nav}>
<a href="#" className={styles.logo}>
  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
    <img src={logo} alt="DS Consultancy" height={40} />
    <span>DS Consultancy</span>
  </div>
</a>

      {/* Desktop links */}
      <ul className={styles.links}>
        {NAV_LINKS.map((l) => (
          <li key={l.label}>
            <a href={l.href} className={styles.link}>{l.label}</a>
          </li>
        ))}
        <li>
          <a href="#contact" className={styles.cta}>Get in Touch</a>
        </li>
      </ul>

      {/* Mobile hamburger */}
      <button
        className={styles.hamburger}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <span className={menuOpen ? styles.barOpen : styles.bar} />
        <span className={menuOpen ? styles.barOpen : styles.bar} />
        <span className={menuOpen ? styles.barOpen : styles.bar} />
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div className={styles.mobileMenu}>
          {NAV_LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className={styles.mobileLink}
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className={styles.mobileCta}
            onClick={() => setMenuOpen(false)}
          >
            Get in Touch
          </a>
        </div>
      )}
    </nav>
  );
}
