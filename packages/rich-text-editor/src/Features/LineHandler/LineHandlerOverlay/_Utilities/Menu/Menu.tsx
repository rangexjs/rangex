import type { JSX } from "@solidjs/web";
import { createUniqueId, For, Show } from "solid-js";

import { Icon, type IconName } from "#ui";
import { assertNever } from "#utilities";

export interface MenuButtonItem {
  type: "button";
  label: string;
  icon: IconName;
  onClick: () => void;
}

export interface MenuSubmenuItem {
  type: "submenu";
  label: string;
  icon: IconName;
  items: MenuItem[];
}

export interface MenuSeparatorItem {
  type: "separator";
}

export type MenuItem = MenuButtonItem | MenuSubmenuItem | MenuSeparatorItem;

interface ActionTriggerProps extends Omit<MenuButtonItem, "type"> {
  mainPopoverId: string;
}

const ActionTrigger = (props: ActionTriggerProps) => (
  <button
    type="button"
    commandfor={props.mainPopoverId}
    command="hide-popover"
    class="btn-neutral-ghost flex w-full items-center gap-2 rounded-sm p-1 text-start text-sm font-medium whitespace-nowrap"
    onClick={props.onClick}
  >
    <Icon name={props.icon} class="size-3 shrink-0" />
    {props.label}
  </button>
);

interface SubmenuTriggerProps extends Omit<MenuSubmenuItem, "type"> {
  mainPopoverId: string;
}

const SubmenuTrigger = (props: SubmenuTriggerProps) => {
  const popoverId = createUniqueId();

  return (
    <div class="relative">
      <button
        type="button"
        commandfor={popoverId}
        command="toggle-popover"
        class="btn-neutral-ghost flex w-full items-center gap-2 rounded-sm p-1 pr-7 text-start text-sm font-medium whitespace-nowrap"
      >
        <Icon name={props.icon} class="size-3 shrink-0" />
        {props.label}
      </button>
      <Icon
        name="CaretRight"
        class="pointer-events-none absolute top-1/2 right-1 size-2 -translate-y-1/2 text-neutral-400 dark:text-neutral-600"
      />
      <Submenu mainPopoverId={props.mainPopoverId} popoverId={popoverId} items={props.items} />
    </div>
  );
};

interface SubmenuProps {
  mainPopoverId: string;
  popoverId: string;
  items: MenuItem[];
}

export interface MenuProps extends SubmenuProps {
  title: string | null;
}

interface MenuBaseProps extends SubmenuProps {
  title?: string | null;
  class: JSX.ClassValue;
}

const MenuBase = (props: MenuBaseProps) => (
  <div
    id={props.popoverId}
    popover="auto"
    class={[
      "min-w-34 flex-col gap-0.5 rounded-lg border border-neutral-200 bg-white p-1 shadow-xs [position-try:flip-inline] dark:border-neutral-700 dark:bg-neutral-900 [&:popover-open]:flex",
      props.class,
    ]}
  >
    <Show when={props.title}>
      <span class="px-1 py-0.5 text-xs font-medium whitespace-nowrap text-neutral-500 dark:text-neutral-400">
        {props.title}
      </span>
    </Show>

    <For each={props.items}>
      {(item) => {
        if (item.type === "button") {
          return <ActionTrigger mainPopoverId={props.mainPopoverId} {...item} />;
        }

        if (item.type === "submenu") {
          return <SubmenuTrigger mainPopoverId={props.mainPopoverId} {...item} />;
        }

        if (item.type === "separator") {
          return <hr class="my-0.5 border-neutral-200 dark:border-neutral-800" />;
        }

        return assertNever(item);
      }}
    </For>
  </div>
);

const Submenu = (props: SubmenuProps) => (
  <MenuBase {...props} class="[position-area:right_span-all]" />
);

export const Menu = (props: MenuProps) => (
  <MenuBase {...props} class="[position-area:left_span-all]" />
);
