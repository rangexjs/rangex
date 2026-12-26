# @rangex/editor

The framework-agnostic layer of RangeX, written in plain TypeScript. It wires the RangeX engine (`@rangex/core`) into an editor you can build any UI on:

- **Adapters** for each feature (formatting, links, lists, tables, code blocks, media and embeds, mentions…). Enable only the ones you need.
- **`createEditor`** mounts the editor and exposes each enabled adapter's public port: actions to call, and state you can read and subscribe to.
- **Snapshot and HTML views** render a stored document without an editor.

Looking for a ready-made editor with a toolbar and menus? Use [`@rangex/rich-text-editor`](https://www.npmjs.com/package/@rangex/rich-text-editor). For SolidJS bindings to the ports, see [`@rangex/solid`](https://www.npmjs.com/package/@rangex/solid).

## Install

```bash
npm install @rangex/editor
```

## Create an editor

Pass the adapters you want to enable. Each one adds its public port to `editor`.

Each feature has its own entry point, named after it in kebab-case (`@rangex/editor/link`, `@rangex/editor/code-block`…), which exports its adapter and types. The package root exports what isn't specific to one feature, such as `createEditor` and the views.

```ts
import { createEditor } from "@rangex/editor";
import { Formatting } from "@rangex/editor/formatting";
import { Link } from "@rangex/editor/link";
import { UndoRedo } from "@rangex/editor/undo-redo";

const { editor, editorContainer, containerStyles } = createEditor({
	licenseKey: "eyJ2IjoxLC...", // your RangeX license key; "" while developing locally
	snapshotSchema: {
		limits: { maxDepth: 100, maxNodeCount: 50_000, maxTextLength: 100_000 }, // how large a stored snapshot may be
		root: { types: ["rich-text"] },
		components: { link: {} }, // every component the editor is built with
	},
	adapters: [Formatting({}), Link({}), UndoRedo({})],
	styles: editorStyles, // CSS for the content inside the editor
});

// Holds the editable area and the element floating UI (menus, popovers) mounts into
document.body.append(editorContainer);

// Styles for the container, adopted where it is mounted
const styleSheet = new CSSStyleSheet();
styleSheet.replaceSync(containerStyles);
document.adoptedStyleSheets.push(styleSheet);
```

Ports of adapters you didn't enable are `undefined`.

```ts
undoButton.onclick = () => editor.undoRedo?.stepBack();

const unsubscribe = editor.undoRedo?.onCanStepBackUpdate((canStepBack) => {
	undoButton.disabled = !canStepBack;
});
```

## Mobile bar

`createMobileBar` creates an empty bar for your own UI, e.g. a toolbar. On touch devices, it's shown while the content is edited: right above the virtual keyboard, or at the bottom of the screen if there's none, such as with a Bluetooth keyboard. It also scrolls to keep the caret above the bar.

```ts
import { createMobileBar } from "@rangex/editor/helpers";

const { element } = createMobileBar({ editor, editorContainer });

element.classList.add("my-mobile-bar"); // style it as you like, except for its position and width
element.append(boldButton, linkButton);
```

The bar is added to `editorContainer`, as a popover that is open only while the focus is in the content or in the bar. Put the popovers you open from the bar inside it, so it stays open while they have the focus. Tapping the bar leaves the focus, and so the keyboard, as it is, except for form fields. The bar is removed when the editor is destroyed.

## Save and restore

```ts
const storedSnapshot = editor.snapshot.create(); // plain JSON, ready to store

// Later, e.g. on the next page load
const { storedSnapshotFailed } = createEditor({ licenseKey, storedSnapshot, snapshotSchema, adapters, styles });
```

A snapshot that doesn't match `snapshotSchema` isn't loaded: the editor starts empty, logs a warning, and `storedSnapshotFailed` holds the `reason`. Check it before saving, or saving replaces the stored snapshot with the empty content.

To open another snapshot in a running editor, use `editor.snapshot.load(storedSnapshot)`. It replaces the content and clears the undo history. An invalid snapshot leaves the editor unchanged and returns the failure, `null` otherwise.

Call `editor.destroy()` when you remove the editor. To clean up your own UI with it, subscribe with `editor.onDestroy(callback)`: the callback runs right before, while the editor can still be used.

## Snapshot schema and XSS rules

Define `snapshotSchema` in its own module and call `configureSanitizer` in that same module. Editors, views and `validateSnapshot` all need the schema (views its `limits`), so importing it sets your XSS rules before any of them runs, on the server and in the browser alike.

```ts
// snapshot-schema.ts
import type { SnapshotSchema } from "@rangex/editor";
import { configureSanitizer } from "@rangex/editor/snapshot";

export const snapshotSchema: SnapshotSchema = { limits, root, components };

configureSanitizer(...sanitizerPolicies); // your SanitizerPolicies, if any; the built-in XSS rules always apply
```

The rules are global: one call applies to every editor, view and validation. Call it even without policies of your own: an editor, view or validation that runs before it logs a warning and uses the built-in rules alone.

## Render without an editor

`createHTMLView` turns a stored snapshot into an HTML string plus its styles, e.g. to display saved content read-only.

```ts
import { createHTMLView } from "@rangex/editor/snapshot";

const { html, styles } = createHTMLView({ storedSnapshot, limits, styles: editorStyles });
```

To highlight code blocks, pass `highlightCode`, e.g. from [`@rangex/syntax-highlighter-shiki`](https://www.npmjs.com/package/@rangex/syntax-highlighter-shiki).

## License

MIT. RangeX depends on `@rangex/core`, which is licensed separately: [rangex.dev/license](https://rangex.dev/license).
