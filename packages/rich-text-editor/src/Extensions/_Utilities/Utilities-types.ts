import type { AdapterFactoryValue, RangeXEditor } from "@rangex/editor";
import type { Component } from "solid-js";

import type { UIOptions } from "#context";

export type ExtensionDialogComponents = Component[];

export type ExtensionFloatingComponents = Component[];

export type ExtensionStatusBarComponents = Component[];

export interface ExtensionComponents {
  dialogComponents: ExtensionDialogComponents;
  floatingComponents: ExtensionFloatingComponents;
  statusBarComponents: ExtensionStatusBarComponents;
}

export type RegisterFn = (editor: RangeXEditor) => void;

export interface Extension {
  createAdapter: () => AdapterFactoryValue;
  components: Partial<ExtensionComponents>;
  uiOptions?: UIOptions;
  register?: RegisterFn;
}
