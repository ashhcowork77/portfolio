'use client';

import styles from './ProjectCard.module.css';

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  color: string;
  year: string;
  image: string;
  link?: string;
}

export default function ProjectCard({ title, description, tags, color, year, image, link }: ProjectCardProps) {
  return (
    <article
      className={styles.card}
      style={{ '--accent-color': color } as React.CSSProperties}
    >
      <div className={styles.imageWrapper}>
        <div
          className={styles.image}
          style={{ backgroundImage: `url(${image})` }}
        >
          <div className={styles.imageOverlay} />
          <div className={styles.imageContent}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        </div>
        {link && (
          <a href={link} target="_blank" rel="noopener noreferrer" className={styles.linkIcon}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17L17 7M17 7H7M17 7V17"/>
            </svg>
          </a>
        )}
      </div>

      <div className={styles.content}>
        <div className={styles.header}>
          <span className={styles.year}>{year}</span>
          <span className={styles.status}>Live</span>
        </div>

        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>

        <div className={styles.tags}>
          {tags.map((tag) => (
            <span key={tag} className={styles.tag}>{tag}</span>
          ))}
        </div>
      </div>

      <div className={styles.glow} />
    </article>
  );
}
