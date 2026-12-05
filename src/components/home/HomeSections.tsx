/**
 * Home page sections below the hero, from the client's "Gift Activation
 * alignment" mockup (ref/, Nov 2026): who it's for, mission, and the offer's
 * five steps. The five pillars are on About (Amendment 5), not here.
 * The mockup's other sections (ways to begin, book/articles/podcast teasers,
 * Join the Circle) only repeated pages the nav already reaches, so they were
 * left out. Copy lives in homeCopy (content/pages.ts).
 */
import { Link } from 'react-router-dom';
import { homeCopy } from '@/content';
import { site } from '@/config/site';
import { RichText } from '@/lib/RichText';
import { Butterfly } from './Butterfly';
import { ButtonLink } from '@/components/ui/Button';
import styles from './HomeSections.module.css';

const pad = (n: number) => String(n).padStart(2, '0');

export function HomeSections() {
  const { forYou, going, mission, workWithMe: w } = homeCopy;

  return (
    <>
      {/* Who it's for */}
      <section className={styles.band} aria-labelledby="home-for-you">
        <div className={`container ${styles.stack}`}>
          <header className={styles.head}>
            <p className={styles.eyebrow}>{forYou.eyebrow}</p>
            <h2 id="home-for-you" className={styles.h2}>
              {forYou.title}
            </h2>
          </header>
          <ol className={styles.cards}>
            {forYou.items.map((item, i) => (
              <li key={item} className={styles.card}>
                <span className={styles.number} aria-hidden="true">
                  {pad(i + 1)}
                </span>
                <p className={styles.cardText}>{item}</p>
              </li>
            ))}
          </ol>
          <div className={styles.going}>
            <p className={styles.eyebrow}>{going.eyebrow}</p>
            <p className={styles.closing}>{going.statement}</p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className={`${styles.band} ${styles.white}`} aria-labelledby="home-mission">
        <div className={`container ${styles.split}`}>
          <img
            className={styles.portrait}
            src={site.host.portrait.src}
            srcSet={`${site.host.portrait.thumb.src} ${site.host.portrait.thumb.width}w, ${site.host.portrait.src} ${site.host.portrait.width}w`}
            sizes="(min-width: 64rem) 27.5rem, 90vw"
            alt={site.host.portrait.alt}
            width={site.host.portrait.width}
            height={site.host.portrait.height}
            loading="lazy"
          />
          <div className={styles.missionCopy}>
            <p id="home-mission" className={styles.eyebrow}>
              {mission.eyebrow}
            </p>
            <p className={styles.statement}>{mission.statement}</p>
            <p className={styles.body}>{mission.body}</p>
            <p className={styles.signature}>
              <RichText value={mission.signature} />
            </p>
            <p>
              <Link to="/about" className={styles.textLink}>
                {mission.link}
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Work with me — the offer, on the homepage per Amendment 3. Butterfly
          placement copied from her mockup (.bfly.drift: 150px, left 4%, top 40px,
          opacity .25). The CTA in her mockup points at #book-talent-discovery,
          an id that does not exist in it, so it goes to the booking page. */}
      <section className={`${styles.band} ${styles.navy}`} aria-labelledby="home-wwm" id="work-with-me">
        <Butterfly className={styles.pathButterfly} />
        <div className={`container ${styles.stack}`}>
          <header className={styles.head}>
            <p className={`${styles.eyebrow} ${styles.onNavy}`}>{w.eyebrow}</p>
            <h2 id="home-wwm" className={styles.h2}>
              {w.title}
            </h2>
            <p className={styles.lede}>{w.intro}</p>
            <p className={styles.chrysalis}>{w.lede}</p>
          </header>

          <ol className={styles.pillars}>
            {w.steps.map((step, i) => (
              <li key={step.title} className={styles.pillar}>
                <span className={styles.pillarNumber} aria-hidden="true">
                  {pad(i + 1)}
                </span>
                <h3 className={styles.pillarTitle}>
                  {step.title}{' '}
                  <span className={`${styles.stepTag} ${styles.stepTagSpacer}`} aria-hidden="true">
                    {step.tag}
                  </span>
                  <span className={`${styles.stepTag} ${styles.stepTagFixed}`}>{step.tag}</span>
                </h3>
                <p className={styles.pillarBody}>{step.body}</p>
              </li>
            ))}
          </ol>

          <p className={styles.foundingNote}>{w.foundingNote}</p>

          <div className={styles.tracks}>
            {w.tracks.map((t) => (
              <article key={t.name} className={styles.track}>
                <p className={styles.badge}>{t.badge}</p>
                <p className={styles.trackLength}>{t.length}</p>
                <h3 className={styles.trackName}>{t.name}</h3>
                <p className={styles.trackTagline}>{t.tagline}</p>
                <ul className={styles.trackList}>
                  {t.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className={styles.priceRow}>
                  <span className={styles.price}>{t.price}</span>{' '}
                  <s className={styles.standard}>{t.standard}</s>
                </p>
                <p className={styles.installments}>{t.installments}</p>
              </article>
            ))}
          </div>

          <div className={styles.ctaRow}>
            <ButtonLink to={w.cta.to} variant="blush">
              {w.cta.label}
            </ButtonLink>
            <p className={styles.ctaNote}>{w.cta.note}</p>
          </div>

          <p className={styles.seminar}>
            {w.seminar.lead}{' '}
            <a href={w.seminar.url} target="_blank" rel="noopener noreferrer">
              {w.seminar.linkText}
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
