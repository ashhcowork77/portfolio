'use client';

import styles from './FeatureImportance.module.css';

const flightFeatures = [
  { name: 'Airline', importance: 92 },
  { name: 'Stops', importance: 88 },
  { name: 'Duration', importance: 85 },
  { name: 'Source', importance: 78 },
  { name: 'Destination', importance: 75 },
  { name: 'Days Left', importance: 82 },
];

const houseFeatures = [
  { name: 'Location', importance: 95 },
  { name: 'Area', importance: 91 },
  { name: 'Bedrooms', importance: 78 },
  { name: 'Bathrooms', importance: 65 },
  { name: 'Age', importance: 58 },
  { name: 'Parking', importance: 45 },
];

export default function FeatureImportance() {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.title}>Feature Importance</h3>
        <p className={styles.subtitle}>What factors drive predictions?</p>
      </div>

      <div className={styles.tabs}>
        <button className={`${styles.tab} ${styles.active}`}>Flight Model</button>
        <button className={styles.tab}>House Model</button>
      </div>

      <div className={styles.features}>
        {flightFeatures.map((feature, index) => (
          <div
            key={feature.name}
            className={styles.featureRow}
            style={{ '--delay': `${index * 0.05}s` } as React.CSSProperties}
          >
            <div className={styles.featureInfo}>
              <span className={styles.featureName}>{feature.name}</span>
              <span className={styles.featureValue}>{feature.importance}%</span>
            </div>
            <div className={styles.featureBar}>
              <div
                className={styles.featureFill}
                style={{ '--width': feature.importance } as React.CSSProperties}
              />
            </div>
          </div>
        ))}
      </div>

      <div className={styles.insight}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"/>
          <line x1="12" y1="16" x2="12" y2="12"/>
          <line x1="12" y1="8" x2="12.01" y2="8"/>
        </svg>
        <span>Airline and Location are the most influential factors in both models</span>
      </div>
    </div>
  );
}
