import { LogoSvg } from "../../../shared/assets/icons/LogoSvg";
import styles from "./SideBar.module.scss";
import NotificationSvg from "../../../shared/assets/icons/NotificationSvg";

import ProfileSvg from "../../../shared/assets/icons/SidebarSvg/ProfileSvg";
import MessangerSvg from "../../../shared/assets/icons/SidebarSvg/MessangerSvg";
import SettingsSvg from "../../../shared/assets/icons/SidebarSvg/SettingsSvg";
import HomeSvg from "../../../shared/assets/icons/SidebarSvg/HomeSvg";
import SearchSvg from "../../../shared/assets/icons/SidebarSvg/SearchSvg";
import InboxSvg from "../../../shared/assets/icons/SidebarSvg/InboxSvg";
import DocumentsSvg from "../../../shared/assets/icons/SidebarSvg/DocumentsSvg";
import { Link } from "react-router-dom";

export default function SideBar() {
  return (
    <aside className={styles["sidebar"]}>
      <div className={styles["sidebar__head"]}>
        <div className={styles.logo}>
          <LogoSvg />
          <span className={styles["sidebar__logo-title"]}>Lumo</span>
        </div>
      </div>
      <nav className={styles.menu}>
        <span>Main</span>
        <Link
          to="#"
          className={`${styles["sidebar__menu-item"]} ${styles["sidebar__menu-item--active"]}`}
        >
          <HomeSvg />
          Home
        </Link>
        <Link to="#" className={styles["sidebar__menu-item"]}>
          <ProfileSvg />
          Profile
        </Link>
        <Link to="#" className={styles["sidebar__menu-item"]}>
          <SearchSvg /> Explore
        </Link>
        <Link to="#" className={styles["sidebar__menu-item"]}>
          <MessangerSvg />
          Messages
        </Link>
        <Link to="#" className={styles["sidebar__menu-item"]}>
          <NotificationSvg />
          Notifications
        </Link>
        <Link to="#" className={styles["sidebar__menu-item"]}>
          <SettingsSvg />
          Settings
        </Link>
      </nav>
      <nav className={styles.menu}>
        <span>Recommended</span>
        <Link
          to="#"
          className={`${styles["sidebar__menu-item"]} ${styles["sidebar__menu-item--active"]}`}
        >
          <InboxSvg />
          InBox
        </Link>
        <Link to="#" className={styles["sidebar__menu-item"]}>
          <DocumentsSvg />
          Documents
        </Link>
      </nav>
    </aside>
  );
}
