# SPEC: TurboAdi personal website

## 1. Overview
A single-page personal site for TurboAdi, a real-world karting/track racer. It is for friends and the general public. Its purpose is to share what he learned about racing, what made him successful, and the music he listens to while racing.

## 2. Content

### Home
- The name "TurboAdi", a short welcome line, and the lap-timer effect.
- Tagline is not decided. Draft: "Racing, one lap at a time" (to confirm).

### Racing skills
- Cards or a short list of skills learned in karting/track racing.
- A "What made me successful" block.
- The real text comes from the site owner. Placeholder topics: braking points, racing line, consistency, mindset, preparation.

### Racing playlist
- Link cards to external playlists (Spotify, YouTube or similar), each with a title and a one-line mood note.
- The real URLs come from the site owner.
- Links open in a new tab with `rel="noopener noreferrer"`.

### Footer
- "© TurboAdi" only.

### Explicitly excluded
- No email, phone, address or exact location, and no contact form.
- No other-hobbies section for now.
- No embedded players and no autoplaying media.
- No analytics, cookies or third-party scripts.

## 3. Design
- **Look:** dark and fast. Near-black background (about `#0b0b0f`), off-white text, one bold accent (racing red or electric orange, to confirm), and muted grey for secondary text.
- **Type:** bold, condensed, uppercase headings. System font stack, so no external fonts are loaded.
- **Racing details:** a checkered-flag strip as a section divider (pure CSS), diagonal/skewed section edges, and an accent underline on the active nav item.
- **Layout:** sticky top nav (Home / Skills / Playlist). Each section is full-width with a centered container of about 1000px max width. Card grid for skills and playlists.
- **Responsive:** mobile-first, works down to 360px wide, nav collapses to a compact row, 16px side gutters.
- **Accessibility:** AA contrast, visible focus states, semantic landmarks, alt text on any images, and `prefers-reduced-motion` turns off all animation.

## 4. Technical approach
- Plain HTML, CSS and JavaScript. No frameworks, no build step. Hosted from this folder (GitHub Pages compatible).
- All links and images use relative paths (project rule in `CLAUDE.md`).

### Files (folder root)
| File | Purpose |
|---|---|
| `index.html` | Start page with all three sections |
| `style.css` | Styles, with design tokens as CSS variables |
| `script.js` | Behavior |
| `images/` | Optional, only if the owner adds any |

### JavaScript features
1. **Lap-timer / speed effect (hero):** a stopwatch-style counter (mm:ss.ms) counting up with `requestAnimationFrame`, optionally with CSS speed-line streaks. It pauses when the tab is hidden and is static under reduced motion.
2. **Smooth-scroll nav:** anchor links scroll smoothly (CSS `scroll-behavior` plus a JS fallback). An `IntersectionObserver` highlights the current section.

### Other requirements
- The site works with JavaScript disabled: content stays readable and anchors still jump.
- Browser support: current Chrome, Firefox, Safari and Edge.

## 5. Open items for the owner
- Final tagline and accent color.
- Real skills text and "what made me successful" text.
- Playlist URLs.
- Whether to add a photo or graphic (none planned, so no images for now).

## 6. Out of scope
Building the site (comes after spec approval), hosting setup, a blog, a CMS, a contact form.
