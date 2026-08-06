import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <header className={styles.header}>
      <div className={`site-shell ${styles.inner}`}>
        <a href="#" className={styles.logo} aria-label="Aston Rodriguez — home">
          AR
        </a>
      </div>
    </header>
  );
}
