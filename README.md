# Is Jenny Sick?

A **tiny, single‑page website** that answers one (very important) question for friends and family:

> **Is Jenny sick?**

You can see it live at [**https://isjennysick.com**](https://isjennysick.com) (or the custom domain you’ve mapped in `CNAME`).

---

## How It Works

- **Static site, no build step**: `index.html` is the page, hosted on GitHub Pages.
- **`status.json` is the source of truth**: a list of every time Jenny's status changed. The last entry is how she is right now.
- **One-tap updates**: a GitHub Action (`.github/workflows/update-status.yml`) updates `status.json` for you, so you can flip her status from a phone shortcut, Siri, or the Actions tab.
- **Sick-day calendar**: a GitHub-style grid of the past year (green = healthy, red = sick), plus stats: sick days, bugs caught, and longest healthy streak. Tap any square to see its date.
- **Auto dark mode**: follows the light/dark setting of whatever device is viewing it (CSS `light-dark()` + `color-scheme`).
- **Healthy streak**: "🔥 Healthy streak: 523 days" or "Sick day 2. Send soup 🍲".

The site updates about a minute after a change, once GitHub Pages redeploys.

---

## Updating from your phone (one tap)

### 1. Make a token (once)

1. On GitHub, go to **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**
   (direct link: <https://github.com/settings/personal-access-tokens/new>).
2. **Repository access:** *Only select repositories* → `is-jenny-sick-website`.
3. **Permissions → Repository permissions → Actions:** *Read and write*. Nothing else is needed.
   This token can only start workflows in this one repo. It can't edit code.
4. Pick a long expiration, generate, and copy the token (starts with `github_pat_`).

### 2. iPhone: build the Shortcuts (once)

Make a shortcut called **Jenny's Sick**:

1. **Ask for Input**, Text, prompt: `Note? (optional)`
2. **Get Contents of URL**
   - URL: `https://api.github.com/repos/gtharp/is-jenny-sick-website/actions/workflows/update-status.yml/dispatches`
   - Method: **POST**
   - Headers:
     - `Authorization` → `Bearer github_pat_…` (your token)
     - `Accept` → `application/vnd.github+json`
   - Request Body: **JSON**
     - `ref` (Text) → `main`
     - `inputs` (Dictionary)
       - `status` (Text) → `sick`
       - `note` (Text) → *Provided Input* (from step 1)
3. **Show Notification**: `Updated! 🤒`

Duplicate it as **Jenny's Better**, change `status` to `healthy`, and delete the Ask for Input step
(set `note` to empty text).

Then, from each shortcut's share menu, **Add to Home Screen**. You can also just say
*"Hey Siri, Jenny's sick"*, or put it on the Action Button / Back Tap.

**Android:** the free [HTTP Shortcuts](https://http-shortcuts.rmy.ch/) app does the same thing with the same URL, headers, and body.

### No shortcut? Use the Actions tab

On github.com (works in a phone browser): **Actions → Update Jenny's status → Run workflow**, pick
`sick` or `healthy`, add an optional note, and hit **Run workflow**.

### What the inputs do

| Input    | What it does |
| -------- | ------------ |
| `status` | `sick` or `healthy`. |
| `note`   | Optional one-liner shown under the answer ("Sniffles. Send soup."). Re-sending the same status with a new note only changes the note; the streak doesn't reset. |
| `when`   | For backfilling. Leave blank for "now". Example: `2026-02-03T08:00-06:00` (`-06:00` = CST, `-05:00` = CDT). |
| `until`  | For backfilling a whole illness in one go: `status: sick`, `when: <start>`, `until: <end>`. |

### Editing by hand

You can always edit `status.json` directly. Add `{ "sick": true, "since": "2026-12-14T08:30:00-06:00", "note": "" }`
to `history`. The order doesn't matter, and the page sorts it.

---

## File Structure

```
/ (repo root)
 ├─ index.html                          # The page (HTML + CSS + JS)
 ├─ status.json                         # Jenny's status history
 ├─ scripts/update-status.mjs           # Updates status.json (run by the Action)
 ├─ .github/workflows/update-status.yml # The "flip the status" Action
 ├─ CNAME                               # Custom domain for GitHub Pages
 └─ README.md                           # You are here
```

---

## Roadmap / Nice‑to‑Haves

- **PWA manifest** so family can “install” the site on phones.

Got an idea? Open an Issue or PR!

---

## License

MIT — do whatever you like, just don’t blame me if Jenny’s status is out‑of‑date 😄

# is-jenny-sick-website
This is a website I have built to let the world know if my wife is sick, or not.
