'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './Skills.module.css';

const skillCategories = [
  {
    title: 'Machine Learning',
    skills: ['Python', 'Scikit-learn', 'XGBoost', 'TensorFlow', 'Keras'],
    color: '#a3e635',
  },
  {
    title: 'Data Analysis',
    skills: ['Pandas', 'NumPy', 'SQL', 'Excel', 'Power BI'],
    color: '#3b82f6',
  },
  {
    title: 'Visualization',
    skills: ['Matplotlib', 'Seaborn', 'Plotly', 'Tableau', 'D3.js'],
    color: '#f59e0b',
  },
  {
    title: 'Tools & Dev',
    skills: ['Git', 'Jupyter', 'VS Code', 'Linux', 'Docker'],
    color: '#ec4899',
  },
];

export default function Skills() {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} id="skills" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <span className={styles.label}>Expertise</span>
          <h2 className={styles.title}>Tech Stack</h2>
        </div>

        <div className={styles.categories}>
          {skillCategories.map((category, catIndex) => (
            <div
              key={category.title}
              className={`${styles.category} ${isVisible ? styles.visible : ''}`}
              style={{ '--delay': `${catIndex * 0.1}s`, '--accent': category.color } as React.CSSProperties}
            >
              <h3 className={styles.categoryTitle}>
                <span className={styles.categoryDot} />
                {category.title}
              </h3>

              <div className={styles.skillsGrid}>
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skill}
                    className={`${styles.skillPill} ${hoveredSkill === skill ? styles.hovered : ''}`}
                    onMouseEnter={() => setHoveredSkill(skill)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    style={{ '--skill-delay': `${skillIndex * 0.05}s` } as React.CSSProperties}
                  >
                    <span className={styles.skillText}>{skill}</span>
                    <div className={styles.skillShine} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
