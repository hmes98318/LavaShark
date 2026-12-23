/**
 * Verifies that the API pages of the unreleased ("Next") docs match the source code at a release tag, in every locale.
 * Headings, signatures, types, code blocks and links have to be exact. The wording of the prose is up to the writer,
 * but the zh-TW pages may not keep sentences of the draft in English.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';

import PageFacts from './PageFacts';
import { API_FOLDERS, renderPages, tagArgument, WEBSITE } from './pages';


const DOCS_DIRECTORIES = [
    join(WEBSITE, 'docs'),
    join(WEBSITE, 'i18n', 'zh-TW', 'docusaurus-plugin-content-docs', 'current')
];
const ENGLISH_DIRECTORY = DOCS_DIRECTORIES[0];
const CONFLICT_MARKER = /^(<{7}|>{7})/m;

const existingPages = (directory: string): string[] => API_FOLDERS.flatMap((folder) =>
    readdirSync(join(directory, folder), { recursive: true, encoding: 'utf8' })
        .filter((file) => file.endsWith('.md'))
        .map((file) => `${folder}/${file.split('\\').join('/')}`)
);

const textOf = (markdown: string): string => markdown.split('\n').map((line) => line.trim()).filter(Boolean).join('\n');

const main = async (): Promise<void> => {
    const tag = tagArgument('docs:check');
    const pages = await renderPages(tag);
    const errors: string[] = [];
    const reworded: string[] = [];

    for (const directory of DOCS_DIRECTORIES) {
        const name = relative(WEBSITE, directory);

        for (const [page, draft] of pages) {
            const file = join(directory, page);

            if (!existsSync(file)) {
                errors.push(`${name}/${page}: the page is missing.`);
                continue;
            }

            const content = readFileSync(file, 'utf8');
            const facts = new PageFacts(content);
            const draftFacts = new PageFacts(draft);
            const difference = facts.difference(draftFacts);

            if (CONFLICT_MARKER.test(content)) errors.push(`${name}/${page}: unresolved merge conflict.`);
            else if (difference) errors.push(`${name}/${page}: ${difference}`);
            else if (directory === ENGLISH_DIRECTORY && textOf(content) !== textOf(draft)) reworded.push(page);

            if (directory !== ENGLISH_DIRECTORY) {
                // A line that still contains a sentence of the draft, also when it was joined with other lines.
                for (const sentence of facts.englishSentences.filter((it) => draftFacts.englishSentences.some((draftSentence) => it.includes(draftSentence)))) {
                    errors.push(`${name}/${page}: not translated: ${JSON.stringify(sentence)}`);
                }
            }
        }

        for (const page of existingPages(directory)) {
            if (!pages.has(page)) errors.push(`${name}/${page}: the source code has nothing to document here.`);
        }
    }

    if (reworded.length) {
        console.warn(`The wording of these English pages differs from the source comments, check that it is intended:\n  ${reworded.join('\n  ')}`);
    }

    if (errors.length) {
        console.error(`${errors.length} problem(s) in the API pages:\n  ${errors.join('\n  ')}`);
        process.exitCode = 1;
        return;
    }

    console.log(`The API pages match the source code of ${tag} (${pages.size} pages in ${DOCS_DIRECTORIES.length} locales).`);
};

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
