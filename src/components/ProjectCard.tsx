import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import type { Project } from "@/types/portfolio";
import styles from "./ProjectCard.module.css";

export default function ProjectCard({ project }: { project: Project }) {
  const href = project.demoUrl ?? project.repoUrl ?? project.link;

  const content = (
    <>
        <div className={styles.media}>
          <Image
            src={project.image}
            alt={`${project.title} project interface`}
            fill
            sizes="(max-width: 760px) 100vw, 48vw"
            className={styles.image}
          />
          {href && (
            <span className={styles.open} aria-hidden="true">
              <ArrowUpRight size={21} weight="regular" />
            </span>
          )}
        </div>

        <div className={styles.copy}>
          <div className={styles.titleRow}>
            <h4>{project.title}</h4>
            <div className={styles.meta}>
              {project.status !== "Live" && <span className={styles.status}>{project.status}</span>}
              <span>{project.year}</span>
            </div>
          </div>
          <p>{project.description}</p>
          <div className={styles.tags} aria-label="Technologies used">
            {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
          </div>
        </div>
    </>
  );

  return (
    <article className={styles.card}>
      {href ? (
        <a href={href} target="_blank" rel="noreferrer" aria-label={`Open ${project.title}`}>
          {content}
        </a>
      ) : content}
    </article>
  );
}
