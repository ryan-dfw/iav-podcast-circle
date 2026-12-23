import type { RichText } from './types';
/**
 * Page copy.
 *
 * Sources: the client's handoff email (brand purpose, section list, hero copy),
 * her mockup (headings and microcopy), and her email signature (host facts).
 * Lines marked DRAFT are assembled from those sources and should be confirmed
 * or rewritten in the client's own voice.
 */

export const homeCopy = {
  // From the homepage design mockup (ex/Homepage-html).
  // Hero eyebrow and body from her "Gift Activation alignment" home mockup (Nov 2026).
  /**
   * Hero copy from the client's "IAV Circle Website Mockup v3" artifact and her
   * 2026-12-01 email. `body` is the canonical offer sentence from her
   * offer-language amendment (2026-11-28) — a legal line, do not reword.
   */
  hero: {
    eyebrow: 'For the woman who has given everything',
    title: 'From golden handcuffs',
    titleAccent: 'to her own gift.',
    body: 'I help corporate women who feel trapped by their golden handcuffs rewire the fear that keeps them there — using neuroplasticity to build the mindset to grow in their career, or step into the business they desire.',
    /** The free kit panel. Neither button is wired up yet. */
    kit: {
      eyebrow: 'Start here · Free',
      title: 'The Golden Handcuffs Reset: 7 Days to Name the Fear That Keeps You Stuck',
      blurb: 'A short daily practice to name the fear that keeps you stuck, and see the door it’s been hiding.',
      label: 'Your email address',
      placeholder: 'you@example.com',
      cta: 'Get the free Golden Handcuffs Reset',
      secondaryCta: 'Book a Talent Discovery Session',
    },
  },

  /* Sections below the hero — copy from her "Gift Activation alignment" mockup (Nov 2026). */

  /**
   * "Where she is" (Hell) — developer change list, homepage section, line 25:
   * the four generic points are replaced by these three. The heading stays
   * "This is for you if…" and her label becomes the eyebrow, as in her v3 mockup.
   */
  forYou: {
    eyebrow: 'Where she is',
    title: 'This is for you if…',
    items: [
      'Trapped by golden handcuffs in a role that no longer matches her values.',
      'Torn and afraid, believing her only choices are to stay put or quit overnight.',
      'Telling herself to “just push through” — and it isn’t fixing anything.',
    ],
  },

  /** "Where she's going" (Dream) — new section, change list line 29. */
  going: {
    eyebrow: 'Where she’s going',
    statement:
      'She uses her gifts to build something that’s hers, with the freedom to spend her time and talent on her own terms.',
  },

  mission: {
    eyebrow: 'My mission',
    /**
     * Change list line 9 retires the old positioning ("women who’ve lost
     * sight of themselves", generic fear-to-courage) wherever it is the main
     * offer positioning, so the statement is the canonical sentence. Her
     * legal line — do not reword. Body follows her v3 mockup, which adds the
     * career facts change list line 46 keeps as the proof for the offer.
     */
    statement:
      'I help corporate women who feel trapped by their golden handcuffs rewire the fear that keeps them there — using neuroplasticity to build the mindset to grow in their career, or step into the business they desire.',
    body: 'I spent 25 years in corporate America, most recently as an Executive Director at a financial firm, before walking away on my own terms. A season that asked everything of me taught me what I now teach: imposter syndrome isn’t a stop sign. It’s the halfway point between fear and courage — the signal that it’s time to decide.',
    signature: ['— Isha Vazquez, Talent Amplifier · Author of ', { em: 'Talent Within' }, ' (in progress)'] as RichText,
    link: 'Read my story on the About page',
  },

  /**
   * "Work with me" — the offer. Amendment 3 (change list line 75) moves this
   * off /circle and onto the homepage: "Do not build a separate offer page."
   * Copy is transcribed from her v3 mockup's #work-with-me section
   * (ref/artifact-2SzB68-home-mockup.html), which matches change list lines
   * 31-41 and Amendment 6. The disclaimer is her legal line — do not reword.
   */
  workWithMe: {
    eyebrow: `Work with me · Clarity · Courage · Commitment`,
    title: '5 Steps to Her Next Chapter',
    intro:
      'I help corporate women who feel trapped by their golden handcuffs rewire the fear that keeps them there — using neuroplasticity to build the mindset to grow in their career, or step into the business they desire.',
    lede: 'Like a butterfly in its chrysalis, the change happens within before anyone sees it.',
    steps: [
      { title: 'See the trap', tag: 'Clarity', body: 'The golden handcuffs are a mindset trap, not a life sentence.' },
      {
        title: 'Rewire the fear around money and risk',
        tag: 'Courage',
        body: 'Retrain how she reacts to money and risk, so she sees doors instead of walls.',
      },
      {
        title: 'Get clear on her gift and her goals',
        tag: 'Clarity',
        body: 'Her inner gift and her own goals, apart from what her job expects of her.',
      },
      {
        title: 'Choose her path and plan it',
        tag: 'Commitment',
        body: 'Stay and grow, or step into the business she desires, then map the steps.',
      },
      {
        title: 'Take action with support and accountability',
        tag: 'Commitment',
        body: `Make the moves, adjust as she goes, and stay accountable so she doesn’t slide back.`,
      },
    ],
    foundingNote:
      `Each month, a small number of founding spots open in both programs at founding pricing. When they’re taken, enrollment continues at standard pricing.`,
    tracks: [
      {
        badge: 'Founding pricing',
        length: '90 days',
        name: 'Stay & Grow',
        tagline: 'Grow in your career, on your terms.',
        includes: ['6 group sessions', '3 private 1:1 sessions', 'Support between sessions'],
        price: '$2,000',
        standard: 'Standard $2,900',
        installments: 'Monthly installments available.',
      },
      {
        badge: 'Founding pricing',
        length: '6 months',
        name: 'Leave & Build',
        tagline: 'Build the mindset first, then the plan, toward the business you desire.',
        includes: ['12 group sessions', '6 private 1:1 sessions', 'Support between sessions'],
        price: '$3,000',
        standard: 'Standard $3,900',
        installments: 'Monthly installments available.',
      },
    ],
    cta: {
      label: 'Book a Talent Discovery Session',
      to: '/book-a-consultation',
      note: 'The free 30-minute conversation where we choose your path together.',
    },
    seminar: {
      lead: 'Not ready for a conversation yet?',
      linkText: 'Join my free monthly live session, Ready for the Right Room.',
      url: 'https://calendly.com/iavcircle/live-seminar-ready-for-the-right-room',
    },
  },
};

/**
 * About page — first person throughout, built only from facts the client has
 * supplied. Everything she still needs to provide is a visible placeholder.
 */
/**
 * About page — transcribed from her v3 mockup's about.html (Dec 2026), which
 * supersedes the October third-person bio for everything except the career
 * facts: change list line 46 keeps the 25 years, the Executive Director role
 * and leaving on her own terms as the proof for the offer, and her new story
 * does not mention them, so `career` is retained below.
 */
export const aboutCopy = {
  eyebrow: 'About Isha',
  title: `Hi, I’m Isha.`,
  /** The canonical offer sentence. Her legal line — do not reword. */
  intro:
    'I help corporate women who feel trapped by their golden handcuffs rewire the fear that keeps them there — using neuroplasticity to build the mindset to grow in their career, or step into the business they desire.',

  story: {
    eyebrow: 'My story',
    paragraphs: [
      `At 47, I was broken. In five years I divorced, lost my home, and moved across the country twice. Then I found myself next to my son’s hospital bed, fighting for his brain.`,
      'For years I built my career by showing up: consistency, opportunities, connections. But in that room it hit me hot. Nobody is coming to save me. I have to take this one alone too.',
      `So I asked God: “Help me with my next move. I can’t go on any longer.” As I asked, answers appeared. And reappeared.`,
      `I was afraid to leave corporate. But my inner voice knew the mission no longer fit my values. Then I heard it: “Plan your exit.” It wasn’t easy. But I kept moving. So I built my exit like a plan: finances, emotional intelligence, self-development.`,
      'That became my GIFT method: Ground yourself. Inner voice. Face the in-between. Take the leap.',
    ],
    /** Her closing line, set apart in the mockup. */
    closing: `If you’re stuck in golden handcuffs right now, nobody may be coming to save you. The talent is within you.`,
    /** Change list line 46: these facts stay as the proof for the offer. */
    career:
      `More than 25 years in corporate America, including 18+ years in financial services and most recently as an Executive Director at a financial firm, before walking away on her own terms.`,
    byline: `Isha Vazquez, Talent Amplifier · Certified in nutrition and neuropsychology.`,
  },

  /** Amendment 5: the five pillars live here as her personal journey. */
  framework: {
    eyebrow: 'My framework',
    title: 'The journey I lived',
    lede: 'Five pillars. Not a program, but the seasons I walked through on my way from golden handcuffs to my own gift.',
    items: [
      { title: 'Tight Skin', tag: 'Outgrowing', body: 'The old life stopped fitting. Imposter syndrome was the signal I was meant for more.' },
      {
        title: 'The Chrysalis: Break Down to Break Through',
        tag: 'Breaking down',
        body: 'I let go of the old story so the real one could surface.',
      },
      {
        title: 'The Point of No Return',
        tag: 'Deciding',
        body: `The moment I decided: “I’m going forward, no matter what.”`,
      },
      {
        title: 'The Separation: Clear the Space, Find the Focus',
        tag: 'Releasing',
        body: 'I released what no longer belonged to the new me.',
      },
      { title: 'Flight: Your Gift Is Your Joy', tag: 'Rising', body: 'Now I live my gift on purpose.' },
    ],
    link: {
      before: 'When we work together, we follow 5 practical steps. ',
      text: 'See the 5 Steps to Her Next Chapter',
      to: '/#work-with-me',
    },
  },

  /** Change list line 47: the ladder, as the four cards her mockup uses. */
  next: {
    eyebrow: 'Work with Isha',
    title: 'Where would you like to begin?',
    cards: [
      {
        meta: `Free · 7 days`,
        title: 'The Golden Handcuffs Reset',
        body: '7 days to name the fear that keeps you stuck.',
        cta: 'Get the free Golden Handcuffs Reset',
        to: '/#reset',
        feature: false,
      },
      {
        meta: `Free · 30 min · Zoom`,
        title: 'Talent Discovery Session',
        body: 'The conversation where we choose your path together.',
        cta: 'Book a Talent Discovery Session',
        to: '/book-a-consultation',
        feature: false,
      },
      {
        meta: 'Stay & Grow · Leave & Build',
        title: 'Work With Me',
        body: `Clarity · Courage · Commitment.`,
        cta: 'See the programs',
        to: '/#work-with-me',
        feature: true,
      },
      {
        meta: `Let’s Talk for a Bit`,
        title: 'Listen to the Podcast',
        body: 'Raw, real stories of everyday people who found their gift.',
        cta: 'Listen to the podcast',
        to: '/podcast',
        feature: false,
      },
    ],
  },
};

export const podcastCopy = {
  // From the homepage design mockup (ex/Main.dc.html).
  capsule: {
    eyebrow: 'The human capsule',
    title: 'In a world learning to think like machines, someone should remember what it felt like to be human.',
    body: 'Every conversation is preserved as part of a living record: our failures, our embarrassments, our quiet comebacks, and the talents that carried us through. A capsule for the humans of tomorrow.',
  },
  eyebrow: 'The Podcast',
  title: 'Conversations that become capsules',
  lead: 'Intimate interviews with talented people, captured in their raw, human state — before the world meets them.',
  /** Change list, Podcast item 3. Her wording, marked [Isha to approve]. */
  offerLine:
    'Conversations with women who stopped letting a role that no longer fits decide what their gift is worth.',
  rosterTitle: 'All episodes',
  /** Caption under the trailer at the top of the page. Copy here is mine. */
  listen: {
    trailerCta: 'New here? Start with the two-minute trailer.',
  },

  guest: {
    title: 'Be a Guest',
    body: 'Have a story to share, or know someone whose gift the world should meet? Reach out — whether it’s you or someone you’re nominating.',
    cta: 'Get in Touch',
  },
};

export const newsletterCopy = {
  eyebrow: 'Newsletter',
  title: 'Join Our Newsletter',
  // From the mockup.
  subtitle: 'Get exclusive insights & event updates',
  // DRAFT — derived from the handoff and from the existing episode write-up format.
  receives: [
    { title: 'Episode insights', body: 'Editorial companions to each conversation, like the write-up for Episode 1.' },
    { title: 'Event updates', body: 'Word on IAV Circle gatherings as they’re announced.' },
    { title: 'Exclusive reflections', body: 'Ideas on story, growth, and amplifying talent — sent with care, never crowded.' },
  ],
};

export const resourcesCopy = {
  eyebrow: 'Resources',
  title: 'Curated for creators',
  lead: 'Tools, people, and places we trust to help talent grow.',
};

/** The Book page. Title, subtitle and author are as printed on the cover. */
export const bookCopy = {
  eyebrow: 'The Book',
  title: 'Talent Within',
  subtitle: 'Remembering who you are when life asks everything of you',
  author: 'I. A. Vazquez',
  cover: {
    src: '/images/book/talent-within-cover.webp',
    thumb: { src: '/images/book/talent-within-cover_thumb.webp', width: 640 },
    width: 1200,
    height: 1800,
    alt: 'Cover of Talent Within by I. A. Vazquez: a leaf-shaped pendant hanging from a single thread, holding a childhood photo, above the title.',
  },
  // Back-cover copy, supplied by the client.
  description: [
    'For years, she kept moving. Through a divorce that cost her home, her finances, and the family life she knew. Through her children’s hardest seasons, through rejection, fear, and a loneliness that followed her from room to room. She held her career together and held herself together, because stopping never felt like an option.',
    'Then came the hospital room. Her son lay beside her after a car struck him on the highway, and no one could tell her who he would be when he woke. With nothing left to give, she asked God the question she had carried for years: What more do you want from me?',
    'The answer led her back to a moment she had never spoken about, and to a gift she had spent a lifetime overlooking.',
    'Talent Within is the story of what blooms in the darkest season, and an invitation to find what is waiting in yours. Every one of us carries a gift. It is often so quiet that we miss it, until the moment it is all we have left.',
  ],
  /**
   * Change list, The Book: one line under the description tying the book to
   * the offer. Her wording, pending her own approval of it.
   */
  offerLine: ['', { em: 'Talent Within' }, ' is the story behind Clarity · Courage · Commitment.'] as RichText,
  /** The Signals Series, her three ebooks. */
  ebooks: {
    lead: 'While the memoir is in progress:',
    linkText: 'The Signals Series, three ebooks by I. A. Vazquez',
    to: '/ebooks',
  },
  detailsSample: true,
  details: [
    { label: 'Release', value: 'Coming 2027' },
    { label: 'Format', value: 'Hardcover, Paperback, eBook and Audiobook' },
    { label: 'Available at', value: 'Announcement coming soon' },
  ],
  cta: 'Get the book',
};

/** "The book, in progress" early-reader signup, from the homepage mockup (ex/Homepage-html). */
export const bookSignupCopy = {
  eyebrow: 'The book, in progress',
  // Title, body and prompt supplied by the client; italics are hers.
  title: ['Every butterfly begins ', { em: 'in the dark' }, '.'] as RichText,
  body: [
    'After years of carrying everything, I found myself in a hospital room beside my son, asking God what more He wanted from me. What came next changed my life. ',
    { em: 'Talent Within' },
    ' is the story of the gift I’d overlooked for years, and an invitation to find yours.',
  ] as RichText,
  prompt: 'Get notified when the book is available.',
  emailLabel: 'Email for early chapters',
  placeholder: 'Your email address',
  cta: 'Notify me',
  sent: 'You’re on the list. Thank you for being here early.',
};

/**
 * Sitewide footer. Her v3 mockup closes every page with the same block
 * (ref/artifact-2SzB68-home-mockup.html, the `footer.site` element): a last
 * CTA, then the legal line, then the bottom row. This also satisfies the
 * change list's Global #2 (a CTA on every page) and Global #3 (the
 * one-sentence positioning line in the footer).
 *
 * She repeats the disclaimer at the end of Work With Me in that mockup; it
 * lives here only, so the homepage does not print it twice.
 *
 * The disclaimer text is the Offer Language Amendment's wording verbatim
 * (ref/OfferLanguageAmendment.md), not the shortened variant in her v3
 * mockup: her 2026-12-01 email asks for the amendment "as written — it's a
 * legal line for me, not a style preference". Do not reword.
 */
export const footerCopy = {
  cta: {
    /** Rendered as "IAV Circle." with the second half in italics. */
    title: 'IAV Circle.',
    titleEm: 'Inner gifts. Amplified voices.',
    line:
      'I help corporate women who feel trapped by their golden handcuffs rewire the fear that keeps them there — using neuroplasticity to build the mindset to grow in their career, or step into the business they desire.',
    label: 'Book a Talent Discovery Session',
    to: '/book-a-consultation',
  },
  disclaimer:
    `IAV Circle offers coaching and personal development. Isha Vazquez is a Talent Amplifier and mindset coach certified in neuropsychology — not a financial planner, accountant, or attorney — and nothing in this program is financial, investment, tax, or legal advice. This work supports your mindset, clarity, and action; it does not guarantee income, career, or business results, which always depend on your own decisions and efforts.`,
} as const;

/**
 * The sitewide CTA ladder (change list, Global #2): the free kit first, the
 * conversation second, the offer third — so Calendly is never the first or
 * only call to action on a page. Rendered by `components/ui/CtaLadder`.
 */
export const ctaLadder = {
  eyebrow: 'Where to begin',
  title: 'Three ways in, in order',
  steps: [
    {
      meta: 'Free · 7 days',
      title: 'The Golden Handcuffs Reset',
      body: 'Seven days to name the fear that keeps you stuck, and see the door it\u2019s been hiding.',
      cta: 'Get the free Reset',
      to: '/#reset',
    },
    {
      meta: 'Free · 30 min · Zoom',
      title: 'Talent Discovery Session',
      body: 'The conversation where we choose your path together, and you leave with one next step.',
      cta: 'Book a Talent Discovery Session',
      to: '/book-a-consultation',
    },
    {
      meta: 'Stay & Grow · Leave & Build',
      title: 'Clarity \u00b7 Courage \u00b7 Commitment',
      body: 'The two programs: grow where you are, or build what comes next.',
      cta: 'See the programs',
      to: '/#work-with-me',
    },
  ],
};

/**
 * The Signals Series: three ebooks, out 2026-12-31.
 *
 * Copy, prices and buy links are the client's, from the page she supplied on
 * 2026-12-22 (a standalone HTML file); only the markup is ours. The covers
 * were converted to webp under public/images/ebooks.
 */
export const RELEASE_DATE = new Date(2026, 11, 31);

export const ebooksCopy = {
  eyebrow: 'The Signals Series',
  title: 'For every woman who has outgrown',
  titleAccent: 'the room she\u2019s in.',
  intro:
    'Three ebooks by I. A. Vazquez, for the woman who isn\u2019t sure yet whether to stay and grow or go and build.',
  comingLabel: 'Out December 31',
  outLabel: 'Out now',
  preorderCta: 'Pre-order the ebook',
  buyCta: 'Get the ebook',
  books: [
    {
      id: 'book1',
      eyebrow: 'Book 1 \u00b7 Start here',
      title: 'Imposter Syndrome Is a Signal, Not a Warning',
      subtitle: 'What That Voice Is Really Telling You, and How to Choose Your Next Step',
      body: 'You earned your seat at the table. So why does the room suddenly feel too small, and why does that voice keep asking, \u201cWho do you think you are?\u201d',
      includes: [
        'What your brain is doing when the fear shows up, in plain language',
        'The Chrysalis Map, to see where you stand right now',
        'The Mindset Status Check, a 20-question self-assessment',
        'Wait. Think. Move., a simple practice for choosing your next step',
      ],
      quote: 'Imposter syndrome is not a warning. It\u2019s a signal.',
      price: '$4.99',
      url: 'https://books2read.com/u/vYrJp6',
      cover: {
        src: '/images/ebooks/book1.webp',
        thumb: { src: '/images/ebooks/book1_thumb.webp', width: 400 },
        alt: 'Cover of Imposter Syndrome Is a Signal, Not a Warning by I. A. Vazquez.',
        width: 800,
        height: 1280,
      },
    },
    {
      id: 'book2',
      eyebrow: 'Book 2',
      title: 'Rewire',
      subtitle: 'The Power of Neuroplasticity for the Woman Who Feels Stuck',
      body: 'You\u2019ve done everything you were supposed to do, and you still feel stuck. You\u2019ve been told to \u201cjust think positive,\u201d and you want to understand what\u2019s actually happening in your brain.',
      includes: [
        'How your brain changes, in plain words',
        'The GIFT method: Ground yourself, Inner voice, Face the in-between, Take the leap',
        'A Rewire Practice at the end of every chapter',
        'A 90-Day Rewire Plan',
      ],
      quote: 'Your brain can change. So can you.',
      price: '$6.99',
      url: 'https://books2read.com/u/xgEdGP',
      cover: {
        src: '/images/ebooks/book2.webp',
        thumb: { src: '/images/ebooks/book2_thumb.webp', width: 400 },
        alt: 'Cover of Rewire by I. A. Vazquez.',
        width: 800,
        height: 1280,
      },
    },
    {
      id: 'book3',
      eyebrow: 'Book 3',
      title: 'Golden Handcuffs',
      subtitle: 'Rewire Your Mindset About Money, Risk and Your Next Career Move',
      body: 'Your salary, your title or your identity is keeping you in a room you\u2019ve outgrown. This book helps you see the trap, then choose your door: stay and grow, or go and build.',
      includes: [
        'The Golden Handcuffs Assessment, to find which lock holds you the tightest',
        'Five steps built on Clarity, Courage and Commitment',
        'Ways to rewire the fear around money and risk',
        'A practice and journal questions in every chapter',
      ],
      quote: 'Golden handcuffs are a mindset trap, not a life sentence.',
      price: '$9.99',
      url: 'https://books2read.com/u/dK5JaE',
      cover: {
        src: '/images/ebooks/book3.webp',
        thumb: { src: '/images/ebooks/book3_thumb.webp', width: 400 },
        alt: 'Cover of Golden Handcuffs by I. A. Vazquez.',
        width: 800,
        height: 1280,
      },
    },
  ],
  reset: {
    eyebrow: 'Free',
    title: 'Not ready for a book yet?',
    body: 'Start with The Golden Handcuffs Reset, a short daily practice for seven days to name the fear that keeps you stuck.',
    cta: 'Get the free Reset',
    to: '/#reset',
  },
  /** Her books' own line, alongside the sitewide disclaimer in the footer. */
  fine: 'These ebooks are for coaching and personal development purposes only. They are not medical advice.',
  meta: 'Three ebooks for every woman who has outgrown the room she\u2019s in, and isn\u2019t sure yet whether to stay and grow or go and build. Out December 31.',
};
