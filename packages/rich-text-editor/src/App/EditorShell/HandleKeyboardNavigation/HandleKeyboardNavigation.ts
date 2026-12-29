import type {
  FocusToolbarParams,
  HandleArrowParams,
  HandleEscapeParams,
  HandleKeyboardNavigationParams,
  HandleTabParams,
  IsMovingCursorParams,
} from "./HandleKeyboardNavigation-types";
import { leaveEditor } from "./LeaveEditor";

const focusControl = (control: HTMLElement) => {
  control.focus({ focusVisible: true });

  if (control instanceof HTMLInputElement) {
    control.select();
  }
};

/*
 * The container can only be focused from here, so clicks never move the focus to it.
 */
const focusEditorShell = (editorShell: HTMLElement) => {
  editorShell.tabIndex = -1;
  editorShell.role = "group";
  editorShell.ariaLabel = "Rich text editor";

  const onBlur = () => {
    editorShell.removeAttribute("tabindex");
    editorShell.role = "presentation";
    editorShell.ariaLabel = null;
  };

  editorShell.addEventListener("blur", onBlur, { once: true });

  editorShell.focus({ focusVisible: true });
};

/*
 * Focuses the control that had the focus last, or the first one. Without any enabled control, the editor's container
 * gets the focus, so the user can still leave the editor.
 */
const focusToolbar = ({ editorShell, keyboardNavigation }: FocusToolbarParams) => {
  const controls = keyboardNavigation.getControls({});

  const control =
    controls.find((item) => item === keyboardNavigation.lastFocusedControl) ?? controls.at(0);

  if (control) {
    focusControl(control);
    return;
  }

  focusEditorShell(editorShell);
};

const handleEscape = ({ event, editorShell, keyboardNavigation, editor }: HandleEscapeParams) => {
  if (event.target === editorShell) {
    editor.selection.focus({});
    return;
  }

  const controls = keyboardNavigation.getNavigationControls();

  if (!controls) {
    return;
  }

  editor.selection.focus({});
};

const handleTab = ({ event, editorShell, keyboardNavigation }: HandleTabParams) => {
  if (event.target === editorShell) {
    leaveEditor({ editorShell });
    return;
  }

  const controls = keyboardNavigation.getNavigationControls();

  if (!controls) {
    return;
  }

  const tabControl = event.shiftKey ? controls.previousGroupControl : controls.nextGroupControl;

  if (tabControl) {
    event.preventDefault();

    focusControl(tabControl);
    return;
  }

  // From the first control, the browser moves the focus to what's before the toolbar
  if (event.shiftKey) {
    focusControl(controls.firstControl);
    return;
  }

  leaveEditor({ editorShell });
};

/*
 * In a text field, the arrow keys clear the selection first, then move the cursor until it reaches the start or the end.
 */
const isMovingCursor = ({ key, control }: IsMovingCursorParams) => {
  if (!(control instanceof HTMLInputElement)) {
    return false;
  }

  const { selectionStart, selectionEnd, value } = control;

  if (selectionStart !== selectionEnd) {
    return true;
  }

  if (key === "ArrowLeft") {
    return selectionStart !== 0;
  }

  if (key === "ArrowRight") {
    return selectionStart !== value.length;
  }

  return true;
};

const handleArrow = ({ event, key, keyboardNavigation }: HandleArrowParams) => {
  const controls = keyboardNavigation.getNavigationControls();

  if (!controls) {
    return;
  }

  if (event.shiftKey || isMovingCursor({ key, control: controls.focusedControl })) {
    return;
  }

  const arrowControl = {
    ArrowLeft: controls.previousControl,
    ArrowRight: controls.nextControl,
    Home: controls.firstControl,
    End: controls.lastControl,
  }[key];

  if (!arrowControl) {
    return;
  }

  event.preventDefault();

  focusControl(arrowControl);
};

/*
 * Keyboard navigation of the toolbar:
 * - Alt+F10 moves from the text to the toolbar, Escape moves back
 * - Tab moves between the groups, and out of the editor after the last one
 * - the left and right arrows, Home and End move between all controls
 */
export const handleKeyboardNavigation = ({
  event,
  editorShell,
  keyboardNavigation,
  editor,
}: HandleKeyboardNavigationParams) => {
  const { key, altKey, ctrlKey, metaKey, isComposing } = event;

  if (key === "F10" && altKey) {
    event.preventDefault();

    focusToolbar({ editorShell, keyboardNavigation });
    return;
  }

  if (altKey || ctrlKey || metaKey || isComposing) {
    return;
  }

  if (key === "Escape") {
    handleEscape({ event, editorShell, keyboardNavigation, editor });
    return;
  }

  if (key === "Tab") {
    handleTab({ event, editorShell, keyboardNavigation });
    return;
  }

  if (key === "ArrowLeft" || key === "ArrowRight" || key === "Home" || key === "End") {
    handleArrow({ event, key, keyboardNavigation });
  }
};
