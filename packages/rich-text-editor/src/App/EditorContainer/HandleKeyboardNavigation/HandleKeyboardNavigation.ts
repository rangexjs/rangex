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
const focusEditorContainer = (editorContainer: HTMLElement) => {
  editorContainer.tabIndex = -1;
  editorContainer.role = "group";
  editorContainer.ariaLabel = "Rich text editor";

  const onBlur = () => {
    editorContainer.removeAttribute("tabindex");
    editorContainer.role = "presentation";
    editorContainer.ariaLabel = null;
  };

  editorContainer.addEventListener("blur", onBlur, { once: true });

  editorContainer.focus({ focusVisible: true });
};

/*
 * Focuses the control that had the focus last, or the first one. Without any enabled control, the editor's container
 * gets the focus, so the user can still leave the editor.
 */
const focusToolbar = ({ editorContainer, keyboardNavigation }: FocusToolbarParams) => {
  const controls = keyboardNavigation.getControls({});

  const control =
    controls.find((item) => item === keyboardNavigation.lastFocusedControl) ?? controls.at(0);

  if (control) {
    focusControl(control);
    return;
  }

  focusEditorContainer(editorContainer);
};

const handleEscape = ({
  event,
  editorContainer,
  keyboardNavigation,
  editor,
}: HandleEscapeParams) => {
  if (event.target === editorContainer) {
    editor.selection.focus({});
    return;
  }

  const controls = keyboardNavigation.getNavigationControls();

  if (!controls) {
    return;
  }

  editor.selection.focus({});
};

const handleTab = ({ event, editorContainer, keyboardNavigation }: HandleTabParams) => {
  if (event.target === editorContainer) {
    leaveEditor({ editorContainer });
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

  leaveEditor({ editorContainer });
};

/*
 * In a text field, the arrow keys move the cursor until it reaches the start or the end.
 */
const isMovingCursor = ({ key, control }: IsMovingCursorParams) => {
  if (!(control instanceof HTMLInputElement)) {
    return false;
  }

  const { selectionStart, selectionEnd, value } = control;

  const isEverythingSelected = selectionStart === 0 && selectionEnd === value.length;

  if (isEverythingSelected) {
    return false;
  }

  if (key === "ArrowLeft") {
    return selectionEnd !== 0;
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
  editorContainer,
  keyboardNavigation,
  editor,
}: HandleKeyboardNavigationParams) => {
  const { key, altKey, ctrlKey, metaKey, isComposing } = event;

  if (key === "F10" && altKey) {
    event.preventDefault();

    focusToolbar({ editorContainer, keyboardNavigation });
    return;
  }

  if (altKey || ctrlKey || metaKey || isComposing) {
    return;
  }

  if (key === "Escape") {
    handleEscape({ event, editorContainer, keyboardNavigation, editor });
    return;
  }

  if (key === "Tab") {
    handleTab({ event, editorContainer, keyboardNavigation });
    return;
  }

  if (key === "ArrowLeft" || key === "ArrowRight" || key === "Home" || key === "End") {
    handleArrow({ event, key, keyboardNavigation });
  }
};
