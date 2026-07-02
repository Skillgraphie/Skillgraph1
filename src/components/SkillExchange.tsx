import styles from "./SkillExchange.module.css";
import { useReveal } from "../hooks/useReveal";
import { exchangeListings } from "../data/people";

const TAGS = ["Design ↔ Dev", "Legal ↔ Marketing", "Finance ↔ Brand", "Any skill"];

export function SkillExchange() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="exchange"
      ref={ref}
      className={`${styles.section} reveal ${isVisible ? "is-visible" : ""}`}
    >
      <div className={`container ${styles.grid}`}>
        <div>
          <h2 className={styles.heading}>
            Trade skills, <span className={styles.headingHighlight}>not money.</span>
          </h2>
          <p className={styles.body}>
            Post what you offer and say what you need. SkillGraph matches you with someone
            nearby who has exactly what you're looking for — and needs exactly what you have.
          </p>
          <div className={styles.tags}>
            {TAGS.map((tag) => (
              <span key={tag} className={styles.tag}>
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className={styles.card}>
          {exchangeListings.map((listing) => (
            <div key={listing.name} className={styles.row}>
              <span className={styles.avatar}>{listing.initials}</span>
              <span className={styles.name}>{listing.name}</span>
              <div className={styles.swap}>
                <span className={styles.offering}>{listing.offering}</span>
                <span className={styles.arrow}>→</span>
                <span className={styles.wanting}>{listing.wanting}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
