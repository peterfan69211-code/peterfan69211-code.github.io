import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { navItems, siteName, siteVersion } from '../../data/navigation';
import styles from './Navbar.module.css';

export default function Navbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className={`glass-nav ${styles.nav}`}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo}>
          <span className={styles.logoBold}>{siteName}</span>
          <span className={styles.logoLight}>{siteVersion}</span>
        </Link>

        <ul className={`${styles.links} ${menuOpen ? styles.linksOpen : ''}`}>
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`label-mono ${styles.link} ${
                  location.pathname === item.path ? styles.linkActive : ''
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className={styles.menuBtn}
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="material-symbols-outlined">menu</span>
        </button>
      </div>
    </nav>
  );
}
