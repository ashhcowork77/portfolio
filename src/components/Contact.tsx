import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { personalInfo } from "@/data/content";
import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <footer id="contact" className={styles.footer}>
      <div className={`site-shell ${styles.inner}`}>
        <div className={styles.top}>
          <div>
            <h2>Get in touch</h2>
            <p className={styles.muted}>Email me about a project or collaboration.</p>
            <a className="pill-button pill-button--light" href={`mailto:${personalInfo.email}`}>
              Email Aston <ArrowUpRight size={20} weight="regular" aria-hidden="true" />
            </a>
          </div>

          <nav className={styles.links} aria-label="Social links">
            <a href={personalInfo.github} target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight size={18} weight="regular" aria-hidden="true" />
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <ArrowUpRight size={18} weight="regular" aria-hidden="true" />
            </a>
            <a href={`mailto:${personalInfo.email}`}>
              Email <ArrowUpRight size={18} weight="regular" aria-hidden="true" />
            </a>
          </nav>
        </div>

        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} Aston Rodrigues</span>
          <span>M.Sc. Data Science Student · ML &amp; Product Builder · Goa, India</span>
        </div>
      </div>
    </footer>
  );
}
