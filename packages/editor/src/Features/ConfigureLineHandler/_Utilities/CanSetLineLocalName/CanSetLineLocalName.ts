import { contentLineRole } from "@rangex/core";

import type {
  CanSetLineLocalNameParams,
  CanSetLineLocalNameResult,
} from "./CanSetLineLocalName-types";

/*
 * Whether the line's tag can be changed to the given one: only a ContentLine's, to a tag it doesn't have yet and its
 * ScopedEditable allows.
 */
export const canSetLineLocalName = ({
  line,
  localName,
}: CanSetLineLocalNameParams): CanSetLineLocalNameResult => {
  if (line.$$editorRole !== contentLineRole || line.$$localName === localName) {
    return false;
  }

  const { $$parentElement } = line;

  if (!$$parentElement) {
    return false;
  }

  const { $$allowedContentLineLocalNames } = $$parentElement;

  const canSet =
    $$allowedContentLineLocalNames === null || $$allowedContentLineLocalNames.includes(localName);

  return canSet;
};
