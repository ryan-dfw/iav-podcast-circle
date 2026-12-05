import styles from './EpisodeCard.module.css';
import skeleton from './Skeleton.module.css';

/**
 * Placeholder in the shape of an EpisodeCard, shown while the channel feed
 * loads. Same grid, same paddings, same 16/9 media box, so the cards do not
 * jump when the real ones arrive.
 */
export function EpisodeCardSkeleton() {
  return (
    <article className={`${styles.card} ${skeleton.card}`} aria-hidden="true">
      <div className={`${styles.media} ${skeleton.block}`} />
      <div className={styles.body}>
        <span className={`${skeleton.line} ${skeleton.meta}`} />
        <span className={`${skeleton.line} ${skeleton.title}`} />
        <span className={`${skeleton.line} ${skeleton.titleShort}`} />
        <span className={`${skeleton.line} ${skeleton.text}`} />
        <span className={`${skeleton.line} ${skeleton.textShort}`} />
        <span className={`${skeleton.line} ${skeleton.more}`} />
      </div>
    </article>
  );
}
