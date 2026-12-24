# Internet Graveyard

[Open Internet Graveyard](https://coolcode.ca/internetgraveyard/) · [Worked example](https://coolcode.ca/internetgraveyard/#service=mixer) · [Data](web/data/services.json)

Find out what happened to an old website or app. Trace shutdowns, redirects and surviving features back to the original notices.

<!-- coolcode:guide -->
Open Mixer to see why a redirect to Facebook Gaming did not automatically move creator accounts. Compare it with Skype, which offered a move to Teams, or Typekit, which became Adobe Fonts. Select a year to inspect matching records and open the original notices.
<!-- /coolcode:guide -->

## Data and coverage

Each entry represents one scoped change. Several entries can share a notice. The chart counts records by the year of the stated cutoff or announcement. Where closure happened in stages, the scope identifies the affected part. Dates retain their original precision. This selection does not check the current status of domains. The GeoCities entry includes contemporary reporting and the Library of Congress.

The curated December 23, 2026 edition has a direct HTTPS source on every entry. Each change is summarized in original wording. The sources can change independently. No live collector runs. A source link opens the publisher’s website. Browser searches run in memory. CoolCode counts aggregate page opens by public tool ID. Only public record identifiers are used in share links.

## Expand or customize

Edit [the records](web/data/services.json) in the existing format. Use a unique lowercase hyphenated ID, a date in ISO year, month or day precision, the precise event scope and an archival or primary source. Check both the date and the limitations before adding a record. New entries, filters and years populate from the data. Keep existing IDs stable for saved links. Set the default and review date in [settings](web/data/settings.json). Retain prior editions through Git history. Update visible examples and regression checks if their facts change.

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
