# ig-template-mihub

> **Not for production use — AI-generated working basis.** This template was
> created by *vibe coding* with an AI coding agent, not by *augmented coding*:
> the content, scripts, workflows and documentation were generated largely
> autonomously and have not been reviewed line by line by a human. It is a
> working basis of the research group. Do not use it in production or in any
> clinical setting.

IG Publisher template for the FHIR Implementation Guides of MiHUB (Medical Informatics Hub). Package id `de.mihub.template`, derived from `fhir2.base.template` 1.1.1.

The template carries the look of the guides: header, footer, colours, highlight boxes and table styles. It contains no profiles and no clinical content.

## Status

Version 0.1.0, not yet released.

## Use in an implementation guide

Reference a released tag in `ig.ini`:

```ini
[IG]
ig = fsh-generated/resources/ImplementationGuide-<id>.json
template = https://github.com/forschungsgruppe-digital-health/ig-template-mihub/tree/v0.1.0
```

The IG Publisher loads a template from a URL only if the same URL is listed under `trustedTemplates` in the FHIR settings file passed with `-fhir-settings`:

```json
{ "trustedTemplates": ["https://github.com/forschungsgruppe-digital-health/ig-template-mihub/tree/v0.1.0"] }
```

Always reference a tag. Do not reference a branch.

## Languages

The preview in this repository is German by default with an English translation (`i18n-default-lang: de`, `i18n-lang: [en]`, sources under `input/translations/en`). The template itself works for both directions.

## Build the preview locally

Requirements: Java 17 or newer, Node 22, Ruby with Jekyll 4.4.1, SUSHI 3.21.1, IG Publisher 3.0.11. The pinned versions and the checksum of the publisher are in `.github/workflows/ig-preview.yml`.

```bash
sushi .
java -jar publisher.jar -ig ig.ini -tx https://tx.fhir.org -trust-template "$PWD"
```

Open `output/de/index.html` and `output/en/index.html`.

## Tests

```bash
node --test scripts/*.test.mjs
```

The tests check the palette (completeness and WCAG contrast), the table and highlight styles, the toolchain pins and that no workflow uses a secret or a resource of another organisation.

## Continuous integration

No workflow needs a secret. The terminology server is `https://tx.fhir.org`. The variable `TX_SERVER` overrides it. Each workflow has a switch variable `ENABLE_…` and is on by default.

## Origin and licence

This template is derived from [`ig-template-mii-kds`](https://github.com/medizininformatik-initiative/ig-template-mii-kds) v1.4.2 of the Medical Informatics Initiative, published under CC0-1.0. See [NOTICE.md](NOTICE.md) and [docs/upstream.md](docs/upstream.md) for what was taken over and what was changed.

Licence: [CC0-1.0](LICENSE). The MiHUB logo is excluded, see [NOTICE.md](NOTICE.md).

HL7®, FHIR® and the FHIR flame design are registered trademarks of Health Level Seven International. Their use does not constitute endorsement by HL7.
