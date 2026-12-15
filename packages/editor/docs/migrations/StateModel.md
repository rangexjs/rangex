# State model migration

How to move an Adapter from the old state model (state emitters set by `updateState`, `onXxxUpdate`, one shared overlay
and `currentComponent` per Adapter) to the new one (derived states, the EditorStore, public state objects and one handle
per component). Migrate one Adapter at a time.

The CodeBlock is the reference implementation: when a step below is unclear, read how the CodeBlock does it. Until every
Adapter is migrated, [Adapters.md](../architecture/Adapters.md) still describes the old model.

Paths are relative to `packages/editor/src/` unless noted otherwise.

## The model

- **Values are read synchronously, notifications are queued.** A state's `get()` computes its value from the editor on
  every call, so it is always current. Its subscribers are notified later, in a microtask, and only when the value
  changed (`isDeepEqual`). `get()` can be ahead of the last notification.
- **One scheduler per editor.** `registerAdapters` creates it and passes it to every Adapter through `AdapterOptions`.
  It runs the queued notifications in one microtask, including the ones queued while it runs.
- **Derived states** (`_Utilities/CreateDerivedState`): `createDerivedState({ initialState, scheduler })` creates the
  state in the Adapter. The Feature binds it in `configure*` with `bind({ compute, sources })`. `sources` lists what
  should trigger a recompute; reading something in `compute` does not make it a source.
- **The EditorStore** (`EditorStore/`): states derived from the editor itself, shared by every Adapter and Feature
  through `AdapterOptions.editorStore` and `ConfigureFeatureParams.editorStore`:
  - `selection`: the selection's boundary points, notifies when they change.
  - `structureChange`: notifies on every structural change under the RootEditable.

  States owned by an Adapter (for example, whether a menu is open) stay on that Adapter's ports.
- **Public states are objects.** A state is a `ReadableState` (`get`, `subscribe`) or a `WritableState` (adds `set`),
  built with `createReadableState`/`createWritableState` (`_Utilities/CreatePublicState`). Commands that are not
  states stay methods (`insert`, `wrap`, `remove`, `getPlainText`).
- **One handle per component.** UI attached to a component (quick actions, menus, grips) belongs to that component's
  handle, not to the Adapter. A handle reads its state from its own component, so no `currentComponent` is needed.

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
`editorStore.selection` alone.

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

### 4. Providers use `createProvider`

Replace each provider slot in `internals` (the null check, the `throw` and the call) with
`createProvider<Fn>(name)`: `register` in the configPort method, `call` in the public method. Remove the slot from the
`XxxInternals` type.

### 5. UI attached to a component moves to a handle

For each component that has its own UI:

1. **Handle** (`Adapters/<X>Adapter/Create<X>Handle/`): `createXHandle({ component, scheduler, ...registries })`
   returns only the config handle. The config side holds the component, the `bindX` methods, the `onSetX` listeners,
   the provider registrations and `createXElement()`/`removeXElement()`. The public side never exposes the component;
   it only reaches the consumer through the floating element registry. Compose shared ports such as the `RemovePort`
   with `extendObjectProperties`.
2. **Adapter**: one `createFloatingElementRegistry<XPublicHandle>({ floatingContainer })` per kind of floating
   element, `configPort.createHandle(component)` and `publicPort.registerXElement(callback)`.
3. **Feature** (`Features/Configure<X>/Watch<X>Handles/`): `watchComponents` calls attach and detach for every
   component. On attach, in this order: create the handle, bind its states, wire its commands, create its element, then
   its `AnchoredOverlayController`, the `bindIsXOpen` binding (computed from the controller's `isOpen`, with an
   emitter fed by its `onToggle` as source) and its own `createHoverOverlayTrigger` (`when: element === component`).
   On detach, undo it in reverse. The element is created last, because creating it renders the consumer's UI.
4. **Removal**: give the handle a `RemovePort` and wire it with `handleLineRemove` on the component's own line.

Reference: `Adapters/CodeBlockAdapter/CreateCodeBlockHandle/`, `Features/ConfigureCodeBlock/WatchCodeBlockHandles/`.

### 6. Remove `currentComponent`

Once nothing reads `currentComponent`:

- Commands that act on the selected component look it up when they run, with `componentLookup.closestBySelection`.
- `isSelectionActive` becomes a derived state.
- Remove the `CurrentComponentPort` and `handleSelectionComponent` from the Adapter and its Feature.

### 7. Remove what the handle replaced

Remove the Adapter-level ports, states and Features the handle took over (for example the `QuickActionsPort`, the
Adapter's `RemovePort`, `handleQuickActionsAppearance`). Read values the `ComponentsStore` already holds, such as
`attrValidators`, from `componentsStore` in the Feature, not from the configPort.

### 8. Solid and rich-text-editor

- **solid**: the feature's reactive port (`ReactivePorts/<X>/`) keeps its `PreserveUndefined` signature and builds each
  field with `createStateAccessor(port.x)`. A handle gets its own wrapper, `XHandle(handle)`.
- **rich-text-editor**: a `registerXElements({ editor, options })` Feature calls `registerXElement` and renders the
  component into each element. The Extension calls it from `register` and drops the component from
  `floatingComponents`. These components render outside the Solid context, so they get `editor` and options as props.

## Process

1. Build the new implementation next to the old one, with a `Next` suffix where names collide.
2. Run `npm run lint` from the repo root after every change.
3. Check the behavior in the browser: the states' values, notifications, attach and detach, undo and redo.
4. Remove the old implementation and drop the `Next` suffixes.
5. When every Adapter is migrated, update [Adapters.md](../architecture/Adapters.md) and remove the shared code nothing
   uses anymore (`handleSelectionContextChange`, `createStateEmitter`, the `CurrentComponentPort`).

## Known differences

- With one hover trigger per component, a component whose UI holds focus (for example an open options popover) stays
  open while another component is hovered, so two can be open at once. This is accepted.
