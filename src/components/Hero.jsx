import styles from "./Hero.module.css";

const STATS = [
  { num: "100+", label: "Clients Served"          },
  { num: "4+",  label: "Years of Experience"        },
  { num: "100%", label: "Filing Accuracy"          },
  { num: "₹0",   label: "Penalties on Our Watch"   },
];

export default function Hero() {
  return (
    <section className={styles.hero}>
      {/* ── Left panel ── */}
      <div className={styles.left}>
        <p className={styles.tag}>Financial & Tax Consultants – Chennai </p>

        <h1 className={styles.headline}>
          Accounts &amp; Compliance,{" "}
          <em>Handled with Precision.</em>
        </h1>

        <p className={styles.sub}>
          We simplify your financial and compliance responsibilities — from bookkeeping, GST,
          TDS, ITR filing, payroll and company incorporations — so you can focus on building and growing your
          business.
        </p>

        <div className={styles.actions}>
          <a href="#services" className="btn-primary">Our Services</a>
          <a href="#contact" className="btn-outline-link">
            Free Consultation →
          </a>
        </div>
      </div>

      {/* ── Right panel ── */}
      <div className={styles.right}>
        <div className={styles.pattern} aria-hidden="true" />

        <div className={styles.statsGrid}>
          {STATS.map((s) => (
            <div key={s.label} className={styles.stat}>
              <span className={styles.statNum}>{s.num}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>

        <blockquote className={styles.quote}>
          "Compliance is not a burden — it's a foundation for sustainable
          growth."
        </blockquote>
      </div>
    </section>
  );
}
