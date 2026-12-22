# Helpers

Helpers for building a UI on the editor. `src/Helpers/` (alias `#helpers`), exported from
`@rangex/editor/helpers`.

| Folder | What it holds |
|---|---|
| `FilterCaretMenuItems/` | `filterCaretMenuItems`: filters and ranks a caret menu's items against its query |

## Rules

- **The editor doesn't use them.** A helper the editor needs too goes to `_Utilities/` (alias `#utilities`) or to the
  module it belongs to.
- **No UI.** They shape data for a UI: no elements, no framework, no labels or other copy.
