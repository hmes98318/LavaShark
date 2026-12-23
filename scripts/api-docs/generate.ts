/**
 * Writes a draft of the API pages, generated from the source code at a release tag, to `apps/website/.api-draft`.
 * The pages of the website are written from the draft, and verified with `check.ts`.
 */
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

import { DRAFT_DIRECTORY, renderPages, tagArgument } from './pages';


const main = async (): Promise<void> => {
    const tag = tagArgument('docs');
    const pages = await renderPages(tag);

    rmSync(DRAFT_DIRECTORY, { recursive: true, force: true });

    for (const [page, content] of pages) {
        mkdirSync(dirname(join(DRAFT_DIRECTORY, page)), { recursive: true });
        writeFileSync(join(DRAFT_DIRECTORY, page), content);
    }

    console.log(`Wrote a draft of ${pages.size} API pages of ${tag} to ${DRAFT_DIRECTORY}`);
};

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
