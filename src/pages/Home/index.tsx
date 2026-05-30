import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Prism from '../../components/Prism';
import styles from './Home.module.css';

export default function Home() {
  const blob1Ref = useRef<HTMLDivElement>(null);
  const blob2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const mouseX = e.clientX / window.innerWidth;
      const mouseY = e.clientY / window.innerHeight;
      const blobs = [blob1Ref.current, blob2Ref.current];

      blobs.forEach((blob, index) => {
        if (!blob) return;
        const speed = (index + 1) * 20;
        blob.style.transform = `translate(${mouseX * speed}px, ${mouseY * speed}px)`;
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className={`geometric-bg ${styles.page}`}>
      <section className={styles.hero}>
        <div className={styles.prismWrap} aria-hidden="true">
          <Prism
            animationType="rotate"
            timeScale={0.5}
            height={3.5}
            baseWidth={5.5}
            scale={3.6}
            hueShift={0}
            colorFrequency={1}
            noise={0}
            glow={1}
            suspendWhenOffscreen
          />
        </div>

        <div className={styles.bgDecor} aria-hidden="true">
          <div ref={blob1Ref} className={styles.blob1} />
          <div ref={blob2Ref} className={styles.blob2} />
          <div className={styles.ruleV} />
          <div className={styles.ruleH} />
        </div>

        <div className={styles.heroContent}>
          <p className={`label-mono ${styles.eyebrow}`}>EST. 2024 / SYSTEMS DESIGNER</p>
          <h1 className={`font-display ${styles.headline}`}>
            <span>LET&apos;S CODING</span>
            <span className="hero-gradient-text">IN THE FUTURE</span>
          </h1>
          <div className={styles.ctaWrap}>
            <Link to="/contact" className={styles.cta}>
              <span className={styles.ctaFill} />
              <span className={`label-mono ${styles.ctaText}`}>Contact Me</span>
            </Link>
          </div>
        </div>

        <div className={styles.scrollHint}>
          <span className={`label-mono ${styles.scrollLabel}`}>Explore Journey</span>
          <div className={`${styles.scrollLine} scroll-indicator`} />
        </div>
      </section>

      <section className="container">
        <div className={styles.divider} />
      </section>
    </div>
  );
}
