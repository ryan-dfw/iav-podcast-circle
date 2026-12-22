import { Link } from 'react-router-dom';
import { bookCopy as book } from '@/content';
import { RichText } from '@/lib/RichText';
import { site } from '@/config/site';
import { usePageMeta } from '@/hooks/usePageMeta';
import { BookSignup } from '@/components/book/BookSignup';
import { CtaLadder } from '@/components/ui/CtaLadder';
import styles from './BookPage.module.css';

export function BookPage() {
  usePageMeta({ title: `${book.title} — The Book`, description: book.subtitle });

  return (
    <>
      <section className={`container ${styles.layout}`} aria-labelledby="book-title">
        <img
          className={styles.cover}
          src={book.cover.src}
          srcSet={`${book.cover.thumb.src} ${book.cover.thumb.width}w, ${book.cover.src} ${book.cover.width}w`}
          sizes="(min-width: 52rem) 24rem, 80vw"
          width={book.cover.width}
          height={book.cover.height}
          alt={book.cover.alt}
          decoding="async"
        />

        <div className={styles.text}>
          <p className="eyebrow">{book.eyebrow}</p>
          <h1 id="book-title" className={styles.title}>
            {book.title}
          </h1>
          <p className={styles.subtitle}>{book.subtitle}</p>
          <p className={styles.author}>
            <img
              className={styles.authorPhoto}
              src={site.host.bookPortrait.src}
              srcSet={`${site.host.bookPortrait.thumb.src} ${site.host.bookPortrait.thumb.width}w, ${site.host.bookPortrait.src} ${site.host.bookPortrait.width}w`}
              sizes="2.5rem"
              alt=""
              width={site.host.bookPortrait.width}
              height={site.host.bookPortrait.height}
            />
            By {book.author}
          </p>
          {book.description.map((p) => (
            <p key={p} className={styles.description}>
              {p}
            </p>
          ))}
          <p className={styles.offerLine}>
            <RichText value={book.offerLine} />
          </p>
          <dl className={styles.details}>
            {book.details.map((d) => (
              <div key={d.label}>
                <dt>{d.label}</dt>
                <dd>{d.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <p className={`container ${styles.ebooksLine}`}>
        {book.ebooks.lead} <Link to={book.ebooks.to}>{book.ebooks.linkText}</Link>
      </p>

      <BookSignup />

      {/* Global #2: the book page otherwise offers no way into the ladder. */}
      <CtaLadder tone="surface" />
    </>
  );
}
