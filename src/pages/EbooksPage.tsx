import { Link } from 'react-router-dom';
import { ebooksCopy as copy, RELEASE_DATE } from '@/content';
import { usePageMeta } from '@/hooks/usePageMeta';
import { Section, SectionHeading } from '@/components/ui/Section';
import { ButtonLink } from '@/components/ui/Button';
import styles from './EbooksPage.module.css';

/**
 * The Signals Series: her three ebooks, out on RELEASE_DATE.
 *
 * Before that date the buttons read "Pre-order"; after it they read "Get",
 * decided at render time so the switch needs no deploy. Everything else is
 * her copy from the page she supplied.
 */
export function EbooksPage() {
  usePageMeta({ title: 'Ebooks', description: copy.meta });
  const out = new Date() >= RELEASE_DATE;

  return (
    <>
      <section className={styles.hero} aria-labelledby="ebooks-title">
        <div className={`container ${styles.heroInner}`}>
          <div>
            <p className={`eyebrow ${styles.heroEyebrow}`}>
              {copy.eyebrow} · {out ? copy.outLabel : copy.comingLabel}
            </p>
            <h1 id="ebooks-title" className={styles.title}>
              {copy.title} <em>{copy.titleAccent}</em>
            </h1>
            <p className={styles.intro}>{copy.intro}</p>
          </div>

          <ul className={styles.covers}>
            {copy.books.map((book) => (
              <li key={book.id}>
                <a href={`#${book.id}`}>
                  <img
                    src={book.cover.src}
                    srcSet={`${book.cover.thumb.src} ${book.cover.thumb.width}w, ${book.cover.src} ${book.cover.width}w`}
                    sizes="(min-width: 52rem) 12rem, 28vw"
                    width={book.cover.width}
                    height={book.cover.height}
                    alt={`See ${book.title}`}
                    decoding="async"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="container">
        {copy.books.map((book) => (
          <article key={book.id} id={book.id} className={styles.book}>
            <img
              className={styles.cover}
              src={book.cover.src}
              srcSet={`${book.cover.thumb.src} ${book.cover.thumb.width}w, ${book.cover.src} ${book.cover.width}w`}
              sizes="(min-width: 52rem) 20rem, 60vw"
              width={book.cover.width}
              height={book.cover.height}
              alt={book.cover.alt}
              loading="lazy"
              decoding="async"
            />
            <div className={styles.text}>
              <p className="eyebrow">{book.eyebrow}</p>
              <h2 className={styles.bookTitle}>{book.title}</h2>
              <p className={styles.subtitle}>{book.subtitle}</p>
              <p>{book.body}</p>
              <ul className={styles.includes}>
                {book.includes.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <p className={styles.quote}>{book.quote}</p>
              <p className={styles.buy}>
                <ButtonLink to={book.url}>{out ? copy.buyCta : copy.preorderCta}</ButtonLink>
                <span className={styles.price}>{book.price}</span>
              </p>
            </div>
          </article>
        ))}
      </div>

      <Section tone="surface" labelledBy="ebooks-reset">
        <div className={`container-narrow ${styles.reset}`}>
          <SectionHeading id="ebooks-reset" eyebrow={copy.reset.eyebrow} title={copy.reset.title} subtitle={copy.reset.body} />
          <Link to={copy.reset.to} className={styles.resetLink}>
            {copy.reset.cta}
          </Link>
        </div>
      </Section>

      <p className={`container ${styles.fine}`}>{copy.fine}</p>
    </>
  );
}
