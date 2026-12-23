import type { DetectFileMediaTypeResult } from "./DetectFileMediaType-types";

/*
 * Returns the media type of a file (e.g. a picked or dropped one) by its MIME type, or null if it's none. The editor may
 * not have the type's component.
 */
export const detectFileMediaType = (file: File): DetectFileMediaTypeResult => {
  if (file.type.startsWith("image/")) {
    return "image";
  }

  if (file.type.startsWith("video/")) {
    return "video";
  }

  if (file.type.startsWith("audio/")) {
    return "audio";
  }

  return null;
};
