import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import styles from "./EditProfile.module.css";
import buttons from "../components/Buttons.module.css";
import { AppShell } from "../components/AppShell";
import { RankBadge } from "../components/RankBadge";
import { VerifiedBadge } from "../components/VerifiedBadge";
import { LocationPinIcon } from "../components/SidebarIcons";

const BIO_MAX = 240;

export function EditProfile() {
  const navigate = useNavigate();

  const [displayName, setDisplayName] = useState("Demo User");
  const [role, setRole] = useState("Brand Design");
  const [workingAs, setWorkingAs] = useState("Freelancer");
  const [homeBase, setHomeBase] = useState("Cork, Ireland");
  const [bio, setBio] = useState(
    "Independent brand designer working with seed-stage founders. Looking to trade design for backend help on a side project.",
  );
  const [availableInFeed, setAvailableInFeed] = useState(true);
  const [secondsAgo, setSecondsAgo] = useState(0);
  const [lastEdit, setLastEdit] = useState(Date.now());

  useEffect(() => {
    const interval = setInterval(() => setSecondsAgo(Math.floor((Date.now() - lastEdit) / 1000)), 1000);
    return () => clearInterval(interval);
  }, [lastEdit]);

  const markEdited = () => setLastEdit(Date.now());

  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <AppShell>
      <div className={styles.page}>
        <div className={styles.header}>
          <div>
            <h1 className={styles.heading}>Edit profile</h1>
            <p className={styles.sub}>Your profile is what nearby people see on the map and in trades. Keep it sharp.</p>
          </div>
          <Link to="/profile" className={`${buttons.btn} ${buttons.ghost} ${buttons.small}`}>
            Cancel
          </Link>
        </div>

        <div className={styles.grid}>
          <div>
            <div className={styles.card}>
              <div className={styles.photoRow}>
                <span className={styles.photoAvatar} />
                <div>
                  <div className={styles.photoLabel}>Profile photo</div>
                  <div className={styles.photoHint}>PNG or JPG · square works best</div>
                  <div className={styles.photoActions}>
                    <button type="button" className={`${buttons.btn} ${buttons.ghost} ${buttons.small}`}>
                      Change photo
                    </button>
                    <button type="button" className={`${buttons.btn} ${buttons.ghost} ${buttons.small}`}>
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.card}>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="display-name">
                  Display name
                </label>
                <input
                  id="display-name"
                  className={styles.input}
                  value={displayName}
                  onChange={(e) => {
                    setDisplayName(e.target.value);
                    markEdited();
                  }}
                />
              </div>

              <div className={`${styles.field} ${styles.fieldRow}`}>
                <div>
                  <label className={styles.label} htmlFor="role">
                    Role / skill focus
                  </label>
                  <input
                    id="role"
                    className={styles.input}
                    value={role}
                    onChange={(e) => {
                      setRole(e.target.value);
                      markEdited();
                    }}
                  />
                </div>
                <div>
                  <label className={styles.label} htmlFor="working-as">
                    Working as
                  </label>
                  <input
                    id="working-as"
                    className={styles.input}
                    value={workingAs}
                    onChange={(e) => {
                      setWorkingAs(e.target.value);
                      markEdited();
                    }}
                  />
                </div>
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="home-base">
                  Home base
                </label>
                <div className={styles.locationField}>
                  <span className={styles.locationIcon}>
                    <LocationPinIcon />
                  </span>
                  <input
                    id="home-base"
                    className={`${styles.input} ${styles.locationInput}`}
                    value={homeBase}
                    onChange={(e) => {
                      setHomeBase(e.target.value);
                      markEdited();
                    }}
                  />
                  <span className={styles.gpsBadge}>GPS ON</span>
                </div>
                <p className={styles.hint}>Your exact location is never shown — only approximate distance to others.</p>
              </div>

              <div className={styles.field}>
                <div className={styles.labelRow}>
                  <label className={styles.label} htmlFor="bio" style={{ marginBottom: 0 }}>
                    Bio
                  </label>
                  <span className={styles.charCount}>
                    {bio.length}/{BIO_MAX}
                  </span>
                </div>
                <textarea
                  id="bio"
                  className={styles.textarea}
                  value={bio}
                  maxLength={BIO_MAX}
                  onChange={(e) => {
                    setBio(e.target.value);
                    markEdited();
                  }}
                />
              </div>

              <div className={styles.field}>
                <div className={styles.toggleRow}>
                  <span className={styles.toggleText}>Controls whether you appear as available in the exchange feed.</span>
                  <button
                    type="button"
                    className={`${styles.toggle} ${availableInFeed ? styles.toggleOn : ""}`}
                    role="switch"
                    aria-checked={availableInFeed}
                    aria-label="Available in exchange feed"
                    onClick={() => {
                      setAvailableInFeed((v) => !v);
                      markEdited();
                    }}
                  >
                    <span className={styles.toggleKnob} />
                  </button>
                </div>
              </div>

              <div className={styles.verifiedBanner}>
                <span className={styles.verifiedIcon}>
                  <VerifiedBadge />
                </span>
                <div>
                  <div className={styles.verifiedTitle}>Verified with LinkedIn</div>
                  <div className={styles.verifiedBody}>Keeps the map real. Your name & role are locked to your verified identity.</div>
                </div>
                <a href="/auth/linkedin" className={styles.manageLink}>
                  MANAGE
                </a>
              </div>
            </div>
          </div>

          <div>
            <span className={styles.previewLabel}>LIVE PREVIEW</span>
            <div className={styles.previewCard}>
              <div className={styles.previewTop}>
                <span className={styles.previewAvatar}>{initials}</span>
                <div>
                  <div className={styles.previewNameRow}>
                    <span className={styles.previewName}>{displayName}</span>
                    <VerifiedBadge />
                  </div>
                  <span className={styles.previewRole}>{role}</span>
                </div>
              </div>
              <div className={styles.previewMetaRow}>
                <RankBadge rank="gold" />
                <span className={styles.previewEndorsements}>142 endorsements · {homeBase.split(",")[0]}</span>
              </div>
            </div>

            <p className={styles.previewNote}>
              <span className={styles.previewNoteDot} />
              Changes go live instantly to the <strong>760 people</strong> currently within your range.
            </p>
          </div>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <Link to="/profile" className={`${buttons.btn} ${buttons.ghost} ${buttons.small}`}>
          ← Back to profile
        </Link>
        <span className={styles.autosaved}>Autosaved {secondsAgo}s ago</span>
        <button
          type="button"
          className={`${buttons.btn} ${buttons.primary} ${buttons.small}`}
          onClick={() => navigate("/profile")}
        >
          Save changes
        </button>
      </div>
    </AppShell>
  );
}

