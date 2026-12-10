## 0.4.0 (2026-12-10)

### Dependencies

#### Rust

- change `napi` to `^3.17.0`
- change `napi-derive` to `^3.8.0`
- change `oxc`, `oxc_compat`, `oxc_traverse`, and `oxc_transformer_plugins` to `~0.162.0`
- change `oxc_estree_codec` to `~0.4.0`
- change `oxc_sourcemap` to `^11.0.0`

#### JavaScript

- change `@emnapi/core`, `@emnapi/runtime`, and `emnapi` to `2.0.0-beta.6`
- change `@napi-rs/cli` to `~3.12.0`
- change `@oxc-project/runtime` to `0.162.0`
- change `@oxc-project/types` to `0.162.0`
- change `oxc-transform` to `0.162.0`

## 0.3.0 (2026-11-30)

### Dependencies

#### Rust

- change `napi` to `^3.16.3`
- change `napi-build` to `^2.7.0`
- change `napi-derive` to `^3.7.2`
- change `oxc`, `oxc_compat`, `oxc_traverse`, and `oxc_transformer_plugins` to `~0.160.0`
- change `oxc_estree_codec` to `~0.3.0`
- change `oxc_sourcemap` to `^10.0.0`

#### JavaScript

- change `@emnapi/core`, `@emnapi/runtime`, and `emnapi` to `2.0.0-beta.5`
- change `@napi-rs/cli` to `~3.11.1`
- change `@oxc-project/runtime` to `0.160.0`
- change `@oxc-project/types` to `0.160.0`
- change `oxc-transform` to `0.160.0`

### Common

#### Breaking

- change `CompileFromAstOptions`, `CompileOptions`, `GenerateOptions`, `ParseOptions`, `ResolvableOptions`, and `ResolvedOptions` to add the parser and generator fields. Existing struct literals must add the new fields. All named types except `ResolvedOptions` also accept `..Default::default()`; `ResolvedOptions` does not implement `Default`
- change `generate_code` and `generate_program` default indentation to spaces of width `2`
- change `parse_ast` and `parse_program` default `preserve_parens` to `false`
- change `ResolvedGeneratorOptions` and `ResolvedParserOptions` to add the curated fields and the full effective `oxc` object. Existing struct literals must add the new fields
- change the re-exported `SourceMap` source-name APIs to be nullable
- rename the resolved builtin `GeneratorOptions` and `ParserOptions` to `ResolvedGeneratorOptions` and `ResolvedParserOptions`

#### Features

- add `FILE_DEFAULT` as the default input file name
- add `generate_code_with_codegen` and `generate_program_with_codegen` as low-level entry points for caller-supplied raw oxc codegen options
- add `GeneratorOptions` as an optional generator-stage group with `single_quote`, `ascii_only`, `indent_style`, `indent_width`, `comments`, `minify`, and `oxc`. Only fields set in `oxc` override the Telarel defaults, `oxc: {}` changes nothing, and a curated field wins over its raw counterpart, except for `comments`: when set to `false` it disables every category, and when set to `true` it preserves explicitly set raw categories unless raw comments are fully disabled
- add `IndentStyle` for generator indentation
- add `OxcCodegenOptions` and `OxcParseOptions` as raw oxc aliases for resolved and low-level values
- add `parse_ast_with_parser_options` and `parse_program_with_parser_options` as low-level entry points for caller-supplied raw oxc parser options
- add `ParserOptions` as an optional parser-stage group with `preserve_parens`, `allow_return_outside_function`, and `oxc`. Only fields set in `oxc` override the Telarel defaults, `oxc: {}` changes nothing, and a curated field wins over its raw counterpart
- add `PartialOxcCodegenOptions`, `PartialOxcCommentOptions`, and `PartialOxcParseOptions` as the raw oxc override patches
- add `ResolvedGeneratorStageOptions` and `ResolvedParserStageOptions` as the resolved parser and generator stage views. The generator view defaults to spaces of width `2`; the parser view defaults to `preserve_parens = false`
- add `strip_file_suffix` to remove a `?query` or `#hash` suffix from a file name

#### Fixes

- change `apply_output_source_map_mode` to overwrite `map.file` with a non-empty output file after the winning generate result
- change `generate_code` to record the output file as `map.file` after composing the input map. `map.sources` keeps the input sources

### Core

#### Features

- add parser and generator option groups to the `options` hook and apply them to the parse and generate stages
- add parser and generator stage views to the resolved options seen by `start`

#### Fixes

- change the `generate` stage to overwrite `map.file` with the resolved `output.file` after the winning result, including a custom map

### Plugin

#### Breaking

- change the `options` hook to patch the settled options and plugin list instead of replacing them. The pipeline applies the value of each present option field and keeps the value of each absent field. It appends returned plugins to the settled list and skips an entry whose instance is already present
- rename the `ParseArgs.options` and `GenerateArgs.options` types to `ResolvedParserOptions` and `ResolvedGeneratorOptions`

### Plugin Transform

#### Breaking

- change the default `jsx.runtime` to `preserve`. JSX is lowered only when `jsx.runtime` is `classic` or `automatic`
- change the default `output.file` to derive from the input file when unset or empty. `.ts` maps to `.js`, `.mts` to `.mjs`, and `.cts` to `.cjs`. Preserved JSX maps to `.jsx`, and lowered JSX maps to `.js`. Declaration and unknown suffixes stay unchanged. A non-empty `output.file` wins verbatim. Derived names drop `?query` and `#hash`.
- change raw `oxc.jsx` fields to not enable JSX lowering on their own
- change `TypeScriptOptions` fields to `tsconfig` names: `only_remove_type_imports` becomes `verbatim_module_syntax`, and `jsx_pragma`/`jsx_pragma_frag` are replaced by `jsx.pragma`/`jsx.pragma_frag`
- change the `options` hook to run at `Post` order so it sees the `file` and `language` settled by normal hooks
- remove `typescript.allow_namespaces` and `typescript.optimize_enums` from the curated options

#### Features

- add `JsxRuntime::Preserve`, which overrides `development`, `refresh`, `import_source`, `pragma`, and `pragma_frag`
- add `TypeScriptOptions.emit_decorator_metadata`, `experimental_decorators`, `optimize_const_enums`, `rewrite_relative_import_extensions`, `use_define_for_class_fields`, and `verbatim_module_syntax`
- add a configuration error when `typescript.emit_decorator_metadata` is enabled without `typescript.experimental_decorators`

#### Fixes

- add `setFunctionName` to the inlined and vendored runtime helpers
- change JSX import elision in TypeScript to use `jsx.pragma` and `jsx.pragma_frag` when `jsx.runtime` is `classic`

### Binding

#### Breaking

- change `JsSourceMap.sources` to accept and return `null` entries
- change `output.file` to be derived by the transform plugin when unset or empty

#### Features

- add `JsGeneratorOptions` and `JsParserOptions` option groups, curated fields on `JsParserHookOptions` and `JsGeneratorHookOptions`, and camelCase raw `oxc` payloads
- add resolved parser and generator stage views to `JsResolvedOptions`
- add `preserve` to the transform plugin's `jsx.runtime` values

#### Fixes

- change AST read-back to reject invalid spans instead of clamping them
- change `GeneratorOptions.file` to be recorded as `map.file`
- change `SourceMap.file` to name the generated output. `sources` keeps the input sources
- change plugin descriptor conversion to release every unvisited descriptor on every error path

### Telarel (Crate)

#### Breaking

- change `LabelIdentifier` to add `label_id`. Existing struct literals must add the new field
- change the MSRV to `1.98.0`
- change the re-exported `SourceMap` source-name APIs to be nullable
- remove `BigIntLiteral.base` and `NumericLiteral.base`, and the `BigintBase` and `NumberBase` types
- rename the resolved builtin re-exports `GeneratorOptions` and `ParserOptions` to `ResolvedGeneratorOptions` and `ResolvedParserOptions`

#### Features

- add re-exports for `GeneratorOptions`, `IndentStyle`, `OxcCodegenOptions`, `OxcParseOptions`, `ParserOptions`, `PartialOxcCodegenOptions`, `PartialOxcCommentOptions`, `PartialOxcParseOptions`, `ResolvedGeneratorOptions`, `ResolvedGeneratorStageOptions`, `ResolvedParserOptions`, and `ResolvedParserStageOptions`
- add the `oxc` module, which re-exports the raw `oxc::parser` and `oxc::codegen` option types

#### Fixes

- change the re-exported `compile`, `compile_from_ast`, and `generate` entry points to record the resolved `output.file` as `map.file`

### Telarel (NPM)

#### Breaking

- change `GeneratorOptions.comments` to default to `false` when `minify` is `true` and neither `comments` nor raw `oxc.comments` sets a comment field
- change `GeneratorOptions.indentStyle` to default to `"space"` and `indentWidth` to `2`
- change the transform plugin's default JSX runtime to `preserve`. JSX is lowered only when `jsx.runtime` is `classic` or `automatic`
- change the transform plugin's default `output.file` to derive from the input file when unset or empty. `.ts` maps to `.js`, `.mts` to `.mjs`, and `.cts` to `.cjs`. Preserved JSX maps to `.jsx`, and lowered JSX maps to `.js`. Declaration and unknown suffixes stay unchanged. A non-empty `output.file` wins verbatim. Derived names drop `?query` and `#hash`.
- change `OxcDecoratorOptions` to omit `legacy`, which the binding rejects. Use `experimentalDecorators` instead
- change `ParserOptions.preserveParens` to default to `false`
- change `ResolvedGeneratorOptions` and `ResolvedParserOptions` to add required generator fields (`singleQuote`, `asciiOnly`, `indentStyle`, `indentWidth`, `comments`, `minify`, and full effective `oxc`) and required parser fields (`preserveParens`, `allowReturnOutsideFunction`, and full effective `oxc`)
- change `SourceMap.sources` to `(string | null)[]`
- change `TypeScriptOptions` to `tsconfig` names: `onlyRemoveTypeImports` becomes `verbatimModuleSyntax`, and `jsxPragma`/`jsxPragmaFrag` are replaced by `jsx.pragma`/`jsx.pragmaFrag`
- change the `options` hook to patch the settled options and plugins with a returned bag instead of replacing them. The pipeline applies the value of each present field and keeps the value of each absent field. It appends returned plugins to the settled list. It adds nothing for an object already in the list
- remove `allowNamespaces` and `optimizeEnums` from `TypeScriptOptions`
- rename the resolved `GeneratorOptions` and `ParserOptions` types to `ResolvedGeneratorOptions` and `ResolvedParserOptions`

#### Features

- add `Ast` as a runtime export of the `telarel/ast` entry point. It is the same class as the `telarel` export, so an AST received by a hook passes `instanceof Ast` with either import
- add `GeneratorOptions` and `ParserOptions` option groups with camelCase raw `oxc` payloads. Only fields set in `oxc` override the Telarel defaults, `oxc: {}` changes nothing, and a curated field wins over its raw counterpart, except for `comments`: when set to `false` it disables every category, and when set to `true` it preserves explicitly set raw categories unless raw comments are fully disabled. The entry point rejects unknown raw fields.
- add `IndentStyle`, `OxcCodegenOptions`, `OxcCommentOptions`, `OxcLegalComment`, `OxcParserOptions`, `ResolvedGeneratorStageOptions`, `ResolvedOxcCodegenOptions`, `ResolvedOxcCommentOptions`, `ResolvedOxcParserOptions`, and `ResolvedParserStageOptions` types
- add `preserve` to `JsxRuntime`
- add `TypeScriptOptions.emitDecoratorMetadata`, `experimentalDecorators`, `optimizeConstEnums`, `rewriteRelativeImportExtensions`, `useDefineForClassFields`, and `verbatimModuleSyntax`
- add a configuration error when `emitDecoratorMetadata` is enabled without `experimentalDecorators`

#### Fixes

- change `compile`, `compileFromAst`, and `generate` to record the resolved `output.file` as `map.file`
- change `createGenerator` to record `file` as `map.file`
- change JSX import elision in TypeScript to use `jsx.pragma` and `jsx.pragmaFrag` when `jsx.runtime` is `classic`

## 0.2.0 (2026-11-05)

### Dependencies

#### Rust

- change `base64` to `~0.23.0`
- change `napi` to `^3.16.0`, `napi-build` to `^2.6.0`, and `napi-derive` to `^3.7.0`
- change `oxc`, `oxc_compat`, `oxc_transformer_plugins`, and `oxc_traverse` to `~0.157.0`
- change `oxc_estree_codec` to `~0.2.2`

#### JavaScript

- change `@oxc-project/runtime` to `0.157.0`
- change `@oxc-project/types` to `~0.157.0`
- change `oxc-transform` to `~0.157.0`

### Common

#### Breaking

- change `Ast::from_source` and `Ast::try_from_source` to accept `Language` and `SourceType` instead of `oxc::span::SourceType`
- change `Ast::source_type` to return `telarel::SourceType` instead of `oxc::span::SourceType`
- change `Ast::with_mut` to require `Program::source_text` to stay content-equal to `Ast::source`
- change `CompileContext.cwd` to `&Path`
- change `CompileError` to carry a message and optional source
- change `CompileOptions`, `CompileFromAstOptions`, and `GenerateOptions` to carry `output`
- change `GenerateOptions` to carry `language`
- change `GeneratorOptions.cwd` to anchor resolution of a relative input-map path through the source file
- change `GeneratorOptions.source_map.input` to replace the AST's own input map when it resolves
- change `OutputSourceMapOptions` to carry an optional external map `url`
- change `ParseOptions` and `RewriteOptions` to accept `input_source_map` instead of `source_map`
- change `ResolvableOptions` and `ResolvedOptions` to carry `output`
- change `RewriteOptions.source_type` and `CompileFromAstOptions.source_type` to use a value other than `Unambiguous`, then the AST module kind, then the file extension. `Unambiguous` requests inference.
- change `apply_output_source_map_mode` to accept the output source-map request and the output file used for the default external map URL
- change the `cwd` parameter of `resolve_input_source_map` to `&Path`
- change the `cwd` field in Rust option structs to `PathBuf`
- change the `file` default to `index.ts`
- change external output mode to append a `sourceMappingURL` default derived from `output.file` when `url` is absent
- remove `CompileError::from_message`; use `CompileError::new` instead
- remove `code` from `CompileOptions`; the source is now a call argument
- remove `InputSourceMapMode::Path`; use `External` with `InputSourceMapOptions.path`, which resolves a relative `path` against the source file's directory instead of `cwd`
- remove `compose_maps`. Use `SourceMap::compose` instead.

#### Features

- add `Ast::language`
- add an optional input source map to `Ast`
- add `AstResult` and `CodeResult`
- add `ErrorSource`
- add `InputSourceMapOptions` and `InputSourceMap::Options` for custom external input map paths
- add `Display`, `FromStr`, and `Language::as_str` for `Language`
- add `OutputOptions` and `ResolvedOutputOptions` for the intended output file
- add `ParseOptions`, `RewriteOptions`, `GenerateOptions`, and `CompileFromAstOptions`
- add the builtin `Parser` and `Generator` types and their options
- add `SourceMapOptions` with value, `inline`, `external`, and `auto` input modes and `inline`, `external`, and `both` output modes
- add input source-map resolution and output source-map mode application

#### Fixes

- change an empty `file` to resolve to `index.ts` like an absent `file`
- change the builtin parser to remove a consumed inline input source-map comment from the returned AST
- change external input source-map lookup to ignore `?query`/`#hash` suffixes in `file`
- change output source-map composition to take `sources`, `sourcesContent`, `sourceRoot`, and `ignoreList` from the input map, and to append generated names as fallbacks

#### Performance

- change `Ast::clone` to share the arena and `Ast::with_mut` to copy on write

### Core

#### Breaking

- change `compile`, `compileFromAst`, and `generate` to append a default external map comment derived from `output.file`
- change `rewrite` and `compile_from_ast` to use a `source_type` value other than `Unambiguous`, then the AST module kind, then the file extension. `Unambiguous` requests inference.
- change the `generate` hook options to omit `source_map.input` and `source_map.output` requests
- change input-map precedence to let an explicit request replace the AST's own map at the entry boundary
- replace `CompileOutput` with `CodeResult`

#### Features

- add `parse`, `rewrite`, `generate`, and `compile_from_ast` entry points over one shared pipeline

#### Fixes

- change `parse` and `compile` to apply the requested input source map after a winning `parse` hook
- change the pipeline to remove a consumed inline input source-map comment before generation, so output modes append at most one `sourceMappingURL` comment
- change the pipeline to run the `options` fixpoint before the driver and to call `start` and `end` exactly once per invocation
- change parser/generator selection to fall back to the builtin after every plugin hook defers
- change stage failures to return hook errors unchanged instead of adding stage prefixes
- change a stage failure followed by an `end` hook failure to return the `end` error while still passing the stage error to `end`

### Plugin

#### Breaking

- change `ModuleInfo.source_type` for AST entries to use a `source_type` value other than `Unambiguous`, then the AST module kind, then the file extension. `Unambiguous` requests inference.
- change `PluginContext.cwd` to `&Path`
- change `TransformArgs` to own a cheap `Ast`; it loses its lifetime and `Copy`
- change the `options` hook to receive `ResolvableOptions` before defaults are resolved
- change the `options` fixpoint identity to the plugin instance instead of the plugin name
- change `prepare` and `finalize` from carried code folds to read-only AST observers
- change transform hooks to mutate through `Ast::with_mut` and return the AST; `None` still leaves the carried AST untouched
- change every fallible hook to return `Result<_, PluginError>`
- remove the `PrepareOutput`, `PrepareReturn`, `FinalizeOutput`, and `FinalizeReturn` types
- rename `CompileStartArgs` and `CompileEndArgs` to `StartArgs` and `EndArgs`
- rename the `compile_start` and `compile_end` hooks to `start` and `end`

#### Features

- add `PluginError`
- add first-win `parse` and `generate` hooks

#### Fixes

- change hook errors to keep the plugin's message and source without adding the plugin or hook name

### Plugin Transform

#### Breaking

- rename the default Rust plugin name from `builtin:transform` to `telarel_plugin_transform`

#### Features

- add `TransformPlugin::with_name` to override the reported plugin name

### Binding

#### Breaking

- change `builtinGenerate` to apply the requested input map and output mode
- change `rewrite` and `compileFromAst` to use a `sourceType` value other than `"unambiguous"`, then the AST module kind, then the file extension. `"unambiguous"` requests inference.
- change AST normalization to `{ program, code, map? }` and accept either an `Ast` or a `Program` plus its source text
- change `inputSourceMap` and `sourceMap.input` path strings to `InvalidArg`; use `{ mode: "external", path }`
- change `parse` and `rewrite` JS options to use `inputSourceMap` instead of `sourceMap`
- change `prepare`, `transform`, and `finalize` hook payloads to carry the AST's `code` and optional `map`; transform results are rebuilt from the returned `Ast`
- rename constructed builtin plugins to their JS-facing names
- replace `compileStart` and `compileEnd` with `start` and `end`

#### Features

- add NAPI entry points for `parse`, `rewrite`, `generate`, `compileFromAst`, `compile`, `builtinParse`, and `builtinGenerate`
- add `language` to `JsAst`, `JsAstInput`, and AST hook payloads
- add `language` to `JsGenerateOptions`
- add `output` to the resolved options payload
- add `output.file` to the compile, compileFromAst, and generate options and to the plugin options bag
- add `program.comments` and comment preservation across AST round-trips
- add `{ mode, path }` input and `{ mode, url }` output source-map options to `sourceMap`, and the flat input mode or `{ mode, path }` options to `inputSourceMap`; an input `mode` accepts a source-map value or a literal mode
- add the JS-to-Rust `PluginError` transport
- add structured NAPI rejection data with UTF-16 spans
- add bridges for the new options, source-map types, and `parse` and `generate` hooks

#### Fixes

- change inbound comment extraction to recognize a top-level `comments` key written with JSON Unicode escapes
- change the JS plugin bridge to reuse the adapter for the same plugin object so unchanged plugins do not re-run `options`

#### Performance

- change comment extraction to parse only the top-level `comments` array and anchor against the rebuilt program, so inbound program JSON is parsed once
- change the ESTree span bridge to skip the span table and JSON span rewrite for ASCII sources

### Telarel (Crate)

#### Breaking

- change the re-exported `parse`, `rewrite`, `generate`, `compile_from_ast`, and `compile` entry points to let an explicit input-map request replace the AST's own map
- change the re-exported `Ast::from_source` and `Ast::try_from_source` to accept `Language` and `SourceType`
- change the re-exported `Ast::source_type` to return `SourceType`
- change the re-exported AST string values, such as `StringLiteral.value` and `TemplateElementValue.cooked`, to `JSStr`, which preserves lone surrogates; `JSStr::as_str` returns `Option<&str>`
- change the re-exported `CompileContext.cwd` to `&Path`
- change the re-exported `CompileOptions`, `CompileFromAstOptions`, and `GenerateOptions` to carry `output`
- change the re-exported `GeneratorOptions.cwd` to anchor a relative input-map path through the source file
- change the re-exported `GeneratorOptions.source_map.input` to replace the AST's own input map when it resolves
- change the re-exported `InputSourceMapMode` to remove `Path`; use `External` with `InputSourceMapOptions.path`, which resolves a relative `path` against the source file's directory instead of `cwd`
- change the re-exported `ParseOptions` and `RewriteOptions` source-map option to `input_source_map`
- change the re-exported `RewriteOptions.source_type` and `CompileFromAstOptions.source_type` to use a value other than `Unambiguous`, then the AST module kind, then the file extension. `Unambiguous` requests inference.
- change the re-exported `TransformArgs` to own a cheap `Ast` and drop its lifetime and `Copy` implementation
- change the re-exported `cwd` option fields to `PathBuf`
- replace the `parse_owned` and `codegen` re-exports with the new entry points

#### Features

- add re-exports of `parse`, `rewrite`, `generate`, `compile_from_ast`, and `compile`
- add re-exports for `Ast::language` and `GenerateOptions.language`
- add an `InputSourceMapOptions` re-export
- add `OutputOptions` and `ResolvedOutputOptions` re-exports
- add `PluginError` and `ErrorSource` re-exports
- add re-exports of the new options, result types, source-map types, and plugin hook types

#### Fixes

- change the re-exported `generate`, `compile_from_ast`, and `compile` entry points to remove a consumed inline input source-map comment before output
- change the re-exported `parse` and `rewrite` entry points to remove a consumed inline input source-map comment from the returned AST

### Telarel (NPM)

#### Breaking

- change `compile` to take the source text first: `compile(code, options)`
- change `createGenerator` and `ErrorSource.fromAst` to accept `Ast`
- change `createGenerator` to apply `sourceMap.input` and `sourceMap.output`
- change input-map precedence for `parse`, `rewrite`, `generate`, `compile`, and `compileFromAst`
- change `rewrite` and `compileFromAst` to use a `sourceType` value other than `"unambiguous"`, then the AST module kind, then the file extension. `"unambiguous"` requests inference.
- change `Ast` from a plain object to a class with `program`, `source`, and `map` getters
- change `Ast.map` to return `null` when no map is attached
- change `Ast.program` to a deeply read-only view; use `Ast.mutate` to change it
- change `ErrorSource.file`, `ErrorSource.code`, and `ErrorSource.span` from methods to getters
- change `InputSourceMapMode` and `InputSourceMapOptions.mode` to accept a `SourceMap` value or the `"inline"`, `"external"`, and `"auto"` literals; `inputSourceMap` and `sourceMap.input` path strings now reject as `InvalidArg`—use `{ mode: "external", path }`, which resolves a relative `path` against the source file's directory instead of `cwd`
- change `ModuleInfo.language` and `ModuleInfo.sourceType` to be non-optional in `PluginContext`. Both values are always present.
- change `ModuleInfo.sourceType` for `generate` to report the AST module kind, then the file extension.
- change `parse` and `rewrite` options to use `inputSourceMap` instead of `sourceMap`
- change `PrepareArgs`, `FinalizeArgs`, and `GenerateArgs` to carry `Ast` instead of `Program`; `TransformArgs` and `TransformResult` carry `Ast`
- change entry-point rejections to `CompileError`
- change external output mode to append a default `sourceMappingURL` derived from `output.file` when `url` is absent
- change the `generate` hook payload to omit source-map input and output requests
- change the `options` fixpoint to run once per plugin instance: a same-name replacement runs, an unchanged plugin does not re-run `options`, and duplicate entries are preserved
- remove plain-object `Ast` inputs; construct `new Ast({ program, source })` instead
- remove the `PrepareResult` and `FinalizeResult` exports
- rename `Ast.code` to `Ast.source`
- rename `CompileResult` to `CodeResult`
- rename the `compileStart` and `compileEnd` hooks to `start` and `end`
- replace `CompileStartArgs` and `CompileEndArgs` with `StartArgs` and `EndArgs`

#### Features

- add exports for `parse`, `rewrite`, `generate`, `compileFromAst`, `createParser`, `createGenerator`, and `transform`
- add exports for `Ast`, `AstResult`, `CodeResult`, the per-entry options, and the source-map types
- add `Ast.mutate` for synchronous and asynchronous program mutation
- add `Ast.sourceType` read-through accessor
- add `AstOptions`
- add `AstOptions.language` and `Ast.language`
- add `Comment`, `CommentContent`, `CommentPosition`, `CommentType`, `OxcProgram`, and `Program` types, and comment preservation across AST round-trips
- add `CompileError`, `PluginError`, and `ErrorSource`
- add `CompileError.render` and `PluginError.render` to render a code frame for a message
- add `CompleteOutputOptions` and `OutputOptions` for the intended output file
- add `GenerateOptions.language` and language precedence for `generate`, `createGenerator`, `rewrite`, and `compileFromAst`
- add `InputSourceMapOptions` for custom external input map paths
- add `output.file` to the compile, compileFromAst, and generate options
- add an output `url` option for external `sourceMappingURL` comments

#### Fixes

- change `compile`, `compileFromAst`, and `generate` to remove a consumed inline input map comment before output
- change `parse`, `rewrite`, and `createParser` to remove a consumed inline input map comment from the returned AST
- change `parse` and `compile` to apply `inputSourceMap` after a winning `parse` hook
- change `CompileError.render` and `PluginError.render` to use the native code-frame renderer and matches Rust `Display`
- change an empty `file` to resolve to `index.ts` like an absent `file`
- change empty `output.file` and `sourceMap.output.url` to be treated as unset instead of rejected
- change the `options` hook to omit unset `cwd` and `file` instead of sending empty strings
- change external input source-map lookup to ignore `?query`/`#hash` suffixes in `file`

#### Performance

- change JavaScript transform hooks to share one AST round trip per contiguous run
- change the transform bridge to skip AST JSON serialization when a transform returns the same unmutated `Ast`

## 0.1.0 (2026-10-10)

initial release
