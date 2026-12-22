/**
 * Smoke-tests a Netlify deploy preview (or any deployment) of this site.
 *
 *   node scripts/preview-check.mjs            # the open PR for this branch
 *   node scripts/preview-check.mjs 5          # a PR number
 *   node scripts/preview-check.mjs https://…  # any base URL
 *
 * Node's own fetch does the work, so nothing here depends on PATH or on
 * curl/awk/grep being visible to a non-interactive shell.
 *
 * It judges only what a machine can: status codes, redirect targets, and the
 * HTML the server sends before React runs. What needs rendering is listed at
 * the end to look at.
 */
import { execFileSync } from 'node:child_process';

const SITE = 'iavbeta';
const previewUrl = (pr) => `https://deploy-preview-${pr}--${SITE}.netlify.app`;

function resolveBase(arg) {
  if (arg && /^https?:\/\//.test(arg)) return arg.replace(/\/$/, '');
  if (arg) return previewUrl(arg.replace(/\D/g, ''));
  try {
    const out = execFileSync('gh', ['pr', 'view', '--json', 'number', '--jq', '.number'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    const pr = out.trim();
    if (pr) return previewUrl(pr);
  } catch {
    /* gh missing, not logged in, or no PR for this branch */
  }
  return null;
}

const base = resolveBase(process.argv[2]);
if (!base) {
  console.error('No PR found for this branch. Pass a PR number or a full URL.');
  process.exit(1);
}

let pass = 0;
let fail = 0;
const ok = (m) => (pass++, console.log(`  \x1b[32mok\x1b[0m   ${m}`));
const bad = (m) => (fail++, console.log(`  \x1b[31mFAIL\x1b[0m ${m}`));

/** Status and Location for a path, without following the redirect. */
async function probe(path) {
  try {
    const res = await fetch(base + path, { redirect: 'manual' });
    return { status: res.status, location: res.headers.get('location') ?? '' };
  } catch (error) {
    return { status: 0, location: '', error: String(error.cause?.code ?? error.message) };
  }
}

console.log(`base: ${base}`);

console.log('\nredirects');
for (const [path, want] of [
  ['/circle-starter/3?t=smoketest', '/golden-handcuffs-reset/3'],
  ['/circle-starter', '/golden-handcuffs-reset/1'],
  ['/circle', 'work-with-me'],
  ['/articles', '/'],
  ['/articles/i-bid-on-myself', '/'],
]) {
  const { status, location, error } = await probe(path);
  if (error) bad(`${path} -> request failed (${error})`);
  else if ([301, 302, 308].includes(status) && location.includes(want)) ok(`${path} -> ${status} ${location}`);
  else bad(`${path} -> ${status} ${location || '(no location)'} (wanted a 30x to *${want}*)`);
}

console.log('\nemailed kit links keep their token');
{
  const { location } = await probe('/circle-starter/3?t=smoketest');
  if (location.includes('t=smoketest')) ok(`token preserved: ${location}`);
  else bad(`token dropped: ${location || '(none)'} — an already-emailed link would lose access`);
}

console.log('\npages answer 200');
for (const path of [
  '/',
  '/about',
  '/podcast',
  '/podcast/episode-01',
  '/book',
  '/book-a-consultation',
  '/book-a-consultation/speaking',
  '/golden-handcuffs-reset/1',
]) {
  const { status, location, error } = await probe(path);
  // Prerendered routes are written as <route>/index.html, so Netlify adds the
  // trailing slash with a 301. That is the page, not a miss.
  if (status === 200) ok(path);
  else if ([301, 308].includes(status) && location.replace(/^https?:\/\/[^/]+/, '') === `${path}/`) {
    const { status: s2 } = await probe(`${path}/`);
    if (s2 === 200) ok(`${path} -> 301 ${path}/ -> 200`);
    else bad(`${path}/ -> ${s2}`);
  } else bad(`${path} -> ${error ?? status} ${location || ''}`);
}

console.log('\nserved HTML');
{
  const html = await fetch(base + '/').then((r) => r.text()).catch(() => '');
  if (!html) bad('could not read the home page');
  else {
    const title = /<title>([^<]*)<\/title>/.exec(html)?.[1] ?? '(none)';
    if (title === 'IAV Circle – From Golden Handcuffs to Her Own Gift') ok(`title: ${title}`);
    else bad(`title is "${title}"`);
    if (/substack/i.test(html)) bad('substack appears in the served home HTML');
    else ok('no substack in the served home HTML');
  }
}

console.log('\nassets');
for (const path of ['/favicon.svg', '/images/isha-vazquez-about.webp']) {
  const { status, error } = await probe(path);
  if (status === 200) ok(path);
  else bad(`${path} -> ${error ?? status}`);
}

console.log('\nremoved pages (the SPA answers 200 with its 404 page, so confirm by eye)');
for (const path of ['/quotes', '/studio', '/articles/quotes']) {
  const { status } = await probe(path);
  console.log(`  --   ${path} -> ${status}`);
}

console.log(`\n${pass} passed, ${fail} failed`);
console.log('\nNeeds your eyes:');
for (const [path, what] of [
  ['/podcast', 'trailer player at the top'],
  ['/', 'kit button not crossed out; submit a real address'],
  ['/#work-with-me', 'both prices, founding note above the tracks'],
  ['/golden-handcuffs-reset/1', 'heading reads The Golden Handcuffs Reset'],
]) {
  console.log(`  ${(base + path).padEnd(62)} ${what}`);
}
console.log(`  then the email: subject 'Your Golden Handcuffs Reset journal', and its`);
console.log(`  link must start with ${base} (not iavcircle.com)`);

process.exit(fail > 0 ? 1 : 0);
