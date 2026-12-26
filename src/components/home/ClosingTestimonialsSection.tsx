import styles from "./ClosingTestimonialsSection.module.css";

export default function ClosingTestimonialsSection() {
  return (
    <section className={styles.section} id="testimonials">
      {/* Background dotted matrix */}
      <div className={styles.dottedBg} aria-hidden="true" />
      <div className={styles.centerFlare} aria-hidden="true" />

      {/* Section Pill Header */}
      <div className={styles.headerPill}>
        <div className={`${styles.laserLine} ${styles.laserLineLeft}`} />
        <span className={styles.pillText}>Highlights</span>
        <div className={`${styles.laserLine} ${styles.laserLineRight}`} />
      </div>

      {/* ─── Massive Splitting & Closing Title ─── */}
      <div className={styles.splitTitleRow}>
        {/* Left half: TESTIM */}
        <span
          className={`${styles.halfWord} ${styles.halfWordLeft}`}
        >
          TESTIM
        </span>

        {/* Central Optical Energy Flare */}
        <div
          className={styles.centerAperture}
          aria-hidden="true"
        />

        {/* Right half: ONIALS */}
        <span
          className={`${styles.halfWord} ${styles.halfWordRight}`}
        >
          ONIALS
        </span>
      </div>

      <p className={styles.motionTagline}>
        Our work is best experienced in  Engineered for autonomous velocity.
      </p>

      {/* ─── Revealed Testimonial Card ─── */}
      <div
        className={styles.testimonialContainer}
      >
        <div className={styles.testimonialCard}>
          <div className={styles.cardNeonLine} aria-hidden="true" />

          {/* 5 Stars */}
          <div className={styles.starRow}>
            {"★★★★★".split("").map((s, i) => (
              <span key={i}>{s}</span>
            ))}
          </div>

          {/* Quote */}
          <blockquote className={styles.quoteText}>
            &ldquo;Ayan AI Studio transformed our chaotic multi-tool stack into an effortless automated machine. What used to take our operations team 15+ manual hours a week now happens autonomously in seconds.&rdquo;
          </blockquote>

          {/* Client Author */}
          <div className={styles.authorDetails}>
            <div className={styles.avatarRing}>
              <div className={styles.avatarInner}>MV</div>
            </div>
            <div className={styles.authorMeta}>
              <p className={styles.authorName}>Marcus Vance</p>
              <p className={styles.authorRole}>Head of Operations &middot; Apex Global Partners</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
