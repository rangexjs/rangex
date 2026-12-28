import type { RangeXEditor } from "@rangex/editor";
import type { Accessor, Component } from "solid-js";

import type { ComponentDropdownOption } from "#features";
import type { IconName } from "#ui";

export interface ToolbarButtonItem {
  type: "button";
  component: Component;
  isAvailable: (editor: RangeXEditor) => boolean;
}

export interface ComponentDropdownEntry {
  createOption: () => Accessor<ComponentDropdownOption>;
  isAvailable: (editor: RangeXEditor) => boolean;
}

export interface ComponentDropdownParams {
  entries: ComponentDropdownEntry[];
}

export interface ComponentDropdown extends ComponentDropdownParams {
  type: "component-dropdown";
}

export type ToolbarItem = ToolbarButtonItem | ComponentDropdown;

export type ToolbarGroup = ToolbarItem[];

export type WideToolbarRow = ToolbarGroup[];

export interface SubToolbarParams {
  label: string;
  icon: IconName;
  groups: ToolbarGroup[];
}

export interface SubToolbar extends SubToolbarParams {
  type: "sub-toolbar";
}

export type NarrowToolbarItem = ToolbarItem | SubToolbar;

export type NarrowToolbarGroup = NarrowToolbarItem[];

export type NarrowToolbarRow = NarrowToolbarGroup[];

export interface Toolbar {
  wide: WideToolbarRow[];
  narrow: NarrowToolbarRow;
}
