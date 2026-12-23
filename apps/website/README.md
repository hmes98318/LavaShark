# LavaShark Website

Install the dependencies of both the library and the website once: run `npm ci` in the repository root and in this directory.

## API docs

The pages in `docs/classes/`, `docs/types/` and their zh-TW copies are written from a draft that is generated from the source code at a release tag, such as `v2.4.0`. An AI agent does the writing and translating: ask Claude Code to update the docs site, or run `/update-docs-site v2.4.0`.

Run these commands in the repository root.

| Command | Effect |
| :--- | :--- |
| `npm run docs -- <tag>` | Writes a draft of the API pages of the tag to `apps/website/.api-draft/` (not in git) |
| `npm run docs:check -- <tag>` | Verifies that the headings, signatures, types, code blocks and links of the pages in both locales match the source code at the tag, and that the zh-TW pages have no untranslated sentence or merge conflict |
| `npm run docs:release -- <tag>` | Releases the version of the tag: runs the check, snapshots both locales and builds the site. The snapshot is removed again if the build fails or the new version has broken anchors |

The pages are read from the tag, not from the working tree. Descriptions come from the JSDoc in `src/`, and "Defined in" links point at the commit of the tag, so push the tag before deploying.

## Guide pages

`README.md`, `getting-started.md`, `server-config.md` and `FAQ.md` in `docs/` and in `i18n/zh-TW/docusaurus-plugin-content-docs/current/` are written by hand. Update them before releasing a version.

## Preview and deploy

Run these in this directory.

```bash
npm run start
npm run build
npm run deploy
```
