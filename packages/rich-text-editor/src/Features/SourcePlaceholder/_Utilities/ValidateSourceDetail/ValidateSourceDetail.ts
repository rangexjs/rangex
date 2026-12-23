import { assertNever } from "#utilities";

import type { ValidateSourceDetailParams } from "./ValidateSourceDetail-types";

/*
 * Returns whether the source can be placed, by its component's validators.
 */
export const validateSourceDetail = ({ editor, detail }: ValidateSourceDetailParams) => {
  if (detail.type === "image") {
    return !editor.image?.validate({ attrs: detail.attrs, fileId: detail.fileId });
  }

  if (detail.type === "video") {
    return !editor.video?.validate({ attrs: detail.attrs, fileId: detail.fileId });
  }

  if (detail.type === "audio") {
    return !editor.audio?.validate({ attrs: detail.attrs, fileId: detail.fileId });
  }

  if (detail.type === "embed") {
    return !editor.embed?.validate({ attrs: detail.attrs });
  }

  return assertNever(detail);
};
