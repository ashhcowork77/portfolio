'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './Hero.module.css';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section ref={ref} className={styles.hero}>
      <div className={styles.background}>
        <div className={styles.gradientOrb1} />
        <div className={styles.gradientOrb2} />
        <div className={styles.gridOverlay} />
      </div>

      <div className={`container ${styles.content} ${isVisible ? styles.visible : ''}`}>
        <div className={styles.eyebrow}>
          <span className={styles.dot} />
          <span>Available for opportunities</span>
        </div>

        <h1 className={styles.name}>
          <span className={styles.nameLine}>Aston</span>
          <span className={styles.nameLine}>Rodriguez</span>
        </h1>

        <p className={styles.tagline}>
          Data Scientist & ML Engineer
          <span className={styles.taglineAccent}> crafting intelligent solutions</span>
        </p>

        <p className={styles.description}>
          Transforming complex data into actionable insights through machine learning,
          statistical analysis, and intuitive visualizations.
        </p>

        <div className={styles.cta}>
          <a href="#work" className={styles.ctaPrimary}>
            <span>View Projects</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
          <a href="#contact" className={styles.ctaSecondary}>
            Get in Touch
          </a>
        </div>

        <div className={styles.scrollIndicator}>
          <span>Scroll to explore</span>
          <div className={styles.scrollLine} />
        </div>
      </div>
    </section>
  );
}
