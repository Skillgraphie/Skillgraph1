import styles from "./MapPreview.module.css";
import { nearbyPeople } from "../data/people";

const SCATTER_PINS = [
  { top: "12%", left: "20%", color: "#f472b6" },
  { top: "18%", left: "78%", color: "#38bdf8" },
  { top: "28%", left: "45%", color: "#00e5a0" },
  { top: "60%", left: "15%", color: "#38bdf8" },
  { top: "70%", left: "62%", color: "#a78bfa" },
  { top: "78%", left: "35%", color: "#fb923c" },
  { top: "35%", left: "88%", color: "#a78bfa" },
];

export function MapPreview() {
  return (
    <div className={styles.card} role="img" aria-label="Map preview showing nearby verified people">
      <div className={styles.gridLines} />

      {SCATTER_PINS.map((pin, i) => (
        <span
          key={i}
          className={styles.pin}
          style={{ top: pin.top, left: pin.left, background: pin.color, boxShadow: `0 0 6px ${pin.color}` }}
        />
      ))}

      <span className={`${styles.ring}`} />
      <span className={`${styles.ring} ${styles.ringDelayed}`} />
      <span className={styles.you} />

      <div className={styles.cards}>
        {nearbyPeople.map((person) => (
          <div key={person.initials} className={styles.personCard}>
            <span className={styles.avatar}>{person.initials}</span>
            <div className={styles.personInfo}>
              <div className={styles.personName}>{person.name}</div>
              <div className={styles.personSkill}>{person.skill}</div>
            </div>
            <span className={styles.distanceBadge}>{person.distanceKm}km</span>
          </div>
        ))}
      </div>
    </div>
  );
}
