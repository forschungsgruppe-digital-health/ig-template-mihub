# Relation to the upstream template

Upstream: `medizininformatik-initiative/ig-template-mii-kds`, v1.4.2, commit `1d22f9cefd840f92c20857a1d515b5d08849c918`, CC0-1.0.

## Taken over unchanged

- Rule blocks in `content/assets/css/template-base.css` (highlight boxes, narrative tables, font-size control, back-to-top button). One block for the text wordmark was added at the end.
- `includes/fragment-language.html`, `includes/structure-tabs.html`, `includes/template-page.html`, `includes/template-page-md.html`, `layouts/`.
- Scripts and tests for update checks, the pages index, toolchain pins, table and highlight styles.
- Workflows `pr-title`, `dependency-check`, `cleanup-gh-pages`, `release-please`, `security-scan`, `ig-preview`, `release-demo`, with the changes below.

## Changed

| Area | Upstream | Here |
|---|---|---|
| Package | `de.medizininformatikinitiative.template` 1.4.2 | `de.mihub.template` 0.1.0 |
| Design | Two palettes (`num-diz.css` default, `mii.css`) selected by `input/data/brand.json` | One palette `mihub.css`, no switch |
| Header | NUM-DIZ or MII logo | Text wordmark until the MiHUB logo is approved |
| Footer | Links to NUM and MII, imprint of NUM | Links to MiHUB, MII and NUM, imprint of TU Dresden |
| Preview language | English default, German translation | German default, English translation |
| Terminology in CI | SU-TermServ through a client-certificate proxy, fallback `tx.fhir.org` | `tx.fhir.org`, or the variable `TX_SERVER`. No secret |
| QA gate of the release demo | Suspended | Active |

## Removed

- Workflow `notify-zulip` and the script `set-su-termserv-secrets.sh`.
- The instance-validation page (`content/validate.html`, `validate.js`). It sends instances to a public validator and presets MII packages. It can come back after a review of both points.
- Logos of MII and NUM-DIZ.
- The documentation under `docs/`, the agent skills and the dev container of the upstream repository. They describe the MII process. They remain available upstream at the tag above.

## Still open

- Mobile layout of the header: on narrow screens the IG title wraps tightly next to the wordmark.
- The deprecated `mii-*` aliases in `template-base.css` are still present. They are harmless and can be removed.
- Funding notice and privacy link in the footer.
- The breadcrumb entry of the table of contents reads "Table of Contents" on German pages. SUSHI generates this title in English and a `toc.html` entry under `pages` makes the IG Publisher fail.
- Comments in workflows and scripts still point to upstream documentation in some places.

## Taking over upstream changes

1. Read the upstream changelog from v1.4.2 to the new tag.
2. Apply each relevant change as its own commit and name the upstream commit in the message.
3. Never take over a change that adds a secret, an MII workflow or an MII service. The test `scripts/no-foreign-resources.test.mjs` fails in that case.
4. Update the version and commit at the top of this file and in `NOTICE.md`.
