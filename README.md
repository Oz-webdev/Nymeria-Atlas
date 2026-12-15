# Nymeria-Atlas

Interactive world atlas of Terra Secundus.

## Prototype v0.1

Phase 1 demonstration only. All artwork and locations are noncanonical placeholders. This branch is for owner review before production publication.

### Preview

Open index.html in a browser from a local copy, or run a static HTTP server in the repository root (for example, python -m http.server 8000) and visit http://localhost:8000/. The prototype uses pinned Leaflet 1.9.4 from unpkg, so internet access is required. The base terrain also has a static fallback if Leaflet is unavailable.

For hosted preview, the owner can temporarily configure GitHub Pages to deploy the phase-1-prototype branch from / (root), or approve merging it into main and deploy main. GitHub Pages settings and Notion embedding have not yet been verified. After the approved deployment, use the published URL as a Notion Embed block and verify signed-out player access. The public site is not an access-controlled service.

### Development

- [Master Design Specification](docs/MASTER_DESIGN_SPEC.md)
- [Agent instructions](AGENTS.md)
- [Changelog](docs/CHANGELOG.md)
- Run coordinate checks: node tests/coordinates.test.cjs

Map dimensions and sample locations are in data/demo.js. Coordinates are normalized and converted to Leaflet CRS.Simple in src/coordinates.js. Map artwork is an original generated demonstration SVG; it is not an approved campaign asset. Leaflet is distributed under the BSD-2-Clause license; see https://github.com/Leaflet/Leaflet/blob/v1.9.4/LICENSE . No other external assets or paid services are required.

Keep all branches and history player-safe.
