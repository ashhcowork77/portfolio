'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './About.module.css';

export default function About() {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} id="about" className={styles.section}>
      <div className="container">
        <div className={styles.grid}>
          <div className={`${styles.content} ${isVisible ? styles.visible : ''}`}>
            <span className={styles.label}>About Me</span>
            <h2 className={styles.title}>Data storyteller turning numbers into narratives</h2>

            <div className={styles.bio}>
              <p>
                I'm a Data Science enthusiast currently pursuing my M.Sc. at Kristu Jayanti College,
                with a passion for extracting meaningful insights from complex datasets.
              </p>
              <p>
                My journey started with BCA where I discovered my love for programming and data.
                Since then, I've been diving deep into machine learning, statistical analysis,
                and data visualization to solve real-world problems.
              </p>
              <p>
                When I'm not building models, you'll find me exploring new ML techniques,
                creating interactive dashboards, or contributing to open-source data projects.
              </p>
            </div>

            <div className={styles.location}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              <span>Karnataka, India</span>
            </div>
          </div>

          <div className={`${styles.statsGrid} ${isVisible ? styles.visible : ''}`}>
            <div className={styles.statCard}>
              <span className={styles.statNumber}>M.Sc.</span>
              <span className={styles.statLabel}>Data Science</span>
              <span className={styles.statSub}>Kristu Jayanti College</span>
            </div>

            <div className={styles.statCard}>
              <span className={styles.statNumber}>81%</span>
              <span className={styles.statLabel}>BCA Graduation</span>
              <span className={styles.statSub}>Rosary College</span>
            </div>

            <div className={styles.statCard}>
              <span className={styles.statNumber}>2+</span>
              <span className={styles.statLabel}>ML Projects</span>
              <span className={styles.statSub}>Production Ready</span>
            </div>

            <div className={styles.statCard}>
              <span className={styles.statNumber}>∞</span>
              <span className={styles.statLabel}>Curiosity</span>
              <span className={styles.statSub}>Always Learning</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
