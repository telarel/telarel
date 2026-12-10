import type { DeepReadonly } from "#/@types/common";
import type { Language, SourceType } from "#/@types/grammar";
import type { Program } from "#/@types/program";
import type { SourceMap } from "#/@types/sourcemap/map";

/**
 * Identifies the internal mutation marker. The transform bridge reads it; it is
 * not a public package export.
 */
const AST_MUTATED: unique symbol = Symbol("__AST_MUTATED__");

/**
 * Identifies the internal mutation reset. The transform batch runner clears the
 * sticky marker before each member. This symbol is not a public package
 * export.
 */
const AST_RESET_MUTATED: unique symbol = Symbol("__AST_RESET_MUTATED__");

/**
 * Options for constructing an {@link Ast}.
 */
type AstOptions = {
    /**
     * The ESTree program.
     */
    program: Program;
    /**
     * The source text the program's spans anchor to.
     */
    source: string;
    /**
     * The grammar of the program.
     *
     * By default, it is `undefined`, which means the language is unknown.
     */
    language?: Language;
    /**
     * An optional incremental source map.
     *
     * By default, it is `undefined`.
     */
    map?: SourceMap;
};

/**
 * An AST together with the source text its spans anchor to and an optional
 * incremental source map.
 *
 * Every hook that carries an AST receives an `Ast`. Mutations made through
 * {@link mutate} are carried forward only when the AST is returned from
 * `transform`. Mutations in observer hooks are local to the hook.
 */
// Declaration merging adds the internal marker; `isolatedDeclarations` cannot
// emit a class member keyed by a unique symbol.
// oxlint-disable-next-line no-redeclare, typescript/no-unsafe-declaration-merging
export class Ast {
    readonly #program: Program;
    readonly #source: string;
    readonly #language?: Language;
    readonly #map?: SourceMap;
    #mutated: boolean = false;

    static {
        Object.defineProperty(Ast.prototype, AST_MUTATED, {
            value(this: Ast): boolean {
                return this.#mutated;
            },
        });
        Object.defineProperty(Ast.prototype, AST_RESET_MUTATED, {
            value(this: Ast): void {
                this.#mutated = false;
            },
        });
    }

    public constructor(options: AstOptions) {
        this.#program = options.program;
        this.#source = options.source;
        this.#language = options.language;
        this.#map = options.map;
    }

    /**
     * A deeply read-only view of the ESTree program.
     */
    public get program(): DeepReadonly<Program> {
        return this.#program;
    }

    /**
     * The source text the program's spans anchor to.
     */
    public get source(): Readonly<string> {
        return this.#source;
    }

    /**
     * The grammar of the program, or `undefined` when it is unknown.
     */
    public get language(): Language | void {
        return this.#language;
    }

    /**
     * The module kind of the program, read through from `program.sourceType`.
     */
    public get sourceType(): SourceType {
        return this.#program.sourceType;
    }

    /**
     * The incremental source map, or `null` when the AST carries none.
     */
    public get map(): DeepReadonly<SourceMap> | null {
        return this.#map ?? null;
    }

    /**
     * Runs `fn` with mutable access to the program and returns its result.
     *
     * A mutation carries forward only when a `transform` hook returns this AST.
     * A mutation in an observer hook is local to the hook.
     */
    public mutate<Result extends void | Promise<void>>(
        fn: (program: Program) => Result,
    ): Result {
        this.#mutated = true;
        return fn(this.#program);
    }
}

/**
 * The internal mutation marker for {@link Ast}.
 */
// oxlint-disable-next-line typescript/consistent-type-definitions, typescript/no-unsafe-declaration-merging
export interface Ast {
    /**
     * Reports whether {@link Ast.mutate} has been called on this instance.
     */
    [AST_MUTATED]: () => boolean;
    /**
     * Clears the sticky mutation marker before the next batch member.
     */
    [AST_RESET_MUTATED]: () => void;
}

export type { AstOptions };
export { AST_MUTATED, AST_RESET_MUTATED };
