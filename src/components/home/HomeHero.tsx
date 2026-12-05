import { useId } from 'react';
import { homeCopy } from '@/content';
import { Butterfly } from './Butterfly';
import { ButtonLink, buttonClass } from '@/components/ui/Button';
import { useKitRequest } from '@/components/circleStarter/useKitRequest';
import styles from './HomeHero.module.css';

/**
 * Home page hero: positioning on the left, the free-kit panel on the right.
 *
 * Structure follows the client's v3 mockup; the styling is this site's own.
 * The booking button goes to /book-a-consultation, which explains the session
 * before handing off to her Calendly. Her mockup anchors it to an on-page
 * offer block (href="#book-talent-discovery") that does not exist here yet;
 * swap the path for that anchor once the Work With Me section lands.
 *
 * The kit form posts to /api/kit-request through the same hook as the gate
 * screen and the book waitlist: the address gets a signed link to the journal
 * by email. Still unresolved is whether “The Golden Handcuffs Reset” is the
 * existing seven days renamed or seven new ones — that changes the journal's
 * text, not this form.
 */
export function HomeHero() {
  const { hero } = homeCopy;
  const { kit } = hero;
  const { email, setEmail, status, notice, submit } = useKitRequest('kit');
  const inputId = useId();
  const noticeId = useId();

  return (
    <section className={styles.hero} aria-labelledby="home-title">
      <Butterfly className={styles.butterfly} />
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{hero.eyebrow}</p>
          <h1 id="home-title" className={styles.title}>
            {hero.title} <span className={styles.accent}>{hero.titleAccent}</span>
          </h1>
          <p className={styles.body}>{hero.body}</p>
        </div>

        {/* id matches her mockup's anchor: About links here with /#reset. */}
        <aside id="reset" className={styles.kit} aria-labelledby="home-kit-title">
          <p className={styles.kitEyebrow}>{kit.eyebrow}</p>
          <h2 id="home-kit-title" className={styles.kitTitle}>
            {kit.title}
          </h2>
          <p className={styles.kitBlurb}>{kit.blurb}</p>

          <form onSubmit={submit} noValidate aria-label={kit.cta}>
            <label htmlFor={inputId} className={styles.kitLabel}>
              {kit.label}
            </label>
            <input
              id={inputId}
              className={styles.kitInput}
              type="email"
              name="email"
              autoComplete="email"
              inputMode="email"
              placeholder={kit.placeholder}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={status === 'error'}
              aria-describedby={notice ? noticeId : undefined}
              disabled={status === 'sent'}
            />

            <div className={styles.kitActions}>
              <button
                type="submit"
                className={buttonClass('blush')}
                disabled={status === 'sending' || status === 'sent'}
              >
                {status === 'sending' ? 'Sending…' : kit.cta}
              </button>
              <ButtonLink to="/book-a-consultation" variant="primary">
                {kit.secondaryCta}
              </ButtonLink>
            </div>
          </form>

          <p
            id={noticeId}
            className={styles.kitNotice}
            role="status"
            aria-live="polite"
            data-tone={status}
            hidden={!notice}
          >
            {notice}
          </p>
        </aside>
      </div>
    </section>
  );
}
