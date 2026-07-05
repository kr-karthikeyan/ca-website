import styles from "./WhyUs.module.css";

const REASONS = [
  {
    icon: "⚡",
    title: "Deadline-First Mindset",
    desc: "We track every regulatory calendar — GST, TDS, ROC, income tax — so you never face late fees or notices.",
  },
  {
    icon: "🔍",
    title: "Transparent Pricing",
    desc: "Flat, predictable fees with no hidden charges. Know exactly what you're paying before we begin.",
  },
  {
    icon: "🤝",
    title: "Dedicated Relationship Manager",
    desc: "Your single point of contact for all queries — a CA who knows your business, not a rotating support queue.",
  },
  {
    icon: "☁️",
    title: "Cloud-Enabled Workflow",
    desc: "Securely share documents and track filings online — no physical visits needed unless you want one.",
  },
  {
    icon: "📈",
    title: "Growth-Oriented Advice",
    desc: "Beyond compliance, we offer proactive tax planning and structuring advice to help you save and scale.",
  },
  {
    icon: "🛡️",
    title: "Confidentiality Guaranteed",
    desc: "Your financial data is handled with strict professional secrecy — in line with ICAI's code of ethics.",
  },
];

export default function WhyUs() {
  return (
    <section className={styles.section} id="why">
      <div className={styles.header}>
        <p className="section-tag">Why choose us</p>
        <h2 className={styles.title}>
        Helping businesses stay <em>compliant, organized, </em> and <em> financially confident</em><br />
        — every step of the way.
        </h2>
      </div>

      <div className={styles.grid}>
        {REASONS.map((r) => (
          <div key={r.title} className={styles.card}>
            <span className={styles.icon}>{r.icon}</span>
            <h3 className={styles.cardTitle}>{r.title}</h3>
            <p className={styles.cardDesc}>{r.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
