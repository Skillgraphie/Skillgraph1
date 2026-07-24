import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import styles from "./Hero.module.css";
import buttons from "./Buttons.module.css";
import { MapPreview } from "./MapPreview";
import { LinkedInIcon } from "./LinkedInIcon";

export function Hero() {
  const [email, setEmail] = useState("");

  const handleEmailSubmit = (e: FormEvent) => {
    if (!email.trim()) e.preventDefault();
  };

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
            Find your people, <span className={styles.highlight}>live</span> around you.
          </h1>

          <p className={styles.subtext}>
            SkillGraph is a live, GPS-based skill network. Verified profiles only — we use
            LinkedIn to keep the map real.
          </p>

          <a href="/auth/linkedin" className={`${buttons.btn} ${buttons.primary} ${styles.linkedinBtn}`}>
            <LinkedInIcon />
            Continue with LinkedIn →
          </a>

          <div className={styles.trustRow}>
            <span>✓ LinkedIn-verified only</span>
            <span className={styles.trustSep}>·</span>
            <span>📍 Real-time GPS</span>
            <span className={styles.trustSep}>·</span>
            <span>🏅 Skill ranks</span>
          </div>

          <div className={styles.divider}>or with email</div>

          <form action="/auth/email" method="get" onSubmit={handleEmailSubmit} className={styles.emailRow}>
            <input
              type="email"
              name="email"
              placeholder="you@work.com"
              className={styles.emailInput}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className={`${buttons.btn} ${buttons.ghost} ${styles.sendBtn}`}>
              Send link →
            </button>
          </form>
          <p className={styles.emailHint}>Email accounts have limited features until you verify with LinkedIn.</p>

          <div className={styles.bottomRow}>
            <span className={styles.bottomLeft}>
              Already a member? <Link to="/login">Sign in</Link>
            </span>
            <span className={styles.bottomRight}>
              <a href="/privacy">Privacy</a>
              <a href="/terms">Terms</a>
            </span>
          </div>
        </div>

        <div id="map-preview">
          <MapPreview />
        </div>
      </div>
    </section>
  );
}
