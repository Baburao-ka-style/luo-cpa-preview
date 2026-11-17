# Luo CPA PLLC — Website Redesign

A static, dependency-free redesign of [luocpapllc.com](https://www.luocpapllc.com/). It's six pages of HTML plus one CSS file and one JS file.

> **Concept only. Not affiliated with or endorsed by Luo CPA PLLC.** Every page has a disclaimer banner and a `noindex, nofollow` robots tag, and the forms send nothing. Keep these in place for as long as the site is public. Don't add the firm's structured data or a copyright claim unless the firm takes the site over.

## Run it locally

```bash
python -m http.server 5317
```

Then open <http://localhost:5317>. You can also open `index.html` directly, but use a local server to get the full experience.

## Structure

| File | Purpose |
| --- | --- |
| `index.html` | Home: hero, intro, audiences, services, process, languages, tax countdown, pricing, review, FAQ, insights, consultation form |
| `about.html` | Story, timeline, team (Johan Luo, Ivan Li), values, industries, careers |
| `services.html` | Every service in one index (tax, business, QuickBooks & Xero, individuals) with scrollspy navigation, replacing ~25 thin pages |
| `pricing.html` | Monthly packages (receipts and comparison table), one-time services, pricing factors and FAQ |
| `resources.html` | Client tools, live tax calendar, tax center links, guides, newsletter signup and articles |
| `contact.html` | Consultation form, animated office map, live open/closed status, hours and offices |
| `assets/css/styles.css` | Design system: tokens, components, responsive rules and reduced-motion rules |
| `assets/js/main.js` | Icon sprite, all motion and interactions (no libraries) |

## Design system — "The Ledger"

- **Palette:** ink `#0d1b26`, ledger paper `#f6f3ec`, Luo azure `#0a8cd2` (carried over from the current brand), amber highlight `#f5b544`.
- **Type:** *Instrument Serif* for display text, *Geist* for UI and body text, *Geist Mono* for figures and labels, and *Noto Serif SC/TC* (subset to six glyphs) for 普通话 / 廣東話.
- **Motifs:** ledger gridlines, tabular numbers, a receipt-style pricing card, and the Manhattan skyline drawn as a bar chart.

## Motion

- The hero skyline grows bar by bar, a growth line draws across the rooftops, and the floating cards parallax with the pointer.
- The headline rises line by line and the highlighter underline draws itself.
- The intro statement fills word by word as you scroll, and the stats count up.
- The process rail and the About timeline fill as you scroll.
- Pricing receipts "print" out of a slot.
- The countdown to April 15 is live, and the deadlines list updates itself.
- Rotating language words (English → 普通话 → 廣東話), pulsing sound-wave rings.
- Magnetic buttons, pointer-spotlight cards, and line icons that redraw on hover.
- On Contact, the map pin drops onto W 39th St.
- Everything respects `prefers-reduced-motion`.

## Before going live

1. **Wire up the forms.** The consultation and newsletter forms validate and show success states, but they don't send anything yet (`action="#"`). Connect them to the firm's form handler or CRM in `main.js` (look for the `Forms` section).
2. **Headshots.** The team cards use monograms. Swap them for real photos if the firm has them.
3. **Reviews.** Only the one review published on the current site is used. Add more real reviews (with permission) when available.
4. **Deadlines list.** The key dates are set for the 2026 tax year. Dates that have passed hide themselves automatically, but update the list each season.
5. **Linked tools.** The client portal, SecureSend, calculators, newsletter and tax-center pages still link to the existing site. Keep them, or port them over.
