# Bold for WhatsApp

A small, static web app for writing WhatsApp-ready messages. Paste ChatGPT
feedback (or type your own), format it, check a live WhatsApp-style preview,
and copy it with the right WhatsApp formatting markers.

Everything lives in a single `index.html` (HTML, CSS and vanilla JavaScript).
No frameworks, no build step, no backend, no database, no login.

## Features

- **Paste & Edit + Live Preview** — a two-panel layout. The preview renders
  bold, italic, strikethrough, monospace, inline code, lists, quotes and links
  the way WhatsApp shows them, and updates as you type.
- **Markdown conversion on paste** — `**bold**`, `***bold italic***`,
  `~~strike~~`, `# headings`, `[links](https://…)` and fenced code blocks are
  converted to WhatsApp syntax automatically.
- **Formatting toolbar** — Bold, Italic, Strikethrough, Monospace, Bulleted
  list, Numbered list and Quote. Works on the selection (or the word under the
  cursor), toggles off when already applied, and keeps your selection.
- **Synchronized scrolling** — editor and preview scroll together, matched
  line by line (can be switched off).
- **Symbols panel** — common, currency, math, arrows, bullets, decorative and
  emoji characters, plus recently used ones, inserted at the cursor.
- **Language support** — English, Telugu, Hindi, Tamil, Kannada, Malayalam,
  Bengali, Marathi, Gujarati, Punjabi and Urdu, each with an on-screen
  character keyboard and a matching Noto font. Any Unicode text works.
- **Undo / Redo**, **character, word and line counters**, **Clear with
  confirmation** (and undo), **Try sample**, and **draft autosave** in the
  browser (`localStorage`).
- **Copy for WhatsApp** with clear success / error feedback and a fallback for
  browsers without the Clipboard API.
- **Share** — send the message straight to WhatsApp (`wa.me`), use the
  device's native share sheet where available, or share a link to the tool.
- **Light & dark themes** — follows your system setting by default; the
  toggle in the top bar remembers your choice.
- **Responsive** — side by side on desktop and tablet; on phones (and
  landscape phones) an Edit / Preview switch with an always-visible Copy
  button.

## Keyboard shortcuts

| Action            | Windows / Linux     | macOS      |
| ----------------- | ------------------- | ---------- |
| Bold              | Ctrl+B              | ⌘B         |
| Italic            | Ctrl+I              | ⌘I         |
| Strikethrough     | Ctrl+Shift+X        | ⌘⇧X        |
| Monospace         | Ctrl+E              | ⌘E         |
| Bulleted list     | Ctrl+Shift+8        | ⌘⇧8        |
| Numbered list     | Ctrl+Shift+7        | ⌘⇧7        |
| Quote             | Ctrl+Shift+9        | ⌘⇧9        |
| Undo / Redo       | Ctrl+Z / Ctrl+Y     | ⌘Z / ⌘⇧Z   |
| Copy for WhatsApp | Ctrl+Enter          | ⌘Enter     |
| Close panel       | Esc                 | Esc        |

## WhatsApp formatting

| Style         | Syntax            |
| ------------- | ----------------- |
| Bold          | `*text*`          |
| Italic        | `_text_`          |
| Strikethrough | `~text~`          |
| Monospace     | ` ```text``` `    |
| Inline code   | `` `text` ``      |
| Bulleted list | `- item`          |
| Numbered list | `1. item`         |
| Quote         | `> text`          |

Markers only count at word boundaries (as in WhatsApp), so `snake_case` or
`2*3*4` stay plain. A lone, unmatched `**` is left exactly as typed, and
`#1 priority` or `C# code` are never mistaken for headings.

## Run locally

Open `index.html` directly, or serve the folder (recommended for reliable
clipboard access):

```bash
python3 -m http.server 8080
```

Then visit <http://localhost:8080>.

Fonts (Inter, Space Grotesk and the Noto script fonts) load from Google
Fonts; offline, the page falls back to system fonts.

## Project structure

```
feedback-editor/
├── index.html     # The whole app: markup, styles and script
├── og-image.jpg   # Optimized social preview image (used by the meta tags)
├── og-image.png   # Full-size original of the preview image
├── CNAME          # Custom domain for GitHub Pages
└── README.md
```
