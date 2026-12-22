# SnapMark

**English** | [Türkçe](README.tr.md)

A browser app that turns code, diffs, quotes, tweets and terminal output into image cards ready for social media.

![SnapMark screenshot](public/screenshot.png)

## Features

- Five card modes: Code, Diff, Quote, Tweet (X) and Terminal.
- Syntax highlighting for 23 languages with Prism.js.
- Line-based diffs, unified or side by side.
- Multiple slides with drag-and-drop ordering and ZIP download.
- Gradient, pattern and image backgrounds; 16:9, 1:1 and 4:5 ratios.
- Export to PNG, SVG, WebM video and PDF, or copy to the clipboard.
- Share links that carry the card settings in the URL.
- English and Turkish interface.

## Getting started

```bash
npm install
npm run dev
```

The app runs at `http://localhost:3000`. To set the domain used in share links, copy `.env.example` to `.env.local` and fill in `NEXT_PUBLIC_SITE_URL`.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Runs the production build |
| `npm test` | Unit tests |
| `npm run lint` | ESLint |

## Known limitations

- Tests cover the core logic. Export flows are not tested automatically in a browser.
- The main studio page is a single large file and is due to be split.

## Tech stack

Next.js 15, React, TypeScript, Tailwind CSS, Prism.js, html-to-image.

## Support

This app is free and open source. If it helps you, you can support it through [GitHub Sponsors](https://github.com/sponsors/kerem-brk).

## License

MIT. See [LICENSE](LICENSE).
