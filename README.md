# Internet Graveyard

[Open Internet Graveyard](https://coolcode.ca/internetgraveyard/) · [Worked example](https://coolcode.ca/internetgraveyard/#service=mixer) · [Data](web/data/services.json)

Find out what happened to an old website or app. Trace shutdowns, redirects and surviving features back to the original notices.

<!-- coolcode:guide -->
Open Mixer to see why a redirect to Facebook Gaming did not automatically move creator accounts. Compare it with Skype, which offered a move to Teams, or Typekit, which became Adobe Fonts. Select a year to inspect matching records and open the original notices.
Check **Xbox 360 Store**, then open **Halo Wars** in Still Playable? to see why the store closure and a change to multiplayer had different dates. Compare game editions or paste a list of titles to check together.
<!-- /coolcode:guide -->

## Game services

[Still Playable?](https://coolcode.ca/internetgraveyard/stillplayable/) shares this build and keeps its original counter for the game section. The old address forwards the selected record and comparison. A visit is included once in Internet Graveyard's total.

The [section source](merged/stillplayable/) came from [this revision](https://github.com/jsdyer/stillplayable/commit/b2d5df12cc567781dfbbeaac140041c8f57bcfdf). Follow its [edition notes](merged/stillplayable/README.md) from that folder to update the publisher records. Keep previous record IDs for shared links. Run the parent tests and build below, then push to main here to publish both sections. Neither archive requires a scheduled import.

## Data and coverage

Each entry represents one scoped change. Several entries can share a notice. The chart counts records by the year of the stated cutoff or announcement. Where closure happened in stages, the scope identifies the affected part. Dates retain their original precision. This selection does not check the current status of domains. Sources include operator announcements, archives and contemporary reporting, particularly for sites whose help centres disappeared. Historical export windows are shown for context.

The curated December 23, 2026 edition has a direct HTTPS source on every entry. Each change is summarized in original wording. The sources can change independently. No live collector runs. A source link opens the publisher’s website. Browser searches run in memory. CoolCode counts aggregate page opens by public tool ID. Share links carry a public record and optionally a story ID. Search text stays local.

## Follow a story

Start with [Buddy lists](https://coolcode.ca/internetgraveyard/#service=msn-messenger&trail=buddies) to compare a contact migration with an exported conversation. [Personal homepages](https://coolcode.ca/internetgraveyard/#service=aol-hometown&trail=homepages) tracks old hosting providers. [Lost communities](https://coolcode.ca/internetgraveyard/#service=yahoo-groups-archive&trail=communities) distinguishes the Yahoo Groups web archive cutoff from email shutdown. The same record may appear in multiple stories. Each story lists records in date order. Search, year selection and CSV export apply to that subset. Reset restores the full archive.

## Expand or customize

Edit [the records](web/data/services.json) in the existing format. Use a unique lowercase hyphenated ID, a date in ISO year, month or day precision, the precise event scope and an archival or primary source. Check both the date and the limitations before adding a record. New entries, filters and years populate from the data. Keep existing IDs stable for saved links. Set the default and review date in [settings](web/data/settings.json). Add an optional story in settings under "trails" with a stable ID, title, note and service IDs. The app orders the records by date. A story is an editorial grouping and does not imply succession. Retain prior editions through Git history. Update visible examples and regression checks if their facts change.

The static build runs offline with Node 24 and Python 3.12.

    node --test tests/*.test.mjs
    python3 -m unittest discover -s tests -v
    python3 scripts/build.py
    python3 -m http.server 8000 --directory dist

To check browser behaviour run the following from the repo root. Set CHROMIUM_PATH to use an existing Chromium binary and skip browser installation.

    python3 -m pip install -r tests/browser-requirements.txt
    python3 -m playwright install chromium
    python3 tests/browser_smoke.py

Pull requests check the build. Pushing a reviewed change to main runs the same tests, packages dist and publishes through the Pages workflow. Do not commit dist. Verify the live example, download and source links. For catalogue changes follow the [CoolCode tool lifecycle](https://github.com/jsdyer/jsdyer.github.io/blob/main/docs/tool-lifecycle.md).
