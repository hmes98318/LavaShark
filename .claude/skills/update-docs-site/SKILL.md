---
name: update-docs-site
description: Update the LavaShark documentation website (apps/website) from the source code of a release tag. Use when the user asks to update the docs site or its API pages (更新文檔站), to release the docs of a new version, or to translate its pages.
---

# Update the documentation website

Every page is written from the source at one release tag, such as `v2.4.0`, written `<tag>` below. Read the source there (`git show <tag>:<file>`), not in the working tree.

All paths are in `apps/website`, and `zh/` stands for `i18n/zh-TW/docusaurus-plugin-content-docs/current/`. The commands are described in its [`README.md`](../../../apps/website/README.md).

| Pages | Written |
| :--- | :--- |
| API pages: `classes/` and `types/` in `docs/` and `zh/` | By you, from the draft that `npm run docs` generates |
| Guide pages: `{README,getting-started,server-config,FAQ}.md` in `docs/` and `zh/` | By hand |
| Release snapshots: `versioned_docs/` and `i18n/zh-TW/**/version-*` | By `npm run docs:release`. Change them only to correct one, when the user asks |

Translations are in Taiwanese Traditional Chinese and match the wording of the existing pages. Identifiers, code spans and link targets stay in English, and so do the headings of API pages. For terms such as Player, Node and filter, follow the wording of the page you are editing.

A changed page is one whose diff has more than new source links: `git diff -I'/blob/'` leaves those out.

Write every page from the source code. Running the library against a Lavalink server or Discord is not part of this work.

## Steps

1. **Tag**: use the release tag the user named, and ask for one when they named none. Creating tags is their call. When the tag is older than the first version in `versions.json`, confirm that the unreleased pages should go back to it. Done when `git rev-parse --verify refs/tags/<tag>` succeeds.

2. **Draft**: `npm run docs -- <tag>` in the repository root writes `.api-draft/`.

3. **Merge into `zh/`**, while `docs/` still holds the previous draft. In `apps/website`:

    ```bash
    Z=i18n/zh-TW/docusaurus-plugin-content-docs/current
    (cd .api-draft && find . -name '*.md') | while read -r page; do
        if [ -f "docs/$page" ]; then
            git merge-file -q "$Z/$page" "docs/$page" ".api-draft/$page" || echo "conflict: $page"
        else
            mkdir -p "$Z/$(dirname "$page")" && cp ".api-draft/$page" "$Z/$page" && echo "new: $page"
        fi
    done
    ```

    A conflict is a translated line whose English changed, or a line that was edited by hand. Added sentences merge without a conflict and arrive in English. A renamed symbol arrives as a new page: take the translations from its old one. Done when every conflict is resolved, and every added sentence in `git diff` of `zh/` and every page listed as `new:` is translated (`git diff` leaves new pages out).

4. **Update `docs/`**: `cp -R .api-draft/. docs/`. Done when `git diff` of `docs/` and `zh/` has been read and earlier hand-made edits that the merge or the copy undid are restored.

5. **Fix the layout** of the changed pages, in both locales: sentences broken across lines, and tables or lists that do not render. Prose is free to change. Headings, signatures, types, code blocks and links stay as in the draft. Report a wrong one: its fix belongs in `src/` or `scripts/api-docs/`. Done when every changed page has been read.

6. **Verify**: `npm run docs:check -- <tag>` in the repository root, until it passes. Delete the pages it reports as having nothing to document, naming each file. It also warns about English pages whose wording differs from the draft: each has to be a layout fix.

7. **Review the API diff** of the pages against `git diff v<last released version before the tag> <tag> -- src`. Done when every public change in that diff is visible in them and each changed description has been compared with the code. Collect the descriptions of added or changed members that are missing or contradict the code, and report them instead of editing `src/` unasked.

8. **Check the guide pages** against the source at the tag. Done when every code sample, API name and version requirement (`engines.node`, supported Lavalink version) on them has been compared with the source, and the two locales with each other. Fix what is wrong.

9. **Release**, when the version of the tag is not in `versions.json` yet: `npm run docs:release -- <tag>` in the repository root. The unreleased pages are not part of the site, so this build is the first to see them: if it fails or reports broken anchors on the new version, it removes the snapshot, and you fix the pages in `docs/` or `zh/` and run it again. Older snapshots have known broken anchors. Done when it succeeds.

10. **Report** what changed in the API, what you edited, and the problems you found and did not fix. Also tell the user:
    - when no version was released, that the site does not show this run's edits, which are only on the unreleased pages,
    - which versions of external software on the guide pages (such as Lavalink, youtube-plugin, Java and discord.js) the source cannot confirm,
    - what changed in `src/` after the tag, which the pages therefore leave out,
    - to push the tag, whose commit the source links point at, before deploying. Committing and deploying are their call.
