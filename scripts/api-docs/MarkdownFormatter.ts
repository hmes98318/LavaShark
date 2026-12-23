import { posix } from 'node:path';

import {
    ArrayType,
    IndexedAccessType,
    IntersectionType,
    IntrinsicType,
    LiteralType,
    ReferenceType,
    ReflectionType,
    TypeOperatorType,
    UnionType
} from 'typedoc';

import type { Comment, CommentDisplayPart, DeclarationReflection, SignatureReflection, SomeType } from 'typedoc';
import type ApiModel from './ApiModel';
import type { PageTarget } from './ApiModel';


/** Renders the types and comments of one page. Links are relative to that page. */
export default class MarkdownFormatter {
    /**
     * @param model - The documented API, used to resolve links
     * @param page - The path of the page being rendered, relative to the docs root
     */
    constructor(
        private readonly model: ApiModel,
        private readonly page: string
    ) { }

    /** Renders a type as inline Markdown. */
    public type(type: SomeType | undefined): string {
        if (!type) return '`unknown`';

        if (type instanceof IntrinsicType) return `\`${type.name}\``;
        if (type instanceof LiteralType) return this.literal(type.value);
        if (type instanceof UnionType) return type.types.map((it) => this.group(it)).join(' \\| ');
        if (type instanceof IntersectionType) return type.types.map((it) => this.group(it)).join(' & ');
        if (type instanceof ArrayType) return `${this.group(type.elementType)}[]`;
        if (type instanceof ReferenceType) return this.reference(type);
        if (type instanceof ReflectionType) return this.declaration(type.declaration);
        if (type instanceof IndexedAccessType) return `${this.type(type.objectType)}[${this.type(type.indexType)}]`;
        if (type instanceof TypeOperatorType) return `${type.operator} ${this.type(type.target)}`;

        return `\`${type.toString()}\``;
    }

    /** Renders the name of a symbol, linked to its page when it has one. */
    public symbol(name: string, label: string = name): string {
        const target = this.model.target(name);

        return target ? `[\`${label}\`](${this.href(target)})` : `\`${label}\``;
    }

    public href({ page, anchor }: PageTarget): string {
        let path = posix.relative(posix.dirname(this.page), page);

        if (path === posix.basename(this.page)) path = posix.basename(page);

        return anchor ? `${path}#${anchor}` : path;
    }

    /** Renders the description of a comment, or an empty string if there is none. */
    public summary(comment: Comment | undefined): string {
        return this.prose(comment?.summary);
    }

    /** Renders the text of a comment, or of one of its tags. */
    public prose(parts: CommentDisplayPart[] | undefined): string {
        const source = (parts ?? []).map((part) => this.source(part)).join('').replace(/\r\n/g, '\n').trim();

        return this.escape(source);
    }

    /** Renders text for a table cell. */
    public cell(markdown: string): string {
        return markdown.replace(/\s*\n\s*/g, ' ').replace(/(?<!\\)\|/g, '\\|') || '-';
    }

    /** Renders example code. */
    public code(parts: CommentDisplayPart[]): string {
        const code = parts.map((part) => part.text).join('').trim();

        return code.startsWith('```') ? code : `\`\`\`ts\n${code}\n\`\`\``;
    }

    /** Turns a comment part back into its source form. */
    private source(part: CommentDisplayPart): string {
        if (part.kind !== 'inline-tag') return part.text;

        return `{${part.tag} ${part.text}}`;
    }

    /** Resolves link tags and escapes the characters that MDX would interpret, leaving code untouched. */
    private escape(text: string): string {
        return text
            .split(/(```[\s\S]*?```|`[^`\n]*`|\{@link\w*\s+[^}]*\})/)
            .map((segment, index) => {
                if (index % 2 === 0) return segment.replace(/[<{}]/g, '\\$&');
                if (segment.startsWith('`')) return segment;

                const [, reference, label] = segment.match(/^\{@link\w*\s+([^\s|}]+)[\s|]*([^}]*)\}$/) ?? [];
                const [name, member] = reference.split('.');
                const target = this.model.target(name);

                if (!target) return `\`${label || reference}\``;

                const anchor = member ? member.toLowerCase() : target.anchor;

                return `[\`${label || reference}\`](${this.href({ page: target.page, anchor })})`;
            })
            .join('');
    }

    private literal(value: LiteralType['value']): string {
        if (value === null) return '``null``';
        if (typeof value === 'string') return `\`\`${JSON.stringify(value)}\`\``;

        return `\`\`${String(value)}\`\``;
    }

    /** Wraps a type in parentheses when it would be ambiguous inside a union or an array. */
    private group(type: SomeType): string {
        const isFunction = type instanceof ReflectionType && !!type.declaration.signatures?.length;
        const isCompound = type instanceof UnionType || type instanceof IntersectionType;

        return isFunction || isCompound ? `(${this.type(type)})` : this.type(type);
    }

    private reference(type: ReferenceType): string {
        const name = type.reflection?.name ?? type.name;

        if (name === 'default') throw new Error(`Give the default export "${type.toString()}" an explicit type annotation.`);

        // Types of other packages can share their name with a LavaShark symbol, so they are never linked.
        const isLocal = !!type.reflection || type.package === 'lavashark';
        const base = isLocal ? this.symbol(name) : `\`${type.name}\``;

        if (!type.typeArguments?.length) return base;

        return `${base}\\<${type.typeArguments.map((it) => this.type(it)).join(', ')}\\>`;
    }

    private declaration(declaration: DeclarationReflection): string {
        const signature = declaration.signatures?.[0];

        if (signature) return this.arrow(signature);

        const members = (declaration.children ?? []).map((child) => `\`${child.name}${child.flags.isOptional ? '?' : ''}\`: ${this.type(child.type)}`);

        for (const index of declaration.indexSignatures ?? []) {
            members.push(`[key: ${this.type(index.parameters?.[0].type)}]: ${this.type(index.type)}`);
        }

        return `\\{ ${members.join(' ; ')} \\}`;
    }

    private arrow(signature: SignatureReflection): string {
        const parameters = (signature.parameters ?? []).map((it) => `\`${it.name}\`: ${this.type(it.type)}`);

        return `(${parameters.join(', ')}) => ${this.type(signature.type)}`;
    }
}
