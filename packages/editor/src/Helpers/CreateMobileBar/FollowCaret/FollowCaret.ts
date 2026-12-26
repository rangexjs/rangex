import type {
  CheckCaretParams,
  FollowCaretInternals,
  FollowCaretParams,
  FollowCaretResult,
  ScrollContentUpParams,
} from "./FollowCaret-types";

// The space between the caret and the edge it's scrolled to
const caretGap = 8;

// How long the browser may still scroll by itself after the keyboard opens, in milliseconds
const settleDuration = 1000;

// How long the caret has to stay in place to tell that the browser isn't scrolling, in milliseconds
const requiredStableTime = 50;

const getParentElement = (element: Element) => {
  if (element.parentElement) {
    return element.parentElement;
  }

  const root = element.getRootNode();

  return root instanceof ShadowRoot ? root.host : null;
};

/*
 * Returns the shadow roots the content is in, from the inside out, then the document.
 */
const getContainingRoots = (content: HTMLElement) => {
  const roots: Node[] = [];

  let root = content.getRootNode();

  while (root instanceof ShadowRoot) {
    roots.push(root);
    root = root.host.getRootNode();
  }

  roots.push(root);

  return roots;
};

/*
 * Scrolls the content up by the given distance: its scroll containers from the inside out, then the page.
 */
const scrollContentUp = ({ content, caretRect, distance }: ScrollContentUpParams) => {
  let remaining = distance;
  let caretTop = caretRect.top;

  for (
    let element = getParentElement(content);
    element && element !== document.documentElement && remaining > 0;
    element = getParentElement(element)
  ) {
    const { overflowY } = getComputedStyle(element);

    if (overflowY !== "auto" && overflowY !== "scroll") {
      continue;
    }

    const { top } = element.getBoundingClientRect();
    const { scrollTop } = element;

    const maxDistance = Math.max(0, caretTop - top - caretGap);

    element.scrollBy({ top: Math.min(remaining, maxDistance), behavior: "instant" });

    const scrolled = element.scrollTop - scrollTop;

    remaining -= scrolled;
    caretTop -= scrolled;
  }

  if (remaining >= 1) {
    window.scrollBy({ top: remaining, behavior: "instant" });
  }
};

const scheduleCheck = (params: CheckCaretParams) => {
  const { internals } = params;

  internals.frameId ??= requestAnimationFrame(() => checkCaret(params));
};

/*
 * Scrolls the caret above the bar if it's behind it. While the keyboard is opening, it waits until the browser stops
 * scrolling.
 */
const checkCaret = (params: CheckCaretParams) => {
  const { editor, content, bar, internals } = params;

  internals.frameId = null;

  if (!internals.isFollowing || !bar.matches(":popover-open")) {
    return;
  }

  const now = performance.now();
  const isSettling = now < internals.settleEnd;

  if (isSettling) {
    scheduleCheck(params);
  }

  const caretRect = editor.selection.getCaretRect();

  if (!caretRect) {
    return;
  }

  const overlap = caretRect.bottom + caretGap - bar.getBoundingClientRect().top;

  if (Math.abs(overlap - internals.overlap) >= 1) {
    internals.stableSince = now;
  }

  internals.overlap = overlap;

  const isStable = now - internals.stableSince >= requiredStableTime;

  if (overlap < 1 || (isSettling && !isStable)) {
    return;
  }

  scrollContentUp({ content, caretRect, distance: overlap });
};

/**
 * Keeps the caret above the bar while the bar is open. Pauses when the content gets the focus or the user touches the
 * screen or scrolls with a mouse, until the selection changes. Call `start` when the keyboard opens, and `sync` when the
 * bar moves.
 */
export const followCaret = ({ editor, content, bar }: FollowCaretParams): FollowCaretResult => {
  const internals: FollowCaretInternals = {
    isFollowing: false,
    frameId: null,
    settleEnd: 0,
    overlap: 0,
    stableSince: 0,
  };

  const checkParams: CheckCaretParams = { editor, content, bar, internals };

  const abortController = new AbortController();
  const { signal } = abortController;

  const sync = () => scheduleCheck(checkParams);

  const start = () => {
    internals.isFollowing = true;
    internals.stableSince = performance.now();
    internals.settleEnd = internals.stableSince + settleDuration;

    // Scroll events don't leave the shadow root they're in
    for (const root of getContainingRoots(content)) {
      root.addEventListener("scroll", sync, { capture: true, passive: true, signal });
    }

    scheduleCheck(checkParams);
  };

  const pause = () => {
    internals.isFollowing = false;
  };

  const unsubscribeFocusIn = editor.selection.onFocusIn(() => pause());

  const unsubscribeSelectionChange = editor.selection.onChange(() => {
    internals.isFollowing = true;

    scheduleCheck(checkParams);
  });

  const unsubscribeContentChange = editor.content.onChange(() => {
    scheduleCheck(checkParams);
  });

  window.addEventListener("touchstart", pause, { capture: true, passive: true, signal });
  window.addEventListener("wheel", pause, { capture: true, passive: true, signal });

  const cleanup = () => {
    unsubscribeFocusIn();
    unsubscribeSelectionChange();
    unsubscribeContentChange();
    abortController.abort();

    if (internals.frameId !== null) {
      cancelAnimationFrame(internals.frameId);
    }
  };

  return { start, sync, cleanup };
};
