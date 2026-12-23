export interface NavItem {
  label: string;
  to: string;
}

/**
 * Primary navigation.
 *
 * Set by the client's 2026-12-01 email: "Navigation is Home · About · Podcast ·
 * The Book · Speaking, plus the 'Book a Talent Discovery Session' button."
 * Ebooks was added for The Signals Series (2026-12-22); she should confirm it.
 * Articles and The Circle were removed with their pages (change list
 * amendments 4 and 3); Home is now an item of its own rather than only the
 * wordmark, and Speaking is promoted out of /book-a-consultation.
 */
export const primaryNav: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Podcast', to: '/podcast' },
  { label: 'Ebooks', to: '/ebooks' },
  { label: 'The Book', to: '/book' },
  { label: 'Speaking', to: '/book-a-consultation/speaking' },
];

/** The header's single call to action, alongside the nav. */
export const headerCta: NavItem = {
  label: 'Book a Talent Discovery Session',
  to: '/book-a-consultation',
};

/**
 * Extra links shown in the footer only — reachable, but not prominent
 * enough to earn a spot in the header's top nav alongside the five main
 * sections.
 */
export const footerExtraNav: NavItem[] = [{ label: 'Book a Consultation', to: '/book-a-consultation' }];
