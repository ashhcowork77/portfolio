'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './Work.module.css';

const projects = [
  {
    id: 1,
    title: 'Flight Fare Prediction',
    description: 'Machine learning model to predict flight prices with 89% accuracy using historical data and feature engineering.',
    tags: ['Python', 'Scikit-learn', 'Pandas', 'ML'],
    color: '#a3e635',
    year: '2026',
  },
  {
    id: 2,
    title: 'House Price Prediction',
    description: 'Regression model predicting real estate prices using multiple features including location, size, and amenities.',
    tags: ['Python', 'XGBoost', 'Matplotlib', 'EDA'],
    color: '#3b82f6',
    year: '2024',
  },
  {
    id: 3,
    title: 'Data Analysis Dashboard',
    description: 'Interactive Power BI dashboards transforming raw data into actionable business insights.',
    tags: ['Power BI', 'SQL', 'Data Visualization'],
    color: '#f59e0b',
    year: '2025',
  },
];

export default function Work() {
  const [visibleProjects, setVisibleProjects] = useState<number[]>([]);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = Number(entry.target.getAttribute('data-id'));
            setVisibleProjects((prev) => [...prev, id]);
          }
        });
      },
      { threshold: 0.2 }
    );

    const projectCards = sectionRef.current?.querySelectorAll('[data-id]');
    projectCards?.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="work" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <span className={styles.label}>Selected Work</span>
          <h2 className={styles.title}>Featured Projects</h2>
        </div>

        <div className={styles.grid}>
          {projects.map((project, index) => (
            <article
              key={project.id}
              data-id={project.id}
              className={`${styles.card} ${visibleProjects.includes(project.id) ? styles.visible : ''}`}
              style={{ '--accent-color': project.color, '--delay': `${index * 0.15}s` } as React.CSSProperties}
            >
              <div className={styles.cardInner}>
                <div className={styles.cardHeader}>
                  <span className={styles.year}>{project.year}</span>
                  <div className={styles.iconWrapper}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M7 17L17 7M17 7H7M17 7V17"/>
                    </svg>
                  </div>
                </div>

                <h3 className={styles.cardTitle}>{project.title}</h3>
                <p className={styles.cardDescription}>{project.description}</p>

                <div className={styles.tags}>
                  {project.tags.map((tag) => (
                    <span key={tag} className={styles.tag}>{tag}</span>
                  ))}
                </div>
              </div>

              <div className={styles.cardGlow} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
