import type { ReactNode } from "react";
import styles from "./AppShell.module.css";
import buttons from "./Buttons.module.css";
import {
  MapIcon,
  PeopleIcon,
  ExchangeIcon,
  InboxIcon,
  CalendarIcon,
  SettingsIcon,
  BellIcon,
  ChatIcon,
  SearchIcon,
  ChevronRightIcon,
} from "./SidebarIcons";

export function AppShell({ children, location = "Cork" }: { children: ReactNode; location?: string }) {
  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar}>
        <span className={styles.sidebarLogo}>SG</span>

        <button type="button" className={`${styles.navIcon} ${styles.navIconActive}`} aria-label="Map">
          <MapIcon />
        </button>
        <button type="button" className={styles.navIcon} aria-label="People">
          <PeopleIcon />
        </button>
        <button type="button" className={styles.navIcon} aria-label="Exchange">
          <ExchangeIcon />
        </button>
        <button type="button" className={styles.navIcon} aria-label="Inbox">
          <InboxIcon />
          <span className={styles.navBadge}>3</span>
        </button>
        <button type="button" className={styles.navIcon} aria-label="Calendar">
          <CalendarIcon />
        </button>

        <div className={styles.sidebarBottom}>
          <button type="button" className={styles.navIcon} aria-label="Settings">
            <SettingsIcon />
          </button>
          <span className={styles.avatarDot}>Y</span>
        </div>
      </aside>

      <div className={styles.main}>
        <div className={styles.topBar}>
          <button type="button" className={styles.locationPill}>
            <span className={styles.locationDot} />
            {location}
            <ChevronRightIcon />
          </button>

          <div className={styles.searchBar}>
            <SearchIcon />
            <input type="text" placeholder="Search people, skills, communities..." />
          </div>

          <div className={styles.topBarActions}>
            <button type="button" className={styles.iconBtn} aria-label="Notifications">
              <BellIcon />
            </button>
            <button type="button" className={styles.iconBtn} aria-label="Messages">
              <ChatIcon />
            </button>
            <button type="button" className={`${buttons.btn} ${buttons.primary} ${buttons.small}`}>
              + Post a skill
            </button>
          </div>
        </div>

        <div className={styles.content}>{children}</div>
      </div>
    </div>
  );
}
