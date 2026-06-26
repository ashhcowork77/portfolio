import Link from 'next/link';
import { DashboardMetrics, FlightPrediction, HousePrediction, ModelPerformance, FeatureImportance, DataInsights } from '@/components/dashboard';
import styles from './dashboard.module.css';

export default function DashboardPage() {
  return (
    <div className={styles.dashboard}>
      <div className="noise-overlay" aria-hidden="true" />

      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.headerLeft}>
            <Link href="/" className={styles.logo}>AR</Link>
            <div className={styles.breadcrumb}>
              <span>Portfolio</span>
              <span className={styles.breadcrumbSeparator}>/</span>
              <span className={styles.breadcrumbCurrent}>Dashboard</span>
            </div>
          </div>
          <Link href="/" className={styles.backLink}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
            Back to Portfolio
          </Link>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLabel}>ML Showcase</span>
          <h1 className={styles.sectionTitle}>Analytics Dashboard</h1>
          <p style={{ color: 'var(--color-text-secondary)', marginTop: '0.5rem' }}>
            Interactive machine learning demos — try predicting flight fares and house prices
          </p>
        </div>

        <DashboardMetrics />

        <section className={styles.projectsSection}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>Live Demos</span>
            <h2 className={styles.sectionTitle}>Try It Yourself</h2>
          </div>
          <div className={styles.projectGrid}>
            <div className={styles.projectCard}>
              <FlightPrediction />
            </div>
            <div className={styles.projectCard}>
              <HousePrediction />
            </div>
          </div>
        </section>

        <section className={styles.analyticsSection}>
          <ModelPerformance />
          <FeatureImportance />
        </section>

        <DataInsights />
      </main>
    </div>
  );
}
