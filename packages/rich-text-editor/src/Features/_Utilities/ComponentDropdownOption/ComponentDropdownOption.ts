import type { Component } from "solid-js";

import type { IconName } from "#ui";

/*
 * An option of the toolbar's component dropdown. Its `modal` is rendered next to the dropdown's list, so it stays visible
 * when the list closes.
 */
export interface ComponentDropdownOption {
  icon: IconName;
  text: string;
  checked: boolean;
  disabled: boolean;
  modal?: Component;
  onClick: () => void;
}
