import { createEmitter } from "#utilities";

import type { HandleCaretMenuNavigationParams } from "./HandleCaretMenuNavigation-types";

const arrowKeyDeltas: Record<string, number> = { ArrowUp: -1, ArrowDown: 1 };
const commitKeys = new Set(["Enter", "Tab"]);

/*
 * Drives an open caret menu from the keyboard while the caret stays in the editor: ArrowUp/ArrowDown move the active
 * item, Enter/Tab commit it. A held arrow key stops at the list's edge; a new press there wraps to the other edge. Keys
 * reach it before the engine and are kept from it while the menu is open with items. Binds the port's activeIndex and
 * itemCount to the values it holds and applies their sets; the active index resets when the query or the item count
 * changes. Returns a cleanup function.
 */
export const handleCaretMenuNavigation = ({ port, editorAPI }: HandleCaretMenuNavigationParams) => {
  const { host } = editorAPI;

  let activeIndex = 0;
  let itemCount = 0;

  const activeIndexChangeEmitter = createEmitter<() => void>();
  const itemCountChangeEmitter = createEmitter<() => void>();

  const changeActiveIndex = (nextActiveIndex: number) => {
    activeIndex = nextActiveIndex;

    activeIndexChangeEmitter.emit();
  };

  const changeItemCount = (nextItemCount: number) => {
    itemCount = nextItemCount;

    itemCountChangeEmitter.emit();
  };

  const activeIndexCleanup = port.bindActiveIndex({
    compute: () => activeIndex,
    sources: [activeIndexChangeEmitter],
  });

  const itemCountCleanup = port.bindItemCount({
    compute: () => itemCount,
    sources: [itemCountChangeEmitter],
  });

  const unsubscribeQuery = port.query.subscribe((query) => {
    changeActiveIndex(0);

    if (query === null) {
      changeItemCount(0);
    }
  });

  const unsubscribeSetItemCount = port.onSetItemCount((nextItemCount) => {
    changeItemCount(nextItemCount);
    changeActiveIndex(0);
  });

  const unsubscribeSetActiveIndex = port.onSetActiveIndex((nextActiveIndex) => {
    changeActiveIndex(nextActiveIndex);
  });

  const onKeyDown = (event: KeyboardEvent) => {
    if (port.query.get() === null || event.isComposing) {
      return;
    }

    const delta = arrowKeyDeltas[event.key];
    const isCommitKey = commitKeys.has(event.key);

    if (delta === undefined && !isCommitKey) {
      return;
    }

    if (!itemCount) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();

    if (isCommitKey) {
      port.notifyCommit();
      return;
    }

    const nextIndex = activeIndex + delta;
    const isPastEdge = nextIndex < 0 || nextIndex >= itemCount;

    if (isPastEdge && event.repeat) {
      return;
    }

    const wrappedIndex = (nextIndex + itemCount) % itemCount;

    changeActiveIndex(wrappedIndex);
  };

  host.addEventListener("keydown", onKeyDown, { capture: true });

  return () => {
    host.removeEventListener("keydown", onKeyDown, { capture: true });
    unsubscribeSetActiveIndex();
    unsubscribeSetItemCount();
    unsubscribeQuery();
    itemCountCleanup();
    activeIndexCleanup();
  };
};
