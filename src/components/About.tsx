import { ArrowUpRight, MapPin } from "@phosphor-icons/react/dist/ssr";
import { personalInfo } from "@/data/content";
import Reveal from "./Reveal";
import styles from "./About.module.css";

export default function About() {
  return (
    <section id="about" className={styles.section} aria-labelledby="about-title">
      <div className="site-shell">
        <Reveal className={styles.story}>
          <p className="eyebrow">My story</p>
          <div>
            <h2 id="about-title">
              I’m Aston Rodrigues, a second-year M.Sc. Data Science student and ML product builder who enjoys taking an idea from messy information to a product people can actually use.
            </h2>
            <p>
              My work moves between machine learning, analytics, and full-stack product engineering. I care about rigorous thinking, clear interfaces, and shipping systems that make complex decisions feel simple.
            </p>
          </div>
          <a className="pill-button pill-button--light" href={`mailto:${personalInfo.email}`}>
            Get in touch <ArrowUpRight size={19} weight="regular" aria-hidden="true" />
          </a>
        </Reveal>

        <Reveal className={styles.details} delay={100}>
          <div className={styles.location}>
            <MapPin size={20} weight="regular" aria-hidden="true" />
            <span>{personalInfo.location}</span>
          </div>
          <div className={styles.education}>
            {personalInfo.education.map((item) => (
              <article key={item.degree}>
                <span>{item.year}</span>
                <h3>{item.degree}</h3>
                <p>{item.institution}</p>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
