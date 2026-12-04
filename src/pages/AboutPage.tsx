import { Link } from 'react-router-dom';
import { aboutCopy } from '@/content';
import { site } from '@/config/site';
import { usePageMeta } from '@/hooks/usePageMeta';
import { Butterfly } from '@/components/home/Butterfly';
import styles from './AboutPage.module.css';

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * About — her v3 mockup's about.html: dark intro, the first-person story, the
 * five pillars as her own journey (Amendment 5), and the ladder as four cards
 * (change list line 47). Her mockup shows a placeholder block where the
 * portrait goes; the real photograph is used instead.
 */
export function AboutPage() {
  const c = aboutCopy;
  usePageMeta({ title: 'About', description: c.intro });

  return (
    <>
      <section className={styles.hero} aria-labelledby="about-title">
        <Butterfly className={styles.heroButterfly} />
        <div className={`container ${styles.heroInner}`}>
          <p className={styles.heroEyebrow}>{c.eyebrow}</p>
          <h1 id="about-title" className={styles.heroTitle}>
            {c.title}
          </h1>
          <p className={styles.heroLead}>{c.intro}</p>
        </div>
      </section>

      <section className={styles.story} aria-labelledby="story-title">
        <div className={`container ${styles.storyGrid}`}>
          <figure className={styles.portraitFrame}>
            <img
              src={site.host.portrait.src}
              srcSet={`${site.host.portrait.thumb.src} ${site.host.portrait.thumb.width}w, ${site.host.portrait.src} ${site.host.portrait.width}w`}
              sizes="(min-width: 52rem) 30rem, 90vw"
              alt={site.host.portrait.alt}
              width={site.host.portrait.width}
              height={site.host.portrait.height}
            />
          </figure>
          <div className={styles.storyText}>
            <p id="story-title" className="eyebrow">
              {c.story.eyebrow}
            </p>
            {c.story.paragraphs.map((p) => (
              <p key={p} className={styles.storyParagraph}>
                {p}
              </p>
            ))}
            <p className={styles.storyClosing}>{c.story.closing}</p>
            <p className={styles.career}>{c.story.career}</p>
            <p className={styles.byline}>{c.story.byline}</p>
          </div>
        </div>
      </section>

      <section className={styles.framework} aria-labelledby="framework-title">
        <Butterfly className={styles.frameworkButterfly} />
        <div className={`container ${styles.frameworkInner}`}>
          <p className={`${styles.heroEyebrow} ${styles.onNavy}`}>{c.framework.eyebrow}</p>
          <h2 id="framework-title" className={styles.h2}>
            {c.framework.title}
          </h2>
          <p className={styles.frameworkLede}>{c.framework.lede}</p>
          <ol className={styles.pillars}>
            {c.framework.items.map((item, i) => (
              <li key={item.title} className={styles.pillar}>
                <span className={styles.pillarNumber} aria-hidden="true">
                  {pad(i + 1)}
                </span>
                <h3 className={styles.pillarTitle}>
                  {item.title}{' '}
                  {/* In-flow copy is invisible and preserves the line breaks;
                      the visible tag is taken out of flow so all five align. */}
                  <span className={`${styles.pillarTag} ${styles.pillarTagSpacer}`} aria-hidden="true">
                    {item.tag}
                  </span>
                  <span className={`${styles.pillarTag} ${styles.pillarTagFixed}`}>{item.tag}</span>
                </h3>
                <p className={styles.pillarBody}>{item.body}</p>
              </li>
            ))}
          </ol>
          <p className={styles.frameworkLink}>
            {c.framework.link.before}
            <Link to={c.framework.link.to}>{c.framework.link.text}</Link>
          </p>
        </div>
      </section>

      <section className={styles.next} aria-labelledby="next-title">
        <div className={`container ${styles.nextInner}`}>
          <p className="eyebrow">{c.next.eyebrow}</p>
          <h2 id="next-title" className={styles.h2}>
            {c.next.title}
          </h2>
          <div className={styles.cards}>
            {c.next.cards.map((card, i) => (
              <article
                key={card.title}
                className={[styles.card, card.feature ? styles.cardFeature : '', i === 0 ? styles.cardFirst : '']
                  .filter(Boolean)
                  .join(' ')}
              >
                <p className={styles.cardStep}>
                  <span className={styles.cardNumber} aria-hidden="true">
                    {pad(i + 1)}
                  </span>
                  <span className={styles.cardMeta}>{card.meta}</span>
                </p>
                <h3 className={styles.cardTitle}>{card.title}</h3>
                <p className={styles.cardBody}>{card.body}</p>
                <Link to={card.to} className={styles.cardLink}>
                  {card.cta}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
