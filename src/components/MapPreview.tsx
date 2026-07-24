import styles from "./MapPreview.module.css";
import { RankBadge } from "./RankBadge";
import { VerifiedBadge } from "./VerifiedBadge";

const SCATTER_PINS = [
  { top: "12%", left: "20%", color: "#f472b6" },
  { top: "18%", left: "78%", color: "#38bdf8" },
  { top: "60%", left: "15%", color: "#38bdf8" },
  { top: "70%", left: "62%", color: "#a78bfa" },
  { top: "78%", left: "35%", color: "#fb923c" },
  { top: "35%", left: "88%", color: "#a78bfa" },
  { top: "48%", left: "5%", color: "#00e5a0" },
  { top: "82%", left: "92%", color: "#f472b6" },
];

export function MapPreview() {
  return (
    <div className={styles.wrap}>
      <div className={styles.statCard}>
        <span className={styles.statTitle}>THIS WEEK IN CORK</span>
        <div className={styles.statRow}>
          <div>
            <div className={styles.statValue}>184</div>
            <div className={styles.statLabel}>open trades</div>
          </div>
          <div>
            <div className={`${styles.statValue} ${styles.statValueGreen}`}>14</div>
            <div className={styles.statLabel}>meetups</div>
          </div>
        </div>
      </div>

      <div className={styles.card} role="img" aria-label="Map preview showing nearby verified people">
        <div className={styles.gridLines} />

        {SCATTER_PINS.map((pin, i) => (
          <span
            key={i}
            className={styles.pin}
            style={{ top: pin.top, left: pin.left, background: pin.color, boxShadow: `0 0 6px ${pin.color}` }}
          />
        ))}

        <span className={styles.ring} />
        <span className={`${styles.ring} ${styles.ringDelayed}`} />
        <span className={styles.you} />

        <div className={styles.pinLabel}>
          <span className={styles.pinLabelAvatar}>AO</span>
          Aoife O'Brien
          <span className={styles.pinLabelDistance}>0.3km</span>
        </div>

        <div className={styles.profileCard}>
          <div className={styles.profileTop}>
            <span className={styles.profileAvatar}>AO</span>
            <div className={styles.profileIdentity}>
              <div className={styles.profileNameRow}>
                <span className={styles.profileName}>Aoife O'Brien</span>
                <VerifiedBadge />
              </div>
              <span className={styles.profileMeta}>Brand designer · 0.3 km</span>
            </div>
            <RankBadge rank="gold" />
          </div>
          <div className={styles.profileTags}>
            <span className={styles.offeringTag}>Brand design</span>
            <span className={styles.arrow}>→</span>
            <span className={styles.wantingTag}>Backend dev</span>
          </div>
          <div className={styles.matchLine}>⚡ 92% match for your skills</div>
        </div>

        <div className={styles.quoteCard}>
          <p className={styles.quoteText}>
            Met a co-founder, a designer, and a lawyer — all within a 1 km walk.
          </p>
          <span className={styles.quoteAuthor}>— Cillian D. founder · YC W24</span>
        </div>
      </div>
    </div>
  );
}
