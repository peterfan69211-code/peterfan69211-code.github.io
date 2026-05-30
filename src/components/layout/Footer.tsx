import styles from './Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span className={`label-mono ${styles.brand}`}>ARCHITECT.V1</span>
        <p className={`label-mono ${styles.copy}`}>
          © {year} DESIGNED BY ARCHITECT. ALL RIGHTS RESERVED.
        </p>
        <div className={styles.social}>
          <a href="https://github.com" className={`label-mono ${styles.socialLink}`} target="_blank" rel="noreferrer">
            GITHUB
          </a>
          <a href="https://linkedin.com" className={`label-mono ${styles.socialLink}`} target="_blank" rel="noreferrer">
            LINKEDIN
          </a>
          <a href="#" className={`label-mono ${styles.socialLink}`}>
            SOURCE
          </a>
        </div>
      </div>
    </footer>
  );
}
