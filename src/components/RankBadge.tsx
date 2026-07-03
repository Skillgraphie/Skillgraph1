import styles from "./RankBadge.module.css";

type Rank = "bronze" | "silver" | "gold" | "elite";

export function RankBadge({ rank }: { rank: Rank }) {
  return (
    <span className={`${styles.badge} ${styles[rank]}`}>
      <span className={styles.dot} />
      {rank.toUpperCase()}
    </span>
  );
}
