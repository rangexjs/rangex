# @rangex/rich-text-editor

A ready-to-use RangeX rich text editor: toolbar, menus, popovers and all features included. Pick the extensions you want and mount it; no further setup needed.

It's built on [`@rangex/editor`](https://www.npmjs.com/package/@rangex/editor) and [`@rangex/solid`](https://www.npmjs.com/package/@rangex/solid). The UI is written in SolidJS, but you don't need to use Solid yourself: the editor mounts into any page.

## Install

```bash
npm install @rangex/rich-text-editor
```

## Create an editor

Each extension enables one feature, with its menus and popovers. Features you don't list are left out of your bundle. Toolbar buttons are passed separately, see [Toolbar](#toolbar).

Each extension has its own entry point, named after it in kebab-case (`@rangex/rich-text-editor/link`, `@rangex/rich-text-editor/code-block`…). The package root exports `createRichTextEditor` and the views.

```ts
import { createRichTextEditor } from "@rangex/rich-text-editor";
import { Formatting } from "@rangex/rich-text-editor/formatting";
import { Image } from "@rangex/rich-text-editor/image";
import { Link } from "@rangex/rich-text-editor/link";
import { List } from "@rangex/rich-text-editor/list";
import { Table } from "@rangex/rich-text-editor/table";
import { defaultToolbar } from "@rangex/rich-text-editor/toolbar";
import { UndoRedo } from "@rangex/rich-text-editor/undo-redo";

const richTextEditor = createRichTextEditor({
	licenseKey: "eyJ2IjoxLC...", // your RangeX license key; "" while developing locally
	snapshotSchema: {
		limits: { maxDepth: 100, maxNodeCount: 50_000, maxTextLength: 100_000 }, // how large a stored snapshot may be
		root: { types: ["rich-text"] },
		components: { image: {}, link: {}, list: {}, table: {} }, // every component the editor is built with
	},
	extensions: [Formatting({}), Image({}), Link({}), List({}), Table({}), UndoRedo({})],
	toolbar: defaultToolbar,
});

document.querySelector("#editor")?.append(richTextEditor.editorHost);

// Styles for the document or shadow root the editor lives in
document.adoptedStyleSheets.push(richTextEditor.editorStyle);
```

An extension's first argument is the settings of the `@rangex/editor` adapter it's built on, so they can move between the two packages unchanged. Extensions whose UI can be configured take its settings as a second argument. Some of these come from your app, e.g. where to upload files or where to look up users:

```ts
SourcePlaceholder({}, { uploadFile: ({ file, onProgress, signal }) => uploadToYourStorage(file, onProgress, signal) });
Mention({}, { getItems: ({ query, signal }) => searchYourUsers(query, signal) });
```

Syntax highlighting for code blocks comes from a separate package, [`@rangex/syntax-highlighter-shiki`](https://www.npmjs.com/package/@rangex/syntax-highlighter-shiki); pass its result to `CodeBlock`.

## Toolbar

`defaultToolbar` has every built-in button. To choose and order them yourself, import the buttons you need and pass your own layout: rows, each with one or more groups of buttons. Only the buttons you import end up in your bundle.

```ts
import {
	AccordionItemEntry,
	BoldButton,
	componentDropdown,
	ItalicButton,
	RedoButton,
	SeparatorEntry,
	subToolbar,
	TableButton,
	UndoButton,
} from "@rangex/rich-text-editor/toolbar";

createRichTextEditor({
	// ...
	toolbar: {
		wide: [
			[
				[UndoButton, RedoButton],
				[TableButton, componentDropdown({ entries: [AccordionItemEntry, SeparatorEntry] })],
			], // first row, two groups
			[[BoldButton, ItalicButton]], // second row
		],
		narrow: [
			[UndoButton, RedoButton],
			[subToolbar({ label: "Formatting", icon: "TextAa", groups: [[BoldButton, ItalicButton]] })],
		], // a single row, two groups
	},
});
```

`narrow` is used while the page is narrower than 640px, `wide` otherwise. The narrow toolbar is a single row that scrolls sideways. `subToolbar`, which only works there, is a button that shows its own groups in place of the row, with a button to go back.

`componentDropdown` is the "Insert component" button: it opens a dropdown with the given components. It only takes entries, not buttons: `AccordionItemEntry`, `BlockQuoteEntry`, `CheckboxListEntry`, `CodeBlockEntry`, `OrderedListEntry`, `SeparatorEntry`, `SourcePlaceholderEntry`, `TableEntry` and `UnorderedListEntry`.

A button or entry is only shown if its extension is in `extensions`, e.g. `TableButton` needs `Table`. Without `toolbar`, the editor has no toolbar.

## Height

The editor fills the height of the element it's in. If that element has no height of its own, the editor grows with its content. Two CSS variables limit how much, set on the editor or any element around it:

```css
#editor {
	--rx-content-min-height: 200px; /* 0px by default */
	--rx-content-max-height: 60vh; /* the content scrolls inside the editor from here on; no limit by default */
}
```

They apply to the content, without the toolbar, the menu bar and the status bar.

## Sticky toolbar

The toolbar stays at the top of the screen while the page scrolls through the editor, and leaves shortly before the editor ends. Two CSS variables control it, set on the editor or any element around it:

```css
#editor {
	--rx-toolbar-offset: 64px; /* height of your page's own sticky header, so the toolbar stops below it; 0px by default */
	--rx-toolbar-limit: 200px; /* how much of the editor's end the toolbar never covers; 100px by default */
}
```

To turn the sticky toolbar off, set a limit larger than the editor, e.g. `999999px`.

## Keyboard

Tab belongs to the content while the cursor is in it, e.g. to indent a list. The toolbar is reached with Alt+F10 (Option+F10 on a Mac).

| Key | In the toolbar |
| --- | --- |
| Left / Right, Home / End | previous / next, first / last control |
| Tab / Shift+Tab | next / previous group; after the last one, Tab leaves the editor and skips the content |
| Escape | back to the content, with the selection kept |
| Backspace | closes an open list or sub-toolbar |

Ctrl+F (Cmd+F on a Mac) opens find and replace, or moves the focus to it if it's already open. Pressing it again in its "Find" field opens the browser's own search. It needs the `FindReplace` extension, the toolbar button is optional.

Ctrl+K (Cmd+K on a Mac) opens the menu for inserting a link, or the menu of the link the cursor is in. Inserting needs `LinkButton` in the visible toolbar.

Picking a format from a list with Enter, e.g. a line height, moves the focus back to the list's button.

In the font size and font family fields, the arrow keys clear the selection first, then move the cursor, and leave the field at its start or end. Enter and Tab apply the value, Enter stays in the field and Tab goes to the next group. Down opens the list of values, and typing in the font family field filters it. While the list is open, Enter applies the highlighted value, Escape closes the list and Tab does nothing.

In the color panels, Tab goes around the panel and the arrow keys move inside the color grid and move the spectrum's thumb. Backspace doesn't close the panel, only Escape.

## Save and restore

```ts
const storedSnapshot = richTextEditor.createStoredSnapshot(); // plain JSON, ready to store

createRichTextEditor({ licenseKey, storedSnapshot, snapshotSchema, extensions });
```

A snapshot that doesn't match `snapshotSchema` isn't loaded: the editor starts empty and logs a warning. Saving then replaces the stored snapshot with the empty content.

`uploadFile` resolves `{ src, fileId }`: the file's URL and its id in your storage. Each uploaded image, video and audio keeps that `fileId`, and `getFileSources({ storedSnapshot })` (from `@rangex/rich-text-editor/snapshot`) lists every file a stored snapshot uses as `{ type, src, fileId }` (`type` being `"image"`, `"video"` or `"audio"`), `fileId` being null for media inserted from a link. Use it e.g. to delete the files no saved content uses anymore; content copied within the editor keeps the same `fileId`, so several media can share a file.

Call `richTextEditor.destroy()` when you remove the editor. To clean up your own code with it, subscribe with `richTextEditor.onDestroy(callback)`: `richTextEditor` can still be used in the callback, e.g. to create a last snapshot.

## Snapshot schema and XSS rules

Define `snapshotSchema` in its own module and call `configureSanitizer` in that same module. Editors, views and `validateSnapshot` all need the schema (views its `limits`), so importing it sets your XSS rules before any of them runs, on the server and in the browser alike.

```ts
// snapshot-schema.ts
import type { SnapshotSchema } from "@rangex/rich-text-editor";
import { configureSanitizer } from "@rangex/rich-text-editor/snapshot";

export const snapshotSchema: SnapshotSchema = { limits, root, components };

configureSanitizer(...sanitizerPolicies); // your SanitizerPolicies, if any; the built-in XSS rules always apply
```

The rules are global: one call applies to every editor, view and validation. Call it even without policies of your own: an editor, view or validation that runs before it logs a warning and uses the built-in rules alone.

## Display saved content

`createRichTextHTMLView` turns a stored snapshot into an HTML string plus its styles, using the same styling as the editor.

```ts
import { createRichTextHTMLView } from "@rangex/rich-text-editor/snapshot";

const { html, styles } = createRichTextHTMLView({ storedSnapshot, limits });
```

## Server-side rendering

Every entry point can be imported on the server (Node, Deno, workers), so the editor can be imported normally in code that also runs during server-side rendering.

- Everything in `@rangex/rich-text-editor/snapshot` works on the server (the views, `migrateSnapshot`, `validateSnapshot`, `configureSanitizer`, `getFileSources`), so saved content can be validated and rendered there.
- `createRichTextEditor` needs the browser: on the server it throws. Call it from client-only code, e.g. a mount hook.
- Extensions can be created on the server, so a shared extension list is fine; they only take effect in the browser.
- The code block highlighter runs in a Web Worker, which only exists in the browser: create it in client-only code too (see [`@rangex/syntax-highlighter-shiki`](https://www.npmjs.com/package/@rangex/syntax-highlighter-shiki)).

## License

MIT. RangeX depends on `@rangex/core`, which is licensed separately: [rangex.dev/license](https://rangex.dev/license).
