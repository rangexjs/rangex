import type { HandleCaretMenuNavigationParams } from "./HandleCaretMenuNavigation-types";

const arrowKeyDeltas: Record<string, number> = { ArrowUp: -1, ArrowDown: 1 };
const commitKeys = new Set(["Enter", "Tab"]);

/*
 * Drives an open caret menu from the keyboard while the caret stays in the editor: ArrowUp/ArrowDown move the active
 * item, Enter/Tab commit it. A held arrow key stops at the list's edge; a new press there wraps to the other edge. Keys
 * reach it before the engine and are kept from it while the menu is open with items. The active index resets when the
 * query or the item count changes.
 */
export const handleCaretMenuNavigation = ({ port, editorAPI }: HandleCaretMenuNavigationParams) => {
  const { host } = editorAPI;

  let itemCount = 0;

  const unsubscribeQueryUpdate = port.onQueryUpdate((query) => {
    port.updateCaretMenu({ activeIndex: 0 });

    if (query === null) {
      itemCount = 0;
    }
  });

  const unsubscribeChangeItemCount = port.onChangeItemCount((nextItemCount) => {
    itemCount = nextItemCount;

    port.updateCaretMenu({ activeIndex: 0 });
  });

  const unsubscribeChangeActiveIndex = port.onChangeActiveIndex((activeIndex) => {
    port.updateCaretMenu({ activeIndex });
  });

  const onKeyDown = (event: KeyboardEvent) => {
    if (port.query === null || event.isComposing) {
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

    const nextIndex = port.activeIndex + delta;
    const isPastEdge = nextIndex < 0 || nextIndex >= itemCount;

    if (isPastEdge && event.repeat) {
      return;
    }

    const activeIndex = (nextIndex + itemCount) % itemCount;

    port.updateCaretMenu({ activeIndex });
  };

  host.addEventListener("keydown", onKeyDown, { capture: true });

  return () => {
    unsubscribeQueryUpdate();
    unsubscribeChangeItemCount();
    unsubscribeChangeActiveIndex();
    host.removeEventListener("keydown", onKeyDown, { capture: true });
  };
};
