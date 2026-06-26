'use client';

import styles from './DataInsights.module.css';

const flightStats = [
  { label: 'Total Flights', value: '8,542' },
  { label: 'Routes Covered', value: '24' },
  { label: 'Price Range', value: '₹1,500 - ₹45,000' },
  { label: 'Avg Flight Duration', value: '3.2 hrs' },
];

const houseStats = [
  { label: 'Properties', value: '1,847' },
  { label: 'Locations', value: '15' },
  { label: 'Price Range', value: '₹25L - ₹5Cr' },
  { label: 'Avg Area', value: '1,850 sq ft' },
];

export default function DataInsights() {
  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>Dataset Insights</h2>

      <div className={styles.grid}>
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>
            <span className={styles.icon} style={{ background: 'color-mix(in srgb, #a3e635 15%, transparent)', color: '#a3e635' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 16v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <path d="M3 16h18"/>
                <path d="M12 2v8"/>
              </svg>
            </span>
            Flight Fare Dataset
          </h3>
          <div className={styles.stats}>
            {flightStats.map((stat) => (
              <div key={stat.label} className={styles.stat}>
                <span className={styles.statValue}>{stat.value}</span>
                <span className={styles.statLabel}>{stat.label}</span>
              </div>
            ))}
          </div>
          <div className={styles.tech}>
            <span>Python</span>
            <span>Pandas</span>
            <span>Scikit-learn</span>
            <span>Matplotlib</span>
          </div>
        </div>

        <div className={styles.card}>
          <h3 className={styles.cardTitle}>
            <span className={styles.icon} style={{ background: 'color-mix(in srgb, #3b82f6 15%, transparent)', color: '#3b82f6' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                <polyline points="9 22 9 12 15 12 15 22"/>
              </svg>
            </span>
            House Price Dataset
          </h3>
          <div className={styles.stats}>
            {houseStats.map((stat) => (
              <div key={stat.label} className={styles.stat}>
                <span className={styles.statValue}>{stat.value}</span>
                <span className={styles.statLabel}>{stat.label}</span>
              </div>
            ))}
          </div>
          <div className={styles.tech}>
            <span>Python</span>
            <span>XGBoost</span>
            <span>Pandas</span>
            <span>EDA</span>
          </div>
        </div>
      </div>
    </section>
  );
}
