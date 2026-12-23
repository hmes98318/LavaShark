import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, realpathSync, rmSync, symlinkSync, unlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';


/** The files that TypeDoc reads */
const FILES = ['src', 'package.json', 'tsconfig.json'];


/** A copy of the source code as it was at a release tag, in a temporary directory. */
export default class TaggedSource {
    private constructor(
        public readonly directory: string,
        /** The commit of the tag */
        public readonly revision: string,
        /** The TypeDoc template of the links to the source on GitHub */
        public readonly linkTemplate: string
    ) { }

    /**
     * @param root - The root of the repository
     * @param tag - An existing tag, such as `v2.4.0`
     */
    static extract(root: string, tag: string): TaggedSource {
        const git = (...args: string[]) => execFileSync('git', args, { cwd: root, maxBuffer: 64 * 1024 * 1024 });
        let revision: string;

        try {
            revision = git('rev-parse', '--verify', '--quiet', `refs/tags/${tag}^{commit}`).toString().trim();
        }
        catch {
            throw new Error(`The tag "${tag}" does not exist.`);
        }

        // TypeDoc reports real paths, and the temporary directory of macOS is behind a symbolic link.
        const directory = realpathSync(mkdtempSync(join(tmpdir(), 'lavashark-docs-')));

        execFileSync('tar', ['-x', '-C', directory], { input: git('archive', '--format=tar', revision, ...FILES) });
        // The types of the dependencies are taken from the current checkout.
        symlinkSync(join(root, 'node_modules'), join(directory, 'node_modules'), 'dir');

        const { repository } = JSON.parse(readFileSync(join(directory, 'package.json'), 'utf8'));
        const url = repository.url.replace(/^git\+/, '').replace(/\.git$/, '');

        return new TaggedSource(directory, revision, `${url}/blob/{gitRevision}/{path}#L{line}`);
    }

    public remove(): void {
        unlinkSync(join(this.directory, 'node_modules'));
        rmSync(this.directory, { recursive: true, force: true });
    }
}
