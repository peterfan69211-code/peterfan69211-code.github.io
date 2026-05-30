import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { techStack, experience } from '../../data/content';
import styles from './About.module.css';

export default function About() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!glowRef.current) return;
      glowRef.current.style.transform = `translate(${e.clientX / 50}px, ${e.clientY / 50}px)`;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className={styles.page}>
      <div className={`blueprint-line ${styles.blueprint}`} aria-hidden="true" />
      <div ref={glowRef} className={`hero-glow ${styles.glow}`} aria-hidden="true" />

      <div className={`container ${styles.content}`}>
        <section className={styles.headerSection}>
          <div className={styles.badge}>
            <span className={`label-mono ${styles.badgeText}`}>Identity Matrix</span>
          </div>
          <h1 className={`font-display ${styles.title}`}>
            Architecting <span className={styles.titleAccent}>Digital</span> Ecosystems.
          </h1>
        </section>

        <section className={styles.bioSection}>
          <div className={`glass-card ${styles.monogram}`}>
            <div className={styles.monogramGradient} />
            <span className={`font-display ${styles.monogramText}`}>AV</span>
            <span className={`label-mono ${styles.monogramLabel}`}>System_User_01</span>
            <svg className={styles.monogramSvg} preserveAspectRatio="none" viewBox="0 0 100 100">
              <path d="M0 0 L100 100 M100 0 L0 100" fill="none" stroke="currentColor" strokeWidth="0.5" />
              <circle cx="50" cy="50" fill="none" r="20" stroke="currentColor" strokeWidth="0.5" />
            </svg>
          </div>

          <div className={styles.bioText}>
            <p>
              I bridge the gap between technical complexity and intuitive user experiences. My philosophy is rooted in the belief that great software is like great architecture—built on stable foundations, designed for human interaction, and capable of evolving over time.
            </p>
            <p>
              Based in the intersection of design and engineering, I specialize in building scalable frontend architectures using React, Tailwind CSS, and a meticulous attention to performance metrics.
            </p>
            <button type="button" className={`label-mono ${styles.cvBtn}`}>
              DOWNLOAD_CV.PDF
              <span className="material-symbols-outlined">download</span>
            </button>
          </div>
        </section>

        <section className={styles.stackSection}>
          <div className={styles.sectionHeader}>
            <div className={styles.sectionLine} />
            <h2 className={`label-mono ${styles.sectionTitle}`}>Core_Stack</h2>
            <div className={styles.sectionLineShort} />
          </div>
          <div className={styles.techGrid}>
            {techStack.map((tech) => (
              <div key={tech.name} className={`glass-card ${styles.techCard}`}>
                <span className={`material-symbols-outlined ${styles.techIcon}`}>{tech.icon}</span>
                <div className={`label-mono ${styles.techName}`}>{tech.name}</div>
                <div className={styles.techCategory}>{tech.category}</div>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.timelineSection}>
          <div className={styles.sectionHeader}>
            <div className={styles.sectionLineShort} />
            <h2 className={`label-mono ${styles.sectionTitle}`}>Career_Timeline</h2>
            <div className={styles.sectionLine} />
          </div>
          <div className={styles.timeline}>
            {experience.map((item) => (
              <div key={item.period} className={styles.timelineItem}>
                <div className={`${styles.timelineDot} ${item.active ? styles.timelineDotActive : ''}`} />
                <p className={`label-mono ${styles.timelinePeriod} ${item.active ? styles.periodActive : ''}`}>
                  {item.period}
                </p>
                <h3 className={`font-display ${styles.timelineTitle}`}>{item.title}</h3>
                <p className={`label-mono ${styles.timelineCompany}`}>{item.company}</p>
                <p className={styles.timelineDesc}>{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.outro}>
          <h2 className={`font-display ${styles.outroTitle}`}>Intrigued by the architecture?</h2>
          <div className={styles.outroLinks}>
            <Link to="/works" className={`label-mono ${styles.outroLink}`}>
              VIEW_PROJECTS <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
            <Link to="/contact" className={`label-mono ${styles.outroLinkMuted}`}>
              SEND_SIGNAL <span className="material-symbols-outlined">mail</span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
