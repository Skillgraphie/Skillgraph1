import styles from "./FeatureGrid.module.css";
import { useReveal } from "../hooks/useReveal";

const FEATURES = [
  { icon: "🗺", title: "Live GPS discovery", desc: "Find skilled people around you in real time on an interactive map." },
  { icon: "⚙", title: "Skill filters", desc: "Filter by skill, proficiency, age, and availability — instantly." },
  { icon: "🏅", title: "Skill ranks", desc: "Earn Bronze → Elite ranks from endorsements and verifications." },
  { icon: "🛡", title: "Verified identity", desc: "LinkedIn + face authentication keeps the network real." },
  { icon: "👥", title: "Communities & meetups", desc: "Create local groups, schedule meetups, RSVP from the map." },
  { icon: "🔔", title: "Proximity alerts", desc: "Get pinged when someone matching your criteria is nearby." },
];

export function FeatureGrid() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="features"
      ref={ref}
      className={`${styles.section} reveal ${isVisible ? "is-visible" : ""}`}
    >
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.heading}>A new way to meet talent</h2>
          <p className={styles.sub}>Six powerful tools, one beautifully simple experience.</p>
        </div>

        <div className={styles.grid}>
          {FEATURES.map((feature) => (
            <div key={feature.title} className={styles.card}>
              <div className={styles.iconBox} aria-hidden="true">
                {feature.icon}
              </div>
              <h3 className={styles.title}>{feature.title}</h3>
              <p className={styles.desc}>{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
