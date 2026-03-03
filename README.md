# Agent Valley Workshop Deck

Web-based presentation: **How to Start a Business Using Only AI** — scrollable site, minimal design.

## Run locally

**Easiest:** Double-click `run.bat` in this folder (Windows). Then open **http://localhost:8081** in your browser.

**Or in a terminal** (from this folder):

```
python -m http.server 8081
```

Then open http://localhost:8081

## Controls

- **Next slide:** → / Page Down / Space / click right side of slide  
- **Previous slide:** ← / Page Up / click left side of slide  
- **First / Last:** Home / End  
- **PDF:** Click **PDF** then use browser Print → Save as PDF.

## Files

- `index.html` — Page shell and header
- `content.js` — Section content (edit here to change copy)
- `styles.css` — Layout and typography
- `script.js` — Renders sections, PDF print, PPT export
- `slides.js` — Legacy slide data (not used by the scroll deck)
