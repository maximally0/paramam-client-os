# Paramam Client OS

A **read-only client operating system** for a growth agency — the surface a client gets so they can
see everything the agency runs for them, ask questions about it, and request changes without being
able to break anything.

It is a working app, not a mockup. One HTML file, one CSS file, one JS file, and **one data file per
client**. Click the sidebar, change the numbers, add a client, switch the accent — no build step, no
dependencies, no backend.

```bash
# open it directly
index.html

# or serve it (recommended, so the browser caches files properly)
python -m http.server 8000
```

---

## Add a client in four steps

1. Copy `clients/_template.js` to `clients/<slug>.js`.
2. Fill in the name, founder, operator, metrics, campaigns, agents and whichever channels you have data for.
3. Change the key at the top to match the file name: `window.PARAMAM_CLIENTS["<slug>"] = { … }`.
4. Add one line to `index.html`, under the existing client:

```html
<script src="clients/acme.js"></script>
```

The client now appears in the workspace switcher (top of the sidebar). Anything you leave out — a
channel with no data, an integration not connected — renders an honest **empty state**, never an
invented number.

## What actually works

| Interaction | What it does |
|---|---|
| Sidebar / bottom tabs | Real routing over 20 views |
| Channel chips + status filters | Filters the campaign table live |
| Agent roster | Click any agent to change the detail panel |
| Paramam AI | Answers from *this client's* data — cost per demo, budget, LinkedIn, competitors, pipeline, agent activity. Free text falls back to a capability list |
| Ask why / Request | Opens a request modal, pre-filled with the context you clicked from |
| Requests | Submits to a stored list, persists in the browser, appears with a status |
| Mark all read | Clears the notification dot |
| Date range | Switches the reported window |
| Customise (gear, bottom-left) | Edits client name, domain, accent, founder, operator — saved per client in the browser |
| Client switcher | Moves between client data files |

State lives in `localStorage`, keyed per client, so a demo you click through stays as you left it and
a reset is one button in the Customise dialog. The shipped data file is never mutated.

## The read-only model

This is the whole product decision. In a normal marketing tool the client can pause a campaign at
11pm. Here they cannot — because then nobody owns the outcome. Every operational control is replaced
by one of four verbs:

**View** · **Ask Paramam** · **Request** · **Suggest**

Execution stays with the named operator who is accountable for the number, and every operator action
carries a timestamp, a reason and the measured effect. The `design/screens/permissions.html` frame
shows the same control from both sides.

## Structure

```
index.html            app shell — add one <script> per client here
app.css               design tokens and components
app.js                router, views, charts, chat answers, requests
icons.js              Lucide + Simple Icons, inlined as SVG
clients/
  northvine.js        demo client (fictional)
  _template.js        empty schema to copy
assets/paramam-mark.png
design/               the static design record — 26 clickable HTML frames + gallery
```

`design/index.html` is the original design set: every screen as a standalone frame, including the
design system, component library, permission model and mobile screens. The app implements those
screens; the frames remain the reference for how each one is composed.

## Design

Structure and density are adapted from **Okara** (okara.ai) as a design reference: hairline-ruled
numbered rows, mono eyebrow labels with a blue square, agent rosters beside product cards, chips with
real brand marks. The identity is Paramam's: white ground, ink `#111`, a single accent (default
`#075BEB`), Fraunces for editorial headings, Inter Tight for UI, IBM Plex Mono for labels and axes.

Charts are hand-built SVG paths and CSS bars. No chart library, no framework, no runtime dependencies
beyond the three local scripts.

## Demo data

**Northvine** (northvine.io) and every person, metric and competitor in `clients/northvine.js` are
**fictional and illustrative**. No figure here describes a real company's results. The template makes
the same assumption explicit: replace every number before showing a client.

## Credits

- Design reference: Okara (okara.ai) — structure only; no assets, copy, logos or code reused.
- Typefaces: Fraunces, Inter Tight, IBM Plex Mono (SIL OFL, Google Fonts).
- Icons: [Lucide](https://lucide.dev) (ISC). Brand marks: [Simple Icons](https://simpleicons.org) (CC0).
- The Paramam name and mark belong to Paramam.

No licence is granted for the Paramam brand assets. Code and design are shared for reference.
