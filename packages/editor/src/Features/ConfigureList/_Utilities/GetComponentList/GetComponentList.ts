import { listRole } from "@rangex/core";

import type { GetComponentListParams } from "./GetComponentList-types";

/*
 * Returns the list component's own List, its first child; nested lists sit in their own components.
 */
export const getComponentList = ({ component }: GetComponentListParams) => {
  const [list] = component.$$childNodes;

  if (list?.$$editorRole !== listRole) {
    throw new Error("List's first child must be the List.");
  }

  return list;
};
