import styles from "./Footer.module.css";

const LINKS = [
  { label: "Services",      href: "#services" },
  { label: "About",         href: "#about"    },
  { label: "Why Us",        href: "#why"      },
  { label: "Contact",       href: "#contact"  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span className={styles.logo}>
      DS Consultancy — Financial & Tax Consultants
      </span>

      <nav className={styles.links} aria-label="Footer navigation">
        {LINKS.map((l) => (
          <a key={l.label} href={l.href} className={styles.link}>
            {l.label}
          </a>
        ))}
      </nav>

      <p className={styles.copy}>
        © {new Date().getFullYear()} <b>DS Consultancy</b> All rights reserved.
      </p>
    </footer>
  );
}
