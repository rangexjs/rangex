# DraftValidation

The helpers every snapshot validator shares, for checking a stored node in a Draft: `src/DraftValidation/` (alias
`#draft-validation`). The components' validators (`src/Components/X/ValidateXDraft/`) and `ValidateRoot` use them; how
they validate is in [SnapshotValidation](SnapshotValidation.md#component-validators).

| Folder | What it holds |
|---|---|
| `ComponentValidator/` | `ComponentValidator` (`{ name, validate }`) and the types of a validation's params and result |
| `FormatDraftFailure/` | `formatNodePath`, `formatValue`, `describeJSONMismatch`, `describeElementAttrsMismatch`: a failure's reason |
| `ResolveDraftDOMAttrs/` | `resolveDraftDOMAttrs`: an element's attributes, resolved by its shape and validators |
| `ResolveDraftStorage/` | `resolveDraftStorage` and the `ValidateStorageFn` types: the consumer's storage check |
| `ValidateHTMLLayoutState/`, `ValidateNestedEditableState/` | The state of the nodes below a component |
| `ValidateInlineComponentState/`, `ValidateBlockComponentState/` | A component's own state |
| `ValidateBlockComponentLine/` | A BlockComponent's line and its two text holders |

## Rules

- **Shared by components.** Components import it, so it imports only `@rangex/core`, `#dom-attrs` and `#utilities`:
  never a component, `#root` or `Snapshot/`.
- **DOM-free at import time**, like the rest of the package (see
  [SnapshotValidation](SnapshotValidation.md#running-without-a-dom)).
