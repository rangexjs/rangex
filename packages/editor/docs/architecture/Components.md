# Components

Everything that belongs to one component, apart from its Adapter and its Features: what its nodes are, how it's built,
read and validated. `src/Components/<Component>/` (alias `#components/<Component>`, e.g. `#components/Link`).

Adapters and Features use a component through its module; they don't hold component code of their own. A Feature that
needs another component (e.g. Markdown creating a link) imports that component's module, not its Adapter.

## A component's module

Each folder is the component's name prefixed, so its exports are unique across the package (`createLink`,
`linkDefinition`, `LinkAttrs`). A component has the ones it needs:

| Folder | What it holds |
|---|---|
| `<C>Definition/` | The state of its nodes, which `create<C>` builds with and its snapshot validator matches against (see [Definitions](#definitions)) |
| `<C>DOMAttrs/` | Its attributes' shape, validators and normalizer (see [DOMAttrs](DOMAttrs.md)) |
| `<C>Storage/` | Its `customStorage`: type, pattern, create and ensure (see [SnapshotMigrations](SnapshotMigrations.md#the-storage-module)) |
| `Create<C>/` | `create<C>`: builds the component's nodes from complete attributes, without validating them |
| `Get<C>Parts/` | `get<C>Parts`: its elements by the names of its attributes' shape, throwing on an unexpected structure |
| `Validate<C>Placement/` | `validate<C>Placement`: whether it can be placed with the given values, returning the mismatch or `null` |

`index.ts` re-exports every folder.

## Definitions

A component's `<C>Definition` is keyed by node: `blockComponent` or `inlineComponent` (its name, content, editState and
shouldSelect\* props), then its fixed inner nodes (`list`, `table`, `nestedEditable`, `itemNestedEditable`…). Only what
the user can't change is in it: e.g. a list's `localName` and a table's WidthMode are left out. Every `allowedComponents`
lists each allowed component by name, never `null`, so a new component isn't allowed anywhere until it's added.
`tableDefinition` comes with `defaultTableLimits`, `maxTableHeight` and `resolveTableLimits`, its size limits.

## Shared (`_Utilities/`)

What several components share, alias `#components/_Utilities`:

- `ComponentDefinition/`: `BlockComponentDefinition`, `InlineComponentDefinition` and `NestedEditableDefinition`, the
  types of a definition's nodes.
- The source components (Image, Video, Audio, Embed) share one structure: `line > block > figure`, with their source
  element and at most one `figcaption` before or after it. `getSourceComponentParts({ blockComponent, localName })`
  reads it, `getSourceCaption` / `setSourceCaptionEnabled` / `setSourceCaptionPosition` read and change the caption, and
  `sourceCaptionDefinition` is the caption's NestedEditable. Each source component still has its own definition,
  attributes, storage, `create<C>` and `get<C>Parts`, which names its source element as its attributes do (`img`,
  `video`, `audio`, `iframe`).

## Rules

- **Independent.** A component never imports another one. What two of them share goes into `_Utilities/`.
- **Only the shared tiers.** A component imports `@rangex/core`, `#constants`, `#dom-attrs`, `#storage`, `#utilities`,
  `#structured-style` and `_Utilities/`. Never `#root`, `#adapters`, `#features`, `#engine-links`, `#snapshot` or
  `#rangex-editor`. A component declares the types it needs itself,
  even when an Adapter has the same shape.
- **DOM-free at import time.** The snapshot validation imports components on a server, so nothing here may touch the
  DOM when it's imported.
- **Lists of every component stay outside.** `componentsName` (`#constants`), the storage ids (`#storage`) and the
  `SnapshotComponents` keys name every component; they're names and types, not component code.
