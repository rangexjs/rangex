import { validateAudioParams, validateAudioPartialParams } from "#components/Audio";
import { validateEmbedParams, validateEmbedPartialParams } from "#components/Embed";
import { validateImageParams, validateImagePartialParams } from "#components/Image";
import { validateVideoParams, validateVideoPartialParams } from "#components/Video";
import { componentsName } from "#constants";
import { assertNever } from "#utilities";

import type {
  ValidatePartialSourceParams,
  ValidatePartialSourceResult,
  ValidateSourceParams,
  ValidateSourceResult,
} from "./ValidateSource-types";

/*
 * Validates every param a source is placed with, by its component's validators. Returns every failed param's mismatch by
 * the param's name, or null when the source can be placed with them. Throws if the editor doesn't have the component.
 */
export const validateSource = ({
  componentsStore,
  sourcePlacementParams,
}: ValidateSourceParams): ValidateSourceResult => {
  const [type, option] = sourcePlacementParams;

  if (type === "image") {
    const { attrValidators } = componentsStore.get(componentsName.image);

    const imageFailed = validateImageParams({
      attrValidators,
      attrs: option.attrs,
      fileId: option.fileId,
    });

    if (imageFailed) {
      return imageFailed;
    }

    return null;
  }

  if (type === "video") {
    const { attrValidators } = componentsStore.get(componentsName.video);

    const videoFailed = validateVideoParams({
      attrValidators,
      attrs: option.attrs,
      fileId: option.fileId,
    });

    if (videoFailed) {
      return videoFailed;
    }

    return null;
  }

  if (type === "audio") {
    const { attrValidators } = componentsStore.get(componentsName.audio);

    const audioFailed = validateAudioParams({
      attrValidators,
      attrs: option.attrs,
      fileId: option.fileId,
    });

    if (audioFailed) {
      return audioFailed;
    }

    return null;
  }

  if (type === "embed") {
    const { attrValidators } = componentsStore.get(componentsName.embed);

    const embedFailed = validateEmbedParams({
      attrValidators,
      attrs: option.attrs,
    });

    if (embedFailed) {
      return embedFailed;
    }

    return null;
  }

  return assertNever(type);
};

/*
 * Validates only the given params: one left out isn't checked, and neither is an attribute left out of attrs. Returns
 * every failed param's mismatch by the param's name, or null when the given ones are valid. Throws if the editor doesn't
 * have the component.
 */
export const validatePartialSource = ({
  componentsStore,
  sourcePartialPlacementParams,
}: ValidatePartialSourceParams): ValidatePartialSourceResult => {
  const [type, option] = sourcePartialPlacementParams;

  if (type === "image") {
    const { attrValidators } = componentsStore.get(componentsName.image);

    const imageFailed = validateImagePartialParams({
      attrValidators,
      attrs: option.attrs,
      fileId: option.fileId,
    });

    if (imageFailed) {
      return imageFailed;
    }

    return null;
  }

  if (type === "video") {
    const { attrValidators } = componentsStore.get(componentsName.video);

    const videoFailed = validateVideoPartialParams({
      attrValidators,
      attrs: option.attrs,
      fileId: option.fileId,
    });

    if (videoFailed) {
      return videoFailed;
    }

    return null;
  }

  if (type === "audio") {
    const { attrValidators } = componentsStore.get(componentsName.audio);

    const audioFailed = validateAudioPartialParams({
      attrValidators,
      attrs: option.attrs,
      fileId: option.fileId,
    });

    if (audioFailed) {
      return audioFailed;
    }

    return null;
  }

  if (type === "embed") {
    const { attrValidators } = componentsStore.get(componentsName.embed);

    const embedFailed = validateEmbedPartialParams({
      attrValidators,
      attrs: option.attrs,
    });

    if (embedFailed) {
      return embedFailed;
    }

    return null;
  }

  return assertNever(type);
};
