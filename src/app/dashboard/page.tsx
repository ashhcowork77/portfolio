import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import {
  DashboardMetrics,
  DataInsights,
  FeatureImportance,
  FlightPrediction,
  HousePrediction,
  ModelPerformance,
} from "@/components/dashboard";
import ThemeToggle from "@/components/ThemeToggle";
import styles from "./dashboard.module.css";

export default function DashboardPage() {
  return (
    <div className={styles.dashboard}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.headerLeft}>
            <Link href="/" className={styles.logo}>AR</Link>
            <div className={styles.breadcrumb}>
              <span>Portfolio</span>
              <span className={styles.breadcrumbSeparator}>/</span>
              <span className={styles.breadcrumbCurrent}>ML Dashboard</span>
            </div>
          </div>
          <div className={styles.headerActions}>
            <ThemeToggle />
            <Link href="/" className={styles.backLink}>
              <ArrowLeft size={20} weight="regular" aria-hidden="true" />
              Back to portfolio
            </Link>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLabel}>ML showcase</span>
          <h1 className={styles.sectionTitle}>Analytics dashboard</h1>
          <p className={styles.sectionIntro}>
            Interactive machine-learning demos for flight fares and house prices.
          </p>
        </div>

        <DashboardMetrics />

        <section className={styles.projectsSection}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>Live demos</span>
            <h2 className={styles.sectionTitle}>Try the models</h2>
          </div>
          <div className={styles.projectGrid}>
            <div className={styles.projectCard}><FlightPrediction /></div>
            <div className={styles.projectCard}><HousePrediction /></div>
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
