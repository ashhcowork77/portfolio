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
            <h2 className={styles.title}>Turning data into stories that drive decisions</h2>

            <div className={styles.bio}>
              <p>
                Hey there! I'm a Data Science enthusiast currently diving deep into the world of
                machine learning and analytics at Kristu Jayanti College. My passion? Finding
                patterns in chaos and turning numbers into insights that actually matter.
              </p>
              <p>
                Started my journey with BCA, discovered a love for coding and data, and never
                looked back. Now I'm building predictive models, creating dashboards that
                tell stories, and exploring the endless possibilities of AI.
              </p>
              <p>
                When I'm not training models or crunching datasets, you'll find me exploring
                new ML techniques, contributing to open-source projects, or geeking out over
                the latest in AI research. Always hungry to learn something new.
              </p>
            </div>

            <div className={styles.details}>
              <div className={styles.detailItem}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                <span>Karnataka, India</span>
              </div>
              <div className={styles.detailItem}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                  <path d="M6 12v5c3 3 9 3 12 0v-5"/>
                </svg>
                <span>M.Sc. Data Science @ Kristu Jayanti</span>
              </div>
            </div>

            <div className={styles.cta}>
              <a href="#contact" className={styles.ctaPrimary}>
                Let's Work Together
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
            </div>
          </div>

          <div className={`${styles.statsGrid} ${isVisible ? styles.visible : ''}`}>
            <div className={styles.statCard}>
              <div className={styles.statIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                  <path d="M6 12v5c3 3 9 3 12 0v-5"/>
                </svg>
              </div>
              <span className={styles.statNumber}>M.Sc.</span>
              <span className={styles.statLabel}>Data Science</span>
              <span className={styles.statSub}>Kristu Jayanti College • 2027</span>
            </div>

            <div className={styles.statCard}>
              <div className={styles.statIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                  <path d="M2 17l10 5 10-5"/>
                  <path d="M2 12l10 5 10-5"/>
                </svg>
              </div>
              <span className={styles.statNumber}>81%</span>
              <span className={styles.statLabel}>BCA Graduate</span>
              <span className={styles.statSub}>Rosary College • 2025</span>
            </div>

            <div className={styles.statCard}>
              <div className={styles.statIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
                </svg>
              </div>
              <span className={styles.statNumber}>5+</span>
              <span className={styles.statLabel}>ML Models Built</span>
              <span className={styles.statSub}>Production Ready</span>
            </div>

            <div className={styles.statCard}>
              <div className={styles.statIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
                  <polyline points="17 6 23 6 23 12"/>
                </svg>
              </div>
              <span className={styles.statNumber}>89%</span>
              <span className={styles.statLabel}>ML Accuracy</span>
              <span className={styles.statSub}>Flight Price Prediction</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
