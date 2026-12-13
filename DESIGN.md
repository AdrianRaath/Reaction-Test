---
name: ReflexLab
description: A precision reaction-time instrument — dark chassis, one green signal, honest numbers.
colors:
  signal-green: "#22c55e"
  signal-green-deep: "#16a34a"
  chassis-black: "#0a0a0b"
  panel-01: "#111113"
  panel-02: "#141416"
  panel-03: "#18181b"
  panel-hover: "#1f1f23"
  ink-primary: "#fafafa"
  ink-secondary: "#a1a1aa"
  ink-muted: "#909099"
  ink-disabled: "#52525b"
  line: "#27272a"
  line-subtle: "#1f1f23"
  hold-red: "#ef4444"
  caution-amber: "#f59e0b"
  rank-elite: "#a855f7"
  rank-advanced: "#3b82f6"
  rank-beginner: "#909099"
typography:
  display:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "3.5rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.03em"
  readout:
    fontFamily: "ui-monospace, 'SF Mono', SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "4rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "normal"
  headline:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "normal"
  title:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "normal"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "normal"
  label:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "normal"
rounded:
  sm: "0.375rem"
  md: "0.5rem"
  lg: "0.75rem"
  xl: "1rem"
  2xl: "1.5rem"
  full: "9999px"
spacing:
  xs: "0.25rem"
  sm: "0.5rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2rem"
  2xl: "3rem"
  3xl: "4rem"
shell:
  sidebar-width: "260px"
  topbar-height: "56px"
  rail-width: "0px"
  content-max: "72ch"
  drawer-breakpoint: "900px"
components:
  button-primary:
    backgroundColor: "{colors.signal-green}"
    textColor: "{colors.chassis-black}"
    rounded: "{rounded.lg}"
    padding: "0.5rem 1.5rem"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.signal-green-deep}"
    textColor: "{colors.chassis-black}"
    rounded: "{rounded.lg}"
    padding: "0.5rem 1.5rem"
    height: "44px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.lg}"
    padding: "0.5rem 1.5rem"
    height: "44px"
  button-option:
    backgroundColor: "{colors.panel-03}"
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.md}"
    padding: "0.5rem 1rem"
  button-option-active:
    backgroundColor: "{colors.chassis-black}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.md}"
    padding: "0.5rem 1rem"
  button-danger:
    backgroundColor: "{colors.hold-red}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.lg}"
    padding: "0.5rem 1.5rem"
    height: "44px"
  widget-card:
    backgroundColor: "{colors.panel-02}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.xl}"
    padding: "1.5rem"
  test-card:
    backgroundColor: "{colors.panel-02}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.2xl}"
    padding: "1.5rem"
  rank-badge:
    backgroundColor: "transparent"
    textColor: "{colors.signal-green}"
    rounded: "{rounded.sm}"
    padding: "0.25rem 1rem"
---

# Design System: ReflexLab

## 1. Overview

**Creative North Star: "The Signal Instrument"**

ReflexLab is not a game skin and not a dashboard — it is a **precision measuring instrument** rendered in software. Picture a piece of dark lab equipment: a black chassis, a single green signal light, a monospace readout, and nothing on the panel that isn't earning its place. The user is here to get one honest number — their reaction time in milliseconds — and to chase it downward. Every visual decision serves that reading. The chassis recedes (near-black `#0a0a0b`), the numerals sit in monospace so digits never shift, and the one saturated color on the surface — **Signal Green** — behaves like an instrument's indicator LED: it means *go, active, or personal-best*, never decoration.

The system is **dark by physical necessity, not fashion**. The core interaction is a red→green state change the user must catch in ~250 ms; a dark surround maximizes the contrast of that flash and keeps the eye from wandering. Density is deliberately low on the test surface (one card, one number, generous breathing room) and rises only in the telemetry below it — the personal-best, trend, rank, and history widgets where a returning competitor wants detail. Motion is functional throughout: a pulse while holding, a scale-snap on GO, a shake on a false start. Nothing choreographs an entrance; the tool loads straight into readiness.

This system explicitly **rejects two things** named in the product brief. First, the **cheesy, ad-cluttered reaction-test genre**: no interstitials, no pushy CTAs, and no ad unit inside or beside the test surface. The screen the user came for stays clean. Second, the **loud "RGB gamer" aesthetic**: no neon-everything, no angular carbon-fiber skins, no gradient soup. The energy is real — glows, a green go-signal, rank telemetry in color — but it is *controlled*, the way a serious instrument is controlled. Green is powerful here precisely because it is rationed.

**Key Characteristics:**
- **Instrument, not arcade** — a calibrated measuring device that keeps score, not a light show.
- **The number is the hero** — monospace readout, oversized, dead-center; the chrome around it stays quiet.
- **One rationed accent** — Signal Green marks go / active / best only; the rank palette is the sole licensed exception.
- **Dark by function** — the black chassis exists to make the red→green signal unmistakable.
- **Charged but controlled** — glow and motion appear only as state feedback, never as ambient decoration.

## 2. Colors

A near-black chassis, a cool zinc-gray ink ramp, and a single saturated green signal — with a tightly-scoped rank palette as the only sanctioned burst of extra color.

### Primary
- **Signal Green** (`#22c55e`): The instrument's indicator LED. Used for the GO state, the primary/"Try Again" call-to-action, active setting toggles' focus ring, the personal-best figures, the "Pro" rank, and every focus outline. Its meaning is always *go / active / your best* — never a decorative fill. **It is deliberately rationed** (see the One Signal Rule).
- **Signal Green Deep** (`#16a34a`): The pressed/hover shade of the green CTA only. Never a surface color.

### Secondary
- **Hold Red** (`#ef4444`): The "wait / hold" and "Too soon!" state. Drives the red-hold gradient in the test area, the false-start shake, and the destructive "Reset All Data" button. It is the deliberate opposite pole of Signal Green — the two colors *are* the game's core signal, so nothing else may use them.
- **Caution Amber** (`#f59e0b`): Reserved for the "Intermediate" rank and any soft-warning affordance. Sparse.

### Tertiary — The Rank Palette
A closed set of five telemetry colors, used **only** on rank badges and the matching results-border glow. This is the one place the system is allowed to bloom into color, because rank *is* information the returning user reads at a glance.
- **Elite** — Violet (`#a855f7`)
- **Pro** — Signal Green (`#22c55e`)
- **Advanced** — Blue (`#3b82f6`)
- **Intermediate** — Caution Amber (`#f59e0b`)
- **Beginner** — Muted Gray (`#909099` — raised from `#71717a` so the badge text clears 4.5:1 on its 20%-alpha tint; the pre-revamp stylesheet made the same correction)

### Neutral
- **Chassis Black** (`#0a0a0b`): The body/background. The instrument's housing; everything sits on it.
- **Panel 01 / 02 / 03** (`#111113` / `#141416` / `#18181b`): Tonal surface layers. `Panel 02` is the card/widget fill; `Panel 03` is the recessed test-area and setting-toggle rest state; `Panel 01` is the innermost result/attempt strip. Depth is built by *tonal step*, not shadow.
- **Panel Hover** (`#1f1f23`): The universal hover-lift surface for interactive neutrals.
- **Line** (`#27272a`) / **Line Subtle** (`#1f1f23`): Hairline borders and section dividers. Always 1px.
- **Ink Primary** (`#fafafa`): Numbers, headings, primary text.
- **Ink Secondary** (`#a1a1aa`): Supporting copy, labels, units.
- **Ink Muted** (`#909099`): De-emphasized hints and meta. Floor for text — must not carry essential body copy at small sizes on card surfaces. Raised from `#71717a`, which fell under 4.5:1 on the panel surfaces it was used on; the pre-revamp stylesheet made the same correction for WCAG AA.
- **Ink Disabled** (`#52525b`): Disabled controls only.

### Named Rules
**The One Signal Rule.** Signal Green and Hold Red are the game's language — go and wait. They may only ever mean that. Never fill a card, a header, or a decorative shape with either. If green appears somewhere that doesn't mean *go / active / your best*, delete it.

**The Rank-Only Color Rule.** The five rank hues (violet / green / blue / amber / gray) are licensed for rank badges, the results-border glow, and guide figures that chart the rank bands themselves (each band also labeled by name, so identity never rides on color alone) — nowhere else. The rest of the interface is black, zinc-gray, and one green. This is what separates ReflexLab from the RGB-gamer lane: color is telemetry, not upholstery.

**Guide-Figure Data Encodings.** Inside a guide figure, color may encode data semantics the system already owns: a green tint for a measured-benefit zone (*go*), amber where side effects or severity rise (*soft warning*), and Hold Red for a danger-level reading — the same ramp the `status-*` classes in `article.css` have always used for data contexts. Data semantics only, never decoration, and every colored zone or bar is also labeled in text.

**The Shop-Signal Exception.** On a game surface, Caution Amber carries one extra meaning: *something to spend or collect*. It appears on exactly one thing: a "New" tag pinned to the top-right corner of a closed shop tab, shown when that tab has gained an item (newly revealed, or newly affordable at its current price) and cleared the moment the tab is opened. Rows, prices and buttons stay in the neutral ramp; green keeps its own meanings. Agreed for Spacebar Clicker (2026-10-21), so a notification never has to borrow the go-signal or a rank hue. Off the game, the same pill means *new here* in one place: the sidebar, at the end of a newly launched tool's row, set by `isNew` in the tool registry and removed once the tool has settled in (Spacebar Clicker's launch, 2026-11-12). It never appears on more than one row at a time, so it stays a signal.

**The Reactor-Ramp Exception.** Spacebar Clicker's reactor is game content, and it climbs a closed five-step ramp grounded in Cherenkov glow, the blue light of a working water-cooled reactor: Signal Green (`#22c55e`) through Stable, Teal (`#2dd4bf`) at Charged, Cyan (`#22d3ee`) at Unstable, Cherenkov Blue (`#38bdf8`) at Critical, and Blue-White (`#e0f2fe`) inside a Cherenkov Blue halo at Supercritical. The ramp colors the reactor face only: its core, bezel, motes, dial and lights (every lit light in the current stage's color, as the arc is), the floating gains, the rhythm scope, the stage name, the restart's ten marks on the dial's circle, lit one press at a time after a fault, and the player's part of the share bar under the readouts, against the track's grey for the auto-tappers' part (Spacebar Clicker's share bar, 2026-11-10). Left alone, the reactor runs down toward grey and faults in grey (Spacebar Clicker's run-down, 2026-11-09): grey is the one color that adds, so a fault never borrows Hold Red or Caution Amber, and its label names it. The isotope badge over the face's top-left corner is Blue-White on Cherenkov Blue at every stage, since an isotope outlasts any one run: its ring filling toward the next isotope, the bead waiting in it before the first, the "+1" tag and the "Reset for +1" line once a reset is open (the ring's glow then reports a state, so the Glow-Is-A-Signal Rule holds), and the beads a reset flies into it (Spacebar Clicker's isotope badge, 2026-11-10; it was a row of beads with a ring after them). Isotopes keep those two colors wherever they appear, which is the one place the ramp reaches off the face: the badge's tooltip, the meter to the next isotope in the Isotopes tab, and the isotope track: its rail of gems and the card that reads a rung in that tab, the tab's card with the medal for the isotopes held and the tinted half saying what a reset pays and unlocks, the pay, the unlocked rungs' cards and the picks in the reset dialog (Spacebar Clicker's isotope rebuild, 2026-11-11; in that tab and that dialog an isotope is drawn as a small core, a lit ring around a dark centre, as the reactor is, where the face's badge and the credits keep the bead), the card that names a reset's unlocks over the core, the small credits where a rung acts (a line on a perk offer or the surge card, a float off the core, a bead on the rhythm scope, a toast on return for Night Lab), and the small core before the isotope count in the top bar's readout, its ring filling toward the next isotope, with no glow since the bar is chrome (Spacebar Clicker's top-bar readout, 2026-11-12). Extended 2026-10-26 with the isotope UX pass, 2026-10-27 with the isotope track, and 2026-10-28 with the Reset tab's unlock line. The page carries no rank badges, so the blue cannot be read as a rank. Hold Red and Caution Amber stay out of it, every color change is paired with the stage name, and stages fade into one another rather than flash. Agreed 2026-10-22.

**Surge Gold.** During a surge, the same reactor face runs gold: Gold (`#fcd34d`) for the core, the dial and its lit lights, countdown numerals and gains, and the player's part of the share bar, Deep Gold (`#fbbf24`) for the halo, Gold Ink (`#fef3c7`) for the core's centre, and a gold border and glow while the overdrive lasts (a state, so the Glow-Is-A-Signal Rule holds). Outside a surge, gold marks one other bonus: a lucky Double Tap press, whose gain rises in gold. Gold is lighter than Caution Amber on purpose, so neither reads as the shop's "New" tag, and it stays on the reactor face and its results card. "New best" on that card stays Signal Green, as everywhere else. Agreed 2026-10-22. Since perks (2026-10-23), gold also marks Chain Reaction's doublings beside a lucky press, presses during Afterglow (a surge's tail, counted down in gold under the core), and the surge family of perks (the Perk-Family Exception).

**The Perk-Family Exception.** Spacebar Clicker's perks are game content, and each wears its family's hue so a build reads at a glance: Violet (`#a78bfa`) for rhythm, Rose (`#fb7185`) for press power, Fuchsia (`#e879f9`) for luck, Surge Gold (`#fcd34d`) for surges, because gold already means a surge on that page, and Lime (`#a3e635`) for machines. The hue lights a perk's glyph tile, the ring that drains around an offer's tile, the offer row's border and faint tint, the perk's numbers, a rare or keystone label (a common's stays neutral, so a high tier stands out), the shelf's chips, level pips and tooltips, the cards in the swap dialog and the Perks panel, the codex's lit sockets, its dots for the perks held this run, and the level ladder in its reading card, a drop's toast, the surge card's drop line, and a perk at work on the reactor face: Self-Replicator's free copy drifting off the core, and the per-second rate while Idle Hands runs. Each hue was measured against the reserved colors. The nearest pairs are Violet and the Elite rank violet (ΔE2000 13.2), Rose and Hold Red (13.7), Fuchsia and the Elite violet (14.7), and Lime and Signal Green (16.9). The closest two families are Violet and Fuchsia (13.1), and every hue clears 6.5:1 on the panels. The page carries no rank badges, so no hue can be read as a rank. A perk's name always sits beside its color, so the family never rides on color alone, and nothing but perks may use these hues. Since 2026-11-11 the hues also reach the page's content below the game, where it describes perks: in the perk list, a perk's glyph tile, a keystone's rim, its family's heading and that family's filter chip (Spacebar Clicker's page rebuild; the About panels that also wore them were cut on 2026-11-12). Added 2026-10-23 with the perk shop (perks step 4) and signed off with it; the shelf and Perks panel followed in step 5.

**The Target-Paint Exception.** Inside a tool's test arena, a game target the user aims at is game content, not chrome, and its paint may be user-selected — like the emoji vocabulary, it sits outside the One Signal Rule and the Rank-Only Color Rule. The palette is still closed: Signal Green (the default — a target means *act now*), White (`#fafafa`), Blue (`#3b82f6`), Violet (`#a855f7`), and Amber (`#f59e0b`) — hues the system already owns, no new ones. **Hold Red is excluded**: red means *wait / error* sitewide and must never mark a thing the user is asked to click. The exception covers target paint only — never buttons, cards, text, or any other surface — and paint choices must stay cosmetic: identical hitbox, identical sizing, identical scoring.

**The Next-Test Exception.** The "More tools" cards at the foot of each tool page suggest three related tools, and each card starts another test, so its Phosphor icon may wear Signal Green: the glyph at full hue in a 44px tile with a 10%-alpha green fill and a 22%-alpha green hairline. The green means *go*, and nothing else on the card carries it: the card fill, border, name, line and "Take the test" link stay in the neutral ramp, and no glow, at rest or on hover. Icons only, on these cards only. Agreed 2026-12-13, to lift the foot of the long tool pages without adding a new hue.

## 3. Typography

**Display / UI Font:** System sans stack (`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, ...`)
**Readout Font:** System monospace stack (`ui-monospace, "SF Mono", SFMono-Regular, Menlo, Monaco, ...`)

**Character:** One sans family carries the entire interface — headings, labels, body, buttons — tuned by weight, not by mixing families. Its foil is the **monospace readout**, reserved exclusively for numbers. That single serif-vs-sans-style contrast axis (proportional UI vs. tabular numerals) is the whole type system: it makes every measured value read as an instrument's output, and it means digits never shift width as the number ticks. No display face, no font pairing beyond this one functional split.

### Hierarchy
- **Display** (700, `3.5rem` / 56px, ls -0.03em): The page H1 ("Reaction Time Test"). Fixed rem, not fluid — it scales down only at mobile breakpoints, structurally.
- **Readout** (700, `4rem` / 64px mono, lh 1): **The signature.** The measured reaction number, the session average, and the personal best. Monospace, oversized, dead-center. This is the thing the user came for.
- **Headline** (700, `1.5rem` / 24px): Test-area state messages ("Click to start", "Wait…", "GO!", "Too soon!") and result emphasis.
- **Title** (600, `1rem` / 16px): Widget and card titles ("Personal Best", "Trend", "Rank").
- **Body** (400, `1rem` / 16px, lh 1.5): Supporting copy in Ink Secondary. Cap prose at 65–75ch.
- **Label** (500, `0.875rem` / 14px): Setting labels, attempt labels, meta. Rank badges use this weight/size with ls `0.05em` and capitalized case.

### Named Rules
**The Monospace-Numerals Rule.** Every *measured value* — reaction times, averages, PBs, attempt times — is set in the monospace readout face. Proportional numerals in a measurement are forbidden; digits must never reflow as the number changes. Conversely, prose and labels are never monospace.

## 4. Elevation

Depth is built primarily by **tonal layering**, not drop shadows. Surfaces step through the panel ramp (`Chassis Black` → `Panel 01/02/03`) to signal hierarchy, and hairline 1px borders (`Line`) define edges. There are no ambient resting shadows on cards — a widget at rest is flat, distinguished from the chassis by tone and a hairline alone. This flatness is what keeps the instrument reading as precise rather than "2014-app glossy."

Shadows exist for exactly one job: **glow as state feedback.** A colored glow is never decorative here; it fires only to communicate a live state — the red hold, the green GO, a rank result, a hovered primary action. If a glow isn't reporting a state, it's wrong.

### Shadow Vocabulary
- **Structural depth** (`box-shadow: 0 4px 6px -1px rgba(0,0,0,0.4), 0 2px 4px -2px rgba(0,0,0,0.3)` / `--shadow-md`; `--shadow-lg` for lifted): Neutral black shadows for genuinely floating surfaces (modal). Used sparingly.
- **Accent glow** (`0 0 20px rgba(34,197,94,0.2), 0 0 40px rgba(34,197,94,0.2)`): The GO state and primary-button hover. Signals *active / go*.
- **Hold glow** (`0 0 30px rgba(239,68,68,0.2)`): The waiting and false-start states. Signals *hold / error*.
- **Rank glow** (`0 0 20px <rank>/0.2, 0 0 40px <rank>/0.1`): The results-border halo, colored to the achieved rank.

### Named Rules
**The Glow-Is-A-Signal Rule.** Colored glow is state telemetry, not ambience. It appears on: waiting (red), GO (green), primary-CTA hover (green), and session-complete (rank color). Nowhere else. A card does not glow because glowing looks nice.

**The Flat-At-Rest Rule.** Cards, widgets, and panels carry no resting drop shadow. Separation from the chassis is tone + 1px hairline. Reserve true black shadows for the modal, which genuinely floats.

## 5. Components

Every interactive element resolves to the same vocabulary: a dark neutral fill, a 1px hairline, a rounded corner from the shared scale, a fast (150 ms) transition, and a green focus ring. Consistency is the point.

### Buttons
- **Shape:** Rounded corners, `0.75rem` (12px, `rounded.lg`) on standard buttons; nav and toggle buttons use `0.5rem` (8px, `rounded.md`). Minimum touch target 44px on primary actions.
- **Primary:** Solid Signal Green fill, Chassis-Black text (dark-on-green for legibility), padding `0.5rem 1.5rem`. Hover deepens to Signal Green Deep, lifts `translateY(-1px)`, and fires the accent glow. Active drops back to `translateY(0)`.
- **Secondary:** Transparent fill, Ink-Primary text, `Line` border. Hover fills to `Panel Hover` and brightens the border.
- **Try-Again (invert):** A white (`Ink Primary`) fill with Chassis-Black text — a high-contrast "reset the loop" action distinct from the green go-signal.
- **Danger:** Solid `Hold Red` fill. Reserved for destructive confirmation ("Reset All Data").
- **Focus:** Every button shows a `2px` Signal-Green outline at `2px` offset on `:focus-visible`.

### Setting Toggles (Button Group)
- **Style:** Segmented options (Test Count, Delay Range, Input Method). Rest state is `Panel 03` fill, Ink-Secondary text, `Line` border, `rounded.md`. Min-width 44px.
- **State:** The active option drops to `Chassis Black` fill, gains a Signal-Green border, and brightens text to Ink Primary — the selection reads as a recessed, illuminated key. Hover lifts to `Panel Hover`.

### Cards / Containers
- **Corner Style:** Widgets `1rem` (16px, `rounded.xl`); the main test card `1.5rem` (24px, `rounded.2xl`) — the largest radius on the page, marking it as the primary surface.
- **Background:** `Panel 02` fill.
- **Shadow Strategy:** Flat at rest (see Elevation → The Flat-At-Rest Rule). No resting shadow.
- **Border:** 1px `Line`. Internal dividers use `Line Subtle`.
- **Internal Padding:** `1.5rem` (`spacing.lg`).

### Navigation — Sidebar Shell

> **Superseded.** ReflexLab moved from a top nav to a sidebar app shell during the revamp. The previous top-bar navigation is described at the end of this section for reference only; it no longer ships. See `REVAMP.md` §3.5.

The site is a hub for many tools, so navigation is a persistent catalogue rather than a bar. There is no separate hub or catalogue page — **the sidebar is the only catalogue the site has**, which makes staying scannable a requirement rather than a nicety.

- **Sidebar:** Fixed, full viewport height, `Panel 01` fill with a hairline `Line` border on the inside edge. 260px wide (`--sidebar-width`). Brand sits in a 56px head block matching the top bar's height so the two align across the seam.
- **Nav items:** 14px/500 `Ink Secondary`, 18px Phosphor icon, `Radius md`, hover lifts to `Panel Hover` and `Ink Primary`. Grouped under uppercase 11px `Ink Muted` headings ("Tools", "More") — these are labels, not categories; the tool list itself is deliberately flat.
- **Current page:** `Panel 03` fill plus a 2px Signal Green indicator bar on the leading edge. Marking the active page is a sanctioned use of green ("active"), and it is held to a 2px rule rather than a filled block so the accent stays rationed.
- **Top bar:** 56px (`--topbar-height`), `Chassis Black`, hairline bottom border, sticky on desktop. It is a **slot, not a fixed set of buttons** — each tool supplies its own controls (sound, reset, and whatever a future tool needs) rather than the shell hardcoding them. Tool pages centre a telemetry readout in it (Best · Avg · Rank), hidden under 1100px; a page outside the rig may pass its own strip in the same styles, as Spacebar Clicker does with isotopes, lifetime energy and its best combo (2026-11-12).
- **Main column:** Scrolls normally beneath the fixed chrome. The tool occupies roughly the first screen and long-form content follows below the fold — the shell reads as an app without becoming a single-screen app with nowhere to put prose. Prose is capped at `--content-max` (72ch).
- **Reserved rail:** The shell is a three-track grid (sidebar / main / rail) with the rail at 0px. It renders nothing and exists so a right-hand column (an ad rail, placed manually after AdSense approval) can be added without re-laying-out the page. Do not collapse the shell to two columns.
- **Mobile (≤900px):** The sidebar becomes an off-canvas drawer behind a Phosphor list button, with a 60% black scrim, Escape-to-close, and close-on-navigate. A drawer is chosen over a bottom bar specifically because it costs no vertical space. The top bar is deliberately **not** sticky here — a pinned bar would permanently consume ~56px, and nothing may compete with the test area on a small screen.
- **Skip link:** First focusable element on every page, Signal Green on `Chassis Black`, revealed on focus. With a catalogue of tools preceding the main content, this is an accessibility requirement, not a courtesy — without it, reaching a Space/Enter-driven test costs one tab press per tool.

*Previous (retired) top nav: sticky 64px bar, `Chassis Black` at 85% opacity with 12px backdrop-blur, content capped at 960px; brand wordmark shifting to Signal Green on hover; ghost `btn-nav` controls; tool links collapsing into a Panel-02 dropdown on mobile.*

### Iconography
- **Telemetry & content icons — native emoji.** Widget titles (🏆 📊 🎯 📈 📋) and tip/info cards use native color emoji as their icon vocabulary on every test page. This is a deliberate, sanctioned choice: the emoji give the telemetry and guidance sections a human, score-keeping warmth without adding UI color. As pre-rendered glyphs they sit outside the One Signal Rule and the Rank-Only Color Rule — an emoji is never "using" green or red.
- **Shared vocabulary.** The same concept always gets the same emoji across pages: 🏆 best, 📊 average, 🎯 ranks/focus, 📈 trend, 📋 history. Page-specific tip cards may introduce topical emoji (😴 🔥 🖥️ 🖱️ ⌨️ ☕ …), but reuse an existing one wherever the concept overlaps.
- **Always decorative.** Emoji never carry meaning alone — each accompanies a text title, and the emoji `<span>` is marked `aria-hidden="true"` so screen readers skip it.
- **Functional controls — Phosphor icons.** Nav controls (sound toggle, reset, cross-page links) and other functional glyphs use the monochrome Phosphor set in ink colors. The "More tools" cards are the one exception: their icons are Signal Green (the Next-Test Exception). The two vocabularies never mix within a slot: widget/tip iconography is emoji; interactive chrome is Phosphor.
- **Game shop items — bespoke line glyphs.** Where a game sells things (Spacebar Clicker's shop), each item gets its own glyph drawn in the Phosphor idiom: 24-unit grid, 1.5 stroke, round caps and joins, `currentColor`. They sit in a 36px recessed tile (Panel 01, Line Subtle hairline) that brightens to Ink Primary when the item is affordable. Emoji were tried here and rejected: their uneven glyph widths broke the row grid. Perks get 25 glyphs of their own in the same idiom (`PerkIcon.astro`), set in the same 36px tile but lit in the perk's family hue (the Perk-Family Exception): a rare's tile glows, and a keystone's is set in a second, inner ring.

### Rank Badge
- **Style:** A capsule (`rounded.sm`) using its rank hue at three intensities — text at full hue, a 20%-alpha fill, a 30%-alpha border. Label typography, `0.05em` tracking, capitalized. The one place the palette is licensed to bloom.

### Test Area (Signature Component)
- **The instrument face.** A `340px`-tall panel, `rounded.xl`, that *is* the game. It cycles through five states, each with its own fill, 2px border, and glow:
  - **Idle:** `Panel 03` fill, `Line` border — quiet, ready.
  - **Waiting (hold):** red-tinted gradient (`#2a1a1a → #3d1f1f`), Hold-Red border, hold glow; the status text pulses.
  - **GO:** green gradient (`#064e3b → #065f46`), Signal-Green border, accent glow; the status snaps with a scale-pulse.
  - **False start:** deep-red gradient, Hold-Red border, error glow; the message shakes.
  - **Session complete:** neutral `Panel 03`, but the border + glow adopt the achieved **rank color**, turning the result into a trophy frame.
- **Accessibility mandate:** because these states are the entire game and pivot on red↔green, state is **never** signaled by color alone — each carries a distinct text message and animation. Preserve that pairing (see Do's & Don'ts).

## 6. Do's and Don'ts

### Do:
- **Do** keep Signal Green (`#22c55e`) rationed to *go / active / your best* and the "Pro" rank. Emphasis elsewhere comes from weight, size, and tone — not more green.
- **Do** set every measured value in the monospace readout face so digits never reflow. Proportional numerals in a measurement are a bug.
- **Do** build depth from the panel tone ramp (`#0a0a0b → #111113 → #141416 → #18181b`) plus 1px hairlines. Keep cards flat at rest.
- **Do** treat colored glow as state telemetry only — red hold, green GO, green CTA-hover, rank result. If a glow isn't reporting a state, remove it.
- **Do** pair every red/green state with a **non-color cue** — a text label ("Wait…", "GO!", "Too soon!") and a motion (pulse, scale-snap, shake) — so red-green color-blind players can play. Ship a `prefers-reduced-motion` alternative for every one, and keep GO a clean state change, not a strobe.
- **Do** hold body text at ≥4.5:1 against its panel. When copy matters, use `Ink Secondary` (`#a1a1aa`) or brighter — not `Ink Muted` — on card surfaces.
- **Do** give every interactive element the shared vocabulary: dark neutral fill, 1px hairline, scale radius, 150 ms transition, green `:focus-visible` ring.
- **Do** icon widget titles and tip cards with the shared emoji vocabulary (🏆 📊 🎯 📈 📋 …) — `aria-hidden`, always beside a text label — and keep functional nav controls on monochrome Phosphor. One icon vocabulary per slot, consistent across pages.

### Don't:
- **Don't** drift toward the **cheesy, ad-cluttered reaction-test look** — no interstitials, popups, sticky banners, or CTAs crowding the measurement, and no ad unit inside or beside the test surface. Ads, once they run (2026-11-19: AdSense application in preparation), sit below the test, between content sections, or in the reserved rail, in fixed-size slots. The screen the user came for stays clean.
- **Don't** slide into the **loud "RGB gamer" aesthetic** — no neon-everything, angular carbon-fiber/hexagon skins, dragon motifs, or gradient soup. Energy stays controlled; color stays telemetry.
- **Don't** use Signal Green or Hold Red for anything other than their state meaning. No green card fills, no red decorative accents — they are the game's language (The One Signal Rule).
- **Don't** let the rank palette (violet / blue / amber / gray) leak beyond rank badges and the results-border glow (The Rank-Only Color Rule).
- **Don't** add resting drop shadows to cards or widgets, and don't reach for glassmorphism — depth is tone + hairline; glow is reserved for state.
- **Don't** signal any test state by color alone, and don't ship a flashing/strobing GO transition.
- **Don't** carry essential body copy in `Ink Muted` (`#71717a`) at small sizes on card surfaces — it lands on the AA contrast line. Brighten to Ink Secondary.
- **Don't** introduce a second UI font or a display face. One sans in multiple weights, one mono for numbers — that's the whole system.
