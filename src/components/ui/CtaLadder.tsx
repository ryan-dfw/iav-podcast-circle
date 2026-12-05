import { Link } from 'react-router-dom';
import { ctaLadder } from '@/content';
import { Section } from './Section';
import styles from './CtaLadder.module.css';

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * The sitewide call-to-action ladder, in the order the change list sets out
 * (Global #2): the free kit, then the conversation, then the offer. Shown on
 * pages that would otherwise end with no way forward, or with Calendly as the
 * only way forward.
 */
export function CtaLadder({ tone = 'mist' }: { tone?: 'mist' | 'surface' | 'plain' }) {
  return (
    <Section tone={tone} labelledBy="ladder-title" tight>
      <div className="container">
        <p className="eyebrow">{ctaLadder.eyebrow}</p>
        <h2 id="ladder-title" className={styles.title}>
          {ctaLadder.title}
        </h2>
        <ol className={styles.steps}>
          {ctaLadder.steps.map((step, i) => (
            <li key={step.title} className={styles.step}>
              <p className={styles.meta}>
                <span className={styles.number} aria-hidden="true">
                  {pad(i + 1)}
                </span>
                <span>{step.meta}</span>
              </p>
              <h3 className={styles.name}>{step.title}</h3>
              <p className={styles.body}>{step.body}</p>
              <Link to={step.to} className={styles.link}>
                {step.cta}
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
