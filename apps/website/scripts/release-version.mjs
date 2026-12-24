/**
 * Releases the docs of a release tag, such as `v2.4.0`: verifies the API pages against it, snapshots every locale and
 * builds the site. Nothing is released if the site does not build or the new version has broken anchors.
 */
import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';


const website = join(dirname(fileURLToPath(import.meta.url)), '..');
const root = join(website, '..', '..');
const translations = join(website, 'i18n', 'zh-TW', 'docusaurus-plugin-content-docs');
const tag = process.argv[2] ?? '';
const version = tag.slice(1);

const run = (cwd, ...args) => execFileSync('npm', ['run', ...args], { cwd, stdio: 'inherit' });

const fail = (message) => {
    console.error(message);
    process.exit(1);
};

/** Builds the site. Docusaurus only warns about broken anchors, so those of the new version are turned into errors. */
const buildSite = () => {
    const { status, stdout, stderr } = spawnSync('npm', ['run', 'build'], { cwd: website, encoding: 'utf8', maxBuffer: Infinity });
    const output = `${stdout}${stderr}`;

    process.stdout.write(output);

    if (status !== 0) throw new Error('The website does not build.');

    // The new version is the latest one, so unlike the older ones its paths carry no version number.
    if (/source page path = .*\/docs\/(?!\d+\.\d+\.\d+)/.test(output)) {
        throw new Error(`The docs of ${version} have broken anchors, see the warnings above.`);
    }
};

const versionsFile = join(website, 'versions.json');
const versions = readFileSync(versionsFile, 'utf8');
const [latest] = JSON.parse(versions);

if (!/^v\d+\.\d+\.\d+/.test(tag)) {
    fail('Name the release tag to document: npm run docs:release -- v<version>');
}

if (existsSync(join(website, 'versioned_docs', `version-${version}`))) {
    fail(`The docs of ${version} are already released.`);
}

// Docusaurus lists a new snapshot first, so an older one would become the version that visitors see.
if (version.localeCompare(latest, 'en', { numeric: true }) < 0) {
    fail(`${version} is older than ${latest}, the latest released version.`);
}

run(root, 'docs:check', '--', tag);

const snapshot = [
    join(website, 'versioned_docs', `version-${version}`),
    join(website, 'versioned_sidebars', `version-${version}-sidebars.json`),
    join(translations, `version-${version}`),
    join(translations, `version-${version}.json`)
];

// Ctrl-C or a timeout must not end the script before the removal below. The running npm gets the signal too, and its
// failure leads there; a handler of our own is all it takes to stay alive for it.
for (const signal of ['SIGINT', 'SIGTERM', 'SIGHUP']) process.on(signal, () => { });

try {
    // `docs:version` only copies the English docs, so the translations have to be copied as well.
    run(website, 'docusaurus', '--', 'docs:version', version);
    cpSync(join(translations, 'current'), join(translations, `version-${version}`), { recursive: true });

    // The sidebar labels are shared, but `version.label` would override the version number with the one of `current`.
    const labels = JSON.parse(readFileSync(join(translations, 'current.json'), 'utf8'));
    labels['version.label'].message = `v${version}`;
    writeFileSync(join(translations, `version-${version}.json`), `${JSON.stringify(labels, null, 2)}\n`);

    buildSite();
}
catch (error) {
    // Without the removal, the version would count as released and could not be released again.
    for (const path of snapshot) rmSync(path, { recursive: true, force: true });
    writeFileSync(versionsFile, versions);
    console.error(`\nRemoved the incomplete snapshot of ${version}. A page it reports in version-${version} is the one in current/.`);
    throw error;
}

console.log(`\nReleased the docs of ${version}.`);
