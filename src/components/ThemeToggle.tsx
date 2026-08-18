"use client";

import { Moon, Sun } from "@phosphor-icons/react";
import styles from "./ThemeToggle.module.css";

const STORAGE_KEY = "portfolio-theme";

export default function ThemeToggle() {
  const toggleTheme = () => {
    const root = document.documentElement;
    const current = root.dataset.theme === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";

    root.classList.add("theme-transition");
    root.dataset.theme = next;
    root.style.colorScheme = next;
    window.localStorage.setItem(STORAGE_KEY, next);

    window.setTimeout(() => root.classList.remove("theme-transition"), 350);
  };

  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={toggleTheme}
      aria-label="Toggle between light and dark mode"
      title="Toggle color theme"
    >
      <Sun className={`${styles.icon} ${styles.sun}`} size={19} weight="regular" aria-hidden="true" />
      <Moon className={`${styles.icon} ${styles.moon}`} size={18} weight="regular" aria-hidden="true" />
    </button>
  );
}
