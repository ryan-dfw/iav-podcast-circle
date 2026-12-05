import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { episodeRoster, getEpisodes, podcastCopy } from '@/content';
import { mailto, site } from '@/config/site';
import { integrations } from '@/config/integrations';
import { usePageMeta } from '@/hooks/usePageMeta';
import { useLatestVideos } from '@/hooks/useLatestVideos';
import { formatDate } from '@/lib/format';
import { withDemoEpisodes } from '@/lib/demoEpisodes';
import { Section, SectionHeading } from '@/components/ui/Section';
import { EpisodeCard } from '@/components/podcast/EpisodeCard';
import { VideoCard } from '@/components/podcast/VideoCard';
import { EpisodeCardSkeleton } from '@/components/podcast/EpisodeCardSkeleton';
import skeleton from '@/components/podcast/Skeleton.module.css';
import { youtubeThumb, youtubeWatchUrl } from '@/components/podcast/YouTubeEmbed';
import { HumanCapsule } from '@/components/podcast/HumanCapsule';
import { YouTubeEmbed } from '@/components/podcast/YouTubeEmbed';
import { ButtonLink } from '@/components/ui/Button';
import { CtaLadder } from '@/components/ui/CtaLadder';
import styles from './pages.module.css';

/**
 * Splits a trailing episode marker off a video title, so the title can
 * truncate while the number stays legible: "… | Karen Patwa (Ep. 07)".
 */
function splitEpisodeNumber(title: string): { name: string; marker?: string } {
  const match = title.match(/^(.*?)\s*(\((?:ep\.?|episode)\s*[^)]+\))\s*$/i);
  return match ? { name: match[1], marker: match[2] } : { name: title };
}

/** Full cards for the newest few; everything after that is a thumbnail row. */
const FEATURED = 4;
/** Thumbnails after the featured cards; everything beyond this is a text row.
    Four and four: the text list starts once the run passes eight. */
const COMPACT_MAX = 4;
/** Widest thumbnail row. Counts are rounded down to this so no row is short. */
const COMPACT_COLUMNS = 4;
/** Text rows per page. The list scrolls inside a fixed box and pages beyond
    this, so the page height no longer grows with the back catalogue. */
const PAGE_SIZE = 12;

/**
 * Podcast hub: every published video from the channel, plus Be a Guest.
 *
 * Change list, Podcast item 1 asks for the complete episode list, so the page
 * shows all of them rather than a fixed three. The static roster she supplied
 * is the fallback for when the feed cannot be reached.
 */
export function PodcastPage() {
  usePageMeta({ title: 'Podcast', description: podcastCopy.lead });
  const episodes = getEpisodes();
  const latest = useLatestVideos();
  // The trailer is not a numbered episode, so it sits outside the list.
  const trailer = episodeRoster.find((e) => e.trailer);
  const numbered = episodeRoster.filter((e) => !e.trailer);
  const real = latest.status === 'ready' ? latest.videos : [];
  // Dev only: /podcast?demo=30 pads the run with generated filler so the
  // tiers can be seen at counts the channel has not reached. Never in a build.
  const demo =
    import.meta.env.MODE === 'production' ? 0 : Number(new URLSearchParams(window.location.search).get('demo'));
  const feed = demo > 0 ? withDemoEpisodes(real, demo) : real;
  // The trailer is promoted out of the run and shown on its own above it.
  const trailerVideo = feed.find((v) => /\btrailer\b/i.test(v.title));
  const all = trailerVideo ? feed.filter((v) => v !== trailerVideo) : feed;
  const featured = all.slice(0, FEATURED);
  // Round the thumbnail count down to a full row: a remainder of one or two
  // would leave a short line, so it drops into the text list instead.
  const after = Math.max(0, all.length - FEATURED);
  const compactCount = Math.min(COMPACT_MAX, Math.floor(after / COMPACT_COLUMNS) * COMPACT_COLUMNS);
  const compact = all.slice(FEATURED, FEATURED + compactCount);
  // Everything else, still one click away: no episode is listed without a link.
  const listed = all.slice(FEATURED + compactCount);
  const pages = Math.max(1, Math.ceil(listed.length / PAGE_SIZE));
  const [page, setPage] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  // A shorter feed can leave the current page out of range (demo param, or a
  // fallback render), so clamp rather than render an empty list.
  const current = Math.min(page, pages - 1);
  const paged = listed.slice(current * PAGE_SIZE, current * PAGE_SIZE + PAGE_SIZE);
  // Paging while scrolled down would otherwise land mid-list.
  useEffect(() => {
    listRef.current?.scrollTo({ top: 0 });
  }, [current]);

  return (
    <>
      <div className={`container ${styles.intro}`}>
        <SectionHeading id="podcast-title" as="h1" eyebrow={site.podcast.showName} title={podcastCopy.title} />
        <p className={styles.lead}>{podcastCopy.lead}</p>
        <p className={styles.offerLine}>{podcastCopy.offerLine}</p>

        {/* The trailer is the page's entry point for a cold visitor: it leads,
            and the player loads nothing from YouTube until it is pressed. */}
        {/* While the feed is in flight the player's box is held open at the
            same size, so the Episodes band below does not get shoved down. */}
        {latest.status === 'loading' && (
          <div className={styles.trailerPlayer}>
            <div className={`${skeleton.block} ${skeleton.player}`} aria-hidden="true" />
            <p className={styles.trailerCaption}>{podcastCopy.listen.trailerCta}</p>
          </div>
        )}
        {trailerVideo && (
          <div className={styles.trailerPlayer}>
            <YouTubeEmbed kind="video" videoId={trailerVideo.videoId} />
            <p className={styles.trailerCaption}>{podcastCopy.listen.trailerCta}</p>
          </div>
        )}

      </div>

      <Section tone="surface" labelledBy="episodes-title" className={styles.episodesSection}>
        <div className="container">
          <SectionHeading id="episodes-title" title="Episodes" />
          <p className={styles.listenLine}>
            Listen on{' '}
            <a href={integrations.youtube.channelUrl} target="_blank" rel="noopener noreferrer">
              YouTube
            </a>{' '}
            or{' '}
            <a href={integrations.spotify.showUrl} target="_blank" rel="noopener noreferrer">
              Spotify
            </a>
            .
          </p>
          <div className={styles.episodes} aria-busy={latest.status === 'loading'}>
            {/* Placeholders in the cards' own shape, so nothing shifts when
                the feed arrives. The count matches the featured row. */}
            {latest.status === 'loading' &&
              Array.from({ length: FEATURED }, (_, i) => <EpisodeCardSkeleton key={i} />)}
            {latest.status === 'ready' &&
              featured.map((video) => {
                // Episodes with a write-up here link to it; the rest open on YouTube.
                const written = episodes.find((e) => e.video?.videoId === video.videoId);
                return written ? (
                  <EpisodeCard key={video.videoId} episode={written} />
                ) : (
                  <VideoCard key={video.videoId} video={video} />
                );
              })}
            {latest.status === 'error' &&
              episodes.map((ep) => <EpisodeCard key={ep.slug} episode={ep} />)}
          </div>

          {/* Everything after the first few, as thumbnails. The row grows to
              fill, so a short last line stretches instead of leaving holes. */}
          {compact.length > 0 && (
            <ul className={styles.compact}>
              {compact.map((video) => {
                const written = episodes.find((e) => e.video?.videoId === video.videoId);
                const href = written ? `/podcast/${written.slug}` : youtubeWatchUrl(video.videoId);
                const external = !written;
                return (
                  <li key={video.videoId} className={styles.compactItem}>
                    <a
                      className={styles.compactLink}
                      href={href}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      <img
                        className={styles.compactThumb}
                        src={youtubeThumb(video.videoId)}
                        alt=""
                        loading="lazy"
                        decoding="async"
                      />
                      <span className={styles.compactTitle}>{video.title}</span>
                      <time className={styles.compactDate} dateTime={video.published}>
                        {formatDate(video.published)}
                      </time>
                      {external && <span className="visually-hidden"> (opens on YouTube in a new tab)</span>}
                    </a>
                  </li>
                );
              })}
            </ul>
          )}

          {listed.length > 0 && (
            <>
              <div className={styles.rosterScroll} ref={listRef}>
                <ol className={`${styles.roster} ${styles.rosterFeed}`}>
                  {paged.map((video) => {
                    const written = episodes.find((e) => e.video?.videoId === video.videoId);
                    const href = written ? `/podcast/${written.slug}` : youtubeWatchUrl(video.videoId);
                    const { name, marker } = splitEpisodeNumber(video.title);
                    return (
                      <li key={video.videoId} className={styles.rosterRow}>
                        <span className={styles.rosterName}>
                          {written ? (
                            <Link to={href} title={video.title}>
                              {name}
                            </Link>
                          ) : (
                            <a href={href} title={video.title} target="_blank" rel="noopener noreferrer">
                              {name}
                              <span className="visually-hidden"> (opens on YouTube in a new tab)</span>
                            </a>
                          )}
                        </span>
                        {marker && <span className={styles.rosterEp}>{marker}</span>}
                        <time className={styles.rosterDate} dateTime={video.published}>
                          {formatDate(video.published)}
                        </time>
                      </li>
                    );
                  })}
                </ol>
              </div>

              {pages > 1 && (
                <nav className={styles.pager} aria-label="Episode list pages">
                  <button
                    type="button"
                    className={styles.pagerBtn}
                    onClick={() => setPage(current - 1)}
                    disabled={current === 0}
                  >
                    Previous
                  </button>
                  <span className={styles.pagerCount}>
                    Page {current + 1} of {pages}
                  </span>
                  <button
                    type="button"
                    className={styles.pagerBtn}
                    onClick={() => setPage(current + 1)}
                    disabled={current === pages - 1}
                  >
                    Next
                  </button>
                </nav>
              )}
            </>
          )}

          {/* Change list, Podcast item 1 is satisfied above: every published
              episode is listed and linked. Her static run is the fallback for
              when the feed cannot be reached, so the page is never empty. */}
          {latest.status === 'error' && (
            <>
          <h3 className={styles.rosterTitle}>{podcastCopy.rosterTitle}</h3>
          {trailer && (
            <p className={styles.trailerRow}>
              <span className={styles.trailerLabel}>{trailer.label}</span>
              <span className={styles.trailerName}>{trailer.title}</span>
              <time className={styles.rosterDate} dateTime={trailer.date}>
                {formatDate(trailer.date)}
              </time>
            </p>
          )}
          <ol className={styles.roster}>
            {numbered.map((e) => (
              <li key={e.label + e.title} className={styles.rosterRow}>
                <span className={styles.rosterLabel}>{e.label}</span>
                <span className={styles.rosterName}>
                  {e.slug ? <Link to={`/podcast/${e.slug}`}>{e.title}</Link> : e.title}
                </span>
                <time className={styles.rosterDate} dateTime={e.date}>
                  {formatDate(e.date)}
                </time>
              </li>
            ))}
          </ol>
            </>
          )}

        </div>
      </Section>

      <HumanCapsule />

      {/* Global #2: this page otherwise ends with the header's Calendly
          button as its only call to action. */}
      <CtaLadder />

      <Section tone="blush" labelledBy="guest-title">
        <div className={`container-narrow ${styles.centerStack}`}>
          <SectionHeading id="guest-title" title={podcastCopy.guest.title} subtitle={podcastCopy.guest.body} />
          <div className={styles.guestActions}>
            <ButtonLink to={mailto('Be a Guest — IAV Circle')} variant="mauve">
              {podcastCopy.guest.cta}
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
