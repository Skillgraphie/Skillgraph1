import styles from "./FinalCTA.module.css";
import buttons from "./Buttons.module.css";
import { useReveal } from "../hooks/useReveal";
import { LinkedInIcon } from "./LinkedInIcon";

export function FinalCTA() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section ref={ref} className={`${styles.section} reveal ${isVisible ? "is-visible" : ""}`}>
      <div className="container">
        <h2 className={styles.heading}>
          Ready to find <span className={styles.highlight}>your people?</span>
        </h2>
        <p className={styles.sub}>
          Join thousands of professionals, builders, and entrepreneurs already on the map.
        </p>
        <div className={styles.ctaRow}>
          <a href="/auth/linkedin" className={`${buttons.btn} ${buttons.primary}`}>
            <LinkedInIcon />
            Join with LinkedIn →
          </a>
          <a href="#map-preview" className={`${buttons.btn} ${buttons.ghost}`}>
            Explore the map
          </a>
        </div>
      </div>
    </section>
  );
}
