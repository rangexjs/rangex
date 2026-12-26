# Helpers

Helpers for building a UI on the editor. `src/Helpers/` (alias `#helpers`), exported from
`@rangex/editor/helpers`.

| Folder | What it holds |
|---|---|
| `CreateMobileBar/` | `createMobileBar`: creates an empty bar, shown on touch devices above the virtual keyboard or at the bottom of the screen while the content is edited, and keeps the caret above it |
| `DetectURLMediaType/` | `detectURLMediaType`: tells if a URL is an image, a video or an audio by its file extension, from the given ones |
| `FilterCaretMenuItems/` | `filterCaretMenuItems`: filters and ranks a caret menu's items against its query |
| `ProbeMediaType/` | `probeMediaType`: finds out if a link is an image, a video or an audio by loading it |

`platform` (operating system, browser, device type and main pointer) is exported from there too, from `_Utilities/Platform/`.

## Rules

- **The editor doesn't use them.** A helper the editor needs too goes to `_Utilities/` (alias `#utilities`) or to the
  module it belongs to.
- **No UI.** They give a UI its data, or an empty element to render into (`createMobileBar`): no content, no framework,
  no labels or other copy.
