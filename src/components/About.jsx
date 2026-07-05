import styles from "./About.module.css";

const CREDENTIALS = [
  { big: "4+",  small: "Years of Experience"      },
  { big: "100+", small: "Compliance Filings Handled" },
  { big: "50+",    small: "Business Clients Assisted"  },
  { big: "24/7",   small: "Client Support Guidance"  },
];

const TRUST = [
  "Startup & Incorporation Support",
  "Reliable Financial Assistance",
  "Timely Filing & Documentation",
  "Personalized Client supports",
];

export default function About() {
  return (
    <section className={styles.section} id="about">
      {/* ── Left: Text ── */}
      <div className={styles.text}>
        <p className="section-tag">Who we are</p>
        <h2 className={styles.title}>
        Built on <em>trust, accuracy, and professional commitment.</em>
        </h2>
        <p className={styles.para}>
        DS Consultancy is a Chennai-based accounting and compliance consultancy supporting startups, 
        small businesses, and growing enterprises with reliable financial and statutory services.
        </p>
        <p className={styles.para}>
        We focus on simplifying bookkeeping, GST, TDS, taxation, payroll, and 
        business registrations with a practical and client-focused approach.
        </p>
        <p className={styles.para}>
        Our goal is to help businesses stay organized, compliant, and 
        financially confident — without the stress of handling complex procedures alone.
        </p>

        <ul className={styles.trustList}>
          {TRUST.map((t) => (
            <li key={t} className={styles.trustItem}>
              <span className={styles.check}>✓</span>
              {t}
            </li>
          ))}
        </ul>
      </div>

      {/* ── Right: Credential grid ── */}
      <div className={styles.credGrid}>
        {CREDENTIALS.map((c) => (
          <div key={c.small} className={styles.credBox}>
            <span className={styles.credBig}>{c.big}</span>
            <span className={styles.credSmall}>{c.small}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
