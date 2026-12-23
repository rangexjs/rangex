import type { DetectURLMediaTypeResult, MediaTypeExtensions } from "./DetectURLMediaType-types";

/**
 * Tells if a URL is an image, a video or an audio by its file extension, without loading it. The extensions of each type
 * are given in lowercase, without the dot. Returns null if the URL has none of them. E.g. with `{ image: ["png"] }`:
 * - `https://example.com/photos/cat.PNG?w=200` → "image"
 * - `https://example.com/song.mp3` → null (not a given extension)
 * - `https://example.com/photo-123?fm=png` → null (no file extension)
 */
export const detectURLMediaType = (
  url: string,
  extensions: MediaTypeExtensions,
): DetectURLMediaTypeResult => {
  const parsedURL = URL.parse(url);

  if (!parsedURL) {
    return null;
  }

  const fileName = parsedURL.pathname.split("/").at(-1) ?? "";
  const dotIndex = fileName.lastIndexOf(".");

  if (dotIndex === -1) {
    return null;
  }

  const extension = fileName.slice(dotIndex + 1).toLowerCase();

  if (extensions.image?.includes(extension)) {
    return "image";
  }

  if (extensions.video?.includes(extension)) {
    return "video";
  }

  if (extensions.audio?.includes(extension)) {
    return "audio";
  }

  return null;
};
