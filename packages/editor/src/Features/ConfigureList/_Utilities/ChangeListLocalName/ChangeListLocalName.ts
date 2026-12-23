import { getComponentList } from "../GetComponentList";
import type { ChangeListLocalNameParams } from "./ChangeListLocalName-types";

/*
 * Converts the list component's own List to the given type in place and registers a snapshot boundary. Does nothing
 * when it already has that type.
 */
export const changeListLocalName = ({
  component,
  localName,
  editorAPI,
}: ChangeListLocalNameParams) => {
  const list = getComponentList({ component });

  if (list.$$localName === localName) {
    return;
  }

  const snapshotTimeline = editorAPI.getSnapshotTimeline();

  snapshotTimeline.syncCurrentSnapshotSelection();

  list.$$changeLocalName({ toLocalName: localName });

  snapshotTimeline.registerSnapshotBoundary();

  editorAPI.focus();
};
