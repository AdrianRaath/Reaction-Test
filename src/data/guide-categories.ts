/**
 * Guide categories — the content-side taxonomy for guides.
 *
 * Single source of truth, same pattern as the tool registry: each category
 * owns its display name and its emoji (the sanctioned color-bearing icon
 * vocabulary, DESIGN.md § Iconography), so two guides in one category can
 * never drift apart. Guides name a category in frontmatter; the schema
 * validates against these ids.
 *
 * A category renders in three places: the guide header's eyebrow tag, the
 * page's disclaimer (`measure`, plural: "Measured reaction times vary with
 * your device…"), and its section on the /guides hub. The hub lists the
 * categories in the order written here, with `intro` under the heading and
 * `tools` as links to the tests the category's guides back. This is a
 * presentational grouping of *content*, deliberately separate from the tool
 * registry, which stays a flat, category-free list (REVAMP.md §3.3).
 *
 * `tools` holds tool hrefs; the hub reads names and icons from the registry.
 * A new test joins its category here (NEW-TOOL.md). `intro` carries no
 * figures, so it has nothing to keep aligned with the guides.
 */

interface GuideCategory {
  name: string;
  emoji: string;
  measure: string;
  intro: string;
  tools: readonly string[];
}

export const guideCategories = {
  'reaction-time': {
    name: 'Reaction Time',
    emoji: '⚡',
    measure: 'reaction times',
    intro:
      'Typical reaction times by age, and the effect of sleep, caffeine, sound and your screen on your score.',
    tools: ['/', '/audio-reaction-time-test', '/f1-reaction-time-test'],
  },
  'click-speed': {
    name: 'Click Speed',
    emoji: '🖱️',
    measure: 'click speeds',
    intro:
      'Tapping rates from lab studies as a yardstick for your CPS, and the ceilings a mouse puts on fast clicking.',
    tools: ['/cps', '/kohi-click-test', '/right-click-cps-test', '/spacebar-speed-test'],
  },
  aim: {
    name: 'Aim',
    emoji: '🎯',
    measure: 'aim scores',
    intro:
      'Practice, sensitivity and frame rate, with the results researchers measured in FPS players.',
    tools: ['/aim-trainer'],
  },
  'memory-cognition': {
    name: 'Memory & Cognition',
    emoji: '🧠',
    measure: 'memory scores',
    intro:
      'The four-item limit of visual memory, the patterns that get you past it, and scores by age.',
    tools: ['/memory-test'],
  },
} as const satisfies Record<string, GuideCategory>;

export type GuideCategoryId = keyof typeof guideCategories;

export const guideCategoryIds = Object.keys(guideCategories) as [
  GuideCategoryId,
  ...GuideCategoryId[],
];
