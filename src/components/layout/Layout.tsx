import { useRef, type RefObject } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Crosshair from '../Crosshair';
import Navbar from './Navbar';
import Footer from './Footer';
import WaveProgressBar from './WaveProgressBar';
import styles from './Layout.module.css';

export default function Layout() {
  const location = useLocation();
  const containerRef = useRef<HTMLDivElement>(null);
  const showCrosshair = location.pathname !== '/';

  return (
    <div
      ref={containerRef}
      className={`${styles.wrapper} ${showCrosshair ? styles.withCrosshair : ''}`}
    >
      {showCrosshair && (
        <Crosshair containerRef={containerRef as RefObject<HTMLElement>} color="#151c27" />
      )}
      <WaveProgressBar />
      <Navbar />
      <main className={styles.main} key={location.pathname}>
        <div className="page-enter">
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  );
}
