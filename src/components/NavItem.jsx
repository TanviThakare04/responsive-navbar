import { useState } from "react";
import Dropdown from "./Dropdown";
import styles from "./NavItem.module.css";

function NavItem({ item, onNavigate }) {
  const [open, setOpen] = useState(false);

  return (
    <li className={styles.navItem}>
      {item.children ? (
        <>
          <button
            className={styles.navLink}
            onClick={() => setOpen(!open)}
          >
            {item.label}
            <span className={styles.arrow}>
              {open ? "▲" : "▼"}
            </span>
          </button>

          {open && (
            <Dropdown
              items={item.children}
              onNavigate={onNavigate}
            />
          )}
        </>
      ) : (
        <a
          href={item.link}
          className={styles.navLink}
          onClick={onNavigate}
        >
          {item.label}
        </a>
      )}
    </li>
  );
}

export default NavItem;