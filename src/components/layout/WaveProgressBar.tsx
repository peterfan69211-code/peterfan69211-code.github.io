import { useEffect, useState } from 'react';
import styles from './WaveProgressBar.module.css';

export default function WaveProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? (scrollTop / height) * 100 : 0);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.bar} style={{ width: `${progress}%` }}>
        <svg className={styles.wave} preserveAspectRatio="none" viewBox="0 0 40 4">
          <path d="M0,2 Q10,0 20,2 T40,2" />
        </svg>
      </div>
    </div>
  );
}
