import type { FindReplaceSearchResult } from "@rangex/editor/find-replace";
import {
  type Accessor,
  createEffect,
  createMemo,
  createSignal,
  createUniqueId,
  For,
  untrack,
} from "solid-js";

import { Icon, Spinning } from "#ui";
import { createDebouncer } from "#utilities";

interface FindReplaceResultsProps {
  results: Accessor<FindReplaceSearchResult[]>;
  currentIndex: Accessor<number>;
  onNavigate: (index: number) => void;
}

const maxRenderedResults = 500;
const maxContextBefore = 12;
const maxContextAfter = 120;

const getSnippet = (segmentText: string, matchStart: number, matchEnd: number) => {
  const beforeHighlight = segmentText.slice(0, matchStart);
  const highlighted = segmentText.slice(matchStart, matchEnd);
  const afterHighlight = segmentText.slice(matchEnd, matchEnd + maxContextAfter);

  const isBeforeCut = beforeHighlight.length > maxContextBefore;
  const cutBefore = beforeHighlight.slice(-maxContextBefore);

  const cutStartsMidWord =
    isBeforeCut && /\S/.test(beforeHighlight.at(-maxContextBefore - 1) ?? "");
  const firstSpaceIndex = cutBefore.search(/\s/);
  const canCutAtWordBoundary = cutStartsMidWord && firstSpaceIndex !== -1;

  const before = canCutAtWordBoundary ? cutBefore.slice(firstSpaceIndex + 1) : cutBefore;

  return {
    before,
    highlighted,
    after: afterHighlight,
    leadingEllipsis: isBeforeCut,
  };
};

export const FindReplaceResults = (props: FindReplaceResultsProps) => {
  let listRef: HTMLDivElement | undefined;
  let detailsRef: HTMLDetailsElement | undefined;

  const listId = createUniqueId();

  const resultsDebouncer = createDebouncer({ delayInMs: 300 });

  /** Results can update on every keystroke; delays re-rendering the list so bursts collapse into one render. */
  const [debouncedResults, setDebouncedResults] = createSignal<FindReplaceSearchResult[]>([]);

  createEffect(
    () => props.results(),
    (nextResults) => {
      resultsDebouncer.schedule(() => setDebouncedResults(nextResults));
    },
  );

  const renderedResults = createMemo(() => debouncedResults().slice(0, maxRenderedResults));

  const hiddenResultsCount = createMemo(() => debouncedResults().length - renderedResults().length);

  const getOptionId = (index: number) => `${listId}-${index}`;

  const activeDescendant = createMemo(() => {
    const currentIndex = props.currentIndex();

    if (currentIndex >= renderedResults().length) {
      return undefined;
    }

    const optionId = getOptionId(currentIndex);

    return optionId;
  });

  const scrollIntoListItem = (currentIndex: number, block: ScrollLogicalPosition) => {
    if (!listRef) {
      return;
    }

    const listItem = listRef.children[currentIndex];

    if (!listItem) {
      return;
    }

    listItem.scrollIntoView({ block, behavior: "instant" });
  };

  createEffect(
    () => debouncedResults(),
    () =>
      scrollIntoListItem(
        untrack(() => props.currentIndex()),
        "center",
      ),
  );

  createEffect(
    () => props.currentIndex(),
    (currentIndex) => scrollIntoListItem(currentIndex, "nearest"),
  );

  const onToggle = (event: ToggleEvent) => {
    if (event.newState !== "open") {
      return;
    }

    detailsRef?.addEventListener(
      "transitionend",
      () => scrollIntoListItem(props.currentIndex(), "center"),
      { once: true },
    );
  };

  const getKeyboardTargetIndex = (key: string) => {
    const currentIndex = props.currentIndex();
    const lastIndex = debouncedResults().length - 1;

    switch (key) {
      case "ArrowDown":
        return Math.min(currentIndex + 1, lastIndex);
      case "ArrowUp":
        return Math.max(currentIndex - 1, 0);
      case "Home":
        return 0;
      case "End":
        return lastIndex;
      default:
        return null;
    }
  };

  const onListKeyDown = (event: KeyboardEvent) => {
    if (!debouncedResults().length) {
      return;
    }

    const targetIndex = getKeyboardTargetIndex(event.key);

    if (targetIndex === null) {
      return;
    }

    event.preventDefault();
    props.onNavigate(targetIndex);
  };

  return (
    <details ref={detailsRef} class="group mb-3" onToggle={onToggle}>
      <summary class="flex cursor-pointer items-center gap-1 text-xs font-medium text-neutral-600 transition-colors select-none hover:text-neutral-800 active:text-neutral-900 dark:text-neutral-300 dark:hover:text-neutral-100 dark:active:text-white">
        <Icon name="CaretRight" class="size-2 transition-transform group-open:rotate-90" />
        Results ({debouncedResults().length})
        <Spinning
          class={["size-3", { hidden: !resultsDebouncer.isScheduled() }]}
          blueprintColor="var(--color-neutral-300)"
          loadingColor="var(--color-primary-500)"
          strokeWidth={3}
        />
      </summary>
      <p
        class="mt-1 px-2 py-1 text-xs text-neutral-500 dark:text-neutral-400"
        hidden={!!debouncedResults().length}
      >
        No results
      </p>
      <div
        ref={listRef}
        id={listId}
        role="listbox"
        tabindex="0"
        aria-label="Results"
        aria-activedescendant={activeDescendant()}
        class="mt-1 max-h-52 scrollbar-thin overflow-y-auto overscroll-contain rounded border border-neutral-200 outline-primary-500 focus-visible:outline-2 dark:border-neutral-700"
        hidden={!debouncedResults().length}
        onKeyDown={onListKeyDown}
      >
        <For each={renderedResults()}>
          {(result, index) => {
            const snippet = getSnippet(result.segmentText, result.matchStart, result.matchEnd);
            const isCurrent = () => props.currentIndex() === index();

            return (
              <div
                id={getOptionId(index())}
                role="option"
                tabindex="-1"
                aria-selected={`${isCurrent()}`}
                class={[
                  "cursor-pointer truncate border-l-2 px-2 py-1 text-xs",
                  {
                    "border-transparent text-neutral-600 hover:bg-neutral-50 active:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:active:bg-neutral-700":
                      !isCurrent(),
                    "border-primary-500 bg-primary-500/10 text-neutral-800 dark:border-primary-600 dark:bg-primary-700/20 dark:text-neutral-100":
                      isCurrent(),
                  },
                ]}
                onClick={() => props.onNavigate(index())}
              >
                <span
                  class="text-neutral-400 dark:text-neutral-500"
                  hidden={!snippet.leadingEllipsis}
                >
                  …
                </span>
                {snippet.before}
                <mark
                  class={[
                    "rounded-xs text-inherit",
                    {
                      "bg-yellow-400/50": !isCurrent(),
                      "bg-orange-600/50": isCurrent(),
                    },
                  ]}
                >
                  {snippet.highlighted}
                </mark>
                {snippet.after}
              </div>
            );
          }}
        </For>
      </div>
      <p
        class="mt-1 text-xs text-neutral-500 dark:text-neutral-400"
        hidden={hiddenResultsCount() <= 0}
      >
        Showing the first {maxRenderedResults} of {debouncedResults().length} results
      </p>
    </details>
  );
};
