# State model migration

How to move an Adapter from the old state model (state emitters set by `updateState`, `onXxxUpdate`, one shared overlay
and `currentComponent` per Adapter) to the new one (derived states, the EditorStore, public state objects and one handle
per component). Migrate one Adapter at a time.

The main references are the CodeBlock (a handle with states and commands of its own), the AccordionItem (a handle
built only from shared ports) and the Table (several element kinds per handle). When a step below is unclear, read how
they do it. [Adapters.md](../architecture/Adapters.md) describes the resulting model.

Paths are relative to `packages/editor/src/` unless noted otherwise.

## The model

- **Values are computed when a source changes, notifications are queued.** Each change of a source queues a recompute
  on the scheduler, which runs in a microtask: it stores the value and notifies the subscribers, only when the value
  changed (`isDeepEqual`). `get()` returns the stored value, so it matches the last notification and costs nothing;
  `get({ fresh: true })` computes the current value synchronously instead (for example right after a programmatic
  change), without storing it.
- **One scheduler per editor.** `createEditor` creates it and passes it to the namespaces and, through `AdapterOptions`,
  to every Adapter.
  It runs the queued notifications in one microtask, including the ones queued while it runs.
- **Derived states** (`_Utilities/CreateDerivedState`): `createDerivedState({ initialState, scheduler })` creates the
  state in the Adapter. The Feature binds it in `configure*` with `bind({ compute, sources })`. `sources` lists what
  should trigger a recompute; reading something in `compute` does not make it a source.
- **The EditorStore** (`EditorStore/`): states derived from the editor itself, shared by every Adapter and Feature
  through `AdapterOptions.editorStore` and `ConfigureFeatureParams.editorStore`:
  - `selection`: the selection's boundary points, notifies when they change.
  - `tableSelection`: notifies on every change of a table's multi-cell selection.
  - `selectionStyles`: notifies on every change of the selection's format styles.
  - `contentChange`: notifies on every content change, text edits included.
  - `structureChange`: notifies on every structural change under the RootEditable.
  - `snapshotIndex`: notifies on every registered snapshot and on undo/redo.

  States owned by an Adapter (for example, whether a menu is open) stay on that Adapter's ports.
- **Public states are objects.** A state is a `ReadableState` (`get`, `subscribe`) or a `WritableState` (adds `set`),
  built with `createReadableState`/`createWritableState` (`_Utilities/CreatePublicState`). Commands that are not
  states stay methods (`insert`, `wrap`, `remove`, `getPlainText`).
- **One handle per component.** UI attached to a component (quick actions, menus, grips) belongs to that component's
  handle, not to the Adapter. A handle reads its state from its own component, so no `currentComponent` is needed.
  Every component gets a handle and a quick actions element, even when `@rangex/rich-text-editor` registers no UI for
  it: someone using `@rangex/editor` on its own can register their own. The exception is a component whose own UI
  already covers it, such as SourcePlaceholder's slotted element: it gets a handle but no quick actions element.
- **Adapter or handle?** The Adapter holds what exists before or outside any component: insertion (`canInsert`,
  `insert`), the toolbar's view of the selection (`selectionActive`, `unwrap`, List's `localName`), and values that
  don't depend on a component (`validateDOMAttrs`, `canSwap`, Table's `limits`). The handle holds everything a
  component's own elements show or do, including element kinds that follow the selection, such as Table's context
  menu.

## Steps

### 1. States become derived states

- In the Adapter, replace each `createStateEmitter` with `createDerivedState({ initialState, scheduler })`, taking
  `scheduler` from the options.
- Replace `updateState` with one `bindX(params)` per state on the configPort. Remove `updateState`, its
  `UpdateStateParams` and the `XxxState` type.
- In the Feature, call `configPort.bindX({ compute, sources })` and return its cleanup. `compute` reads the value from
  the editor; it must not write to it (for example, read storage with `ensureXStorage`, not `ensureNodeXStorage`).

Reference: `Adapters/CodeBlockAdapter/CodeBlockAdapter.ts`, `Features/ConfigureCodeBlock/HandleCodeBlockPlacementState/`.

### 2. Selection-based states use the EditorStore

Replace `handleSelectionContextChange` with `sources: [editorStore.selection, editorStore.structureChange]`. The
Feature gets `editorStore` from its params. A state that only depends on the selection itself can list
`editorStore.selection` alone. For text edits, which `structureChange` doesn't see, use `editorStore.contentChange`. For changes the DOM structure
doesn't show, use `editorStore.tableSelection` (a
table's multi-cell selection) and `editorStore.snapshotIndex` (every registered snapshot and undo/redo, e.g. attribute
or storage changes), instead of subscribing to those editor events in the Feature.

Reference: `Features/ConfigureCodeBlock/HandleCodeBlockSelectionState/`.

### 3. Public states become state objects

- Expose each state as a `ReadableState`, or as a `WritableState` when the user can change it. Build them once, next
  to the derived states, and return them from getters.
- Remove the `onXUpdate` methods, their `OnXUpdateCallbackFn` types and their exports from `Exports/<feature>/`.
- A writable state's `set` emits to a `setXEmitter`; the Feature listens with the configPort's (or handle's)
  `onSetX(callback)`, typed `OnSetXCallbackFn`. The Feature decides whether the value is applied.
- A state object is always truthy. Search the other packages for reads like `if (port.canInsert)`: TypeScript does not
  catch them.
- Restrict what a consumer can do by giving it a different object, never by giving the same object a narrower type.
- Name a state without an `is` prefix, like `dialog.open`: the property is a state object, not a boolean
  (`selectionActive`, `quickActionsOpen`, bound with `bindSelectionActive`, `bindQuickActionsOpen`).

### 4. Providers use `createProvider`

Replace each provider slot in `internals` (the null check, the `throw` and the call) with
`createProvider<Fn>(name)`: `register` in the configPort method, `call` in the public method. Remove the slot from the
`XxxInternals` type.

### 5. Every component gets a handle

1. **Handle** (`Adapters/<X>Adapter/Create<X>Handle/`): `createXHandle({ component, scheduler, ...registries })`
   returns only the config handle. The config side holds the component, the `bindX` methods, the `onSetX` listeners
   and the provider registrations. The public side never exposes the component; it only reaches the consumer through
   the floating element registry. Build it from the shared handle ports with `extendObjectProperties`:
   - `createQuickActionsPort({ scheduler, quickActionsRegistry, getContext })`: `bindQuickActionsOpen`,
     `createQuickActionsElement()`/`removeQuickActionsElement()` and the public `quickActionsOpen`. `getContext`
     returns the handle's public side, which the registry passes to the consumer.
   - `createDOMAttrsPort({ scheduler })`, for components with DOM attributes: `bindDOMAttrs`,
     `registerChangeDOMAttrs`, and the public `domAttrs` and `changeDOMAttrs`. `domAttrs` is `null` while unbound and
     while the component is out of the editor. `validateDOMAttrs` doesn't need a component, so it stays on the Adapter:
     `createValidateDOMAttrsPort()` there, registered with `handleValidateDOMAttrs` in `configure*`.
   - `createRemovePort()`: `onRemove` and the public `remove()`.
   - For source components (image, video, audio, embed): `createBlockAlignPort({ scheduler })` (`align`),
     `createCaptionPort({ scheduler })` (`captionEnabled`, `captionPosition`) and
     `createSwapToSourcePlaceholderPort()` (`swap()`). Their Features are `handleBlockAlignState`,
     `handleCaptionState` and `handleSwapToSourcePlaceholder`, each called with the handle and its component.
     `canSwap` doesn't depend on a component, so it stays a plain getter on the Adapter.

   A component without state of its own needs nothing else on its public side.
2. **Adapter**: per kind of floating element, a named context type in `-types.ts`
   (`export type QuickActionsElementContext = HandleElementContext<XPublicHandle>;`, exported from the feature's
   subpath) and one `createElementRegistry<QuickActionsElementContext>({ container: floatingContainer })`, plus
   `configPort.createHandle(component)` and `publicPort.registerXElement(callback)`. The callback gets
   `(element, { handle })`: the context is always an object, so element kinds with more context (Table's
   `AxisElementContext`) extend it.
3. **Feature** (`Features/Configure<X>/Watch<X>Handles/`): `watchComponents` calls attach and detach for every
   component. On attach, in this order:
   1. create the handle;
   2. bind its states (`handleDOMAttrs` for the DOM attributes, with the component's own MutationObserver as
      source);
   3. wire its commands, including `remove` with `handleLineRemove` on the component's own line;
   4. `handleQuickActionsAppearance({ configPort: configHandle, component, editorAPI, anchorStyle? })`: it creates
      the element, its `AnchoredOverlayController`, the `quickActionsOpen` binding and the component's own hover
      trigger. It takes block and inline components; an inline one passes its own `anchorStyle` (Mention anchors
      below the mention).

   On detach, undo it in reverse. The element is created last, because creating it renders the consumer's UI.

Reference: `Adapters/AccordionItemAdapter/CreateAccordionItemHandle/`,
`Features/ConfigureAccordionItem/WatchAccordionItemHandles/`; for own states and commands,
`Adapters/CodeBlockAdapter/CreateCodeBlockHandle/` and `Features/ConfigureCodeBlock/WatchCodeBlockHandles/`.

An element that isn't floating uses the same registry with another container. SourcePlaceholder's slotted element is
created with `createElementRegistry({ container: editorHost })` (`AdapterOptions.editorHost`) and assigned to the
component's DetachedContext by its Feature: `Adapters/SourcePlaceholderAdapter/CreateSourcePlaceholderHandle/`,
`Features/ConfigureSourcePlaceholder/WatchSourcePlaceholderHandles/`.

A component with several kinds of elements gets one registry per kind. Elements that come in pairs share one registry
and get the axis in their context: Table's edge handles and grips use `AxisElementContext` (`{ handle, axis }`)
(`registerEdgeHandleElement`, `registerGripElement`). Table's context menu is per table too, though only the table
holding the selection shows it: its button states are bound together (`bindContextMenuButtons`, all disabled while the
table doesn't hold the selection) and exposed one group at a time, its commands act only while the table holds the
selection, and the watcher's shared subscriptions show the active table's menu and hide the others: `Adapters/TableAdapter/CreateTableHandle/`, `Features/ConfigureTable/WatchTableHandles/`.

An element that isn't shown on hover gets its own appearance Feature. Link's menu opens on click, on selection-in or
after insertion: one shared click listener and one selection subscription find the link's handle and open or close its
own popover, and an insertion marks the new link to open its menu once the watcher attaches it
(`afterInsertionLink` in the Feature's internals), so content inserted by other means doesn't open it: `Adapters/LinkAdapter/CreateLinkHandle/`,
`Features/ConfigureLink/WatchLinkHandles/`, `Features/ConfigureLink/HandleLinkMenuTriggers/`.

### 6. Remove `currentComponent`

Once nothing reads `currentComponent`:

- Commands that act on the selected component look it up when they run, with `componentLookup.closestBySelection`.
- `isSelectionActive` becomes the derived state `selectionActive`, bound with `bindSelectionActive`.
- A per-component state the toolbar also needs for the selected component exists twice: on the handle for that
  component, and on the Adapter for the component under the selection, derived with `closestBySelection` and set on
  that component. Both `set` paths share one Feature helper. Reference: List's `localName`
  (`Features/ConfigureList/HandleListSelectionState/`, `Features/ConfigureList/WatchListHandles/`).
- Remove the `CurrentComponentPort` and `handleSelectionComponent` from the Adapter and its Feature.

### 7. Remove what the handle replaced

Remove the Adapter-level ports, states and Features the handle took over: the `QuickActionsPort`, the `DOMAttrsPort`,
the Adapter's `RemovePort`, `handleQuickActionsAppearance` and `handleDOMAttrs`. Their public members move to the
handle, so they disappear from the Adapter's public port. Read values the `ComponentsStore` already holds, such as
`attrValidators`, from `componentsStore` in `configure*` and pass them to the Features that need them (for example the
placement handler), not through the configPort.

### 8. Solid and rich-text-editor

- **editor exports**: export the public handle type and `RegisterQuickActionsElementCallbackFn` from
  `Exports/<feature>/`.
- **solid**: the feature's reactive port (`ReactivePorts/<X>/`) keeps its `PreserveUndefined` signature and builds each
  field with `createStateAccessor(port.x)`. Every handle gets its own wrapper, `XHandle(handle)`, also when
  rich-text-editor has no UI for it.
- **rich-text-editor**: when it has a UI for the component, a `registerXElements({ editor, options })` Feature calls
  `registerXElement` and renders the component into each element. The Extension calls it from `register` and drops
  the component from `floatingComponents`. These components render outside the Solid context, so they get `editor`
  and options as props. Without a UI, nothing is registered and the elements stay empty.

## Process

1. Build the new implementation next to the old one, with a `Next` suffix where names collide.
2. Run `npm run lint` from the repo root after every change.
3. Check the behavior in the browser: the states' values, notifications, attach and detach, undo and redo.
4. Remove the old implementation and drop the `Next` suffixes.

## Status

Migrated: AccordionItem, Audio, BlockQuote, CharacterCount, CodeBlock, CommandMenu, Emoji, Embed, FindReplace, Formatting, Image, LineHandler, Link, List, Mention, ReadOnly, Separator,
SourcePlaceholder, Table, TemplateVariable, TodoList, UndoRedo, Video. Emoji had nothing to change: it has no component. Their old shared code
(`CurrentComponentPort`, `handleSelectionComponent`, `handleSelectionContextChange`, the old `QuickActionsPort` and
`handleQuickActionsAppearance`) is removed. The CaretMenuPort they share is migrated too: one per Adapter, nested as
`caretMenu`, with `open` and `query` as `ReadableState`s (bound by `handleCaretMenuAppearance`; `query` is `null`
while the menu is closed) and `activeIndex` and `itemCount` as `WritableState`s (bound by `handleCaretMenuNavigation`,
which holds both values); its element is still created by the port and mounted by the consumer.

The SettingsNamespace is migrated too: `editor.settings.spellcheck` and `editor.settings.lang` are `WritableState`s,
read back from the host's attributes. The Scheduler is created by `createEditor`, so the namespaces can use it.
rich-text-editor's `RichTextEditor` instance keeps its own API (`spellcheck`, `setSpellcheck`, `onSpellcheckUpdate`…)
on top of these states.

Not migrated yet: Markdown, Shortcuts and Symbols. They have no state, so nothing changes in them.
`createStateEmitter` is deleted and [Adapters.md](../architecture/Adapters.md) describes the new model.

## Known differences

- With one hover trigger per component, a component whose UI holds focus (for example an open options popover) stays
  open while another component is hovered, so two can be open at once. This is accepted.
- Every component has a quick actions element, so hovering one without a registered UI shows an empty element.
- The default anchor (`handleQuickActionsAppearance`'s top-right) can cover part of the component, for example the
  AccordionItem's collapse chevron. Pass `anchorStyle` when adding a UI for such a component.
