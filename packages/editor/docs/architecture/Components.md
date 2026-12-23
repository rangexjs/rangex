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
| `Get<C>Parts/` | `get<C>Parts`: its line, block and fixed inner nodes, named as its attributes' shape names them, throwing on an unexpected structure |
| `Insert<C>/` | `insert<C>`: inserts the component at the selection and returns its parts (see [Placing a component](#placing-a-component)) |
| `Wrap<C>/` | `wrap<C>`: wraps the lines of a range into the component and returns its parts (see [Placing a component](#placing-a-component)) |
| `Validate<C>Params/` | `validate<C>Params`: every value it's placed with, and `validate<C>PartialParams`: only the given ones, both returning the failed ones' mismatches by name or `null` (every component placed with values). Link also has `ValidateLinkPlacement/`, which checks only its attributes, for Markdown |
| `Validate<C>Draft/` | `validate<C>Draft`: its snapshot validator, checking a stored component by its settings (see [SnapshotValidation](SnapshotValidation.md#component-validators)) |
| `<C>Schema/` | `create<C>Schema`: the component's `ComponentSchema`, its entry in the `SnapshotSchema` (see [ComponentsStore](#componentsstore)) |

`index.ts` re-exports every folder.

## Definitions

A component's `<C>Definition` is keyed by node: `blockComponent` or `inlineComponent` (its name, content, editState and
shouldSelect\* props), then its fixed inner nodes (`list`, `table`, `nestedEditable`, `itemNestedEditable`…). Only what
the user can't change is in it: e.g. a list's `localName` and a table's WidthMode are left out. Every `allowedComponents`
lists each allowed component by name, never `null`, so a new component isn't allowed anywhere until it's added.
`tableDefinition` comes with `defaultTableLimits`, `maxTableHeight` and `resolveTableLimits`, its size limits.

## Shared (`_Utilities/`)

What several components share, alias `#components/_Utilities`:

- `CollectMismatches/`: `collectMismatches`, which puts the failed params' mismatches in one object, for `validate<C>Params`
  and `validate<C>PartialParams`.
- `ValidateFileId/`: `validateFileId`, the check of an uploaded file's id for Image, Video and Audio.
- `ComponentDefinition/`: `BlockComponentDefinition`, `InlineComponentDefinition` and `NestedEditableDefinition`, the
  types of a definition's nodes.
- `ComponentSchema/`: `ComponentSchema`, the base of every `<C>Schema`.
- `GetLineBlockComponent/`: `getLineBlockComponent`, the BlockComponent a BlockComponentLine holds.
- The source components (Image, Video, Audio, Embed) share one structure: `line > block > figure`, with their source
  element and at most one `figcaption` before or after it. `getSourceComponentParts({ blockComponent, localName })`
  reads it, `getSourceCaption` / `setSourceCaptionEnabled` / `setSourceCaptionPosition` read and change the caption,
  `sourceCaptionDefinition` is the caption's NestedEditable, and `validateSourceComponentDraft` validates a stored source
  component. Each source component still has its own definition, attributes, storage, `create<C>` and `get<C>Parts`,
  which names its source element as its attributes do (`img`, `video`, `audio`, `iframe`).

## Placing a component

A block component the editor inserts or wraps has an `insert<C>` and, if it can hold the lines it's placed around, a
`wrap<C>`. Each is given the `BlockComponentPlacement` to place with and the component's settings:

- `insert<C>` inserts it at the selection, in place of an empty ContentLine.
- `wrap<C>` wraps the lines of the given range (`fromNode`, `fromOffset`, `toNode`, `toOffset`) into it. A caller that
  wraps the selection passes its boundary points.

Both return the component's parts (`get<C>Parts`). They only change the document; the rest is the caller's, as each
caller needs it (a Feature, Markdown, component conversion): checking the settings (`validate<C>Params`) and whether the
component can be placed there (`canInsert` / `canWrap`) first, then registering the snapshot boundary, placing the caret
by the parts and focusing the editor.

## Rules

- **Independent.** A component never imports another one. What two of them share goes into `_Utilities/`.
- **Only the shared tiers.** A component imports `@rangex/core`, `#constants`, `#dom-attrs`, `#storage`, `#utilities`,
  `#structured-style`, `#draft-validation` and `_Utilities/`. From `#engine-links` only types (`import type`), for the
  `BlockComponentPlacement` an `insert<C>` / `wrap<C>` is given. Never `#root`, `#adapters`, `#features`, `#snapshot` or
  `#rangex-editor`. A component declares the types it needs itself, even when an Adapter has the same shape.
- **DOM-free at import time.** The snapshot validation imports components on a server, so nothing here may touch the
  DOM when it's imported.
- **Lists of every component stay outside.** `componentsName` (`#constants`), the storage ids (`#storage`) and
  `ComponentSchemaByName` (`#components-store`) name every component; they're names and types, not component code.

## ComponentsStore

`SnapshotSchema.components` is a list of `ComponentSchema`s, one per component the editor has, each created by its
`create<C>Schema` with the component's settings:

```ts
components: [createLinkSchema({ attrValidators }), createTableSchema({ maxRows: 50 }), createImageSchema()];
```

A `ComponentSchema` is `{ name, validate }` (a `ComponentValidator`, so `validateSnapshot` runs it as it is) plus the
settings it was created with (e.g. `attrValidators`, a Table's `limits`). The consumer imports only the components it
uses, so nothing imports every component's validators, and the others stay out of the bundle.

`createEditor` puts the same list in a `ComponentsStore` (`src/ComponentsStore/`, alias `#components-store`), passed
to every Adapter (`options.componentsStore`) and Feature (`componentsStore`):

- `get(name)` returns the component's schema, typed by `ComponentSchemaByName` (keyed by each schema's own `name`), e.g.
  `componentsStore.get(componentsName.table).limits`. It throws for a component that isn't in `components`.
- `has(name)` says whether the editor has the component, so whether anything may offer it (a component's
  availability comes from the schema, not from its Adapter).

A component in the list more than once throws, in the store and in `validateSnapshot` alike.

The settings are created once, so the snapshot validator and the editor use the same ones.
