# Style Library — one scene, every style

A free, open library of **184 art-style presets**, each drawn on the *same* neutral scene — sky, hills, house, tree, ground, one character, one light source — so you can compare them side by side and pick a look before you build anything.

**Live page:** https://gamal215.github.io/styles/

Most style collections show you a mood board of unrelated images. This one keeps the geometry identical across every entry, so the only thing that changes is the style itself. That makes it usable as a decision tool, not just inspiration.

## What each entry gives you

- **A sample image** (50 entries) rendered from that style's own description
- **A palette** — the exact hex values for sky/fog, mid architecture, near ground, light point, and the character accent
- **Rules, not just colours** — composition, contrast, where the focal point sits, what to leave empty
- **A difficulty rating** and **where it works best** (documentary, horror, finance, tooling, history, and so on)

## Using it

1. Open the live page.
2. Filter by family (VOX, illustration, stick figures, documentary, historical, financial, tooling, horror).
3. Search by name, colour, source, or a word from the rules.
4. Read the palette table for the entry you like and carry those values into your own project.

Nothing here is a template you have to adopt wholesale. The palettes are measured values, and the rules are descriptions you can apply in any engine, canvas, or drawing tool.

## Repository layout

```
index.html              the whole library — one self-contained file, no network requests
index-old.html          previous version, kept for rollback
display-rules.html      how the comparisons are drawn (read this first)
README.md               this file
LICENSE                 MIT
```

`index.html` is deliberately a single file with every image embedded. It works offline, from a USB stick, or on a phone with no connection.

## License

MIT — see [LICENSE](LICENSE). Use the palettes, the rules and the code in commercial and personal work. Attribution is appreciated but not required.

## Contributing

Found a style worth adding, or a palette that measures wrong on your screen? Open an issue with the reference and what you measured.

---

© Gamal Ayman
