import styles from "./VerifiedBadge.module.css";

export function VerifiedBadge() {
  return (
    <span className={styles.badge} title="LinkedIn verified" aria-label="LinkedIn verified">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
