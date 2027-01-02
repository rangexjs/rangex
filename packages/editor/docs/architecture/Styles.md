# Styles

`@rangex/editor` is headless — it ships no rendered UI of its own — but the engine it wraps still needs CSS to
function inside its shadow DOM (colors, layout for block components, widget chrome, etc.). Every style that belongs
to the engine, as opposed to a consumer's own UI, is written under `src/Styles`. This file is the rulebook for adding
to it.

> Note: the folders it describes are currently empty because nothing has been organized into them yet, not because
> the structure is optional.

## EngineStyles buckets

`src/Styles/EngineStyles` holds one subfolder per concern:

- **Base** — engine-wide fundamentals that don't belong to any one component or element: custom color variables,
  `interpolate-size`, and similar global setup.
- **Components** — styling for a specific component: `Link.css`, `Mention.css`, `CodeBlock.css`, etc. One file (set)
  per component.
- **EditorElements** — styling for the engine's structural elements (as opposed to components): `RootEditable`,
  `ContentLine`, `BlockComponentLine` alignment, and the like.
- **Widgets** — styling for engine-rendered UI chrome that is neither a component nor a structural element, e.g. a
  table's row resizer.

Add a new engine style to whichever bucket matches what it styles, not to `Base` by default.

## Modes

"Editor mode" is a live, interactive `RangeXEditor` instance. "View mode" is rendered, non-interactive HTML output
(see [Snapshot.md](Snapshot.md)).

Style files are split by whether what they style is ever part of the rendered view:

- `X.css` — common, loaded in both modes. Everything inside the RootEditable goes here, its editor-only rules
  included.
- `X.editor.css` — loaded in editor mode only, for what never renders in view mode: widgets, `::highlight()`.

The mode is the `--rx-mode` custom property, set by `Base/Base.editor.css` (`:host { --rx-mode: editor; }`) and
`Base/Base.view.css` (`:host, :root { --rx-mode: view; }`). In a common file, editor-only rules sit behind a style
query:

```css
@container style(--rx-mode: editor) {
  [data-rx-editor-role="content-line"][data-rx-interactive-placeholder]::before {
    /* … */
  }
}
```

In editor mode, `--rx-read-only` is `true` while the editor is read-only, otherwise `false`. `configureReadOnly` sets it
on the editor's host. View mode doesn't have it, so `@container style(--rx-read-only: false)` only matches while the
content can be edited.

`@keyframes` stay at the top level, outside the query. A `.editor.css` file needs no query.

## Build functions

Three functions turn the bucket files into the style text each mode needs. Each simply concatenates its inputs, e.g.
`const common = style1 + style2; return common;` — no per-bucket aggregation step, no build-time logic beyond string
concatenation.

- **`buildCommonStyleText()`** — no params. Concatenates every `*.css` (common) file across all four buckets.
- **`buildEditorStyleText(styles: string)`** — `buildCommonStyleText()` + every `*.editor.css` file across all four
  buckets + the caller's own `styles` string (the CSS a consumer passes into `createEditor`).
- **`buildViewStyleText(styles: string)`** — same as `buildEditorStyleText`, but with `Base.view.css` instead of the
  `*.editor.css` files, and the caller's `styles` string coming from whoever is producing the view output.

The `styles` parameter in both cases is the consumer's own CSS, layered on top of the engine's required styles — it
is not where the engine's own styles are supplied.

## Container styles

Out of scope here — see the separate container styles handling (`getContainerStyleText`), which is unrelated to the engine's
shadow DOM styling described above.
