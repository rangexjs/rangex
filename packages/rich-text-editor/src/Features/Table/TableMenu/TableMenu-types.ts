import type { RangeXEditor } from "@rangex/editor";
import type { TablePublicHandle } from "@rangex/editor/table";
import type { ReactiveTableHandle } from "@rangex/solid";
import type { JSX } from "@solidjs/web";

import type { IconName } from "#ui";

import type { TableSegmentedControlOption } from "../TableSegmentedControl";

export interface TableMenuButtonItem {
  type: "button";
  label: string;
  icon: IconName;
  info?: () => JSX.Element;
  closesMenu: boolean;
  disabled: () => boolean;
  checked: () => boolean | undefined;
  onClick: () => void;
}

export interface TableMenuSegmentedItem {
  type: "segmented";
  label: string;
  options: TableSegmentedControlOption[];
}

export type TableMenuItem = TableMenuButtonItem | TableMenuSegmentedItem;

export type TableMenuGroup = TableMenuItem[];

export interface CreateTableMenuParams {
  handle: TablePublicHandle;
  $handle: ReactiveTableHandle;
}

export interface RunTableActionParams {
  editor: RangeXEditor;
  event: MouseEvent;
  action: () => void;
}

export interface TableMenuProps {
  editor: RangeXEditor;
  mainPopoverId: string;
  groups: TableMenuGroup[];
}
