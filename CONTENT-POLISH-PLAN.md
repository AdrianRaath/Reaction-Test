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
      tool-page and methodology changes; merged (837a17d).
   4. Visual memory capacity → Memory test. Keyword "visual memory capacity"
      (maintainer picked it 2026-12-16, after the research; "visual memory by
      age" and "can you increase it" ride in the H2s). Built 2026-12-16 at
      `/guides/visual-memory-capacity`, with its approved Memory-page changes
      and label softening; merged (837a17d).

   The guide takes the informational query; the tool page keeps its "test"
   query and its existing section on the topic, which links to the guide.
   Working keywords are confirmed with the maintainer before each guide.

7. **Guides hub.** `/guides` grouped by the four categories in
   `src/data/guide-categories.ts`. Built 2026-12-16, uncommitted on `dev`
   (see §7 for what the build settled). The footer keeps its single Guides
   link (maintainer, 2026-12-16); the Guides column planned here earlier is
   dropped.

   Before the build the hub was one flat list of ten cards sorted by
   `order`, each with its category as an eyebrow. Six of the ten are
   Reaction Time guides, so the click, aim and memory guides sat at the
   bottom of the page.
   - **Sections.** One per category, in the order Reaction Time (6 guides),
     Click Speed (2), Aim (1), Memory & Cognition (1). Each has an H2 with
     the category's emoji and name, a one- or two-sentence intro, a "Tests"
     line linking the tests that category backs, then its cards. The Tests
     lines give the hub its first links to the tests: Reaction Time, Audio
     Reaction and F1 Reaction; CPS, Kohi, Right Click and Spacebar Speed;
     Aim Trainer; Visual Memory.
   - **Jump links.** A row of four under the page header, each with its
     guide count. Plain anchors, no JS.
   - **Cards.** Today's card without the category eyebrow, since the section
     names it. Card titles drop from H2 to H3 because the category takes the
     H2. That is the one heading change, on a free-to-edit page (§2). Two
     columns on wide screens if the screenshots hold up, one column below.
   - **Order inside a category.** By `order`, as now. Reaction Time leads
     with the age guide (the benchmark piece and the most visited guide),
     then improve, sleep, caffeine, auditory vs visual, refresh rate. Only
     `order` values in frontmatter change.
   - **Data.** Each category in `guide-categories.ts` gains `intro` and
     `tools` (test hrefs; names come from the tool registry), so a new guide
     or test updates the hub from one place.
   - **Kept.** URL, title ("Guides | ReflexLab"), H1, subtitle, card
     snippets, disclaimer, sitemap entry.
   - **Meta description, needs the maintainer's call** (a §1 guardrail
     exception). It names only two of the four topics. Current: "Research-backed
     guides to reaction time and click speed: average scores, what affects
     them, and how to improve. Every number cited to a study." Proposed, 155
     characters: "Research-backed guides to reaction time, click speed, aim
     and memory: average scores, what affects them, and how to improve.
     Every number cited to a study."
   - **Draft intros** (maintainer reads them before the build; stop-slop
     pass at build time; no figures, so nothing to keep aligned):
     - Reaction Time: "Typical reaction times by age, and the effect of
       sleep, caffeine, sound and your screen on your score."
     - Click Speed: "Tapping rates from lab studies as a yardstick for your
       CPS, and the ceilings a mouse puts on fast clicking."
     - Aim: "Practice, sensitivity and frame rate, with the results
       researchers measured in FPS players."
     - Memory & Cognition: "The four-item limit of visual memory, the
       patterns that get you past it, and scores by age."
   - **Also.** About's Guides blurb says the guides cover "reaction time,
     click speed, and aim"; add memory. `NEW-GUIDE.md` (Step 1 and the
     "Deferred" list) and the comment in `guide-categories.ts` still call the
     grouping future work. `NEW-TOOL.md` gains a step: add the test to its
     category's `tools`.
   - **Left out.** A "Related guides" strip on every guide page: ten guides
     are few enough for hand-written links (item 8), and the strip would be
     one more repeated block. Revisit past fifteen guides.
   - **Checks.** `astro check`, build, sitemap unchanged at 25 URLs; built
     `/guides` has one H1, four H2s and ten H3s, and every jump link and
     Tests link resolves; screenshots at 1440, 768, 375 and 320 px with no
     sideways scroll.

8. **Research links.** Every test page links each guide written for it,
   every guide links the tests it backs, and related guides link each other.
   Built 2026-12-16, uncommitted on `dev`: nine links and eight new
   sentences, approved by the maintainer as a list (§7 has it). Meant as
   its own commit, apart from the hub, so a ranking change traces to one of
   them.

   Audit of the source, 2026-12-16 (links counted per page, anchors
   included):
   - Complete, no edits: the home page (all six reaction guides), `/cps`
     (both click guides), Memory (its guide four times).
   - No guide links another guide to the age guide, the auditory guide or
     the memory guide. The CPS guide and the auditory guide link out to no
     guide at all.
   - F1 links only the sleep guide. Kohi, Right-click and Spacebar Speed link
     the CPS guide and skip the mouse guide. Aim links only its own guide.
   - The mouse guide backs the Right-click test and never links it.

   **Rules for the pass**
   - Put the link on words the page already has, where the guide sources
     that sentence. No new H2s, no FAQ question changes. FAQ answers keep
     the same words in the frontmatter and on the page; only the page copy
     carries the link.
   - Home and `/cps` stay untouched (light touch, already complete).
   - Anchor text names the target's topic and differs from page to page.
   - Before any edit, the maintainer gets the full list: page, sentence,
     anchor text, target. A link that needs a new sentence comes with
     current and new text (alignment rule, §1).
   - A link on existing words leaves a guide's `dateModified` alone. A new
     sentence moves it. A change to `/methodology` moves its `LAST_UPDATED`.

   **Candidates** (each checked against its sentence at build time; one
   that needs forcing gets dropped)

   | From             | To                 | Hook                                                                                   |
   | ---------------- | ------------------ | -------------------------------------------------------------------------------------- |
   | F1 test          | Refresh rate guide | "Cut hardware lag" tip, which quotes the guide's 16 ms figure                          |
   | F1 test          | Age guide          | "What is a good F1 reaction time?", beside the Woods et al. citation both pages use    |
   | Kohi test        | Mouse guide        | Drag-clicking FAQ (switch type, debounce) on the page copy                             |
   | Right-click test | Mouse guide        | Switch-weight sentence and the "lighter switch" FAQ answer                             |
   | Spacebar Speed   | Mouse guide        | Polling-rate card (the same 62-a-second arithmetic); the anchor says the guide is mice |
   | Aim trainer      | Refresh rate guide | Hardware card ("high-refresh monitor") or the device-comparison FAQ                    |
   | Audio test       | Age guide          | "Your own score shifts with age"; optional, since the guide's data is visual           |
   | Improve guide    | Age guide          | "Genetics and age set your floor"                                                      |
   | Aim guide        | Refresh rate guide | Frame-rate section, which cites the same study of 101 players                          |
   | Age guide        | Refresh rate guide | "your screen, mouse, and browser add their own delay"                                  |
   | Refresh guide    | Improve guide      | Returns the improve guide's link; hook to find                                         |
   | Auditory guide   | Age guide          | The visual lab median; hook to find                                                    |
   | CPS guide        | Mouse guide        | No hardware sentence exists; needs one new sentence                                    |
   | Mouse guide      | Right-click test   | No right-click sentence exists; needs one new sentence                                 |
   | `/methodology`   | Auditory, Memory   | Audio-delay section; "Milestones Instead of Ranks: F1 and Memory"                      |

   **Left as is**
   - Spacebar Clicker: a game, and no guide sources a claim on its page. It
     links the Spacebar Speed test, which links the research.
   - The sleep guide, which Audio, F1 and Memory link, links back only to
     the home page. It has no sound or memory content to hang a link on.

   **Checks.** A script over `dist` lists every internal link and confirms
   each page and `#anchor` exists; the audit above is re-run and logged in
   §7; edited FAQ answers still match their JSON-LD; `astro check` and build
   clean. `NEW-GUIDE.md`'s checklist gains a line: the new guide links its
   tests, each of those tests links it, and one older guide links it.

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
- 2026-12-16: the footer keeps its single Guides link; the Guides footer
  column is dropped from item 7. Research links and internal linking become
  their own item (8) (maintainer).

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
- 2026-12-16: Guides 3 and 4 merged (`main` = `dev` at 837a17d). Item 7
  rewritten as a build plan for the hub grouping, and item 8 added for
  research links, with a link audit of the source. Nothing built yet.
- 2026-12-16: Guides hub built (item 7), uncommitted on `dev`. The
  maintainer approved the new `/guides` meta description (155 characters)
  and the four category intros as drafted. `guides.astro` now renders one
  section per category from `guide-categories.ts`, which gained `intro` and
  `tools` and lists Aim before Memory & Cognition. Layout settled in the
  screenshots: on wide screens the category (heading, intro, test links)
  sits in a rail beside its cards and stays in view while the group scrolls;
  the cards stay one column, since Aim and Memory hold one guide each and a
  two-column grid would leave half-empty rows. Below 760 px of content
  width the rail stacks above the cards. Four jump links with guide counts
  under the header. Card titles are H3s under four category H2s; the
  category eyebrow left the cards. `order` renumbered on four guides so the
  age guide leads Reaction Time (age 1, improve 2, sleep 3, caffeine 4);
  no `dateModified` moved. About's Guides blurb now names memory. Process
  docs updated (`NEW-GUIDE.md` Step 1, deferred list and checklist;
  `NEW-TOOL.md` Step 1 and checklist). Checks: `astro check` 0 errors, 280
  unit tests pass, build clean, sitemap 25 URLs, one H1, four H2s and ten
  H3s on the built page, every jump and test link resolves, no sideways
  scroll at 1440, 1024, 768, 375 and 320 px.
- 2026-12-16: Research links built (item 8), uncommitted on `dev`. The
  maintainer approved the list the same day. Links on existing words: F1
  "Cut hardware lag" tip to the refresh guide; Kohi drag-clicking answer
  ("debounce time") and "judge a new mouse" to the mouse guide; Right-click
  "switch weight" and the "lighter switch" answer to the mouse guide; Aim
  Hardware card to the refresh guide; improve guide ("Genetics and age set
  your floor") to the age guide; aim guide's frame-rate section to the
  refresh guide; age guide ("your screen") to the refresh guide. New
  sentences: F1 (the age guide splits the Woods study by decade); CPS guide
  (debounce and polling, linking the mouse guide); mouse guide (compare both
  buttons, linking the Right-click test); refresh guide (linking the improve
  guide); auditory guide (the 21 ms age spread, linking the age guide); age
  guide (sound is 20 to 50 ms sooner, linking the auditory guide, set as its
  own short paragraph after the two cautions); `/methodology` (memory guide
  in the milestones section, auditory guide in the audio section).
  `dateModified` moved to 2026-12-16 on the CPS, mouse, auditory and age
  guides. No FAQ question, heading or frontmatter answer changed. Dropped
  from the candidates: Spacebar Speed to the mouse guide (the guide is about
  mice) and Audio to the age guide (its age data is visual). Result in the
  built site: 669 internal links and anchors resolve; every edited page's
  FAQ answers match their JSON-LD; every guide but the memory guide now has
  a link from another guide (it has the Memory page, `/methodology` and the
  hub); F1 links three guides, Kohi and Right-click two, Aim two.
  `NEW-GUIDE.md`'s checklist gained the links-both-ways line.
