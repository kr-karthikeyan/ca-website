import { useState } from "react";
import styles from "./Contact.module.css";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Replace this with your real form submission logic (e.g. EmailJS, Formspree, etc.)
    console.log("Form submitted:", form);
    setSubmitted(true);
  };

  return (
    <section className={styles.section} id="contact">
      {/* ── Left: CTA copy ── */}
      <div className={styles.left}>
        <div className={styles.circleDecor} aria-hidden="true" />
        <p className="section-tag" style={{ color: "rgba(232,213,168,0.8)" }}>
          Get in touch
        </p>
        <h2 className={styles.title}>
          Ready to put your <em>compliance on autopilot?</em>
        </h2>
        <p className={styles.sub}>
          Book a free 30-minute consultation. No strings attached — just
          clarity on where your business stands and how we can help.
        </p>

        <div className={styles.contactInfo}>
          <div className={styles.infoItem}>
            <span className={styles.infoIcon}>📍</span>
            <span>Chennai, Tamilnadu</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoIcon}>📞</span>
            <a href="tel:+91 9944298651">+91 9944298651</a>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoIcon}>✉️</span>
            <a href="mailto:dsconsultancy.in@gmail.com">dsconsultancy.in@gmail.com</a>
          </div>
        </div>
      </div>

      {/* ── Right: Form ── */}
      <div className={styles.right}>
        {submitted ? (
          <div className={styles.thanks}>
            <span className={styles.thanksIcon}>✓</span>
            <h3>Thank you!</h3>
            <p>We'll reach out within one business day.</p>
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.row}>
              <div className={styles.field}>
                <label htmlFor="name">Full Name *</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  // placeholder="KKR"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className={styles.field}>
                <label htmlFor="email">Email *</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  // placeholder="kkr@startup.in"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className={styles.row}>
              <div className={styles.field}>
                <label htmlFor="phone">Phone</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  // placeholder="+91 98*** ***00"
                  value={form.phone}
                  onChange={handleChange}
                />
              </div>
              {/* <div className={styles.field}>
                <label htmlFor="service">Service Interested In</label>
                <select
                  id="service"
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                >
                  <option value="">Select a service</option>
                  <option value="bookkeeping">Accurate Bookkeeping</option>
                  <option value="gst">GST Filing</option>
                  <option value="tds">TDS Filing</option>
                  <option value="incorporation">Company Incorporation</option>
                  <option value="other">Other / Not Sure</option>
                </select>
              </div> */}
            </div>

            <div className={styles.field}>
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={4}
                placeholder="Tell us briefly about your business and what you need help with..."
                value={form.message}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className={styles.submit}>
              Send Message →
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
