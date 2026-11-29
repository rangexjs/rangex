import { contentLineRole } from "@rangex/core";

import { isScopedEditableEmpty } from "#engine-links";

import type { IsContentEmptyParams, IsContentEmptyResult } from "./IsContentEmpty-types";

/*
 * Whether the content is like a new editor's: a single empty paragraph without any line style. An empty heading, or
 * an empty line with e.g. an alignment, isn't empty.
 */
export const isContentEmpty = ({ rootEditable }: IsContentEmptyParams): IsContentEmptyResult => {
  const isStructurallyEmpty = isScopedEditableEmpty({ scopedEditable: rootEditable });

  if (!isStructurallyEmpty) {
    return false;
  }

  const firstLine = rootEditable.$$firstChild;

  if (firstLine?.$$editorRole !== contentLineRole) {
    return false;
  }

  if (firstLine.$$localName !== "p") {
    return false;
  }

  const structuredStyle = firstLine.$$getStructuredStyle();

  const hasStyle = Object.keys(structuredStyle).length > 0;

  return !hasStyle;
};
