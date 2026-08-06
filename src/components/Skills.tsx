import { ArrowUpRight, CaretDown } from "@phosphor-icons/react/dist/ssr";
import { skillCategories } from "@/data/content";
import Reveal from "./Reveal";
import styles from "./Skills.module.css";

export default function Skills() {
  return (
    <section id="skills" className={styles.section} aria-labelledby="skills-title">
      <div className="site-shell">
        <Reveal>
          <p className="eyebrow">Expertise</p>
          <div className={styles.list}>
            {skillCategories.map((category, index) => (
              <details key={category.title} className={styles.item} open={index === 0}>
                <summary>
                  <h2 id={index === 0 ? "skills-title" : undefined}>{category.title}</h2>
                  <CaretDown className={styles.caret} size={30} weight="regular" aria-hidden="true" />
                </summary>
                <div className={styles.panel}>
                  <p>{category.description}</p>
                  <ul>
                    {category.skills.map((skill) => <li key={skill}>{skill}</li>)}
                  </ul>
                </div>
              </details>
            ))}
          </div>

          <div className={styles.dashboardCallout}>
            <p>Explore the original interactive machine-learning dashboard and prediction demos.</p>
            <a className="pill-button pill-button--light" href="/dashboard">
              Open ML dashboard <ArrowUpRight size={19} weight="regular" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
