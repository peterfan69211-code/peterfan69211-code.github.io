import { contactMethods } from '../../data/content';
import styles from './Contact.module.css';

export default function Contact() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={`glass-card ${styles.card}`}>
          <div className={styles.avatarWrap}>
            <div className={styles.avatarRing} />
            <div className={styles.avatar}>
              <div className="geometric-pattern" />
              <span className={`font-display ${styles.avatarLetter}`}>A</span>
            </div>
          </div>

          <div className={styles.header}>
            <h1 className={`font-display ${styles.title}`}>Let&apos;s build together.</h1>
            <p className={styles.subtitle}>
              Currently open for select freelance opportunities and technical architecture consulting.
            </p>
          </div>

          <ul className={styles.list}>
            {contactMethods.map((method) => (
              <li key={method.platform}>
                {method.href ? (
                  <a
                    href={method.href}
                    className={`${styles.item} ${styles.itemLink}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <ContactItemContent method={method} />
                    <span className="material-symbols-outlined">arrow_outward</span>
                  </a>
                ) : (
                  <div className={styles.item}>
                    <ContactItemContent method={method} />
                    {method.action === 'copy' && (
                      <button type="button" className={styles.actionBtn} aria-label="Copy">
                        <span className="material-symbols-outlined">content_copy</span>
                      </button>
                    )}
                    {method.action === 'qr' && (
                      <button type="button" className={styles.actionBtn} aria-label="Show QR">
                        <span className="material-symbols-outlined">qr_code_2</span>
                      </button>
                    )}
                  </div>
                )}
              </li>
            ))}
          </ul>

          <button type="button" className={`label-mono ${styles.messageBtn}`}>
            SEND A MESSAGE
          </button>
        </div>
      </main>
    </div>
  );
}

function ContactItemContent({ method }: { method: (typeof contactMethods)[0] }) {
  return (
    <div className={styles.itemContent}>
      <div className={styles.itemIcon}>
        <span className="material-symbols-outlined">{method.icon}</span>
      </div>
      <div>
        <p className={`label-mono ${styles.itemPlatform}`}>{method.platform}</p>
        <p className={styles.itemValue}>{method.value}</p>
      </div>
    </div>
  );
}
