import { LiteralType, ReflectionKind, ReflectionType } from 'typedoc';
import MarkdownFormatter from './MarkdownFormatter';

import type { Comment, DeclarationReflection, ParameterReflection, SignatureReflection } from 'typedoc';
import type ApiModel from './ApiModel';
import type { TypeModule } from './ApiModel';


const MEMBER_SEPARATOR = '___';


/** Renders every API page. */
export default class PageRenderer {
    constructor(private readonly model: ApiModel) { }

    /** Renders all pages, keyed by their path relative to the docs root. */
    public render(): Map<string, string> {
        const pages = new Map<string, string>();
        const add = (page: string, render: (format: MarkdownFormatter) => string[]) => {
            const format = new MarkdownFormatter(this.model, page);

            pages.set(page, `${render(format).filter(Boolean).join('\n\n')}\n`);
        };

        for (const it of this.model.classes) {
            add(`classes/${it.name}.md`, (format) => this.classPage(format, it));
        }

        for (const it of this.model.enums) {
            add(`types/enums/enums.${it.name}.md`, (format) => this.enumPage(format, it));
        }

        for (const module of this.model.typeModules) {
            add(`types/${module.name}.md`, (format) => this.typeModulePage(format, module));

            for (const it of module.declarations.filter((declaration) => declaration.kind === ReflectionKind.Interface)) {
                add(`types/interfaces/${module.name}.${it.name}.md`, (format) => this.interfacePage(format, module, it));
            }
        }

        return pages;
    }

    private classPage(format: MarkdownFormatter, target: DeclarationReflection): string[] {
        const page = `${target.name}.md`;
        // Members that are only inherited from an external class, such as EventEmitter, are not part of this API.
        const members = (target.children ?? [])
            .filter((it) => !it.inheritedFrom || it.inheritedFrom.reflection)
            .sort((a, b) => Number(a.flags.isStatic) - Number(b.flags.isStatic) || a.name.localeCompare(b.name, 'en'));
        const sections = [
            { title: 'Constructors', kind: ReflectionKind.Constructor, render: (it: DeclarationReflection) => this.constructorMember(format, target, it) },
            { title: 'Properties', kind: ReflectionKind.Property, render: (it: DeclarationReflection) => this.property(format, it) },
            { title: 'Accessors', kind: ReflectionKind.Accessor, render: (it: DeclarationReflection) => this.accessor(format, it) },
            { title: 'Methods', kind: ReflectionKind.Method, render: (it: DeclarationReflection) => this.method(format, it) }
        ]
            .map((section) => ({ ...section, members: members.filter((it) => it.kind === section.kind) }))
            .filter((section) => section.members.length > 0);

        return [
            `# ${target.name}`,
            format.summary(target.comment),
            ...this.blockTags(format, target.comment),
            this.tableOfContents(page, sections.map((it) => ({ title: it.title, names: it.members.map((member) => member.name) }))),
            ...sections.flatMap((section) => [
                `## ${section.title}`,
                section.members
                    .map((it) => [`### ${it.name}`, ...section.render(it)].filter(Boolean).join('\n\n'))
                    .join(`\n\n${MEMBER_SEPARATOR}\n\n`)
            ])
        ];
    }

    private constructorMember(format: MarkdownFormatter, owner: DeclarationReflection, member: DeclarationReflection): string[] {
        return (member.signatures ?? []).flatMap((signature) => [
            `• **new ${owner.name}**(${this.parameterNames(signature)}): ${format.symbol(owner.name)}`,
            format.summary(signature.comment),
            ...this.parameters(format, signature),
            ...this.blockTags(format, signature.comment),
            ...this.origin(member),
            ...this.definedIn(signature)
        ]);
    }

    private property(format: MarkdownFormatter, member: DeclarationReflection): string[] {
        return [
            `${member.flags.isStatic ? '▪' : '•'} ${this.modifiers(member)}**${member.name}**: ${format.type(member.type)}`,
            format.summary(member.comment),
            ...this.blockTags(format, member.comment),
            ...this.origin(member),
            ...this.definedIn(member)
        ];
    }

    private accessor(format: MarkdownFormatter, member: DeclarationReflection): string[] {
        const getter = member.getSignature;

        if (!getter || member.setSignature) throw new Error(`Only read-only accessors are supported, found "${member.name}".`);

        return [
            `• ${this.modifiers(member)}\`get\` **${member.name}**(): ${format.type(getter.type)}`,
            format.summary(getter.comment),
            '#### Returns',
            format.type(getter.type),
            format.prose(getter.comment?.getTag('@returns')?.content),
            ...this.blockTags(format, getter.comment),
            ...this.definedIn(getter)
        ];
    }

    private method(format: MarkdownFormatter, member: DeclarationReflection): string[] {
        return (member.signatures ?? []).flatMap((signature) => {
            // An override without its own comment inherits the one of the external class, which is not about LavaShark.
            const comment = signature.comment?.sourcePath?.includes('node_modules') ? undefined : signature.comment;
            const typeParameters = signature.typeParameters ?? [];
            const generics = typeParameters.length ? `\\<${typeParameters.map((it) => `\`${it.name}\``).join(', ')}\\>` : '';

            return [
                `▸ ${this.modifiers(member)}**${member.name}**${generics}(${this.parameterNames(signature)}): ${format.type(signature.type)}`,
                format.summary(comment),
                typeParameters.length ? [
                    '#### Type parameters',
                    '',
                    '| Name | Type |',
                    '| :------ | :------ |',
                    ...typeParameters.map((it) => `| \`${it.name}\` | ${it.type ? `extends ${format.cell(format.type(it.type))}` : '-'} |`)
                ].join('\n') : '',
                ...this.parameters(format, signature),
                '#### Returns',
                format.type(signature.type),
                format.prose(comment?.getTag('@returns')?.content),
                ...this.blockTags(format, comment),
                ...this.origin(member),
                ...this.definedIn(signature)
            ];
        });
    }

    private enumPage(format: MarkdownFormatter, target: DeclarationReflection): string[] {
        const members = [...target.children ?? []].sort((a, b) => a.name.localeCompare(b.name, 'en'));

        return [
            `# enums/${target.name}`,
            format.summary(target.comment),
            this.tableOfContents(`enums.${target.name}.md`, [{ title: 'Enumeration Members', names: members.map((it) => it.name) }]),
            '## Enumeration Members',
            members.map((member) => {
                if (!(member.type instanceof LiteralType)) throw new Error(`${target.name}.${member.name} has no literal value.`);

                return [
                    `### ${member.name}`,
                    `• **${member.name}** = ${format.type(member.type)}`,
                    format.summary(member.comment),
                    ...this.definedIn(member)
                ].filter(Boolean).join('\n\n');
            }).join(`\n\n${MEMBER_SEPARATOR}\n\n`)
        ];
    }

    private typeModulePage(format: MarkdownFormatter, module: TypeModule): string[] {
        const interfaces = module.declarations.filter((it) => it.kind === ReflectionKind.Interface);
        const aliases = module.declarations.filter((it) => it.kind === ReflectionKind.TypeAlias);
        const contents = ['## Table of contents'];

        if (interfaces.length) {
            contents.push('### Interfaces', interfaces.map((it) => `- [${it.name}](./interfaces/${module.name}.${it.name}.md)`).join('\n'));
        }
        if (aliases.length) {
            contents.push('### Type Aliases', aliases.map((it) => `- [${it.name}](${module.name}.md#${it.name.toLowerCase()})`).join('\n'));
        }

        return [
            `# @types/${module.name.replace('.types', '')}`,
            ...contents,
            aliases.length ? '## Type Aliases' : '',
            aliases.map((it) => [`### ${it.name}`, ...this.typeAlias(format, it)].filter(Boolean).join('\n\n')).join(`\n\n${MEMBER_SEPARATOR}\n\n`)
        ];
    }

    private typeAlias(format: MarkdownFormatter, alias: DeclarationReflection): string[] {
        const declaration = alias.type instanceof ReflectionType ? alias.type.declaration : alias;
        const members = declaration.children ?? [];
        const isEventMap = alias.name.endsWith('Events') && members.length > 0;
        let body: string[];

        if (isEventMap) {
            body = [this.eventTable(format, members)];
        }
        else if (members.length) {
            body = ['#### Type declaration', this.memberTable(format, members)];
        }
        else {
            body = [];
        }

        return [
            `Ƭ **${alias.name}**: ${members.length ? '`Object`' : format.type(alias.type)}`,
            format.summary(alias.comment),
            ...this.blockTags(format, alias.comment),
            ...body,
            ...this.definedIn(alias)
        ];
    }

    private eventTable(format: MarkdownFormatter, events: DeclarationReflection[]): string {
        const rows = events.map((event) => {
            const signature = event.type instanceof ReflectionType ? event.type.declaration.signatures?.[0] : undefined;

            if (!signature) throw new Error(`Event "${event.name}" must be declared as a listener function.`);

            const parameters = (signature.parameters ?? []).map((it) => `\`${it.name}\`: ${format.type(it.type)}`);

            return `| \`${event.name}\` | ${format.cell(parameters.join(', '))} |`;
        });

        return ['| Event | Listener parameters |', '| :------ | :------ |', ...rows].join('\n');
    }

    /** Renders the members of an object type, listing the members of nested object literals below their parent. */
    private memberTable(format: MarkdownFormatter, members: DeclarationReflection[]): string {
        const rows: { name: string; type: string; description: string; }[] = [];
        const collect = (list: DeclarationReflection[], prefix: string) => {
            for (const member of list) {
                const name = `${prefix}${member.name}`;

                rows.push({
                    name: `${name}${member.flags.isOptional ? '?' : ''}`,
                    type: format.type(member.type),
                    description: format.summary(member.comment)
                });

                if (member.type instanceof ReflectionType) collect(member.type.declaration.children ?? [], `${name}.`);
            }
        };

        collect([...members].sort((a, b) => a.name.localeCompare(b.name, 'en')), '');

        const described = rows.some((row) => row.description);

        return [
            described ? '| Name | Type | Description |' : '| Name | Type |',
            described ? '| :------ | :------ | :------ |' : '| :------ | :------ |',
            ...rows.map((row) => {
                const cells = [`\`${row.name}\``, format.cell(row.type)];

                if (described) cells.push(format.cell(row.description));

                return `| ${cells.join(' | ')} |`;
            })
        ].join('\n');
    }

    private interfacePage(format: MarkdownFormatter, module: TypeModule, target: DeclarationReflection): string[] {
        const page = `${module.name}.${target.name}.md`;
        const namespace = module.name.replace('.types', '');
        const members = [...target.children ?? []].sort((a, b) => a.name.localeCompare(b.name, 'en'));
        const parents = (target.extendedTypes ?? []).map((it) => format.type(it));
        const children = (target.extendedBy ?? []).map((it) => format.symbol(it.name));
        const hierarchy: string[] = [];

        if (parents.length) hierarchy.push('## Hierarchy', `${parents.map((it) => `- ${it}`).join('\n')}\n\n  ↳ **\`${target.name}\`**`);
        else if (children.length) hierarchy.push('## Hierarchy', `- **\`${target.name}\`**\n\n${children.map((it) => `  ↳ ${it}`).join('\n\n')}`);

        return [
            `# @types/${namespace}.${target.name}`,
            `[@types/${module.name}](../${module.name}.md).${target.name}`,
            format.summary(target.comment),
            ...this.blockTags(format, target.comment),
            ...hierarchy,
            this.tableOfContents(page, [{ title: 'Properties', names: members.map((it) => it.name) }]),
            '## Properties',
            members.map((member) => [`### ${member.name}`, ...this.property(format, member)].filter(Boolean).join('\n\n'))
                .join(`\n\n${MEMBER_SEPARATOR}\n\n`)
        ];
    }

    private tableOfContents(page: string, sections: { title: string; names: string[]; }[]): string {
        return [
            '## Table of contents',
            ...sections.flatMap((section) => [
                `### ${section.title}`,
                section.names.map((name) => `- [${name}](${page}#${name.toLowerCase()})`).join('\n')
            ])
        ].join('\n\n');
    }

    private modifiers(member: DeclarationReflection): string {
        const modifiers = [
            member.flags.isStatic ? '`Static` ' : '',
            member.flags.isReadonly ? '`Readonly` ' : '',
            member.flags.isOptional ? '`Optional` ' : ''
        ];

        return modifiers.join('');
    }

    private parameterNames(signature: SignatureReflection): string {
        return (signature.parameters ?? [])
            .map((it) => `\`${it.flags.isRest ? '...' : ''}${it.name}${it.flags.isOptional || it.defaultValue ? '?' : ''}\``)
            .join(', ');
    }

    private parameters(format: MarkdownFormatter, signature: SignatureReflection): string[] {
        const parameters = signature.parameters ?? [];

        if (!parameters.length) return [];

        // TypeDoc reports "..." for default values that are not literals.
        const defaultOf = (it: ParameterReflection) => it.defaultValue && it.defaultValue !== '...' ? `\`${it.defaultValue}\`` : '';
        const hasDefault = parameters.some(defaultOf);
        const header = ['Name', 'Type', ...(hasDefault ? ['Default value'] : []), 'Description'];
        const rows = parameters.map((it) => {
            const cells = [
                `\`${it.flags.isRest ? '...' : ''}${it.name}${it.flags.isOptional || it.defaultValue ? '?' : ''}\``,
                format.cell(format.type(it.type))
            ];

            if (hasDefault) cells.push(defaultOf(it) || '-');
            cells.push(format.cell(format.summary(it.comment)));

            return `| ${cells.join(' | ')} |`;
        });

        return [
            '#### Parameters',
            [`| ${header.join(' | ')} |`, `| ${header.map(() => ':------').join(' | ')} |`, ...rows].join('\n')
        ];
    }

    private blockTags(format: MarkdownFormatter, comment: Comment | undefined): string[] {
        return (comment?.blockTags ?? [])
            .filter((it) => ['@deprecated', '@example', '@see', '@throws'].includes(it.tag))
            .flatMap((it) => {
                const title = `**\`${it.tag[1].toUpperCase()}${it.tag.slice(2)}\`**`;

                return [title, it.tag === '@example' ? format.code(it.content) : format.prose(it.content)];
            });
    }

    private origin(member: DeclarationReflection): string[] {
        if (member.inheritedFrom?.reflection) return ['#### Inherited from', `\`${member.inheritedFrom.name}\``];
        if (member.overwrites) return ['#### Overrides', `\`${member.overwrites.name}\``];

        return [];
    }

    private definedIn(reflection: DeclarationReflection | SignatureReflection): string[] {
        const source = reflection.sources?.[0];

        if (!source) return [];
        // A page without its links would pass the check, which compares it with a draft rendered the same way.
        if (!source.url) throw new Error(`No source link for ${source.fileName}.`);

        return ['#### Defined in', `[${source.fileName.replace(/^src\//, '')}:${source.line}](${source.url})`];
    }
}
