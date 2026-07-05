import { useState } from "react";
import styles from "./Services.module.css";

const SERVICES = [
  {
    num: "01",
    icon: "📒",
    title: "Accurate Bookkeeping",
    desc: "Clean and organized financial records that help you track your business performance with clarity and confidence.",
    points: [
 "Sales & purchase entries",
 "Bank reconciliation",
 "Ledger maintenance",
 "Profit & loss preparation",
 "Balance sheet preparation",
 "Monthly financial reports",
 "⁠cloud- based records",
    ],
  },
  {
    num: "02",
    icon: "🧾",
    title: "GST Registration & Filing",
    desc: "Complete GST compliance support — from registration to return filing and reconciliation.",
    points: [
      "GST registration",
      "GSTR-1 & GSTR-3B filing ( monthly & quarterly)",
      "ITC reconciliation",
      "Annual return filing ",
      "GST notice support",
      "GST audit assistance",
    ],
  },
  {
    num: "03",
    icon: "📊",
    title: "TDS & Payroll Compliance",
    desc: "End-to-end TDS handling and employee compliance management.",
    points: [
      "TDS computations",

      "Quarterly TDS returns",
      
      "Challan payments",
      
      "Form 16 & 16A issuance",
      
      "Salary working",

      "Payroll support",
    ],
  },
  {
    num: "04",
    icon: "🏢",
    title: "Company Incorporation",
    desc: "Hassle-free business registration and startup compliance services.",
    points: [
      "Pvt Ltd incorporation",

      "LLP registration",
      
      "OPC registration",
      
      "PAN & TAN application",
      
      "GST registration setup",
      
      "MOA & AOA drafting",
    ],
  },
  {
    num: "05",
    icon: "📊",
    title: "ROC & Business Compliance",
    desc: "Helping businesses stay legally compliant with ROC and MCA requirements.",
    points: [
      "Annual ROC filing",

      "DIR & KYC filing",
      
      "Board resolutions",
      
      "Compliance documentation",
      
      "MCA updates",
      
      "Statutory compliance support",
    ],
  },
  {
    num: "06",
    icon: "🏢",
    title: "Business Advisory Services",
    desc: "Practical financial guidance to support business growth and operational efficiency.",
    points: [
      "Financial planning",

      "Compliance consultation",
      
      "Startup guidance",
      
      "Process improvement",
      
      "Business documentation",
      
      "Professional support",
    ],
  },
  {
    num: "07",
    icon: "🧾",
    title: "Business Advisory Services",
    desc: "Practical financial guidance to support business growth and operational efficiency.",
    points: [
      "Financial planning",

      "Compliance consultation",
      
      "Startup guidance",
      
      "Process improvement",
      
      "Business documentation",
      
      "Professional support",
    ],
  },
  {
    num: "08",
    icon: "🏢",
    title: "Payroll & Employee Services",
    desc: "Reliable payroll processing and employee statutory support.",
    points: [
      "Salary processing",

      "Payslip generation",
      
      "Employee records maintenance",
      
      "PF & ESI support",
      
      "Attendance reconciliation",
      
      "Payroll reporting",
    ],
  },
];

export default function Services() {
  const [hovered, setHovered] = useState(null);

  return (
    <section className={styles.section} id="services">
      <div className={styles.header}>
        <div>
          <p className="section-tag">What we do</p>
          <h2 className={styles.title}>
            Our <em>Core</em> Services
          </h2>
        </div>
        <p className={styles.subtitle}>
          Eight pillars that keep your business financially sound and legally
          compliant.
        </p>
      </div>

      <div className={styles.grid}>
        {SERVICES.map((svc, i) => (
          <div
            key={svc.num}
            className={`${styles.card} ${hovered === i ? styles.cardHovered : ""}`}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
          >
            <span className={styles.num}>{svc.num}</span>
            <div className={styles.iconWrap}>{svc.icon}</div>
            <h3 className={styles.cardTitle}>{svc.title}</h3>
            <p className={styles.cardDesc}>{svc.desc}</p>
            <ul className={styles.list}>
              {svc.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
