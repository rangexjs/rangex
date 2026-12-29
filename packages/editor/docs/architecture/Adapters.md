# Adapters

Adapter architecture: derived states and public state objects, `configPort` (Features-only) vs `publicPort` (external),
one handle per component, composition via `extendObjectProperties`, shared ports, the shared options, and how to wire a
new Adapter in.

Paths are relative to `src/Adapters/` unless noted otherwise.

## What an Adapter is

Owns one feature's state and commands, exposed through two ports:

- **`configPort`** — internal, used only by this package's `Features/ConfigureXxx/` wiring. Binds the Adapter's states
  (`bindXxx`), registers callbacks for UI→Engine intent (`onXxx`, `onSetXxx`) and providers (`registerXxx`), and
  creates handles (`createHandle(component)`).
- **`publicPort`** — the only surface anything outside this package sees: state objects, command methods and element
  registrations.

Neither port exposes the other's members; nothing outside the Adapter sees its derived states, emitters or `internals`
directly.

An Adapter holds what exists before or outside any component: insertion (`canInsert`, `insert`), the toolbar's view of
the selection (`selectionActive`, `unwrap`, List's `localName`), and values that don't depend on a component
(`validate` and `validatePartial`, `canSwap`, Table's `limits`). Everything a component's own
elements show or do belongs to that component's handle (see [Handles](#handles)).

## Adapter construction

Every Adapter is a plain factory returning `{ configPort, publicPort }`, built once at construction and returned as-is
(not getters recomputed on access).

States are derived states, one named `xxxState` per state under `// States`, each wrapped once in the public state
object it is exposed as. Providers are `createProvider` slots under `// Providers`. Everything else (settings, values
fixed at construction) lives in `internals`. An Adapter with nothing for `internals` has neither `internals` nor an
`XxxInternals` type.

```ts
export const createXxxAdapter = (
	...params: CreateXxxAdapterParams
): CreateXxxAdapterResult => {
	const [settingsOrDestructured, { floatingContainer, scheduler }] = params;
	// or, when unused: const [_settings, _options] = params;

	const internals: XxxInternals = {
		// Settings
		items: settings.items,
	};

	// Providers
	const validateXxxProvider = createProvider<ValidateXxxProviderFn>("ValidateXxx");

	// States
	const canInsertState = createDerivedState({ initialState: false, scheduler });

	const canInsert = createReadableState({ state: canInsertState });

	// CommandListeners
	const insertEmitter = createEmitter<OnInsertCallbackFn>();

	const quickActionsRegistry = createElementRegistry<
		QuickActionsElementContext,
		QuickActionsElementOptions
	>({
		container: floatingContainer,
	});

	const configPort: XxxConfigPort = extendObjectProperties(
		{}, // or a composed SharedPort's .configPort — see Composition below
		{ /* own ConfigPort members */ } satisfies XxxConfigPortProps,
	);

	const publicPort: XxxPublicPort = extendObjectProperties(
		{}, // or a composed SharedPort's .publicPort
		{ /* own PublicPort members */ } satisfies XxxPublicPortProps,
	);

	return { configPort, publicPort };
};
```

No raw listener `Set`s anywhere. The building blocks (all `#utilities`):

- **Derived state** — `createDerivedState({ initialState, scheduler })` (`_Utilities/CreateDerivedState`). The Feature
  binds it with `bind({ compute, sources })`: each change of a source queues a recompute on the Scheduler, which runs
  in a microtask, stores the value and notifies the subscribers, only when the value changed (`isDeepEqual`). `get()`
  returns the stored value (`initialState` until the first recompute), so reading it is free and matches the last
  notification; `get({ fresh: true })` runs `compute` synchronously without storing the result. Subscribing
  doesn't replay the current value. Reading something in `compute` doesn't make it a source, so `sources` must cover
  everything the value depends on. A state derived from another state lists it as its source and reads its `get()`,
  passing on the params its own `compute` receives, so `get({ fresh: true })` reaches the parent too (Formatting's
  groups, Table's action groups): the expensive `compute` runs once per change.
- **Exposed state** — `createReadableState({ state })` (`get`, `subscribe`) or `createWritableState({ state, set })`
  (adds `set`) (`_Utilities/CreateExposedState`). A public port exposes these objects, never the derived state itself.
  A configPort exposes a readable one when the configure phase reads the state (Table grips' `lockedGrip`).
- **Command emitter** — `createEmitter<CallbackFn>()` (`_Utilities/CreateEmitter`), no stored value:
  `onXxx(callback) { return xxxEmitter.subscribe(callback); }` and `xxxEmitter.emit(value)`.
- **Provider** — `createProvider<Fn>(name)` (`_Utilities/CreateProvider`): `register` in the configPort's
  `registerXxx`, `call` in the public method. `call` throws while nothing is registered.
- **Element registry** — `createElementRegistry<Context, Options>({ container })`
  (`_Utilities/CreateElementRegistry`): creates an element per handle in `container` and runs the registered
  `mount(element, context)`. `register(mount, options?)` also keeps the options, read through the registry's `options`
  (QuickActions' `getAnchorStyle` and `hideDelayMs`, Table context menu's `getAnchorStyle`, Table edge handles' and
  grips' `getRowAnchorStyle`, `getColAnchorStyle` and `hideDelayMs`); an element kind without options passes `never`.

## Member shapes

- **State** — a `bindXxx(params: BindDerivedStateParams<T>)` on the configPort, and a `readonly xxx: ReadableState<T>`
  (or `WritableState<T>`) on the publicPort. The Feature decides what the value is (`compute`) and when it can change
  (`sources`); `compute` reads the editor and never writes to it. A state that only exists while a Feature holds it
  (CaretMenu's `activeIndex`) lives in a Feature variable that `compute` returns, with a local emitter as its source.
  Name states without an `is` prefix (`selectionActive`, `quickActionsOpen`): the property is an object, not a boolean.
  A state object is always truthy, so never test it directly (`if (port.canInsert)`).
- **Writable state** — `set` emits to a `setXxxEmitter`; the Feature listens with the configPort's (or handle's)
  `onSetXxx(callback)`, typed `OnSetXxxCallbackFn`, and decides whether the value is applied. The state recomputes
  from the editor, so a rejected value never shows.
- **Command** — a `publicPort` method (`insert()`, `remove()`) that notifies a `configPort` listener and returns
  nothing; the Engine acts and, if a state changed, its sources make it recompute. The listener name mirrors the
  command (`insert` → `onInsert`, `wrap` → `onWrap`). A toggle-shaped command forwards the current state
  (`xxxState.get()`), not a flipped value — the Adapter doesn't decide what "toggled" resolves to. An Adapter with many
  commands (`FormattingAdapter`) may funnel them through one listener (`onFormattingChange`). A command that only reads
  the editor (`getPlainText`) stays a method, not a state.
- **Provider** — for a capability only one side can supply (`editorAPI` access only the Features have, or validation the
  consumer supplies): `registerXxx(provider): void` on the supplying side (single slot, shares the Adapter's lifetime),
  the public method calls it through `createProvider`.

Restrict what a consumer can do by giving it a different object, never by giving the same object a narrower type.

## Handles

Every component gets a handle, built by `configPort.createHandle(component)` when the Feature's `watchComponents`
attaches the component, and dropped on detach. The factory lives in `Create<Xxx>Handle/` next to the Adapter.

- **Config handle** — what `createHandle` returns. It holds the component, the handle's `bindXxx` methods, `onSetXxx`
  listeners and provider registrations, and the element methods (`createQuickActionsElement()`/
  `removeQuickActionsElement()`).
- **Public handle** — never exposes the component. It reaches the consumer only through an element registry: the
  registered mount gets `(element, { handle })`. A component without state of its own has nothing else on it.

Each kind of element gets a named context type in `-types.ts`, exported from the feature's subpath
(`export type QuickActionsElementContext = HandleElementContext<XxxPublicHandle>;`), a mount type
(`MountXxxElementFn`), one registry and one public `registerXxxElement(mount)` on the Adapter. Element kinds
with more context extend it (Table's `AxisElementContext`, `{ handle, axis }`). A component whose own UI already covers
it (SourcePlaceholder's slotted element) gets a handle but no quick actions element.

`registerQuickActionsElement(mount, options?)` also takes `QuickActionsElementOptions`, whose optional `getAnchorStyle`
is typed by the component's anchors: its `QuickActionsAnchorName` is `keyof` the component's `get<X>Parts` result
(an inline component's own element is `inline`, as a block component's is `block`), with `QuickActionsAnchorStyleFn`
(`QuickActionsRegistryAnchorStyleFn`, a style without `position`, which the Feature sets)
and `QuickActionsElementOptions` (`QuickActionsRegistryOptions<QuickActionsAnchorName>`) built on it. Its optional
`hideDelayMs` sets how long the quick actions stay after the pointer leaves the component and them. Each Adapter's
defaults are `defaultQuickActionsElementOptions` in its `XxxAdapter-default.ts`; the handle's QuickActionsPort gets
them as `defaultOptions`, and its `getQuickActionsOptions()` returns every option, the registered one or the default.

An inline component can opt in to an inline menu the same way: `InlineMenuPort` on its handle
(`createInlineMenuElement()`/`removeInlineMenuElement()`, `bindInlineMenuOpen`, the public `inlineMenuOpen` and
`onInlineMenuFocusRequest(callback)`, `getInlineMenuOptions()` with the defaults from `defaultInlineMenuElementOptions`), and
`registerInlineMenuElement(mount, options?)` on the Adapter, whose `InlineMenuElementOptions` hold `getAnchorStyle`
(without `position`, which the Feature sets) and `openAt` (`InlineMenuOpenTrigger[]`). Link uses it.

Handles are built from the shared handle ports, merged with `extendObjectProperties`: `QuickActionsPort`,
`DOMAttrsPort`, `RemovePort`, and for source components `BlockAlignPort`, `CaptionPort` and
`SwapToSourcePlaceholderPort`. The Feature side (attach order, `handleQuickActionsAppearance`, `handleDOMAttrs`) is in
[Features.md](Features.md#component-handles).

## Naming rules

- **Callback type mirrors its method name exactly**: `onInsert` → `OnInsertCallbackFn`, `onSetLanguage` →
  `OnSetLanguageCallbackFn`.
- **Prefix stripping** — non-port types in an Adapter's own file drop the feature name (`OnInsertCallbackFn`,
  `QuickActionsElementContext`, not `OnAccordionItemInsertCallbackFn`); only `XxxInternals`,
  `XxxConfigPort(Props)`, `XxxPublicPort(Props)`, `XxxConfigHandle`, `XxxPublicHandle`, `XxxAdapter` and
  `XxxSettings` keep it. Exception: keep the prefix where the bare name is ambiguous or stutters
  (`CodeBlockTheme`, `TemplateVariableFields`).

## `-types.ts` order

1. Value/union types unique to the Adapter (`CodeBlockTheme`, `CodeBlockPlacementOption`).
2. Command param/callback types (`InsertParams`, `OnInsertCallbackFn`, `OnSetLanguageCallbackFn`, ...).
3. `XxxProviderFn` types, their param types (`ValidateParams`) and their result types.
4. Element context, mount and options types (`QuickActionsElementContext`, `QuickActionsAnchorName`,
   `QuickActionsAnchorStyleFn`, `MountQuickActionsElementFn`, `QuickActionsElementOptions`).
5. `XxxConfigPortProps` + `XxxConfigPort`.
6. `XxxPublicPortProps` + `XxxPublicPort`.
7. `XxxInternals` (only if the Adapter has `internals`).
8. `XxxAdapter`.
9. `XxxSettings`.
10. `CreateXxxAdapterParams`.
11. `CreateXxxAdapterResult`.

The values a component is placed with are declared once, as `XxxPlacementOption`. The params of every method that takes
them extend it (`InsertParams`, `WrapParams`, `SelectParams`, `ValidateParams`), and a command's callback type takes the
command's own params (`OnInsertCallbackFn = (params: InsertParams) => void`).

The handle's own types live in `Create<Xxx>Handle/Create<Xxx>Handle-types.ts`. `CodeBlockAdapter-types.ts` is the
reference layout.

## Composition

`extendObjectProperties(obj, props1, props2, ...)` (`#utilities`) merges each source object's own property
descriptors onto `obj` and returns it typed as their intersection. **Always call it, even with nothing to compose** —
an Adapter with no `SharedPorts` needs still builds its ports as
`extendObjectProperties({}, { ... } satisfies XxxConfigPortProps)` rather than a bare object literal, so no Adapter's
construction path reads as a special case. `{}` is safe here: a fresh literal on every call, never shared/mutated
across instances. It throws on a duplicate property name across sources.

Behavior shared across Adapters or handles lives in `_Utilities/SharedPorts/Xxx/` as its own `createXxxPort()`
factory — see SharedPorts below.

## SharedPorts

Each `_Utilities/SharedPorts/Xxx/` is its own `createXxxPort()` factory returning `{ configPort, publicPort }`, the
same shape as an Adapter. Ports with states take the `scheduler` (`createBlockAlignPort({ scheduler })`). Composed into
an Adapter's ports or a handle one of two ways:

- **Flat-merge** — `extendObjectProperties(xxxPort.configPort, ..., { own props })`; the port's members land directly
  on the port or handle. For a singleton capability it can only ever have one of (`Remove`, `Unwrap`, `Duplicate`,
  `InsertRootLine` on an Adapter; `QuickActions`, `DOMAttrs`, `BlockAlign`, `Caption`,
  `SwapToSourcePlaceholder` on a handle) — no collision risk, by construction. `BlockAlignPort` is the reference.
- **Nest** — `{ xxx: xxxPort.configPort, ...own props }`, reached as `adapterPort.xxx`. For a port that's one instance
  of a reusable widget that could need more than one differently-named copy on the same Adapter — the smell to watch
  for is member names needing a baked-in prefix to avoid colliding once merged flat. `CaretMenuPort` (`caretMenu`) and
  `SelectionMenuPort` (`selectionMenu`) are the reference. A nested port that is one per Adapter takes its options
  through the port itself, not a registration: `selectionMenu.setOptions({ caretGap, rangeGap })` and
  `caretMenu.setOptions({ gap })`, read with `getSelectionMenuOptions()` / `getCaretMenuOptions()` over the Adapter's
  defaults (`defaultSelectionMenuOptions` / `defaultCaretMenuOptions` in `XxxAdapter-default.ts`). The LineHandler, one
  element for the whole editor, does the same on its own port: `lineHandler.setOptions({ getAnchorStyle, hideDelayMs })`,
  read with `getLineHandlerOptions()` over `defaultLineHandlerOptions`. The block resizer (Image, Video, Embed, Audio;
  `_Utilities/CreateBlockResize`) too: `blockResize.setOptions({ getAnchorStyle, hideDelayMs })`, read with
  `getBlockResizeOptions()` over `defaultBlockResizeOptions`; its handles sit on the frame's edges, so the frame's
  `width` sets where they are.

Naming inside a SharedPort follows the same rules as an Adapter (Member shapes above), plus:

- **Notify pair (no backing state)** — a parameterless "something happened" pair (`notifyToggle()` / `onToggle`):
  the trigger takes a `notify` prefix, not `emit`; the listener stays bare. Goes under `// CommandListeners` as a
  `createEmitter()`.

Once nested, interior members drop the port-name prefix — the key already gives that context: `caretMenu.open`, not
`caretMenu.caretMenuOpen`. Rename any field that would otherwise collide with the port's own composed key.

`DOMAttrsPort` holds a handle's `domAttrs` state and its change slot. The logic is in `handleDOMAttrs` — see
[DOMAttrs](DOMAttrs.md).

## Shared options and the two phases

Every Adapter receives `AdapterOptions`:

- `componentsStore` — which components the editor has and their settings (see
  [Components](Components.md#componentsstore));
- `floatingContainer` — where floating elements (quick actions, menus) are created;
- `editorHost` — the editor's host, for slotted elements;
- `scheduler` — the editor's one Scheduler, which every derived state queues its notifications on;
- `editorStore` — the editor's shared sources (`selection`, `tableSelection`, `selectionStyles`, `contentChange`,
  `structureChange`, `snapshotIndex`), also passed to every Feature as `ConfigureFeatureParams.editorStore`.

Adapters hold no references to each other and don't register anywhere.

The ComponentsStore is filled from the `SnapshotSchema` before any Adapter is created, so an Adapter can read its own
component's settings during creation. `componentsStore.get(name)` throws for a component that isn't in the schema's
`components`, which is how its Adapter fails, and `componentsStore.has(name)` answers whether a component can be
offered: SourcePlaceholder's `supportedSourceTypes`, `SwapToSourcePlaceholderPort.canSwap`, Markdown's links, and
every `BlockComponentPlacement` `can*` check (which the CommandMenu's items use too).

Adapters don't send each other events: a feature that places another component does it itself, with the component's
`insert<C>` (see [Components](Components.md#placing-a-component)), e.g. a source component's swap inserts a
SourcePlaceholder. SourcePlaceholder replaces its line with the source's (`create<C>`) instead, as inserting at the
selection would move the caret of a user who moved on during an upload. What isn't a component isn't checked: the CommandMenu offers a
line format wherever the line's tag is allowed, and the UI applies it through the Formatting port if the editor has
one.

`createEditor` creates the Scheduler (the editor's namespaces use it too), then builds the Adapters in two phases:

1. **Create** — every `AdapterFactory` creates its Adapter and exposes its `publicPort` on `editor`. No `editorAPI` is
   available here.
2. **Configure** — once every Adapter exists, each factory's `configure({ editorAPI })` runs its `configureXxx`, which
   binds the states, wires the commands and starts watching components, and returns the cleanup. Configure steps run
   in array order.

## Wiring a new Adapter in

1. Build it per everything above.
2. Add it to `_Utilities/Utilities-types.ts`'s `AdapterMap` (`xxx: XxxAdapter`). `AdapterName`, the `Adapter` union
   and `AdapterPublicPorts` are all derived from it, and the `RangeXEditor` type is generated off
   `AdapterPublicPorts` — skipping this means the feature is unreachable from `createEditor`, even fully built.
3. Nothing to touch in `package.json` — `#adapters/*` is a single wildcard (`"./src/Adapters/*Adapter/index.ts"`) that
   already resolves any new `XxxAdapter` folder automatically.
4. If it needs `Features` wiring (`src/Features/ConfigureXxx/`) and an `AdapterFactory`
   (`src/RangeXEditor/AdapterFactories/Xxx/`), build those too — an Adapter alone isn't reachable from `createEditor`'s
   `adapters` array without a matching `AdapterFactory`. The factory creates the Adapter and assigns `editor.xxx`,
   then returns `{ configure({ editorAPI }) { ... } }` that runs `configureXxx` and returns the cleanup (see the two
   phases above).
5. Export its factory, settings type and public types (public handle, element contexts, register callback types) from
   `src/Exports/<feature>/index.ts`.
6. If `@rangex/solid` needs to wrap it reactively, add a matching `packages/solid/src/ReactivePorts/Xxx/`: each state
   becomes an accessor with `createStateAccessor(port.xxx)`, and each handle gets its own wrapper, `XxxHandle(handle)`.
   Commands are read from the raw `publicPort` instead. A nested SharedPort with states (`caretMenu`) is mirrored at
   the same path (`$mention.caretMenu.query()`).
