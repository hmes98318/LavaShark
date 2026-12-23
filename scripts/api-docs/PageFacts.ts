/** Inline code, bold names and link targets: the parts of a sentence that a translation must not change. */
const TOKEN = /``[^`]+``|`[^`]+`|\*\*[^*]+\*\*|\]\([^)\s]+\)/g;
/** List items, such as a table of contents. Each is compared on its own, unlike the lines of a paragraph. */
const LIST_LINE = /^\s*(-|↳)/;
/** The line below the column titles of a table. */
const TABLE_DIVIDER = /^\| *:?-+/;
/** Headings, signatures and source links. They contain no prose. */
const FIXED_LINE = /^(#|▸|•|▪|Ƭ|\[[^\]]*\]\(https:)/;
/** The separator of table cells. Pipes inside a cell are escaped. */
const CELL_SEPARATOR = /(?<!\\)\|/;
/** Two English words in a row: text to translate rather than a name. */
const SENTENCE = /[A-Za-z]+,? [A-Za-z]+/;
const CHINESE = /[\u4e00-\u9fff]/;


/** The tokens of a sentence. A translation may reorder its words, so they are sorted. */
const tokens = (text: string): string => (text.match(TOKEN) ?? []).sort().join(' ');

const cellsOf = (row: string): string[] => row.trimEnd().split(CELL_SEPARATOR).slice(1, -1).map((cell) => cell.trim());

/** What a line that does not belong to a paragraph says about the source code. */
const factsOf = (line: string): string => {
    if (!line.startsWith('|')) return tokens(line);

    // Only the last column of a table holds prose.
    const cells = cellsOf(line);

    return [...cells.slice(0, -1), tokens(cells.at(-1) ?? '')].join(' | ');
};

/**
 * The parts of an API page that come from the source code and are the same in every language: headings, code blocks,
 * signatures, types and links. The wording of the prose is not part of them.
 */
export default class PageFacts {
    private readonly facts: string[] = [];
    /** The sentences of the page that are written in English: lines of prose and descriptions in tables. */
    public readonly englishSentences: string[] = [];

    constructor(markdown: string) {
        const lines = markdown.split('\n');
        let block: string[] | null = null;
        let paragraph: string[] = [];
        // A table whose last column holds types, such as the one of type parameters, has nothing to translate.
        let isTypeTable = false;

        // A sentence may be broken into other lines than in the draft, so a paragraph is compared as a whole.
        const endParagraph = () => {
            const facts = tokens(paragraph.join(' '));

            if (facts) this.facts.push(facts);
            paragraph = [];
        };

        lines.forEach((line, index) => {
            if (line.startsWith('```')) {
                endParagraph();

                if (block) {
                    this.facts.push(block.join('\n'));
                    block = null;
                }
                else {
                    block = [];
                }
            }
            else if (block) {
                block.push(line.trimEnd());
            }
            else if (!line.trim()) {
                endParagraph();
            }
            else if (FIXED_LINE.test(line)) {
                endParagraph();
                this.facts.push(line.trim());
            }
            else {
                const isRow = line.startsWith('|');
                const isColumnTitles = isRow && TABLE_DIVIDER.test(lines[index + 1] ?? '');
                const prose = isRow ? cellsOf(line).at(-1) ?? '' : line.trim();

                if (isColumnTitles) isTypeTable = prose === 'Type';

                if (isRow || LIST_LINE.test(line)) {
                    endParagraph();

                    const facts = factsOf(line);

                    if (facts) this.facts.push(facts);
                }
                else {
                    paragraph.push(line);
                }

                if (!isColumnTitles && !(isRow && isTypeTable) && SENTENCE.test(prose.replace(TOKEN, '')) && !CHINESE.test(prose)) {
                    this.englishSentences.push(prose);
                }
            }
        });

        endParagraph();
    }

    /** Describes the first difference to the expected facts, or returns `null` if there is none. */
    public difference(expected: PageFacts): string | null {
        const length = Math.max(this.facts.length, expected.facts.length);

        for (let i = 0; i < length; i++) {
            if (this.facts[i] !== expected.facts[i]) {
                return `expected ${JSON.stringify(expected.facts[i] ?? 'nothing')}, found ${JSON.stringify(this.facts[i] ?? 'nothing')}`;
            }
        }

        return null;
    }
}
