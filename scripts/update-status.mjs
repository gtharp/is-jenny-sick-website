// Updates status.json. Run by .github/workflows/update-status.yml.
//
// Environment variables (all come from the workflow inputs):
//   STATUS  "sick" or "healthy"            (required)
//   NOTE    optional one-liner, "" clears it
//   WHEN    optional date/time for backfilling, e.g. 2026-02-03T08:00-06:00
//           (blank = now)
//   UNTIL   optional end of a backfilled spell. Adds the opposite status at
//           this time, so one run can record "sick from WHEN until UNTIL".
//
// Rules:
//   - Same status as now (and no WHEN): only the note is updated, so the
//     healthy streak doesn't reset.
//   - Otherwise new entries are added and the history is kept sorted.
//     Back-to-back entries with the same status are fine: the page treats
//     them as one stretch, starting at the earliest.

import { readFile, writeFile, appendFile } from "node:fs/promises";

const FILE = new URL("../status.json", import.meta.url);
const MAX_NOTE = 140;

const status = (process.env.STATUS ?? "").trim().toLowerCase();
const note = (process.env.NOTE ?? "").trim().slice(0, MAX_NOTE);
const whenRaw = (process.env.WHEN ?? "").trim();
const untilRaw = (process.env.UNTIL ?? "").trim();

if (!["sick", "healthy"].includes(status)) {
  fail(`STATUS must be "sick" or "healthy" (got "${status}")`);
}
const sick = status === "sick";

const when = whenRaw ? new Date(whenRaw) : new Date();
if (Number.isNaN(when.getTime())) fail(`Couldn't understand the date "${whenRaw}"`);
if (when > new Date(Date.now() + 60_000)) fail("WHEN can't be in the future");

let until = null;
if (untilRaw) {
  if (!whenRaw) fail("UNTIL needs a WHEN too (the start of the spell)");
  until = new Date(untilRaw);
  if (Number.isNaN(until.getTime())) fail(`Couldn't understand the date "${untilRaw}"`);
  if (until <= when) fail("UNTIL must be after WHEN");
  if (until > new Date(Date.now() + 60_000)) fail("UNTIL can't be in the future");
}

const data = JSON.parse(await readFile(FILE, "utf8"));
const history = (data.history ?? []).toSorted((a, b) => new Date(a.since) - new Date(b.since));
const current = history.at(-1);

let summary;
if (!whenRaw && current && current.sick === sick) {
  current.note = note;
  summary = `Status unchanged (${status}); note ${note ? `set to "${note}"` : "cleared"}.`;
} else {
  history.push({ sick, since: when.toISOString(), note });
  summary = `Jenny is now marked ${status} as of ${when.toISOString()}${note ? ` with note "${note}"` : ""}`;
  if (until) {
    history.push({ sick: !sick, since: until.toISOString(), note: "" });
    summary += `, until ${until.toISOString()}`;
  }
  summary += ".";
}

data.history = history
  .sort((a, b) => new Date(a.since) - new Date(b.since))
  .map(({ sick, since, note }) => ({ sick, since, note: note ?? "" }));
await writeFile(FILE, JSON.stringify(data, null, 2) + "\n");
console.log(summary);
if (process.env.GITHUB_STEP_SUMMARY) {
  await appendFile(process.env.GITHUB_STEP_SUMMARY, `${sick ? "🤒" : "💪"} ${summary}\n`);
}

function fail(message) {
  console.error(`::error::${message}`);
  process.exit(1);
}
