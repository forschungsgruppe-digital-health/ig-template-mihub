# `scripts/`

Every executable helper in this repository lives here.

| Script | What it does | Run by |
| --- | --- | --- |
| `check-updates.mjs` | Reports drift between the pinned toolchain/dependency versions and what upstream released | `dependency-check.yml` (weekly), and manually |
| `check-updates.test.mjs` | Unit tests for the checker's version parsing | `security-scan.yml`, `dependency-check.yml` |
| `narrative-table-styles.test.mjs` | Simulates the shipped table selector against fixtures from both built sites, so it can never widen back to a form (such as bare `table:not([class])`) that repaints publisher-generated tables | `security-scan.yml`, `dependency-check.yml` |
| `highlight-headings.test.mjs` | Holds the highlight-box title to the heading outline (#33): `h2`–`h6` in a box are styled alike and unnumbered, and no page here puts a box title more than one level below its section (IG Publisher 3.0+ reports that as `HTML_HEADING_LEVEL_SKIPPED`) | `security-scan.yml`, `dependency-check.yml` |
| `toolchain-pins.test.mjs` | Fails when `ig-preview.yml` and `release-demo.yml` stop pinning the same IG Publisher / SUSHI / Jekyll / JDK / Node / Ruby, and asserts the release demo writes only under `demo/<tag>/` and drops no sweepable `.branch-name` marker | `security-scan.yml`, `dependency-check.yml` |
| `gen-pages-index.mjs` | Generates the plain `gh-pages/index.html` (autoindex-style) from what is actually deployed: only `branches/dev/` and the latest `demo/<tag>/` are listed, and only if they exist; `--check` dry-runs it and prints the page instead of writing | `release-demo.yml`, `ig-preview.yml`, and manually |
| `gen-pages-index.test.mjs` | Pins the generator's contract: nothing but the two entries is listed, entry-point fallback when a demo has no root `index.html`, real SemVer ordering (`v0.10.0` > `v0.9.9`), clean no-dev/no-demo degradation, and the do-not-edit + deliberately-unlisted comments | `security-scan.yml`, `dependency-check.yml` |
| `trace-logo.sh` | Traces an official logo PNG into the SVG the template ships | a maintainer, when a logo changes |
| `palette.test.mjs` | Guards the MiHUB palette: every variable the rule blocks use is declared, text and border pairs hold WCAG AA, the CSS fragment loads the palette last | CI (`tooling-tests`) |
| `no-foreign-resources.test.mjs` | Fails when a workflow reads a secret other than `GITHUB_TOKEN`, uses an MII workflow or service, or leaves an action unpinned | CI (`tooling-tests`) |

Run the tests offline:

```bash
node --test scripts/*.test.mjs
```

The two CI runner lists (`security-scan.yml`, `dependency-check.yml`) name each
test file instead of globbing, so adding a suite to CI stays a deliberate edit.
A new `*.test.mjs` file has to be added to both.
