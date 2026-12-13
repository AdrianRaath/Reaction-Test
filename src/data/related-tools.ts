/**
 * Curated "More tools" cards: three related tools per tool page, each with a
 * line written for that pairing (2026-12-13).
 *
 * Replaces the old list of every other tool, which put the same nine blurbs
 * in the main content of every tool page. The sidebar and footer still link
 * every tool; these cards are the page's own suggestions.
 *
 * Rules for a line:
 * - Written for this pairing. The same target gets different words on each
 *   page that suggests it, so no two pages share card text.
 * - Facts only from the target's page or /methodology, and no new figures
 *   (the alignment rule, CONTENT-POLISH-PLAN.md §1).
 * - One or two sentences, run through stop-slop.
 *
 * Adding a tool: give it three related tools here, and add it to the lists of
 * one to three existing tools (NEW-TOOL.md). related-tools.test.ts checks the
 * shape.
 */

import { getTool, type Tool } from './tools';

export interface RelatedLink {
  /** The related tool's href, as in the registry. */
  href: string;
  /** Why to try it next, written for the page that shows the card. */
  why: string;
}

export const RELATED_COUNT = 3;

export const relatedTools: Record<string, RelatedLink[]> = {
  '/': [
    {
      href: '/audio-reaction-time-test',
      why: 'The same test, cued by a beep instead of a colour change. In the lab, people react to sound faster than to light, so compare your two averages.',
    },
    {
      href: '/f1-reaction-time-test',
      why: 'Five red lights, then a random hold of up to three seconds before they go out. Move early and you jump the start.',
    },
    {
      href: '/aim-trainer',
      why: 'Speed still counts, and now so does where you click. You hit 30 targets one at a time, and each miss lowers your accuracy.',
    },
  ],
  '/audio-reaction-time-test': [
    {
      href: '/',
      why: 'The visual version of this test: wait for the box to turn green, then click. Put your two averages side by side to see which sense gets you moving first.',
    },
    {
      href: '/f1-reaction-time-test',
      why: 'Here your cue is five red lights going out after a random hold. Any input while a light is still lit counts as a jump start.',
    },
    {
      href: '/memory-test',
      why: 'A different skill from speed. Squares light up for two seconds, then you click them back, and each level adds a tile.',
    },
  ],
  '/f1-reaction-time-test': [
    {
      href: '/',
      why: 'The plain version of a start. A box turns green after a random delay you set yourself, with no lights to count down.',
    },
    {
      href: '/audio-reaction-time-test',
      why: 'Swap the lights for a beep. The box stays red the whole time, so the sound is your only cue.',
    },
    {
      href: '/aim-trainer',
      why: 'A start asks for one fast reaction. The aim trainer asks for 30 in a row, each target in a new spot, scored on speed and accuracy together.',
    },
  ],
  '/cps': [
    {
      href: '/kohi-click-test',
      why: 'The classic Kohi format: one fixed 10-second run, ranked on the same scale as this test.',
    },
    {
      href: '/right-click-cps-test',
      why: 'Test the button you use less. Only right clicks score, and the menu that normally pops up stays out of the way.',
    },
    {
      href: '/spacebar-speed-test',
      why: 'The same timed challenge on your keyboard. Spacebar speed has its own rank table, so compare it with other spacebar runs.',
    },
  ],
  '/kohi-click-test': [
    {
      href: '/cps',
      why: 'Want a run shorter or longer than 10 seconds? The CPS test offers 5, 10, 30 and 60 seconds on the same rank table.',
    },
    {
      href: '/right-click-cps-test',
      why: 'Your middle finger works the right button and does less of the clicking day to day. Time it over 5 to 60 seconds and watch it catch up.',
    },
    {
      href: '/aim-trainer',
      why: 'Put a target under your clicks. You hit 30 of them, and every miss lowers your accuracy and your score.',
    },
  ],
  '/right-click-cps-test': [
    {
      href: '/cps',
      why: 'The left-button version, with the same durations and rank table. Run both to see how far apart your two buttons are.',
    },
    {
      href: '/kohi-click-test',
      why: 'One 10-second left-click run in the classic Kohi format, ranked on the same table as this test.',
    },
    {
      href: '/spacebar-speed-test',
      why: 'Time the spacebar next. Each press counts once, and holding the key down scores nothing.',
    },
  ],
  '/spacebar-speed-test': [
    {
      href: '/spacebar-clicker',
      why: 'An idle game on the same key. A steady rhythm matters more than raw speed, and your progress carries over between visits.',
    },
    {
      href: '/cps',
      why: 'Take the same timed challenge to your mouse. The CPS test runs over the same 5, 10, 30 and 60-second windows.',
    },
    {
      href: '/',
      why: 'Your spacebar can start a reaction test too. Switch the input to spacebar, wait for green, and press once.',
    },
  ],
  '/spacebar-clicker': [
    {
      href: '/spacebar-speed-test',
      why: 'See how fast you can mash. The speed test times your presses per second over a fixed window and gives you a rank.',
    },
    {
      href: '/cps',
      why: 'The mouse version of a speed test. Click as fast as you can for 5 to 60 seconds and get a rank from Beginner to Elite.',
    },
    {
      href: '/kohi-click-test',
      why: 'One 10-second burst of clicks in the classic Kohi format. Your first click starts the clock.',
    },
  ],
  '/memory-test': [
    {
      href: '/',
      why: 'Swap recall for speed. Wait for the box to turn green, react, and get your time in milliseconds.',
    },
    {
      href: '/aim-trainer',
      why: 'Another test of what your eyes pick up. Thirty targets appear one at a time, and you hit them as fast as you can without missing.',
    },
    {
      href: '/audio-reaction-time-test',
      why: 'A test for your ears. React to a beep as fast as you can, and the test subtracts the audio delay your browser reports.',
    },
  ],
  '/aim-trainer': [
    {
      href: '/',
      why: 'Take the aiming out and time the reaction alone. The box turns green after a random delay, and you choose 1, 3, 5 or 10 rounds.',
    },
    {
      href: '/cps',
      why: 'Raw click speed with no target to find. Pick a 5 to 60-second run and see your clicks per second.',
    },
    {
      href: '/memory-test',
      why: 'Squares light up for two seconds, then you click them back from memory. The grid grows from 3 by 3 to 7 by 7 as you climb.',
    },
  ],
};

/** The cards for a tool page, resolved against the registry. */
export function relatedFor(href: string): { tool: Tool; why: string }[] {
  return (relatedTools[href] ?? []).flatMap(({ href: target, why }) => {
    const tool = getTool(target);
    return tool ? [{ tool, why }] : [];
  });
}
