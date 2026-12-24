# Contributing

- Language of the repository is English.
- Commits and pull request titles follow [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/). The workflow `pr-title` checks the title.
- Changes go to the branch `dev` through a pull request. Releases are cut from `main` by Release Please. Do not edit `CHANGELOG.md`, the version in `package/package.json` or `.release-please-manifest.json` by hand.
- Run `node --test scripts/*.test.mjs` before you open a pull request.
- For a change of colours, header or footer, build the preview and check `output/de/` and `output/en/`.
- Do not add a logo, a secret, or a workflow or service of another organisation. See `docs/upstream.md`.
- Pin every GitHub Action to a commit SHA and every tool to a fixed version.
