/* eslint-disable react-hooks/set-state-in-effect */
'use client';

import { useEffect, useState } from 'react';
import styles from './DashboardMetrics.module.css';

const metrics = [
  {
    label: 'Flight Fare Model',
    accuracy: '89%',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 16v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <path d="M3 16h18"/>
        <path d="M12 2v8"/>
        <path d="M8 6l4-4 4 4"/>
      </svg>
    ),
    color: '#000000',
    trend: '+2.3%',
  },
  {
    label: 'House Price Model',
    accuracy: '85%',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
    color: '#666666',
    trend: '+1.8%',
  },
  {
    label: 'Datasets Used',
    accuracy: '2',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <ellipse cx="12" cy="5" rx="9" ry="3"/>
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
      </svg>
    ),
    color: '#969696',
    trend: '10K+ rows',
  },
  {
    label: 'Features Analyzed',
    accuracy: '25+',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <line x1="18" y1="20" x2="18" y2="10"/>
        <line x1="12" y1="20" x2="12" y2="4"/>
        <line x1="6" y1="20" x2="6" y2="14"/>
      </svg>
    ),
    color: '#000000',
    trend: '+5 new',
  },
];

export default function DashboardMetrics() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className={styles.metrics}>
      {metrics.map((metric, index) => (
        <div
          key={metric.label}
          className={`${styles.card} ${isVisible ? styles.visible : ''}`}
          style={{
            '--accent-color': metric.color,
            '--delay': `${index * 0.1}s`
          } as React.CSSProperties}
        >
          <div className={styles.iconWrapper}>
            {metric.icon}
          </div>
          <div className={styles.content}>
            <span className={styles.label}>{metric.label}</span>
            <div className={styles.valueRow}>
              <span className={styles.value}>{metric.accuracy}</span>
              <span className={styles.trend}>{metric.trend}</span>
            </div>
          </div>
          <div className={styles.glow} />
        </div>
      ))}
    </div>
  );
}
