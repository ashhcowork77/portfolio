'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './GithubStats.module.css';

const GITHUB_USERNAME = 'ashhcowork77';

const stats = [
  { label: 'Repositories', value: '1', icon: '📚' },
  { label: 'Stars', value: '0', icon: '⭐' },
  { label: 'Followers', value: '0', icon: '👥' },
  { label: 'Following', value: '0', icon: '👤' },
];

export default function GithubStats() {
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
    <section ref={ref} id="github" className={styles.section}>
      <div className="container">
        <div className={`${styles.wrapper} ${isVisible ? styles.visible : ''}`}>
          <div className={styles.header}>
            <span className={styles.label}>GitHub Activity</span>
            <h2 className={styles.title}>@ashhcowork77</h2>
            <a
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.profileLink}
            >
              View profile
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7M17 7H7M17 7V17"/>
              </svg>
            </a>
          </div>

          <div className={styles.statsRow}>
            {stats.map((stat) => (
              <div key={stat.label} className={styles.statCard}>
                <span className={styles.statIcon} aria-hidden="true">{stat.icon}</span>
                <span className={styles.statValue}>{stat.value}</span>
                <span className={styles.statLabel}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
