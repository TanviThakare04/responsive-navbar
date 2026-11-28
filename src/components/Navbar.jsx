import { useState } from "react";
import NavItem from "./NavItem";
import styles from "./Navbar.module.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const navItems = [
    {
      label: "Home",
      link: "#home",
    },
    {
      label: "About",
      link: "#about",
    },
    {
      label: "Services",
      children: [
        { label: "Web Development", link: "#web" },
        { label: "App Development", link: "#app" },
        { label: "UI/UX Design", link: "#design" },
      ],
    },
    {
      label: "Products",
      children: [
        { label: "Product One", link: "#product1" },
        { label: "Product Two", link: "#product2" },
        { label: "Product Three", link: "#product3" },
      ],
    },
    {
      label: "Contact",
      link: "#contact",
    },
  ];

  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>
        MyWebsite
      </div>

      <button
        className={styles.hamburger}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <ul
        className={`${styles.navMenu} ${
          menuOpen ? styles.active : ""
        }`}
      >
        {navItems.map((item, index) => (
          <NavItem
            key={index}
            item={item}
            onNavigate={closeMenu}
          />
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;