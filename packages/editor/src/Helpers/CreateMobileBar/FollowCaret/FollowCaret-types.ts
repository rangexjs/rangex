import type { RangeXEditor } from "#rangex-editor";

export interface FollowCaretParams {
  editor: RangeXEditor;
  content: HTMLElement;
  bar: HTMLElement;
}

export interface FollowCaretResult {
  start: () => void;
  sync: () => void;
  cleanup: () => void;
}

export interface FollowCaretInternals {
  isFollowing: boolean;
  frameId: number | null;
  settleEnd: number;
  overlap: number;
  stableSince: number;
}

export interface CheckCaretParams extends FollowCaretParams {
  internals: FollowCaretInternals;
}

export interface ScrollContentUpParams {
  content: HTMLElement;
  caretRect: DOMRect;
  distance: number;
}
