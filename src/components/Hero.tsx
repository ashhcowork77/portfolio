import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={`site-shell ${styles.inner}`}>
        <p className={styles.eyebrow}>M.Sc. Data Science Student · ML &amp; Product Builder</p>

        <div className={styles.composition}>
          <div className={styles.copy}>
            <h1 id="hero-title" className={styles.title}>Data into products.</h1>
            <p className={styles.summary}>I build machine-learning systems, analytics tools, and full-stack products that people can actually use.</p>

            <div className={styles.actions}>
              <a className="pill-button pill-button--dark" href="#work">
                See the work <ArrowUpRight size={19} weight="regular" aria-hidden="true" />
              </a>
              <a className="pill-button pill-button--light" href="#about">
                About Aston <ArrowUpRight size={19} weight="regular" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className={styles.visual} aria-label="Selected product work by Aston Rodrigues">
            <div className={`${styles.card} ${styles.cardBack}`} aria-hidden="true" />
            <div className={`${styles.card} ${styles.cardMiddle}`} aria-hidden="true" />
            <div className={`${styles.card} ${styles.cardFront}`}>
              <Image
                src="/projects/student-success-analytics.png"
                alt="Student Success Analytics faculty dashboard built by Aston Rodrigues"
                fill
                priority
                loading="eager"
                sizes="(max-width: 760px) 72vw, 320px"
                className={styles.cardImage}
              />
              <div className={styles.cardCaption}>
                <span>Aston Rodrigues</span>
                <small>Data products · ML systems</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
