# Agent Valley Workshop Deck

Web-based presentation: **How to Start a Business Using Only AI** — scrollable site, minimal design.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
# Python
python -m http.server 8080

# Node (npx)
npx serve .
```

Then go to `http://localhost:8080` (or the URL shown).

## Controls

- **Next slide:** → / Page Down / Space / click right side of slide  
- **Previous slide:** ← / Page Up / click left side of slide  
- **First / Last:** Home / End  
- **PDF:** Click **PDF** → use browser **Print** → “Save as PDF” (or Print to PDF).  
- **PPT:** Click **PPT** → downloads a `.pptx` file (title + body text per slide; dark theme).

## Files

- `index.html` — Page shell and header
- `content.js` — Section content (edit here to change copy)
- `styles.css` — Layout and typography
- `script.js` — Renders sections, PDF print, PPT export
- `slides.js` — Legacy slide data (not used by the scroll deck)
