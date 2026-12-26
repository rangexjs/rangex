import type { RangeXEditor } from "@rangex/editor";
import type { Accessor, Component } from "solid-js";

import type { ToolbarDropdownList } from "#features";

export interface ToolbarButtonItem {
  type: "button";
  component: Component;
  isAvailable: (editor: RangeXEditor) => boolean;
}

export interface ComponentDropdownEntry {
  createOption: () => Accessor<ToolbarDropdownList[number]>;
  isAvailable: (editor: RangeXEditor) => boolean;
}

export interface ComponentDropdownParams {
  items: ComponentDropdownEntry[];
}

export interface ComponentDropdown extends ComponentDropdownParams {
  type: "component-dropdown";
}

export type ToolbarItem = ToolbarButtonItem | ComponentDropdown;

export type ToolbarGroup = ToolbarItem[];

export type ToolbarRow = ToolbarGroup[];

export type ToolbarLayout = ToolbarRow[];

export interface Toolbar {
  wide: ToolbarLayout;
  narrow: ToolbarRow;
}
