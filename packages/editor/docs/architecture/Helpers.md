# Helpers

Helpers for building a UI on the editor. `src/Helpers/` (alias `#helpers`), exported from
`@rangex/editor/helpers`.

| Folder | What it holds |
|---|---|
| `FilterCaretMenuItems/` | `filterCaretMenuItems`: filters and ranks a caret menu's items against its query |
| `ProbeMediaType/` | `probeMediaType`: finds out if a link is an image, a video or an audio by loading it |

## Rules

- **The editor doesn't use them.** A helper the editor needs too goes to `_Utilities/` (alias `#utilities`) or to the
  module it belongs to.
- **No UI.** They give a UI its data: nothing rendered, no framework, no labels or other copy.
