# Features

Feature wiring inside adapters — the `configure*`/`handle*` conventions, cleanup collection, and how features compose
into an adapter's `configPort`.

*Stub — the general conventions are pending. The sections below cover component handles.*

## Component handles

The Adapter side of a handle (config and public handle, element registries, shared handle ports) is in
[Adapters.md](Adapters.md#handles). This section is the Feature side.

### The watcher

Each component with a handle has a watcher, `Features/Configure<X>/Watch<X>Handles/`. `watchComponents` calls its
attach and detach for every component of that kind. On attach, in this order:

1. create the handle (`configPort.createHandle(component)`);
2. bind its states, with the component's own MutationObserver as source where the state is read from the DOM
   (`handleDOMAttrs` for the DOM attributes; `handleBlockAlignState` and `handleCaptionState` for source components);
3. wire its commands, including `remove` with `handleLineRemove` on the component's own line, and
   `handleSwapToSourcePlaceholder` for source components;
4. `handleQuickActionsAppearance({ configPort: configHandle, component, editorAPI, getAnchors })`: it creates the
   element, its `AnchoredOverlayController`, the `quickActionsOpen` binding and the component's own hover trigger.
   `getAnchors` returns the component's anchors (its `get<X>Parts` result). It reads the handle's options with
   `getQuickActionsOptions()`, always complete (see [Adapters.md](Adapters.md#handles)): `getAnchorStyle` on each show
   (positioned absolutely: the style can't set `position`), and `hideDelayMs` on each scheduled hide (the hover
   trigger's `getHideDelayMs`), as registering can come after the handle attaches.

On detach, undo it in reverse. The element is created last, because creating it renders the consumer's UI.

Validating params doesn't need a component, so it stays on the Adapter, registered in `configure*`: `validate` and
`validatePartial` with `registerValidate` and `registerValidatePartial`.

Reference: `Features/ConfigureAccordionItem/WatchAccordionItemHandles/`; for own states and commands,
`Features/ConfigureCodeBlock/WatchCodeBlockHandles/`.

### Variants

- **Not floating** — the same registry with another container. SourcePlaceholder's slotted element is created with
  `createElementRegistry({ container: editorHost })` (`AdapterOptions.editorHost`) and assigned to the component's
  DetachedContext by its Feature: `Features/ConfigureSourcePlaceholder/WatchSourcePlaceholderHandles/`. The Feature
  also keeps the input events of the UI in it from reaching the engine (`isolateSlottedElementEvents`).
- **Several kinds of elements** — one registry per kind. Elements that come in pairs share one registry and get the
  axis in their context: Table's edge handles and grips use `AxisElementContext` (`{ handle, axis }`), and their
  registrations take `getRowAnchorStyle`, `getColAnchorStyle` (the editor sets `position`) and `hideDelayMs`, read
  through the handle's `getEdgeHandleOptions()` / `getGripOptions()` over the Adapter's defaults.
- **Shown for one component at a time** — Table's context menu is per table, though only the table holding the
  selection shows it: the table's action states are bound together (`bindActions`, all disabled while the table
  doesn't hold the selection), its actions' commands act only while the table holds the selection, and the watcher's
  shared subscriptions show the active table's menu and hide the others: `Features/ConfigureTable/WatchTableHandles/`.
- **Passes its state to the styles** — an embed's iframe, and a player's controls in Chrome on touch, keep their events
  to themselves, so a tap on them couldn't open the quick actions. While the quick actions of an image, video, audio or
  embed are open, its anchor name is the editor host's `--rx-active-source` custom property, and only that one gets the
  pointer (`Styles/EngineStyles/Components/Source.css`). In read-only mode all of them do. The consumer's styles read
  `--rx-source-state` (`active` or `inactive`, always `inactive` in read-only mode), set on each one's figure:
  `Features/_Utilities/HandleActiveSource/`.
- **Locked by its UI** — Table's grips follow the hovered TableCell, or the TableCell of the selection on touch, but
  the UI locks one while its menu is open (`lockedGrip`, a writable state the Feature applies): the locked grip stays on the TableCell it was locked on, a grip
  click sets the selection to its rows or columns (`gripSelect`), and the other grip hides. Like the context menu's
  `onContextMenuMove`, `onGripMove` tells the UI when an open grip moves to other rows or columns:
  `Features/ConfigureTable/WatchTableHandles/HandleTableGrips/`.
- **One per TableCell, only during a mode** — Table's touch cell select elements exist while cells are being picked,
  started with the handle's `startTouchCellSelection`. They're only visual and let the pointer through: the Feature
  handles the taps on the table. Their context has `{ handle, isCurrent }`, and `touchCellSelectionActive`
  tells the UI when to hide its other elements. The engine's resizers sit in the shadow root, so styles hide them
  through the `--rx-table-touch-cell-selection: active` custom property, set on the editor's host during the mode:
  `Features/ConfigureTable/WatchTableHandles/HandleTableTouchCellSelection/`.
- **Not shown on hover: the inline menu** — an opt-in popover for inline components (Link today), opened on click, on
  selection-in, after insertion or with a shortcut, as the handle's `openAt` option allows. The shortcut (Ctrl+K in a
  link, `Features/ConfigureLink/HandleLinkShortcut/`) also emits the handle's `onInlineMenuFocusRequest`, where the UI
  moves the focus into the menu. It's split in two:
  `handleInlineMenuAppearance` per handle (element, popover, `inlineMenuOpen` binding, `open`/`close`/`opensAt`) and
  `handleInlineMenuTriggers` per kind (one click listener and one selection subscription for every component of the
  kind, one open menu at a time). The configure phase creates the triggers, the watcher attaches each component's menu
  to them, and the kind's insertion calls `openAfterInsertion(component)`, so content inserted by other means doesn't
  open it: `Features/ConfigureLink/`, `Features/_Utilities/HandleInlineMenuAppearance/`,
  `Features/_Utilities/HandleInlineMenuTriggers/`.

### State on both the handle and the Adapter

Commands that act on the selected component look it up when they run, with `componentLookup.closestBySelection`.
A per-component state the toolbar also needs for the selected component exists twice: on the handle for that
component, and on the Adapter for the component under the selection, derived with `closestBySelection` and set on that
component. Both `set` paths share one Feature helper. Reference: List's `localName`
(`Features/ConfigureList/HandleListSelectionState/`, `Features/ConfigureList/WatchListHandles/`).

### Known behavior

- With one hover trigger per component, a component whose UI holds focus (for example an open options popover) stays
  open while another component is hovered, so two can be open at once.
- Every component has a quick actions element, so hovering one without a registered UI shows an empty element.
- The default anchor of most block components (inside the block's top-right corner) can cover part of the component,
  for example the AccordionItem's collapse chevron. Register a `getAnchorStyle` with the UI for such a component.
