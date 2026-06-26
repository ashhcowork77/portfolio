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
  const [contributionYears] = useState([2026, 2025]);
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

  // Generate mock contribution data
  const weeks = [];
  for (let w = 0; w < 52; w++) {
    const days = [];
    for (let d = 0; d < 7; d++) {
      days.push(Math.random() > 0.7 ? Math.floor(Math.random() * 4) + 1 : 0);
    }
    weeks.push(days);
  }

  return (
    <section ref={ref} id="github" className={styles.section}>
      <div className="container">
        <div className={`${styles.wrapper} ${isVisible ? styles.visible : ''}`}>
          <div className={styles.header}>
            <span className={styles.label}>GitHub Activity</span>
            <h2 className={styles.title}>Contribution Graph</h2>
            <a
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.profileLink}
            >
              @{GITHUB_USERNAME}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7M17 7H7M17 7V17"/>
              </svg>
            </a>
          </div>

          <div className={styles.content}>
            <div className={styles.statsRow}>
              {stats.map((stat) => (
                <div key={stat.label} className={styles.statCard}>
                  <span className={styles.statValue}>{stat.value}</span>
                  <span className={styles.statLabel}>{stat.label}</span>
                </div>
              ))}
            </div>

            <div className={styles.graphContainer}>
              <div className={styles.graphHeader}>
                <span className={styles.graphTitle}>52 weeks of contributions</span>
                <span className={styles.graphCount}>0 contributions in 2026</span>
              </div>

              <div className={styles.graph}>
                <div className={styles.months}>
                  {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((month) => (
                    <span key={month} className={styles.month}>{month}</span>
                  ))}
                </div>

                <div className={styles.weeks}>
                  {weeks.map((week, weekIndex) => (
                    <div key={weekIndex} className={styles.week}>
                      {week.map((count, dayIndex) => (
                        <div
                          key={dayIndex}
                          className={styles.day}
                          style={{ '--level': count } as React.CSSProperties}
                          title={`${count} contributions`}
                        />
                      ))}
                    </div>
                  ))}
                </div>

                <div className={styles.legend}>
                  <span>Less</span>
                  <div className={styles.legendSquares}>
                    {[0, 1, 2, 3, 4].map((level) => (
                      <div key={level} className={styles.legendSquare} style={{ '--level': level } as React.CSSProperties} />
                    ))}
                  </div>
                  <span>More</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
