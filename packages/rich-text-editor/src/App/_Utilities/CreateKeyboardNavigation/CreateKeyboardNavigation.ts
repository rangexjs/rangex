import type {
  KeyboardNavigation,
  KeyboardNavigationInternals,
  RecordFocusedControlParams,
} from "./CreateKeyboardNavigation-types";
import { getNavigationControls } from "./GetNavigationControls";
import { getToolbarControls } from "./GetToolbarControls";

const getToolbar = ({ toolbar }: KeyboardNavigationInternals) => {
  if (!toolbar) {
    throw new Error("Toolbar must be set before the keyboard navigation is used.");
  }

  return toolbar;
};

const recordFocusedControl = ({ event, internals }: RecordFocusedControlParams) => {
  const controls = getToolbarControls({ container: getToolbar(internals) });

  const focusedControl = controls.find((control) => control === event.target);

  if (!focusedControl) {
    return;
  }

  internals.lastFocusedControl = focusedControl;
};

/*
 * Finds the toolbar's controls, and remembers which one had the focus last. The controls are queried on every call, so
 * they always match the current layout. The toolbar has to be `set` before the controls are read.
 */
export const createKeyboardNavigation = (): KeyboardNavigation => {
  const internals: KeyboardNavigationInternals = { toolbar: null, lastFocusedControl: null };

  const keyboardNavigation: KeyboardNavigation = {
    get lastFocusedControl() {
      return internals.lastFocusedControl;
    },

    set({ toolbar }) {
      if (internals.toolbar) {
        throw new Error("Toolbar is already set.");
      }

      internals.toolbar = toolbar;

      toolbar.addEventListener("focusin", (event) => recordFocusedControl({ event, internals }));
    },

    getControls({ scope }) {
      const container = scope ?? getToolbar(internals);
      const controls = getToolbarControls({ container });

      return controls;
    },

    getNavigationControls() {
      const toolbar = getToolbar(internals);
      const controls = getNavigationControls({ toolbar });

      return controls;
    },
  };

  return keyboardNavigation;
};
