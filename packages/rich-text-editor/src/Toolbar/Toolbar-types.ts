import type { RangeXEditor } from "@rangex/editor";
import type { Component } from "solid-js";

export interface ToolbarItem {
  component: Component;
  isAvailable: (editor: RangeXEditor) => boolean;
}

export type ToolbarGroup = ToolbarItem[];

export type ToolbarRow = ToolbarGroup[];

export type ToolbarLayout = ToolbarRow[];

export interface Toolbar {
  wide: ToolbarLayout;
}
