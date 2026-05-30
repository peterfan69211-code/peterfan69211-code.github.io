import type { Project } from '../../types';
import styles from './ProjectCard.module.css';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const isSplit = project.variant === 'split';
  const isMinimal = project.variant === 'minimal';
  const gradient = project.gradient ?? 'default';
  const thumbClass = [
    styles.thumb,
    isSplit && styles.thumbSplit,
    isMinimal && styles.thumbMinimal,
    gradient === 'default' && 'abstract-gradient',
    gradient === 'alt' && 'abstract-gradient-alt',
    gradient === 'surface' && styles.thumbSurface,
    gradient === 'secondary' && styles.thumbSecondary,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <article className={`glass-card ${styles.card} ${isSplit ? styles.cardSplit : ''}`}>
      <div className={thumbClass}>
        {project.variant === 'featured' && (
          <div className={styles.featuredDecor} aria-hidden="true">
            <div className={styles.pulseRing} />
            <div className={styles.rotateSquare} />
          </div>
        )}
        {project.variant === 'vertical' && (
          <div className={styles.lineDecor} aria-hidden="true">
            <div className={styles.line} />
            <div className={`${styles.line} ${styles.line75}`} />
            <div className={`${styles.line} ${styles.line50}`} />
          </div>
        )}
        {project.variant === 'horizontal' && (
          <div className={styles.gridDecor} aria-hidden="true">
            <div className={styles.gridCellFilled} />
            <div className={styles.gridCellOutline} />
            <div className={styles.gridCellFilled} />
            <div className={styles.gridCellOutline} />
          </div>
        )}
        <span className={`material-symbols-outlined ${styles.icon}`}>{project.icon}</span>
      </div>

      <div className={`${styles.body} ${isSplit ? styles.bodySplit : ''}`}>
        {project.tags.length > 0 && (
          <div className={styles.tags}>
            {project.tags.map((tag) => (
              <span key={tag} className={`label-mono ${styles.tag}`}>
                {tag}
              </span>
            ))}
          </div>
        )}
        <h2 className={`font-display ${styles.title} ${isMinimal ? styles.titleSm : ''}`}>
          {project.title}
        </h2>
        <p className={styles.desc}>{project.description}</p>
        {project.linkLabel && (
          project.variant === 'vertical' ? (
            <a href="#" className={`label-mono ${styles.link}`}>
              {project.linkLabel}
            </a>
          ) : (
            <button type="button" className={`label-mono ${styles.btn}`}>
              {project.linkLabel}
              {project.variant === 'featured' && (
                <span className="material-symbols-outlined">arrow_forward</span>
              )}
            </button>
          )
        )}
      </div>
    </article>
  );
}
