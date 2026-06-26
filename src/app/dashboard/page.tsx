import { DashboardMetrics, FlightPrediction, HousePrediction, ModelPerformance, FeatureImportance, DataInsights } from '@/components/dashboard';
import styles from './dashboard.module.css';

export default function DashboardPage() {
  return (
    <div className={styles.dashboard}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div>
            <h1 className={styles.title}>ML Analytics Dashboard</h1>
            <p className={styles.subtitle}>Interactive showcase of my machine learning projects</p>
          </div>
          <a href="/" className={styles.backLink}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
            Back to Portfolio
          </a>
        </div>
      </header>

      <main className={styles.main}>
        <DashboardMetrics />

        <section className={styles.projectsSection}>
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
