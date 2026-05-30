import { Link } from 'react-router-dom';
import { projects } from '../../data/content';
import ProjectCard from '../../components/sections/ProjectCard';
import styles from './Works.module.css';

export default function Works() {
  const [featured, vertical, horizontal, split, ...minimals] = projects;

  return (
    <div className={styles.page}>
      <div className={`pattern-bg ${styles.pattern}`} aria-hidden="true" />

      <div className={`container ${styles.content}`}>
        <header className={styles.header}>
          <div>
            <p className={`label-mono ${styles.eyebrow}`}>Selected Projects</p>
            <h1 className={`font-display ${styles.title}`}>THE ARCHIVE</h1>
            <p className={styles.desc}>
              A collection of technical systems, digital experiences, and architectural explorations in code. Each project represents a leap in scalability and precision.
            </p>
          </div>
          <div className={styles.scrollHint}>
            <span className={`label-mono ${styles.scrollLabel}`}>Scroll to Explore</span>
            <div className={styles.scrollLine} />
          </div>
        </header>

        <div className={styles.grid}>
          <div className={styles.featured}>
            <ProjectCard project={featured} />
          </div>
          <div className={styles.vertical}>
            <ProjectCard project={vertical} />
          </div>
          <div className={styles.horizontal}>
            <ProjectCard project={horizontal} />
          </div>
          <div className={styles.split}>
            <ProjectCard project={split} />
          </div>
          {minimals.map((project) => (
            <div key={project.id} className={styles.minimal}>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>

        <section className={styles.cta}>
          <h3 className={`font-display ${styles.ctaTitle}`}>READY TO BUILD SOMETHING ROBUST?</h3>
          <div className={styles.ctaButtons}>
            <Link to="/contact" className={`label-mono ${styles.ctaPrimary}`}>
              Start a Project
            </Link>
            <button type="button" className={`label-mono ${styles.ctaSecondary}`}>
              Download Resume
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
