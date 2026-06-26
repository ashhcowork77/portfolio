'use client';

import { useState } from 'react';
import styles from './ModelPerformance.module.css';

const metrics = [
  { name: 'Accuracy', flight: 89, house: 85 },
  { name: 'Precision', flight: 87, house: 83 },
  { name: 'Recall', flight: 91, house: 86 },
  { name: 'F1-Score', flight: 89, house: 84 },
];

export default function ModelPerformance() {
  const [hoveredBar, setHoveredBar] = useState<{metric: string; model: string} | null>(null);

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.title}>Model Performance</h3>
        <p className={styles.subtitle}>Comparison of key ML metrics</p>
      </div>

      <div className={styles.chart}>
        {metrics.map((metric) => (
          <div key={metric.name} className={styles.metricRow}>
            <span className={styles.metricName}>{metric.name}</span>

            <div className={styles.bars}>
              <div className={styles.barWrapper}>
                <div
                  className={`${styles.bar} ${styles.flight}`}
                  style={{ '--value': metric.flight } as React.CSSProperties}
                  onMouseEnter={() => setHoveredBar({ metric: metric.name, model: 'flight' })}
                  onMouseLeave={() => setHoveredBar(null)}
                >
                  <span className={styles.barValue}>{metric.flight}%</span>
                </div>
                <span className={styles.modelLabel}>Flight</span>
              </div>

              <div className={styles.barWrapper}>
                <div
                  className={`${styles.bar} ${styles.house}`}
                  style={{ '--value': metric.house } as React.CSSProperties}
                  onMouseEnter={() => setHoveredBar({ metric: metric.name, model: 'house' })}
                  onMouseLeave={() => setHoveredBar(null)}
                >
                  <span className={styles.barValue}>{metric.house}%</span>
                </div>
                <span className={styles.modelLabel}>House</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.legend}>
        <div className={styles.legendItem}>
          <span className={styles.legendDot} style={{ background: '#a3e635' }} />
          <span>Flight Fare Model</span>
        </div>
        <div className={styles.legendItem}>
          <span className={styles.legendDot} style={{ background: '#3b82f6' }} />
          <span>House Price Model</span>
        </div>
      </div>
    </div>
  );
}
