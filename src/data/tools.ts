/**
 * The tool registry — single source of truth for every tool on the site.
 * See REVAMP.md §3.3.
 *
 * Drives the sidebar, related-tool cross-links, the sitemap, JSON-LD, and each
 * tool page's SEO block. Adding a tool should mean one entry here, one content
 * file, and one measurement loop — nothing else.
 *
 * Deliberately has NO category field. Tools are standalone and the list stays
 * flat; grouping is a presentational concern that can be added later without
 * touching stored data or URLs. The footer does this, in `TOOL_GROUPS` in
 * SiteFooter.astro.
 *
 * Metric definitions and rank tables join this type in phase 2, when the tool
 * engine lands.
 */

export interface Tool {
  /** Route, without trailing slash. The reaction test lives at '/' (§3.4). */
  href: string;
  /** Full name — used for SEO, headings, and cross-links. */
  name: string;
  /** Short label for the sidebar, where horizontal space is tight. */
  navLabel: string;
  /** Iconify name, inlined as SVG at build time. */
  icon: string;
  /** One line, used on cross-links and link previews. */
  blurb: string;
  /**
   * Whether the page runs the telemetry rig (best / average / rank in the
   * top bar). Defaults to true. A game keeps persistent state rather than
   * scored runs, so it carries its own readout and sets this false.
   */
  telemetry?: boolean;
  /**
   * A newly launched tool: the sidebar shows an amber "New" tag beside it,
   * the game shop's tag (DESIGN.md, Shop-Signal Exception). Remove the flag
   * once the tool has settled in.
   */
  isNew?: boolean;
}

export interface NavLink {
  href: string;
  label: string;
  icon: string;
}

export const tools: Tool[] = [
  {
    href: '/',
    name: 'Reaction Time Test',
    navLabel: 'Reaction Time',
    icon: 'ph:lightning',
    blurb: 'Measure your visual reaction speed in milliseconds.',
  },
  {
    href: '/cps',
    name: 'Clicks Per Second Test',
    navLabel: 'CPS Test',
    icon: 'ph:cursor-click',
    blurb: 'Measure how fast you can click, in clicks per second.',
  },
  {
    href: '/kohi-click-test',
    name: 'Kohi Click Test',
    navLabel: 'Kohi Test',
    icon: 'ph:sword',
    blurb: 'The classic fixed 10-second click test. Get your CPS and rank.',
  },
  {
    href: '/right-click-cps-test',
    name: 'Right Click CPS Test',
    navLabel: 'Right Click Test',
    icon: 'ph:mouse-right-click',
    blurb: 'Measure how fast you can right click, in clicks per second.',
  },
  {
    href: '/spacebar-speed-test',
    name: 'Spacebar Speed Test',
    navLabel: 'Spacebar Test',
    icon: 'ph:keyboard',
    blurb: 'Measure how fast you can press the spacebar, in presses per second.',
  },
  {
    href: '/spacebar-clicker',
    name: 'Spacebar Clicker',
    navLabel: 'Spacebar Clicker',
    icon: 'ph:atom',
    blurb:
      'An idle game on one key. Hold a steady beat to earn more, and build each run around random perks.',
    telemetry: false,
    isNew: true,
  },
  {
    href: '/memory-test',
    name: 'Visual Memory Test',
    navLabel: 'Visual Memory',
    icon: 'ph:grid-four',
    blurb: 'Memorise the pattern and recall it. How many tiles can you hold?',
  },
  {
    href: '/aim-trainer',
    name: 'Aim Trainer',
    navLabel: 'Aim Trainer',
    icon: 'ph:target',
    blurb: 'Hit 30 targets fast and clean. One score for speed and accuracy.',
  },
  {
    href: '/f1-reaction-time-test',
    name: 'F1 Reaction Time Test',
    navLabel: 'F1 Start Test',
    icon: 'ph:flag-checkered',
    blurb: 'Five red lights, then lights out. React like a race start and get your time in ms.',
  },
  {
    href: '/audio-reaction-time-test',
    name: 'Audio Reaction Time Test',
    navLabel: 'Audio Reaction',
    icon: 'ph:ear',
    blurb: 'Hear the beep, then click. Get your reaction time to sound in milliseconds.',
  },
];

/**
 * Secondary sidebar block. Separate from `tools` because these are content,
 * not instruments — and because with only two tools today, they are also what
 * keeps the sidebar from looking empty (§3.5).
 */
export const secondaryLinks: NavLink[] = [
  { href: '/guides', label: 'Guides', icon: 'ph:book-open' },
  { href: '/about', label: 'About', icon: 'ph:info' },
  { href: '/methodology', label: 'Methodology', icon: 'ph:ruler' },
];

/** Resolve the registry entry for a route, if it is a tool. */
export function getTool(href: string): Tool | undefined {
  return tools.find((t) => t.href === href);
}

/** Every tool except the one given — the basis for cross-linking (§3.3). */
export function otherTools(href: string): Tool[] {
  return tools.filter((t) => t.href !== href);
}
