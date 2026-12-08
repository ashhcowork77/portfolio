import { additionalProjects, projects } from "@/data/content";
import type { ProjectCategory } from "@/types/portfolio";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import styles from "./Work.module.css";

export default function Work() {
  const groups: Array<{ title: ProjectCategory; description: string }> = [
    { title: "Data & AI", description: "Research prototypes and AI interfaces grounded in real data, evaluation, and responsible use." },
    { title: "Product Systems", description: "Full-stack products with permissions, workflows, data models, and deployment-ready architecture." },
    { title: "Client & Creative", description: "Public-facing experiences shaped around each business, audience, and conversion path." },
  ];

  return (
    <section id="work" className={styles.section} aria-labelledby="work-title">
      <div className="site-shell">
        <Reveal className={styles.heading}>
          <p className={styles.intro}>Selected work</p>
          <h2 id="work-title">From models to shipped products.</h2>
        </Reveal>

        <div className={styles.groups}>
          {groups.map((group) => (
            <section key={group.title} className={styles.group} aria-labelledby={`group-${group.title.replaceAll(" ", "-").toLowerCase()}`}>
              <Reveal className={styles.groupHeading}>
                <h3 id={`group-${group.title.replaceAll(" ", "-").toLowerCase()}`}>{group.title}</h3>
                <p>{group.description}</p>
              </Reveal>
              <div className={styles.grid}>
                {projects.filter((project) => project.category === group.title).map((project, index) => (
                  <Reveal key={project.id} delay={(index % 2) * 90}>
                    <ProjectCard project={project} />
                  </Reveal>
                ))}
              </div>
            </section>
          ))}
        </div>

        <Reveal className={styles.additional}>
          <div className={styles.additionalHeading}>
            <h3>More shipped work</h3>
            <p>Smaller builds and focused experiments that are still worth opening.</p>
          </div>
          <div className={styles.additionalList}>
            {additionalProjects.map((project) => (
              <a key={project.title} href={project.href} target="_blank" rel="noreferrer">
                <div>
                  <h4>{project.title}</h4>
                  <p>{project.description}</p>
                  <span>{project.tags.join(" · ")}</span>
                </div>
                <ArrowUpRight size={22} weight="regular" aria-hidden="true" />
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
