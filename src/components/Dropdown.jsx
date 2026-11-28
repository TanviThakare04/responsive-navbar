import styles from "./Dropdown.module.css";

function Dropdown({ items, onNavigate }) {
  return (
    <div className={styles.dropdown}>
      {items.map((item, index) => (
        <a
          href={item.link}
          key={index}
          className={styles.dropdownItem}
          onClick={onNavigate}
        >
          {item.label}
        </a>
      ))}
    </div>
  );
}

export default Dropdown;