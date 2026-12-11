# WhatsApp Bold Formatter

A small, fully working web app with one job: turn ChatGPT-style Markdown bold
(`**text**`) into WhatsApp-style bold (`*text*`), so you can paste feedback
straight into a WhatsApp chat.

Built with plain HTML, CSS, and vanilla JavaScript — no frameworks, no
backend, no database, no login, no paid APIs.

The right-hand side shows an actual chat-bubble **live preview** (real bold
rendering, not just asterisks) alongside the editable plain text you'll copy.
A step indicator up top tracks your progress through Paste → Preview → Copy.

## Project structure

```
feedback-editor/
├── index.html   # Page structure: input editor, output editor, buttons
├── style.css    # WhatsApp-inspired green theme, responsive layout
├── script.js    # Conversion logic, Bold control, Copy, Clear
└── README.md    # This file
```

## How to run it locally

No build step and no install required.

**Option A — just open the file**
Double-click `index.html`, or open it from your browser with `File > Open`.

**Option B — serve it locally (recommended for consistent clipboard behavior)**
From this folder, run any static server, for example:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080` in your browser.

> Some browsers restrict `navigator.clipboard` on plain `file://` pages. The
> app includes a fallback that still copies the text via text selection in
> that case, but serving it over `http://localhost` is the most reliable.

> The headings and buttons use Space Grotesk and Inter from Google Fonts,
> loaded over the network. If you're offline, the page falls back to your
> system font automatically — nothing breaks either way.

## How to use it

1. Paste your ChatGPT feedback into the **Paste** editor on the left (or
   click **Try sample** to load a demo message first).
2. The **Preview** bubble on the right updates automatically, rendering every
   matched `**bold**` phrase as real bold text — exactly how it will look in
   WhatsApp.
3. Below the bubble, the **plain text** box holds the same message with
   WhatsApp's `*bold*` markers — this is what actually gets copied.
4. To bold (or unbold) something manually, select text in the plain text box
   and click the **B** button, or press **Ctrl+B** (**Cmd+B** on Mac).
5. Click the **⤢** button on the Paste box, Preview, or Plain text box to
   enlarge it for easier reading/editing of long messages; click it again
   (now **⤡**) to shrink it back.
6. Click **Copy for WhatsApp** to copy the final plain text, asterisks and
   all, ready to paste into a WhatsApp chat. A toast and a brief "Copied ✓"
   confirm it worked.
7. Click **Clear** to empty both editors and start over.

A step indicator under the header (Paste → Check preview → Copy) tracks
where you are in that flow as you go.

## Formatting rules

- `**bold**` → `*bold*` — only matched pairs on the same line are converted.
- `# Heading`, `## Heading`, `### Heading` (through `######`) → `*Heading*` —
  WhatsApp has no heading levels, so the `#` markers are stripped and the
  heading text becomes bold instead. Requires a space after the hashes (true
  ATX syntax), so things like `#1 priority` or `C# programming` are never
  mistaken for headings.
- A lone/unmatched `**` (no closing pair) is left exactly as typed — it is
  never guessed into bold formatting.
- Ordinary single asterisks (e.g. `2 * 3 = 6`) are left untouched.
- Paragraphs, blank lines, line breaks, punctuation, and emojis are all
  preserved exactly.
- Applying Bold to text that's already bold removes the markers instead of
  doubling them up — so you can never end up with `**word**`-style duplicate
  asterisks.

## Quick test

Paste this into the input editor:

```
Sir, **Micro Project Feedback**
```

Expected result in the output editor:

```
Sir, *Micro Project Feedback*
```
