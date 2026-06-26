'use client';

import { useEffect, useRef, useState } from 'react';
import ProjectCard from './ProjectCard';
import styles from './Work.module.css';

const projects = [
  {
    id: 1,
    title: 'Flight Fare Prediction',
    description: 'Machine learning model predicting flight prices with 89% accuracy. Features include historical data analysis, feature engineering, and real-time price comparisons.',
    tags: ['Python', 'Scikit-learn', 'Pandas', 'ML'],
    color: '#a3e635',
    year: '2026',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80',
    link: '#',
  },
  {
    id: 2,
    title: 'House Price Prediction',
    description: 'Regression model predicting real estate prices using multiple features including location, size, amenities, and market trends.',
    tags: ['Python', 'XGBoost', 'Matplotlib', 'EDA'],
    color: '#3b82f6',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80',
    link: '#',
  },
  {
    id: 3,
    title: 'Data Analysis Dashboard',
    description: 'Interactive Power BI dashboards transforming raw data into actionable business insights with real-time updates.',
    tags: ['Power BI', 'SQL', 'Data Visualization'],
    color: '#f59e0b',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    link: '#',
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
      { threshold: 0.1 }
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
          <p className={styles.subtitle}>
            A showcase of data science and machine learning projects
          </p>
        </div>

        <div className={styles.grid}>
          {projects.map((project, index) => (
            <div
              key={project.id}
              data-id={project.id}
              className={`${styles.cardWrapper} ${visibleProjects.includes(project.id) ? styles.visible : ''}`}
              style={{ '--delay': `${index * 0.15}s` } as React.CSSProperties}
            >
              <ProjectCard {...project} />
            </div>
          ))}
        </div>

        <div className={styles.footer}>
          <a href="https://github.com/ashhcowork77" target="_blank" rel="noopener noreferrer" className={styles.viewAll}>
            <span>View all projects on GitHub</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17L17 7M17 7H7M17 7V17"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
