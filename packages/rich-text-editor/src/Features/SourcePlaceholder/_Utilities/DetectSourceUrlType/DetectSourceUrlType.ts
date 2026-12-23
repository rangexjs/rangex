import {
  detectURLMediaType,
  type MediaTypeExtensions,
  probeMediaType,
} from "@rangex/editor/helpers";
import type { SourcePlaceholderPublicPort } from "@rangex/editor/source-placeholder";

import type {
  DetectSourceUrlTypeParams,
  DetectSourceUrlTypeResult,
  DetectSourceUrlTypeSettings,
} from "./DetectSourceUrlType-types";

/*
 * The extensions that tell a media file's type. An extension shared by several types (e.g. `ogg`, audio or video) isn't
 * listed: the link is probed instead.
 */
const mediaTypeExtensions: MediaTypeExtensions = {
  image: ["apng", "avif", "bmp", "gif", "ico", "jpeg", "jpg", "png", "svg", "webp"],
  video: ["m4v", "mov", "mp4", "ogv", "webm"],
  audio: ["aac", "flac", "m4a", "mp3", "oga", "opus", "wav"],
};

interface GetEmbedSrcParams {
  sourcePlaceholder: SourcePlaceholderPublicPort;
  url: string;
  settings: DetectSourceUrlTypeSettings;
}

/*
 * Returns the URL to frame if the link is one Embed accepts (after transformEmbedURL), by its validators, or null.
 */
const getEmbedSrc = ({ sourcePlaceholder, url, settings }: GetEmbedSrcParams) => {
  const { transformEmbedURL = (value) => value } = settings;

  const src = transformEmbedURL(url);

  const mismatches = sourcePlaceholder.validatePartialSource("embed", {
    attrs: { iframe: { src } },
  });

  return mismatches ? null : src;
};

/**
 * Finds which of the supported source types a link is:
 * 1. A media file by its extension, if its type is supported. It isn't checked to load: a link can load on the site the
 *    content is published on but not in the editor (e.g. a host that only allows its own site).
 * 2. An embed, if Embed's validators accept the link (after transformEmbedURL).
 * 3. Whatever it loads as (see probeMediaType), e.g. a media file whose URL has no extension.
 * The link is unknown if it's none of them.
 */
export const detectSourceUrlType = async ({
  sourcePlaceholder,
  url,
  settings,
  signal,
}: DetectSourceUrlTypeParams): DetectSourceUrlTypeResult => {
  const { supportedSourceTypes } = sourcePlaceholder;

  const extensionType = detectURLMediaType(url, mediaTypeExtensions);

  if (extensionType && supportedSourceTypes.includes(extensionType)) {
    return { status: "found", type: extensionType, src: url };
  }

  if (supportedSourceTypes.includes("embed")) {
    const embedSrc = getEmbedSrc({ sourcePlaceholder, url, settings });

    if (embedSrc !== null) {
      return { status: "found", type: "embed", src: embedSrc };
    }
  }

  const probedType = await probeMediaType({
    src: url,
    supportedSourceTypes,
    signal,
  });

  if (probedType === null) {
    return { status: "unknown" };
  }

  return { status: "found", type: probedType, src: url };
};
