# Is Jenny Sick?

A **tiny, single‑page website** that answers one (very important) question for friends and family:

> **Is Jenny sick?**

You can see it live at [**https://isjennysick.com**](https://isjennysick.com) (or the custom domain you’ve mapped in `CNAME`).

---

## How It Works

- **One static file**: everything lives in `index.html`, hosted on GitHub Pages. No build step, no frameworks.
- **One place to edit**: a small `STATUS` object at the top of the `<script>` drives the answer, colors, emoji, tab title, favicon, note, and the healthy-streak counter.
- **Auto dark mode**: follows the light/dark setting of whatever device is viewing it (CSS `light-dark()` + `color-scheme`).
- **Healthy streak**: counts the days since the status last changed ("🔥 Healthy streak: 523 days" or "Sick day 2").

---

## Updating the Status (🖐 30-second workflow)

1. Open `index.html` (the GitHub web editor or mobile app works fine).
2. In the `STATUS` block, set `sick` to `true` or `false`.
3. Set `since` to now, e.g. `"2026-12-14T08:30:00-06:00"` (`-06:00` = CST, `-05:00` = CDT).
4. Optional: set `note` to a one-liner like `"Sniffles. Send soup."` (or `""` for none).
5. Commit & push. Done!

> **Pro tip:** Your Git history doubles as a health log.

---

## File Structure

```
/ (repo root)
 ├─ index.html   # The entire site (HTML + CSS + JS)
 ├─ CNAME        # Custom domain for GitHub Pages (optional)
 └─ README.md    # You are here
```

---

## Roadmap / Nice‑to‑Haves

- **GitHub Action** to toggle the status & timestamp via Issue comment or web form.
- **PWA manifest** so family can “install” the site on phones.

Got an idea? Open an Issue or PR!

---

## License

MIT — do whatever you like, just don’t blame me if Jenny’s status is out‑of‑date 😄

# is-jenny-sick-website
This is a website I have built to let the world know if my wife is sick, or not.
