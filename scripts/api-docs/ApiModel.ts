import { readdirSync } from 'node:fs';
import { join, posix } from 'node:path';

import { Application, ReflectionKind } from 'typedoc';

import type { DeclarationReflection, ProjectReflection } from 'typedoc';
import type TaggedSource from './TaggedSource';


/** A generated page, or a section of one, that documents a public symbol. */
export type PageTarget = {
    /** The page path relative to the docs root, such as `classes/Player.md` */
    page: string;
    anchor?: string;
};

export type TypeModule = {
    /** The file name without the extension, such as `Node.types` */
    name: string;
    declarations: DeclarationReflection[];
};

/** Modules that have documented classes but are not re-exported by the package entry point. */
const EXTRA_CLASS_ENTRY_POINTS = ['src/lib/queue/Queue.ts'];
const TYPES_DIRECTORY = 'src/@types';


/** The public API of LavaShark, together with the documentation page of every symbol. */
export default class ApiModel {
    public readonly classes: DeclarationReflection[];
    public readonly enums: DeclarationReflection[];
    public readonly typeModules: TypeModule[];

    private readonly targets = new Map<string, PageTarget>();

    static async load(source: TaggedSource): Promise<ApiModel> {
        const root = source.directory;
        const typeFiles = readdirSync(join(root, TYPES_DIRECTORY))
            .filter((file) => file.endsWith('.types.ts'))
            .sort()
            .map((file) => `${TYPES_DIRECTORY}/${file}`);
        const classEntryPoints = ['src/index.ts', ...EXTRA_CLASS_ENTRY_POINTS];

        const app = await Application.bootstrap({
            disableGit: true,
            gitRevision: source.revision,
            sourceLinkTemplate: source.linkTemplate,
            entryPoints: [...classEntryPoints, ...typeFiles].map((file) => join(root, file)),
            tsconfig: join(root, 'tsconfig.json'),
            basePath: root,
            displayBasePath: root,
            excludePrivate: true,
            excludeProtected: true,
            excludeExternals: true,
            excludeInternal: true,
            logLevel: 'Error'
        });
        const project = await app.convert();

        if (!project) throw new Error('TypeDoc could not convert the project.');

        // TypeDoc names a module after its path below `basePath`, without the extension and a trailing `index`.
        const moduleName = (file: string) => file.replace(/(\/index)?\.ts$/, '');

        return new ApiModel(project, classEntryPoints.map(moduleName), typeFiles.map(moduleName));
    }

    private constructor(project: ProjectReflection, classModules: string[], typeModules: string[]) {
        const childrenOf = (name: string): DeclarationReflection[] => {
            const module = project.children?.find((child) => child.name === name);

            if (!module) throw new Error(`TypeDoc did not report the module "${name}".`);

            return module.children ?? [];
        };
        const byName = (a: DeclarationReflection, b: DeclarationReflection) => a.name.localeCompare(b.name, 'en');
        const exported = classModules.flatMap(childrenOf);

        this.classes = exported.filter((it) => it.kind === ReflectionKind.Class).sort(byName);
        this.enums = exported.filter((it) => it.kind === ReflectionKind.Enum).sort(byName);
        this.typeModules = typeModules.map((module) => ({
            name: posix.basename(module),
            declarations: childrenOf(module)
                .filter((it) => it.kind === ReflectionKind.TypeAlias || it.kind === ReflectionKind.Interface)
                .sort(byName)
        }));

        this.registerTargets();
    }

    /** Gets the page of a public symbol, or `null` if the symbol is not documented. */
    public target(name: string): PageTarget | null {
        return this.targets.get(name) ?? null;
    }

    private registerTargets(): void {
        for (const it of this.classes) this.targets.set(it.name, { page: `classes/${it.name}.md` });
        for (const it of this.enums) this.targets.set(it.name, { page: `types/enums/enums.${it.name}.md` });

        for (const module of this.typeModules) {
            for (const it of module.declarations) {
                this.targets.set(it.name, it.kind === ReflectionKind.Interface
                    ? { page: `types/interfaces/${module.name}.${it.name}.md` }
                    : { page: `types/${module.name}.md`, anchor: it.name.toLowerCase() });
            }
        }
    }
}
