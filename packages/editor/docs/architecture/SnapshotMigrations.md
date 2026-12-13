# Snapshot Migrations

## The problem

Each component has a specific HTML structure that is serialized and stored in `StoredSnapshot`s in the consumer's database. If the component's code changes in a way that expects a different structure, snapshots saved before the change will no longer be valid. The consumer has no way to detect or migrate those stale records unless they know exactly what changed.

## What counts as a breaking change

A snapshot is frozen at the moment it is saved. When a user reopens a document, the editor reconstructs the DOM from that snapshot — producing whatever structure existed at save time. If the code has since changed to expect a different structure, it will fail against the old DOM.

For example: imagine a component that stores a selected language in a `data-language` attribute on its `<pre>` element. If the structure is later changed so that `data-language` moves to an inner `<code>` element, the code will now look for it there — but any snapshot saved before the change will still have it on `<pre>`. The code reads `null` and the language is lost.

This is why any modification the editor code depends on is a breaking change.

## What to do when a breaking change happens

There are two valid approaches:

**Option 1 — Migrate all records.** Query the database for snapshots that contain the old structure and transform them to the new one. Once the migration runs, all records are up to date and no extra runtime code is needed. This is the simpler option, but can be difficult to manage at scale — with a large number of records, migrations are slow, risky to run, and hard to roll back if something goes wrong.

**Option 2 — Convert on read.** Track a version on the snapshot and bump it with each breaking change. Before passing a snapshot to the editor, the consumer checks the version and runs an upgrade function if needed. Old records are left untouched in the database and upgraded lazily on first load. This avoids a migration run entirely but adds runtime complexity — the consumer is responsible for running the upgrade before every load. The version is stored in the RootEditable's `customStorage`, e.g. `{ id: "root", version: 0.1, type: "rich-text", templateVariable: {} }` — this is the most reliable approach since `customStorage` is always serialized as part of the snapshot.

## The *Storage module

Each component has a `*Storage` module in its folder (`src/Components/X/XStorage/`, see [Components](Components.md)), and the root has its own in `src/Root/RootStorage/` (see [Root](Root.md)). Each one centralizes all `customStorage` concerns in one place.

Every `customStorage` object has one required base field:

- `id` — identifies which component the node belongs to (e.g. `"mention"`, `"code-block"`). Constants for each are defined in `src/Storage/_Constants/`. Used to distinguish nodes when walking a snapshot tree.

### The snapshot's version

Only the `RootStorage` has a `version`: a number that versions the whole snapshot, not one component. During the beta it's a fraction (`0.1`, `0.2`…), as is the engine's. It's the `snapshotVersion` constant in `src/Root/RootStorage/`, referenced by the `RootStorage` type (`version: typeof snapshotVersion`), `createRootStorage` and `rootStoragePattern`.

Bump it on any change the editor makes to what a snapshot contains: a component's structure or `customStorage`, a `ScopedEditable`'s settings (e.g. extending its `allowedComponents`), and so on, and add a migration step from the previous version (see [Upgrading old snapshots](#upgrading-old-snapshots)). The engine's own changes don't count: they're tracked by the `StoredSnapshot`'s top-level `version`, and upgraded by the engine's `migrateStoredSnapshot`.

The storage shapes (and every type nested in them, e.g. `CodeBlockTheme`) are `type` aliases, not `interface`s: the engine types `customStorage` as `JSONValue`, and only a type alias is assignable to its `{ [key: string]: JSONValue }` object. For the same reason a field can't be optional (`?:` adds `undefined`, which isn't JSON) — use `null` for "no value".

Each `*Storage` module exports functions for creating, validating, and reading storage. The exact set varies by component, but the common building blocks are:

- `*StoragePattern` / `match*Storage(storage: unknown)` — the storage's strict `JSONPattern` (every field, its type and its broad length limits; any other field doesn't match), and `matchJSON` against it, returning the first mismatch or `null`. What's valid beyond that is the consumer's (see [SnapshotValidation](SnapshotValidation.md#the-consumers-storage-check)). The snapshot validators use the pattern as the component's `customStorage`. Every storage defines its own, even the ones with only an `id`.
- `is*Storage(storage: unknown)` — pure type guard: the value must match the pattern (`match*Storage`). No side effects. Use when iterating nodes to check identity without implying the node should be valid.
- `validate*Storage(storage: unknown)` — calls `is*`, warns via `console.warn` if invalid. Use when the storage is expected to be valid and a failure indicates a bug.
- `create*Storage(params)` — constructs a new storage object.
- `ensure*Storage({ storage, fallbacks? })` — takes a raw `unknown` value (e.g. from a snapshot node's `customStorage` field or an `EditorElementView`). Returns it as-is if valid via `validate*`. If invalid, creates and returns a fresh storage using the provided fallbacks. Use when only the raw value is available, not a live DOM node. Components with no extra fields (e.g. `LinkStorage`) omit `fallbacks`.
- `ensureNode*Storage({ node, fallbacks? })` — reads `$$customStorage` from a live DOM node. Delegates to `ensure*Storage` and writes the result back to the node. Use in live editor contexts (event handlers, highlighters, etc.).

Components with more complex storage needs (e.g. data shared across all nodes of a component, stored on `RootEditable`) will export additional functions alongside these.

The `RootStorage` module is the implementation of Option 2 — `snapshotVersion`, its type guard, and `createRootStorage` are exactly what make version tracking and upgrade detection possible.

## Upgrading old snapshots

A snapshot at an old version doesn't match `rootStoragePattern`, so it has to be upgraded before it's loaded: otherwise `createEditor` doesn't load it and starts from a new root (see [SnapshotValidation](SnapshotValidation.md#in-the-editor)).

`migrateSnapshot({ storedSnapshot, limits })` (in `src/Snapshot/MigrateSnapshot/`, public in `@rangex/editor/snapshot`) upgrades both parts of a snapshot:

1. **Engine** — the engine's `migrateStoredSnapshot`, by the `StoredSnapshot`'s `version`. It also runs the engine's validation; a failure is returned as it is.
2. **Editor** — `runMigrationSteps`, by the RootEditable's `customStorage.version`. A version that is neither the `snapshotVersion` nor one a step migrates from is invalid (an old snapshot without a `RootStorage`, or one newer than the package).

The result has the shape of `migrateStoredSnapshot`'s: `{ isValid: true, didMigrate, storedSnapshot }`, where `didMigrate` is `true` if either part ran a step, or `{ isValid: false, sourceSnapshot, failedSnapshot, reason }`. It doesn't check the editor's rules: `validateSnapshot` runs on its result (see [SnapshotValidation](SnapshotValidation.md#consumer-contract)). When `didMigrate` is `true`, the consumer writes the snapshot back, so the migration doesn't run again.

### Migration steps

The editor's steps mirror the engine's:

- Each step is a `MigrationStep` `{ version, nextVersion, migrate }` in its own folder, `Steps/V<version>/`: `V<version>.ts`, `V<version>-types.ts` and `V<version>.md`, which says what changed and how it migrates. The steps are listed in `migrationSteps` (`RunMigrationSteps/`).
- `runMigrationSteps` reads the RootStorage's `version`, and throws if it's invalid or newer than the `snapshotVersion`. While it's lower, it runs the version's step and sets the `version` to the step's `nextVersion`. The `1.0.0-beta.7` snapshots store `1`, which is read as `0` until they're all migrated.
- A step gets the snapshot in the engine's current shape, as the engine migrates first. It edits it as a Draft (`snapshotManager`), so it runs without a DOM.
- A step's values are fixed in it, never read from a definition or a `create*Storage`: those change with later versions, and a step's output must not.
- A step trusts the shape of the version it migrates from: it doesn't guard against states that version can't hold.

The beta steps (`V0`, and every one until the release) are removed with the `1.0.0` release.