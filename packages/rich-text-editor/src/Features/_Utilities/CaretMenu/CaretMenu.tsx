import type { CaretMenuPublicPort } from "@rangex/editor";
import { FloatingPortal, type ReactiveCaretMenuPort } from "@rangex/solid";
import type { JSX } from "@solidjs/web";
import { type Accessor, createEffect, For, onCleanup } from "solid-js";

interface CaretItemParams {
  index: Accessor<number>;
  isActive: Accessor<boolean>;
}

export type CaretItemFn = (params: CaretItemParams) => JSX.Element;

export interface CaretMenuProps {
  caretMenu: CaretMenuPublicPort;
  $caretMenu: ReactiveCaretMenuPort;
  items: Accessor<CaretItemFn[]>;
  onSelect: (index: number) => void;
  class?: JSX.ClassValue;
}

export const CaretMenu = (props: CaretMenuProps) => {
  let listEl: HTMLUListElement | undefined;

  createEffect(
    () => props.items(),
    (items) => {
      props.caretMenu.itemCount.set(items.length);
      props.caretMenu.element.scrollTo({ top: 0 });
    },
  );

  createEffect(
    () => props.$caretMenu.activeIndex(),
    (activeIndex) => {
      if (!listEl) {
        throw new Error("List can't be undefined.");
      }

      const activeListItem = [...listEl.children].at(activeIndex);

      activeListItem?.scrollIntoView({ block: "nearest" });
    },
  );

  const commitCleanup = props.caretMenu.onCommit(() => {
    props.onSelect(props.caretMenu.activeIndex.get());
  });

  onCleanup(() => {
    commitCleanup();
  });

  return (
    <FloatingPortal
      mount={props.caretMenu.element}
      class={[
        "caret-menu z-40 max-h-[clamp(80px,100%-8px,360px)] scrollbar-thin overflow-y-auto rounded-lg border border-neutral-300 bg-white shadow-md [position-try:flip-block] dark:border-neutral-700 dark:bg-neutral-900",
        props.class,
        { hidden: !props.items().length },
      ]}
    >
      <ul
        ref={listEl}
        class="flex flex-col gap-0.5 p-1"
        onMouseDown={(event) => event.preventDefault()}
      >
        <For each={props.items()}>
          {(item, index) => {
            const isActive = () => props.$caretMenu.activeIndex() === index();
            return (
              <li
                class="scroll-my-1"
                onPointerMove={() => props.caretMenu.activeIndex.set(index())}
              >
                {item({ index, isActive })}
              </li>
            );
          }}
        </For>
      </ul>
    </FloatingPortal>
  );
};
