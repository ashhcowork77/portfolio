import { projects } from "@/data/content";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import styles from "./Work.module.css";

export default function Work() {
  return (
    <section id="work" className={styles.section} aria-labelledby="work-title">
      <div className="site-shell">
        <Reveal className={styles.heading}>
          <p className="eyebrow">Recent projects</p>
          <h2 id="work-title">Selected product and engineering work.</h2>
        </Reveal>

        <div className={styles.grid}>
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={(index % 2) * 90}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
