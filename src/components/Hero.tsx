import styles from "./Hero.module.css";
import buttons from "./Buttons.module.css";
import { MapPreview } from "./MapPreview";
import { LinkedInIcon } from "./LinkedInIcon";

export function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <div className={styles.gridBg} />

      <div className={`container ${styles.grid}`}>
        <div>
          <span className={styles.badge}>
            <span className={styles.liveDot} />
            Live · 2,847 people near you
          </span>

          <h1 className={styles.heading}>
            The world's <span className={styles.highlight}>skill map</span>, live around you.
          </h1>

          <p className={styles.subtext}>
            Find verified professionals, trade services for skills, and build your network —
            all based on where you are right now.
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

          <div className={styles.trustRow}>
            <span>✓ LinkedIn verified</span>
            <span className={styles.trustSep}>·</span>
            <span>📍 Real-time GPS</span>
            <span className={styles.trustSep}>·</span>
            <span>🏅 Skill ranks</span>
          </div>
        </div>

        <div id="map-preview">
          <MapPreview />
        </div>
      </div>
    </section>
  );
}
