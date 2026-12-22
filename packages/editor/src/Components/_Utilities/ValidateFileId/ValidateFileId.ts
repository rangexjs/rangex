import { isFileId, maxFileIdLength } from "#storage";

import type { ValidateFileIdParams, ValidateFileIdResult } from "./ValidateFileId-types";

/*
 * Validates an uploaded file's id by the storage's rule (see isFileId). Returns the mismatch, or null when it's valid.
 */
export const validateFileId = ({ fileId }: ValidateFileIdParams): ValidateFileIdResult => {
  if (!isFileId(fileId)) {
    return {
      reason: `must be null, or not empty and at most ${maxFileIdLength} characters long`,
    };
  }

  return null;
};
