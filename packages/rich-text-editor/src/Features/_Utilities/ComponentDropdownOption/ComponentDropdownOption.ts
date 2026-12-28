import type { IconName } from "#ui";

/*
 * An option of the toolbar's component dropdown
 */
export interface ComponentDropdownOption {
  icon: IconName;
  text: string;
  checked: boolean;
  disabled: boolean;
  onClick: () => void;
}
