
## Release 2 Pass 6 — Food & Dining
- Added reusable food index derived from itinerary place records.
- Added Food screen with city and meal-context filters.
- Added itinerary occurrence dates and reservation/booking-note indicators.
- Added Kyoto official Food & Drink reference link.
- Food data remains derived from the canonical trip/place layer so future Wanderlog updates stay synchronized.


## Release 2 Pass 8 — Trip Tools & Preparation
- Added local, browser-saved packing checklist.
- Added pre-trip preparation checklist.
- Added lodging-stage quick reference for the three accommodation bases.
- Added reservation/ticket confirmation reminders based only on supplied itinerary details.
- Preserved Dec 15–19 as intentionally open/unplanned.


## Traveler split
- The Navis: Carlos and Isay.
- Remaining group from Dec 12 onward: Georgia, Raph, and Arth.
- Dec 12 is a transition day: PR 407 returns The Navis to Manila while the remaining group continues the Osaka itinerary.


## R2-P12 — Traveler-aware itinerary

The itinerary includes a lightweight traveler lens rather than a separate group mode:
- **Everyone** — shows the shared itinerary.
- **The Navis** — Carlos + Isay; after Dec 12, only explicitly assigned Navis travel events remain visible.
- **Remaining group** — Georgia + Raph + Arth; their Osaka itinerary continues from Dec 12 onward.

Dec 12 is represented as a traveler split: PR 407 applies to The Navis, while the remaining group's Osaka activities remain intact.


## R2-P13 — Modern UI and readable typography

- Modern UI is now the default presentation.
- Existing 16-bit GBA styling remains available as an alternate UI mode.
- UI mode is persisted in localStorage.
- Typography and controls were increased for readability in both modes.
- Dark/light theme continues to work independently of the UI mode.


## R2-P13 Day Route Fix
Fixed Day Route day-selector controls so selecting a date stays in Day Route instead of jumping to Itinerary.


## R2-P14 — Responsive layout hardening
- Added explicit `grid-4` responsive geometry.
- Added view-specific layout boundaries for Day Route and Budget and hardening rules for major card grids.
- Prevented long labels/names from imposing min-content widths on cards.
- Added mobile/tablet breakpoints for major grid families.
- Service-worker cache bumped to R2-P14.


## R2-P15 — Navigation & interaction polish
- Consolidated rendered navigation handlers so each action has one navigation path.
- Primary navigation active state is isolated from internal card/action buttons.
- Place/date navigation preserves explicit `data-view`, `data-date`, and `data-place` targets.
- Service-worker cache bumped to R2-P15.


## R2-P18 — Trip Overview Dashboard
- Expanded Today’s Adventure into a trip overview dashboard.
- Shows trip span, traveler lens, Dec 12 transition, and open-date status.
- Added direct shortcuts to Day Route, Food, and Trip Tools.
- Dashboard remains derived from canonical itinerary data.
- Service-worker cache bumped to R2-P18.

## Release 3 — Attraction Encyclopedia

R3-P1 adds an individual encyclopedia record for all **87 itinerary places**. Each record provides:
- overview and itinerary purpose
- practical information: hours, admission, visit duration, location and best time
- Wikipedia, official website where identified, and Google Maps resources
- dated trip context
- previous and next stop links for each itinerary occurrence

Missing or time-sensitive facts are explicitly marked for verification rather than invented. The encyclopedia is generated from the canonical itinerary/place data.


## Release 3 Pass 3 — Navigation regression fix
Centralized navigation event handling and hardened URL/state synchronization after the Attraction Encyclopedia update. Sidebar, mobile navigation, internal links, place/date links, and browser history now share the same navigation path.


### R3-P5 — Practical Information Expansion
Expanded source-backed practical details for additional itinerary destinations, with explicit verification status for date-specific hours/pricing.


## R3 — Navigation Rebuild
- Rebuilt application navigation around a single `navigate()` router.
- Browser URL/history is the source of truth.
- One global `[data-view]` click listener handles static and dynamically rendered navigation.
- One `popstate` handler restores routes from the URL.
- Removed competing per-view navigation handlers.
- Restored shared rendering helpers required by the R2 navigation/runtime foundation.
- Preserved the R3 Attraction Encyclopedia and practical-information data.
- Service-worker cache version bumped for the navigation rebuild.


## R5 — Design refresh + researched place facts (Nov 30, 2026)
- Modern UI now matches the isaymotion app family: dark chrome top bar and bottom tab bar, Figtree/Fraunces type, torii-vermilion palette, a true dark mode.
- Top bar order: ☰ menu, back, forward, brand, search, text size (Aa), theme (match device → light → dark), 16-bit toggle (in the menu on phones).
- `data/place-facts.json` (+ generated `data/place-facts.js`) holds hours, closures, admission, recommended visit time, best time and address for each place, with the sources behind each field.
- Fields a source could not confirm are shown as **Not confirmed / Unconfirmed** — never filled with a guess. The **Fact check** screen lists every gap by city.
- To correct a fact: edit `data/place-facts.json`, then regenerate the module with `node scripts/build-place-facts.mjs`.


## R8 — How to Use (Dec 24, 2026)
- **How to Use** (menu and footer, `#/how-to-use`): short guides to each part of the app, with a guided tour on the real screens. The words and steps are in `data/howto.js`; `js/tour.js` is the shared engine and is the same file in every app. `js/howto-sheet.js` shows it over the current screen.
- Service-worker cache bumped to r8.
