# Content Polish Plan

The running doc for a site-wide content pass, started 2026-12-13. The goal is to
make every page's value obvious and original: no repeated boilerplate, nothing
that looks unfinished, no page contradicting another, and more research-backed
writing around the tools. The pass was prompted by the AdSense review ("low
value content", see `REVAMP.md` §4.2) and comes before a second application.

The constraint that shapes everything: **organic search is growing, so changes
to ranking pages stay subtle.** New pages carry no ranking risk; edits to
existing pages do.

**Keeping it current.** Mark items done in §3 and §4 as they ship, log decisions
in §6 and changes in §7.

Companion docs: `NEW-GUIDE.md` (process for the new guides), `NEW-TOOL.md`,
`DESIGN.md`, `PRODUCT.md`.

---

## 1. Rules for this pass

**SEO guardrails**

- Don't change titles, meta descriptions, H1s, URLs, H2 wording or FAQ
  questions on existing pages. (A replaced FAQ question in §3.4 is the one
  planned exception.)
- Don't remove, merge, redirect or noindex any page.
- Light-touch pages (§2) keep their section lengths roughly as they are.
- Edits to existing pages ship together in Release 1. New pages ship
  separately in Release 2, so any ranking change can be traced to its cause.

**Alignment rule (standing, maintainer 2026-12-13).** The methodology page, the
guides and the tool pages must always agree and never contradict each other.

- Every numeric or factual claim has one home: the guide that sources it, or
  the methodology page for how a test measures. Other pages repeat it exactly
  or link to it.
- When one of the three changes, search `src/content` and `src/pages` for the
  same figure and update the others in the same pass.
- The methodology page describes methods and links to guides for statistics
  rather than restating them.
- Conflicts are fixed in the copy, never by moving rank thresholds (stored
  achieved ranks depend on them).
- Each new guide: if its data changes or sharpens anything on a tool page or
  `/methodology`, propose the change to the maintainer (page, current text,
  new text, source) and make it only once approved, in the same release as
  the guide (maintainer, 2026-12-13). The step is in `NEW-GUIDE.md`'s
  checklist.

**Copy rules** (as for all ReflexLab copy): draft with the stop-slop skill;
never claim "no ads"; no personal name, byline or author persona anywhere
(Google's guidance counts fabricated creator profiles as deception); keep each
page's keyword in place.

## 2. Page risk tiers

From the Search Console pages export (3 months to 2026-12-13, clicks).

| Tier         | Pages                                                                                   | Treatment                                                                                 |
| ------------ | --------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Light touch  | Home (3,059), `/cps` (450)                                                              | Fixes and de-templating only; headings and section lengths kept.                          |
| Careful      | F1 (262), Audio (102), Aim (89), Spacebar Speed (75), age guide (44; 11.7k impressions) | Body edits where needed, structure kept.                                                  |
| Free to edit | Kohi (24), Right-click (22), Memory (34), Clicker (45), other guides, `/guides`, About  | Free to rework within the guardrails. Kohi and Right-click carry the most templated text. |

## 3. Release 1: existing pages

One merge. The only release that touches ranking pages.

1. **Result placeholders.** The hidden result panels ship dummy values
   ("299 ms Advanced" on the home page, "0 Advanced" / "0.0 CPS Advanced"
   elsewhere) that contradict the rank legend when read as text. Ship them
   blank; the scripts fill them in after a run.
2. **Stale text.** The `/guides` disclaimer was copied from the reaction test
   ("This reaction time test… network conditions"); the home page disclaimer
   also mentions network conditions; About's Guides blurb names 3 of 6 guides;
   About's "Honest Measurement" becomes a short summary linking the methodology
   page.
3. **Alignment sweep.** Check every tool page against the guides. The CPS, Kohi
   and Aim pages were reconciled in September and October; the home page,
   Audio, F1, Memory, Spacebar Speed and Right-click were not. Known on the
   home page: "poor sleep can add 20-30ms" (unsourced) and "a 60Hz monitor adds
   ~16ms of delay compared to a 240Hz display" (the gap averages about 6 ms and
   peaks near 12.5).
4. **De-template the tool pages.**
   - "Track your … progress" (9 pages, ~150 near-identical words each): keep
     the H2, rewrite the body for what tracking means on that test.
   - "How is my data stored?" FAQ (9 pages): keep it on the home page; on the
     other 8, replace it with a question about that tool, in the frontmatter
     (JSON-LD) and the visible FAQ alike.
   - The click tests' shared rank table stays (shared on purpose); vary the
     text around it.
5. **Methodology page.** New page covering how each test measures, known error
   sources, where each rank table comes from, how guides are sourced and how
   corrections work. Linked from the footer, About, and each tool's "How it
   works" section. Sitemap priority 0.5, like About and Contact.

**Status, 2026-12-13 (uncommitted on `dev`).**

- Items 1, 2 (except About's "Honest Measurement", which waits for item 5), 3
  and 4 built. `astro check` 0 errors, production build clean, sitemap
  unchanged (20 URLs).
- Item 4 kept the card grid and its H3s on every page (light-touch rule) and
  rewrote the card text per test; Audio, F1 and Memory already had
  test-specific cards and only lost the repeated "Beat it and the number
  updates on the spot" line and their copied privacy notes. Overlap between
  tool pages' content (5-word shingles) fell from 25% to 11% (Kohi vs
  Right-click), 22% to 9% (CPS vs Kohi), 21% to 9% (CPS vs Right-click), 13% to
  4% (Aim vs CPS).
- New FAQs replacing "How is my data stored?": CPS "Why is my CPS lower on
  longer tests?"; Kohi "How does my Kohi score compare to lab tapping tests?";
  Right-click "Do right click and left click use the same ranks?"; Spacebar
  "Which test length should I pick?"; Aim "How many runs should I do to test a
  change?"; Memory "Can I take the visual memory test on a phone?"; F1 "Why
  does the F1 test use milestones instead of ranks?"; Audio "Is the audio
  reaction time test a hearing test?".
- Item 3: a full sweep found about 30 mismatches; 49 edits across 10 files.
  Main themes: muscle "fatigue" on the click pages (the CPS guide traces the
  fade to the nervous system), the right button credited to the "ring finger"
  and to practice (the guide: the middle finger, slower than the index),
  unsourced millisecond and percentage claims on the home page, aim-score
  arithmetic (400 ms at 95% scores 238, not 226), memory FAQ bands that
  disagreed with the page's own table, and the age guide's phone figure
  (its source measured phones only).

**Status, 2026-12-13, second pass (uncommitted on `dev`).** Release 1 is
built.

- Home page average: "about 250ms" stays in the meta description and the
  hero (maintainer call, §6). The first FAQ and the good-score section now
  quote the guides: 218 ms in the lab, 273 ms online medians, and the age
  guide's 21 ms spread between the early 20s and early 60s (linked).
- FAQ wording synced: the visible wording copied into the frontmatter on 9
  pages (30 lines; two JSON-LD questions also differed slightly from the
  visible ones and now match). Every tool page and guide FAQ now matches its
  JSON-LD word for word.
- Item 5 built: `/methodology` ("How ReflexLab Measures", ~1,480 words):
  how the clock works with a per-test table, false starts, the audio delay
  correction, aim standardisation, what your setup adds (links the improve
  and aim guides for figures), where each rank table comes from (audio built
  on a study; reaction and click tables checked against research; spacebar
  and aim set by design; F1 and memory milestones; thresholds never move),
  guide sourcing, corrections. Dated, linked from the footer, About, the
  home and CPS rank text, and each tool's "How it works" section (wording
  differs per page). Sitemap priority 0.5, 21 URLs.
- About's "Honest Measurement" now summarises and links the methodology page.
- Rank-origin lines fixed to match: home ("ReflexLab checks these tiers
  against…") and `/cps` (no study of mouse clicking in a general sample;
  tiers checked against finger-tapping research).
- `NEW-GUIDE.md` and `NEW-TOOL.md` checklists gained the alignment and FAQ
  checks.

- Release timing (maintainer approved): mouse and touch input on the
  reaction, audio and F1 tests register on release (`click` / `touchend`),
  spacebar on press (`keydown`), kept for score continuity (`reaction.ts`
  header). `/methodology` now says so ("When a Reaction Registers"), and the
  home FAQs "Is keyboard or mouse input faster?" and "What's the difference
  between mouse and spacebar input?" give that as the reason spacebar can
  read faster (the old answers cited unsourced studies and "no mouse
  movement"). The input events stay as they are.

**Notes**

- Left as is: F1 quotes Woods et al. 2015 as 231 ms (the full sample) while
  the guides quote 218 ms (young adults) from the same paper; both are right
  for their group.

## 4. Release 2: new pages

Can ship guide by guide. Each guide follows `NEW-GUIDE.md`.

6. **Four guides**, each backing a tool that lacks one. Order:
   1. Auditory vs visual reaction time → Audio test. Keyword "auditory vs
      visual reaction time" (confirmed by the maintainer 2026-12-13; also a
      secondary keyword of the Audio page, which keeps "audio reaction time
      test"). Built 2026-12-13 at `/guides/auditory-vs-visual-reaction-time`,
      with its approved tool-page changes; committed on `dev` (d7982a1).
   2. Does your mouse affect your CPS → CPS, Kohi and Right-click tests.
      Keyword "does your mouse affect CPS" (maintainer took the recommendation
      2026-12-13; polling rate, debounce and switches ride in the H2s). Replaces
      the F1 guide, which moved to the backlog. Built 2026-12-13 at
      `/guides/does-your-mouse-affect-cps`, with its approved tool-page
      changes; committed and merged (55e089b).
   3. Refresh rate and input lag → Reaction test and Aim. Keyword "does
      refresh rate affect reaction time" (confirmed by the maintainer
      2026-12-16). Agrees with the aim guide's frame-rate section (same two
      NVIDIA studies, same figures). Built 2026-12-16 at
      `/guides/does-refresh-rate-affect-reaction-time`, with its approved
      tool-page and methodology changes; committed on `dev` (4f5cb05), not
      yet on `main`.
   4. Visual memory capacity → Memory test. Keyword "visual memory capacity"
      (maintainer picked it 2026-12-16, after the research; "visual memory by
      age" and "can you increase it" ride in the H2s). Built 2026-12-16 at
      `/guides/visual-memory-capacity`; uncommitted on `dev`. Its Memory-page
      changes were approved by the maintainer the same day and made.

   The guide takes the informational query; the tool page keeps its "test"
   query and its existing section on the topic, which links to the guide.
   Working keywords are confirmed with the maintainer before each guide.

7. **Guides hub and links.** `/guides` grouped by category with short intros.
   Every tool page links the research behind it. As of 2026-12-13 (checked
   in the built pages): the Clicker links no guide; Audio, F1 and Memory link
   only the sleep guide; Right-click and Spacebar Speed link the CPS guide;
   the home page links all four reaction guides. Add a Guides column to the
   footer (`SiteFooter.astro`) using the hub's categories, ending with "All
   guides"; the Site column then drops its Guides link.

## 5. After each deploy, and reapplying

- Request indexing in Search Console for changed and new pages; run
  `npm run indexnow`.
- Watch rankings for the light-touch and careful tiers.
- No target date. Reapply once the new pages show as indexed and rankings look
  steady: request the review from the AdSense Sites page. Don't remove and
  re-add the site, and keep the AdSense code and `ads.txt` in place (they serve
  as the ownership check).

**Backlog**

- F1 driver reaction time guide → F1 test (working keyword "F1 driver
  reaction time"). Swapped out of Release 2 for the mouse/CPS guide on
  2026-12-13 at the maintainer's request.
- Original measurement study (only if a second application is rejected):
  scripted-input timing error per browser engine, or end-to-end latency filmed
  with a phone's 240 fps slow-motion camera.
- Click-through pass: Right-click (0.3%), Kohi (0.5%) and the age guide (0.37%
  on 11.7k impressions) sit around position 8–9. Titles and descriptions are
  an SEO change, so this is separate from this plan.

## 6. Decisions

- 2026-12-13: plan approved; the four guides approved; the measurement study
  moved to the backlog; the methodology page approved with the alignment rule
  (§1); no reapplication date, finish the updates within a couple of days and
  watch rankings first. Bylines and author personas ruled out. The doc is
  named a content polish rather than an AdSense plan (maintainer).
- 2026-12-13: "about 250ms" stays in the home meta description and hero; the
  body quotes 218/273 from the guides. FAQ frontmatter synced to the visible
  wording. Methodology outline approved, rank sources stated plainly.
  Standing addition to the alignment rule: when a new guide's data changes
  anything, update the related tool pages and `/methodology` in the same
  release (maintainer).
- 2026-12-13: "More tools" on tool pages becomes three curated cards per
  page, each with a line written for that pairing, in place of the list of
  every other tool with its registry blurb (the same text at the foot of ten
  pages). Heading stays "More tools" (no H2 change). Icons in Signal Green,
  recorded in DESIGN.md as the Next-Test Exception (maintainer).
- 2026-12-13: changes to tool pages or `/methodology` prompted by a new
  guide's data are proposed first and made only once the maintainer
  approves them (maintainer: "always check that with me").
- 2026-12-13: guide 2 becomes a click-speed guide, "Does your mouse affect
  your CPS?", in place of the F1 guide (backlog). Keyword left to the
  recommendation, as search volume is low and the guide's job is supporting
  the CPS tool pages (maintainer).

## 7. Changelog

- 2026-12-13: doc created.
- 2026-12-13: Release 1 items 1–4 built (placeholders, stale disclaimers and
  About guides blurb, alignment sweep, de-templated tracking sections and
  FAQs); uncommitted on `dev`.
- 2026-12-13: Release 1 finished: home average copy, FAQ JSON-LD sync,
  `/methodology` page and its links, About "Honest Measurement", rank-origin
  lines on home and `/cps`, process-doc checklists; uncommitted on `dev`.
- 2026-12-13: Methodology added to the sidebar under About. Footer
  regrouped into columns (Reaction, Click Speed, Aim & Memory, Site) with a
  brand block and a copyright line; same links and anchor text, group labels
  are not headings (maintainer picked the layout; Spacebar Clicker under
  Click Speed). Guides column deferred to Release 2 item 7, to match the hub
  categories.
- 2026-12-13: Curated "More tools" cards built: map and 30 lines in
  `src/data/related-tools.ts`, unit test, green icons, NEW-TOOL.md steps,
  `otherTools()` removed. Card lines await the maintainer's read.
- 2026-12-13: Guide 1 built: `auditory-vs-visual-reaction-time.mdx`, nine
  sources, two figures (`SoundBeatsLight`, `StrongerSignalWins`, sharing the
  `SoundLightBars` plot). Proposed to the maintainer and approved the same
  day, then made: the Audio page's auditory-vs-visual section and FAQ swap
  Shelton & Kumar (2010) for Shaw et al. (2020) and link the guide; the home
  page's "20-40ms" stimulus line becomes 20 to 50 ms with a link to the
  guide. Stop-slop skill pass run on the guide, captions and new copy.
- 2026-12-13: Guide 2 built: `does-your-mouse-affect-cps.mdx`, ten sources,
  one figure (`FingerVsMouse`: hand rates against the mouse's polling and
  debounce ceilings). Stop-slop skill pass run. Tool-page changes for `/cps`
  (mouse FAQ, tip card, hardware factor) and Right-click (FAQ line) proposed
  to the maintainer and approved the same day, then made: polling rate costs
  no clicks (62 a second at 125 Hz), a lighter switch adds about 4%, a long
  debounce setting can cap clicks; the `/cps` FAQ and hardware factor link
  the guide.
- 2026-12-16: Guide 3 built: `does-refresh-rate-affect-reaction-time.mdx`,
  eight sources, one figure (`RefreshDelay`: press-to-screen delay at 60 and
  120 Hz, Casiez et al. 2017) and a frame-length table. Finding: the
  reaction test stamps its clock before the screen draws the green, and one
  lab rig measured 15.5 to 15.9 ms less delay at 120 Hz than at 60 Hz (a
  little over two frames between redraw and light at each rate); the one
  controlled people study read in full (18 people, 60 against 240 Hz) found
  no significant change in click times. Two Springer papers on refresh rate
  and esports reaction time (Murakami et al., 2020 and 2021) are paywalled
  and left uncited. RTINGS was read through search-result text only, since
  its page needs a browser to render. Stop-slop skill pass run. Sitemap 24
  URLs. Alignment changes proposed to the maintainer and approved the same
  day, then made: the home FAQ "Does monitor refresh rate affect my score?"
  (clock starts before the screen draws, about 16 ms less delay at 120 Hz,
  guide link; visible answer and frontmatter match), the `/methodology`
  screen bullet (more than two frames between redraw and light) with a link
  to the guide and `LAST_UPDATED` moved to 16 December, the improve guide's
  refresh-rate bullet (linked; `dateModified` moved), and the F1 "Cut
  hardware lag" tip card.
- 2026-12-16: Guide 4 built: `visual-memory-capacity.mdx`, nine sources,
  two figures (`SymmetrySpan`: pattern span by symmetry, Hamilton et al.
  2018; `PatternSpanByAge`: grid-test score by age band, Johnson et al.
  2010, Table 1). Findings: capacity is about four items (Luck & Vogel
  1997; Cowan 2001, three to five chunks); on a 5 by 5 grid the mean span
  was 3.64 squares scattered at random and 6.99 mirrored left to right; in
  the BBC online grid test (95,199 adults, 2-second display like ours) the
  mean fell from 5.53 patterns out of 10 at 18 to 20 to 3.42 at 61 to 65,
  about half a pattern per decade by our arithmetic; a six-week trial of
  11,430 adults found gains on trained tasks and very small differences
  from the control group on untrained tests (Owen et al. 2010). The Visual
  Patterns Test norms (Della Sala et al. 1999) are paywalled, so the guide
  cites that paper for the test's purpose only and quotes no norm. The BBC
  test scored all-or-none and ours gives three lives, so the guide says
  the scores don't convert. Stop-slop skill pass run. Sitemap 25 URLs.
  Proposed to the maintainer, approved the same day and made on the Memory
  page: "three to four separate items" to "about four" with a guide link,
  the "Does visual memory decline with age?" answer rewritten to the BBC
  figures (visible answer and frontmatter match), and the symmetry result
  added to the "Chunk tiles into shapes" tip. Flagged, no change made: "Most people reach level 8 to 12" has no published
  source (the lab figure for young adults is about 8 squares recalled in
  full, which is level 6 here, under stricter rules).
  Also flagged: the in-test result messages call level 10 and up "around
  average" while the page's table puts the typical range at 8 to 12.
- 2026-12-16: Memory test labels softened after guide 4, proposed to the
  maintainer with current and new text and approved the same day. No
  threshold, band boundary or milestone number moved. The page now anchors
  to the one sourced figure (40 young adults averaged about 8 squares,
  Hamilton et al. 2018, the count level 6 asks for) in place of "Most
  people reach level 8 to 12": intro line, the "good score" opening ("level
  8 or above", was "level 12 or above"), three table descriptions (13–17
  "Strong", 8–12 "Good", 4–7 "Near the lab figure") and the "What is a good
  visual memory score?" answer (visible and frontmatter match). In the
  test: the result messages at level 15 and level 10 and the Level 10
  milestone label ("Good recall", was "Around average") in
  `src/data/tool-defs.ts`. Unit tests pass (280).
