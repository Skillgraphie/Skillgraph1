import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <span className={styles.wordmark}>skillgraph</span>
        <nav className={styles.links} aria-label="Footer">
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
          <a href="/contact">Contact</a>
        </nav>
        <span>© 2026 SkillGraph. All rights reserved.</span>
      </div>
    </footer>
  );
}
