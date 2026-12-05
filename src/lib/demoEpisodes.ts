import type { ChannelVideo } from '@/services/youtube';
import { capitalize, lipsumFor, lipsumParagraph, lipsumWords } from './lipsum';

/**
 * Dev-only filler for the Podcast page, so the tiered layout can be judged at
 * counts the channel has not reached yet. Visit /podcast?demo=30.
 *
 * The copy is generated, not written: hand-written filler reads as a
 * suggestion about what the client should say and tends to survive into the
 * finished site. Real videos always come first; the filler is appended after
 * them and dated backwards from the oldest real one.
 */
export function withDemoEpisodes(real: ChannelVideo[], total: number): ChannelVideo[] {
  const missing = Math.max(0, total - real.length);
  if (missing === 0) return real.slice(0, total);

  const oldest = real.length > 0 ? Date.parse(real[real.length - 1].published) : Date.now();
  const filler = Array.from({ length: missing }, (_, i) => {
    const rand = lipsumFor(i + 1);
    const title = lipsumWords(rand, 4 + (i % 4)).map(capitalize).join(' ');
    const published = new Date(oldest - (i + 1) * 7 * 86_400_000).toISOString();
    return {
      videoId: `demo-${i + 1}`,
      title: `${title} (Ep. ${String(real.length + i + 1).padStart(2, '0')})`,
      published,
      description: lipsumParagraph(rand),
    } satisfies ChannelVideo;
  });

  return [...real, ...filler];
}
