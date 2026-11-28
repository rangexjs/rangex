import type { HighlightCodeFn } from "@rangex/editor/code-block";
import type { createHTMLView, SnapshotLimits, StoredSnapshot } from "@rangex/editor/snapshot";

export interface CreateRichTextHTMLViewParams {
  storedSnapshot: StoredSnapshot;
  limits: SnapshotLimits;
  highlightCode?: HighlightCodeFn;
}

export interface CreateRichTextHTMLViewResult extends ReturnType<typeof createHTMLView> {}
