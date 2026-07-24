import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import styles from "./Profile.module.css";
import buttons from "../components/Buttons.module.css";
import { RankBadge } from "../components/RankBadge";
import { VerifiedBadge } from "../components/VerifiedBadge";
import { EditSkillsModal } from "../components/EditSkillsModal";
import { useAuth } from "../auth/AuthContext";
import { useSkills } from "../skills/SkillsContext";
import logo from "../assets/logo.png";

export function Profile() {
  const { user, logout } = useAuth();
  const { offering, needed } = useSkills();
  const navigate = useNavigate();
  const [skillsModalOpen, setSkillsModalOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const initials = (user?.name ?? "Demo User")
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.topBarInner} style={{ height: 68 }}>
          <Link to="/">
            <img src={logo} alt="SkillGraph" className={styles.logo} />
          </Link>
          <button type="button" className={`${buttons.btn} ${buttons.ghost} ${buttons.small}`} onClick={handleLogout}>
            Log out
          </button>
        </div>
      </div>

      <main className={styles.main}>
        <div className={styles.headerCard}>
          <div className={styles.headerTop}>
            <span className={styles.avatar}>{initials}</span>

            <div className={styles.identity}>
              <div className={styles.nameRow}>
                <span className={styles.name}>{user?.name ?? "Demo User"}</span>
                <VerifiedBadge />
              </div>
              <div className={styles.badgeRow}>
                <RankBadge rank="gold" />
                <span className={styles.meta}>142 endorsements · Cork</span>
              </div>
            </div>

            <div className={styles.headerActions}>
              <Link to="/profile/edit" className={`${buttons.btn} ${buttons.ghost} ${buttons.small}`}>
                Edit profile
              </Link>
              <button type="button" className={`${buttons.btn} ${buttons.primary} ${buttons.small}`}>
                Share profile
              </button>
            </div>
          </div>

          <p className={styles.bio}>
            Independent brand designer working with seed-stage founders. Looking to trade design
            for backend help on a side project.
          </p>

          <div className={styles.statsRow}>
            <div className={styles.stat}>
              <span className={styles.statValue}>142</span>
              <span className={styles.statLabel}>Endorsements</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statValue}>8</span>
              <span className={styles.statLabel}>Active trades</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statValue}>760</span>
              <span className={styles.statLabel}>Nearby matches</span>
            </div>
          </div>
        </div>

        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTitle}>Skills</span>
            <button
              type="button"
              className={`${buttons.btn} ${buttons.ghost} ${buttons.small}`}
              onClick={() => setSkillsModalOpen(true)}
            >
              Edit skills
            </button>
          </div>

          <div className={styles.tagGroup}>
            <span className={styles.tagGroupLabel}>Offering</span>
            <div className={styles.tags}>
              {offering.map((skill) => (
                <span key={skill} className={styles.offeringTag}>
                  {skill}
                </span>
              ))}
            </div>

            <span className={styles.tagGroupLabel}>Looking for</span>
            <div className={styles.tags}>
              {needed.map((skill) => (
                <span key={skill} className={styles.wantingTag}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </main>

      <EditSkillsModal open={skillsModalOpen} onClose={() => setSkillsModalOpen(false)} />
    </div>
  );
}
