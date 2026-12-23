import { join } from 'node:path';

import ApiModel from './ApiModel';
import PageRenderer from './PageRenderer';
import TaggedSource from './TaggedSource';


const ROOT = join(__dirname, '..', '..');

export const WEBSITE = join(ROOT, 'apps', 'website');
export const DRAFT_DIRECTORY = join(WEBSITE, '.api-draft');

/** The folders of a docs directory that hold API pages. */
export const API_FOLDERS = ['classes', 'types'];

/** The release tag that was passed to the npm script, such as `v2.4.0`. */
export const tagArgument = (script: string): string => {
    const tag = process.argv[2];

    if (!tag) throw new Error(`Name the release tag to document: npm run ${script} -- v<version>`);

    return tag;
};

/** Renders the API pages from the source code at a tag, keyed by their path relative to a docs directory. */
export const renderPages = async (tag: string): Promise<Map<string, string>> => {
    const source = TaggedSource.extract(ROOT, tag);

    try {
        return new PageRenderer(await ApiModel.load(source)).render();
    }
    finally {
        source.remove();
    }
};
