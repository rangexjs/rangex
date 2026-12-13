# Root

The editor's RootEditable: not a component (it has no name in `componentsName`, no Adapter, and is always there), but
an editor element with the same kind of module as one. `src/Root/` (alias `#root`).

| Folder | What it holds |
|---|---|
| `RootDefinitions/` | `rootTypes`, `isRootType` and `rootDefinitions`: the kinds of root and the state of each (see [SnapshotValidation](SnapshotValidation.md#the-root)) |
| `RootDOMAttrs/` | The root's attributes' shape and validators (see [DOMAttrs](DOMAttrs.md)) |
| `RootStorage/` | Its `customStorage`, with `snapshotVersion` and the template variables' stored fields (see [SnapshotMigrations](SnapshotMigrations.md#the-storage-module)) |
| `CreateRoot/` | `createRoot`: builds the RootEditable of the given type |

The root's snapshot validator stays in `Snapshot/` (`ValidateRoot`), as the components' do.

## Rules

The same as [Components](Components.md#rules):

- **Only the shared tiers.** Root imports `@rangex/core`, `#constants`, `#dom-attrs`, `#storage` and `#utilities`. Never
  a component, an Adapter or a Feature.
- **Nothing shared imports it, and no component does.** The template variables' field rules, which both the root's
  storage and the TemplateVariable component check, are in `#storage` (`Storage/TemplateVariableFields/`).
- **DOM-free at import time.** The snapshot validation and migrations import it on a server.
