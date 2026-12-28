import { getToolbarControls } from "../GetToolbarControls";
import type {
  GetNavigationControlsParams,
  NavigationControls,
} from "./GetNavigationControls-types";

const getGroup = (control: HTMLElement | undefined) => control?.closest("[role=group]");

/*
 * Returns the focused control and the ones the focus can move to. For a group, that's its first control.
 * Returns null if the focus isn't on one of the toolbar's controls, e.g. in the text or in a popover.
 */
export const getNavigationControls = ({
  toolbar,
}: GetNavigationControlsParams): NavigationControls | null => {
  const controls = getToolbarControls({ container: toolbar });

  const focusedControl = controls.find((control) => control.matches(":focus"));

  if (!focusedControl) {
    return null;
  }

  const focusedIndex = controls.indexOf(focusedControl);
  const focusedGroup = getGroup(focusedControl);

  const controlsBefore = controls.slice(0, focusedIndex);
  const controlsAfter = controls.slice(focusedIndex + 1);

  const previousGroup = getGroup(
    controlsBefore.findLast((control) => getGroup(control) !== focusedGroup),
  );
  const nextGroup = getGroup(controlsAfter.find((control) => getGroup(control) !== focusedGroup));

  const previousControl = controlsBefore.at(-1);
  const nextControl = controlsAfter.at(0);

  const previousGroupControl = controlsBefore.find(
    (control) => getGroup(control) === previousGroup,
  );

  const nextGroupControl = controlsAfter.find((control) => getGroup(control) === nextGroup);

  const firstControl = controls.at(0);
  const lastControl = controls.at(-1);

  if (!firstControl || !lastControl) {
    throw new Error("FirstControl and lastControl can't be undefined.");
  }

  return {
    focusedControl,
    previousControl,
    nextControl,
    previousGroupControl,
    nextGroupControl,
    firstControl,
    lastControl,
  };
};
