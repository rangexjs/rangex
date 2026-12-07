import type { CaretMenuPublicPort, RangeXEditor } from "@rangex/editor";
import { FloatingPortal, type ReactiveCaretMenuPort } from "@rangex/solid";
import type { JSX } from "@solidjs/web";
import { type Accessor, createEffect, createMemo, For, onCleanup } from "solid-js";

interface CaretItemParams {
  index: Accessor<number>;
  isActive: Accessor<boolean>;
}

export type CaretItemFn = (params: CaretItemParams) => JSX.Element;

export interface CaretMenuItem {
  label: string;
  render: CaretItemFn;
}

export interface CaretMenuProps {
  editor: RangeXEditor;
  caretMenu: CaretMenuPublicPort;
  $caretMenu: ReactiveCaretMenuPort;
  items: Accessor<CaretMenuItem[]>;
  onSelect: (index: number) => void;
  class?: JSX.ClassValue;
}

export const CaretMenu = (props: CaretMenuProps) => {
  let listEl: HTMLUListElement | undefined;

  const activeLabel = createMemo(() => {
    if (props.$caretMenu.query() === null) {
      return "";
    }

    const activeItem = props.items().at(props.$caretMenu.activeIndex());

    return activeItem?.label ?? "";
  });

  createEffect(
    () => activeLabel(),
    (label) => {
      props.editor.liveRegion.text = label;
    },
  );

  createEffect(
    () => props.items(),
    (items) => {
      props.caretMenu.changeItemCount(items.length);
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
    props.onSelect(props.caretMenu.activeIndex);
  });

  onCleanup(() => {
    commitCleanup();
  });

  return (
    <FloatingPortal
      mount={props.caretMenu.element}
      class={[
        "z-20 max-h-[min(100%,360px)] scrollbar-thin overflow-y-auto rounded-lg border border-neutral-300 bg-white shadow-md dark:border-neutral-700 dark:bg-neutral-900",
        props.class,
        { hidden: !props.items().length },
      ]}
    >
      <ul ref={listEl} class="flex flex-col gap-0.5 p-1">
        <For each={props.items()}>
          {(item, index) => {
            const isActive = () => props.$caretMenu.activeIndex() === index();
            return (
              <li
                class="scroll-my-0.5"
                onPointerDown={(event) => event.preventDefault()}
                onPointerMove={() => props.caretMenu.changeActiveIndex(index())}
              >
                {item.render({ index, isActive })}
              </li>
            );
          }}
        </For>
      </ul>
    </FloatingPortal>
  );
};
