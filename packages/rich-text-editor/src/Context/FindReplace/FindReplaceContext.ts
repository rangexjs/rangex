import { type Accessor, createContext } from "solid-js";

/*
 * Connects the find and replace dialog to its toolbar button. The button is undefined if the toolbar doesn't have it.
 */
export interface FindReplaceState {
  dialogId: string;
  isOpen: Accessor<boolean>;
  setIsOpen(isOpen: boolean): void;
  toolbarButton(): HTMLElement | undefined;
  setToolbarButton(toolbarButton: HTMLElement): void;
}

export const FindReplaceContext = createContext<FindReplaceState>();
