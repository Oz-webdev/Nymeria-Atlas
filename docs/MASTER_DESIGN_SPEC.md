# The Atlas of Nymeria — Master Design Specification

**Project:** Terra Secundus · Interactive player atlas  
**Revision:** 1.0 · 2026-12-15  
**Status:** Development brief; implementation and hosting verification pending  
**Repository:** Oz-webdev/Nymeria-Atlas

## 1. Purpose and ownership

Create a permanent, evolving interactive atlas of the fictional world of Nymeria, accessible through the existing Terra Secundus Notion Player Wiki. The atlas is a geographical companion to the wiki, not a replacement for its encyclopedia or session notes.

The campaign owner is the creative director and final authority on geography, canon, artwork, feature priorities and publication. ChatGPT/Codex handles implementation, testing, documentation and routine revisions in response to natural-language instructions. The owner should never have to write or edit code. Do not require an elaborate DM editor at launch: the preferred workflow is owner-directed changes through ChatGPT/Codex. Reconsider an editor only if it reduces actual maintenance friction.

## 2. Established requirements

- No recurring costs within free hosting limits; no purchased domain or paid subscription.
- No additional player accounts, downloads or software.
- Public, shareable player website; embed it directly into the existing published Notion wiki. A standalone full-page view is a useful fallback, not a replacement for testing the embed.
- Maintain the same published URL across revisions.
- Preserve established world geography and campaign canon.
- Keep source files modular, versioned and easy for an AI coding agent to edit.
- Prioritize straightforward natural-language maintenance, targeted changes and reliable rollback.
- No unpublished lore, hidden locations, confidential data or spoilers anywhere in this public repository or its history.

## 3. Architecture

Use the existing public GitHub repository and free GitHub Pages hosting. The intended production branch is main and the intended Pages source is the root of that branch. Expected URL: https://oz-webdev.github.io/Nymeria-Atlas/ . Actual Pages configuration, deployment and embed operation must be verified; do not claim they are already working.

Use a static, client-side site with Leaflet and its simple Cartesian coordinate system (CRS.Simple) for fictional maps. No database, backend, authentication service, or required paid API. Start with minimal HTML, CSS and JavaScript, a pinned Leaflet release, and relative asset URLs compatible with a GitHub Pages project subpath. Prefer vendored dependencies if practical; document licenses and attribution. Avoid a build system unless justified by a concrete requirement.

Suggested structure (adjust only when useful):
```
index.html
assets/
  maps/
  icons/
  styles/
src/
  atlas.js
  coordinates.js
data/
  maps.json
  locations.json
  journeys.json
  layers.json
docs/
  MASTER_DESIGN_SPEC.md
  CHANGELOG.md
README.md
AGENTS.md
```

Keep artwork separate from location data, interface styling and behavior. Maintain stable location IDs and a documented coordinate convention. Use normalized image coordinates (x left-to-right, y top-to-bottom, 0–1) and a single conversion helper to Leaflet coordinates, so equivalent aligned artwork can be replaced without remapping every marker. If the image crop or geography changes, explicitly recalibrate and validate coordinates.

## 4. Art direction and geographic accuracy

Preferred aesthetic: realistic geographical terrain, near-satellite or shaded-relief imagery, natural-looking mountains, forests, rivers, lakes, coastline and elevation. The owner is flexible about the final treatment; a restrained realistic fantasy hybrid is acceptable. The aim is a readable, immersive atlas, not cartoonish cartography.

Use existing DM geography as the canonical foundation, and existing campaign artwork (including Elladan's map) as an artistic reference where approved. The previously discussed original DM image was described as 4095 × 2047 pixels; verify the actual source asset before relying on those dimensions. Do not assume artwork is present in the repository. Ask the owner to supply or authorize the appropriate player-safe asset if missing. Never upload the full DM map as a temporary convenience if it contains undisclosed information.

Preserve coastline, region boundaries, river courses, major terrain and settlement positions unless the owner explicitly approves changes. Treat sample artwork and provisional positions as noncanonical. Prefer a consistent orientation and aspect ratio. Approve a definitive base image before committing to large-scale location placement. For very large maps, consider optimized images or a tile pyramid only if needed after performance testing.

Interface: restrained medieval/fantasy-inspired character, legible typography, unobtrusive labels and controls, minimal decorative clutter. Neutral dark earth tones and muted gold accents are provisional design suggestions, not an approved final palette. Prioritize map visibility and usability in desktop and narrow Notion frames. Do not invent geography to fill empty space.

## 5. Functional scope

### Phase 1 — Functional prototype and hosting
- Use a simple, clearly marked, spoiler-free demonstration map or owner-approved player-safe existing artwork.
- Interactive pan and zoom, reset/fit-to-map control, sensible map bounds.
- A few clearly marked demonstration markers with accessible click/tap popups.
- Responsive layout; mouse, touch and keyboard navigation where supported.
- Verify deployment under the GitHub Pages project path and test the actual published Notion embed.
- Keep any demo data separate from canonical data and remove it before player launch.

### Phase 2 — Definitive artwork and interface
- Review source maps privately and prepare player-safe geographic artwork.
- Obtain approval for terrain, visual treatment, geographic accuracy and overall interface.
- Establish reusable map coordinates and icons, with visual alignment checks.

### Phase 3 — Campaign locations
- Add approved cities, settlements, landmarks and other points of interest using the wiki and other owner-approved sources.
- Popups include a concise name, type, short public description, optional artwork and a link to the correct published Notion page.
- Avoid duplicating long wiki articles. Verify links and player permissions.
- Search and filter by location type; optional geographical labels and layer controls.
- Mark the current party position when the owner approves it.

### Phase 4 — Journey and additional maps
- Historical routes of the Ta'daishar, based on confirmed sessions and approved geographic placement.
- Show current position and optionally filter routes by session or chapter.
- Distinguish confirmed routes from approximations; do not invent travel history.
- Nested city/regional maps, with navigation back to the world map. Use approved versions of existing maps.

### Phase 5 — Advanced exploration
- Toggleable regional, faction, travel and other thematic layers when approved.
- Player-safe fog of war and incremental reveals.
- Optional further quality-of-life features based on actual use.
- A visual DM editor or data synchronization with Notion is not a launch requirement. Reassess only upon request.

## 6. Spoiler and publication policy (mandatory)

This repository is public. Everything committed here, including branches, pull requests, assets, JSON, source comments, metadata and Git history, must be treated as publicly disclosed even if not deployed.

- Never commit original secret-bearing DM artwork, hidden coordinates, unrevealed lore, private Notion exports, session transcripts, secrets, credentials or tokens.
- A client-side fog layer, hidden HTML or visibility flag is not a security boundary. Hidden information must not be present in public assets or data. Export a genuinely redacted raster/tiles and a filtered data set from private sources before publishing.
- Use approved player-facing Notion links, not private or administrative links.
- Do not infer that a location is safe to publish merely because it appears in campaign documentation; resolve uncertain disclosure with the owner.
- A shareable public URL is not access control. A noindex directive can discourage indexing but does not guarantee privacy.
- If a possible spoiler or sensitive-data leak is discovered, stop publication and notify the owner; removing it in a later commit alone does not erase Git history.
- Do not upload third-party artwork without appropriate permission or license.

## 7. Canon and sources

Owner-approved geography and explicit decisions take precedence. The published Notion Player Wiki is the player-facing lore reference. Session transcriptions and private campaign notes can assist research only when available and authorized; they must never be published wholesale in this repository. Clearly distinguish established events, planned scenarios and speculative lore. Never invent canon, coordinates, route segments or Notion URLs.

When a source is unavailable, record the uncertainty and use an explicitly noncanonical placeholder or leave the data absent. Maintain source references in public data only if they are themselves safe to disclose.

## 8. Maintenance and change workflow

1. Owner describes a change in natural language in the campaign chat, Work or Codex.
2. Coding agent reads this specification, AGENTS.md, current files and recent change history before editing.
3. Agent makes the smallest coherent change and tests it; update documentation/data schema as needed.
4. Agent provides a concise summary, test results, known limitations and a preview or review link where available.
5. Obtain owner approval for geography, art, new features, and production publication. Prefer a feature branch and PR for significant changes; keep public preview branches spoiler-safe too.
6. After approved merge, GitHub Pages publishes the new version if configured. Verify live deployment and Notion embedding when possible. Preserve rollback through commits/reverts.
7. Owner should not need to manipulate source code; report explicitly any account-level action they must do themselves.

Keep the specification and changelog current after approved decisions. Do not mark proposed functionality as implemented. Avoid rewriting the whole app for a minor change. No routine maintenance should require a new account, database, paid service or manual code changes.

## 9. Acceptance checks

For the first prototype:
- Site loads from the correct project subpath without missing assets or browser-console errors.
- Pan, zoom, reset and marker popups work; map is correctly bounded and does not distort.
- Resize and touch interaction work on representative desktop/mobile viewport sizes; controls remain usable in a narrow embedded frame.
- No login or payment required for a visitor.
- Test in a signed-out browser on the deployed site and in the actual published Notion page; report untested items honestly.
- All content is demonstrably spoiler-safe.
- README explains local preview and deployment, and provides the current specification link.
- Tests and actual deployment status are reported separately from implementation status.

For later phases: test image-coordinate alignment, links, layer toggles, search, route order, nested map navigation and redaction as applicable. Do not fabricate successful testing or deployment.

## 10. Current status and next task

- GitHub repository created and API read access verified; account permissions report push/admin access.
- This specification is the handoff for the development agent. No website implementation is assumed.
- GitHub Pages configuration has been requested of the owner but not verified.
- Source artwork and exact published Notion URL are not yet verified.
- **Next task:** inspect the repository and implement a minimal, spoiler-free Phase 1 prototype on a reviewable branch. Test it locally, document deployment steps, and identify the exact owner actions required to test the hosted Notion embed. Do not redesign canonical map artwork or populate campaign locations yet.
