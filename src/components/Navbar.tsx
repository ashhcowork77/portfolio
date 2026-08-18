import styles from "./Navbar.module.css";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <header className={styles.header}>
      <div className={`site-shell ${styles.inner}`}>
        <a href="#" className={styles.logo} aria-label="Aston Rodrigues — home">
          AR
        </a>
        <ThemeToggle />
      </div>
    </header>
  );
}
