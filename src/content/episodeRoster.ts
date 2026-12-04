/**
 * The published episode roster, exactly as the client listed it in the
 * developer change list (Podcast, item 1). Dates are hers; they have not been
 * verified against the channel feed, which is unreachable from this machine.
 *
 * Episodes with a write-up on this site carry a `slug` and link to it. The
 * rest are listed for completeness and reached through the channel links.
 */
export interface RosterEntry {
  label: string;
  title: string;
  /** ISO date, as supplied by the client. */
  date: string;
  /** Set when the episode has a page here. */
  slug?: string;
  /** The show trailer: listed apart from the numbered episodes. */
  trailer?: true;
}

export const episodeRoster: RosterEntry[] = [
  { label: 'Ep. 01', title: 'Paola Roman', date: '2026-09-18', slug: 'episode-01' },
  { label: 'Ep. 02', title: 'K. A. Hickling', date: '2026-10-06' },
  { label: 'Ep. 03', title: 'Loy Harper, Part 1', date: '2026-10-07' },
  { label: 'Ep. 04', title: 'Loy Harper, Part 2', date: '2026-10-09' },
  { label: 'Ep. 05', title: 'Tracey Parker', date: '2026-10-22' },
  { label: 'Ep. 06', title: 'Stina', date: '2026-10-27' },
  { label: 'Trailer', title: 'Let’s Talk for a Bit', date: '2026-10-30', trailer: true },
  { label: 'Ep. 07', title: 'Karen Patwa', date: '2026-11-10' },
];
