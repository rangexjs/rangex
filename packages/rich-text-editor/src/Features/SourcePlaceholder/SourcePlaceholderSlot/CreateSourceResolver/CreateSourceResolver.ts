import type { MediaType, SourceType } from "@rangex/editor";
import type { FileId } from "@rangex/editor/snapshot";
import { createSignal, onCleanup } from "solid-js";

import {
  createSourcePlacementParams,
  detectFileMediaType,
  detectSourceUrlType,
} from "../../_Utilities";
import type { SlotStatus } from "../SourcePlaceholderSlot-types";
import type {
  CreateSourceResolverParams,
  CreateSourceResolverResult,
} from "./CreateSourceResolver-types";

const sourceTypeNouns: Record<SourceType, string> = {
  image: "an image",
  video: "a video",
  audio: "an audio file",
  embed: "an embeddable page",
};

const mediaTypes: MediaType[] = ["image", "video", "audio"];

const mediaTypePlurals: Record<MediaType, string> = {
  image: "Images",
  video: "Videos",
  audio: "Audio files",
};

const listFormat = new Intl.ListFormat("en", {
  style: "long",
  type: "disjunction",
});

/*
 * The error of a link that's none of the supported source types, listing them.
 */
const createUnknownLinkMessage = (supportedSourceTypes: SourceType[]) => {
  const nouns = supportedSourceTypes.map((type) => sourceTypeNouns[type]);

  return `Couldn't find ${listFormat.format(nouns)} at that link.`;
};

/*
 * The error of a file that can't be added: the editor takes no files, it's not a media file, or the editor doesn't
 * support its type.
 */
const createUnsupportedFileMessage = (
  fileType: MediaType | null,
  supportedSourceTypes: SourceType[],
) => {
  const supportedMediaTypes = mediaTypes.filter((type) => supportedSourceTypes.includes(type));

  if (!supportedMediaTypes.length) {
    return "Files can't be added here. Use a link instead.";
  }

  if (!fileType) {
    const nouns = supportedMediaTypes.map((type) => sourceTypeNouns[type]);

    return `This file isn't ${listFormat.format(nouns)}.`;
  }

  return `${mediaTypePlurals[fileType]} can't be added here. Try a different file.`;
};

/*
 * Takes a capture from a file or a link down to the placeholder handle's `insertSource`, which replaces the placeholder:
 * a file is uploaded first (see uploadMediaFile), and a link's source type is detected (see detectSourceUrlType). The
 * source must be valid. Holds the status of the attempt. The upload and the detection are aborted once the placeholder is
 * removed (the slot is disposed with it).
 */
export const createSourceResolver = ({
  sourcePlaceholder,
  handle,
  settings,
}: CreateSourceResolverParams): CreateSourceResolverResult => {
  const [status, setStatus] = createSignal<SlotStatus>({ status: "idle" });

  const abortController = new AbortController();
  const { signal } = abortController;

  onCleanup(() => {
    abortController.abort();
  });

  /*
   * Uploads the file, reporting its progress. Returns the uploaded file's URL and id, or null if it couldn't be
   * uploaded or the slot was disposed meanwhile.
   */
  const uploadMediaFile = async (file: File) => {
    setStatus({ status: "uploading", progress: 0 });

    const uploadedFile = await settings
      .uploadFile({
        file,
        signal,
        onProgress: (progress) => {
          setStatus({ status: "uploading", progress });
        },
      })
      .catch(() => null);

    if (signal.aborted) {
      return null;
    }

    if (!uploadedFile) {
      setStatus({
        status: "error",
        message: "Couldn't upload that file. Try a different one.",
      });
      return null;
    }

    return uploadedFile;
  };

  /*
   * Replaces the placeholder with the source, if its attributes and file id are valid.
   */
  const insertSource = (type: SourceType, src: string, fileId: FileId) => {
    const sourcePlacementParams = createSourcePlacementParams({ type, src, fileId, settings });

    const mismatches = sourcePlaceholder.validateSource(...sourcePlacementParams);

    if (mismatches) {
      const message =
        type === "embed" ? "This site can't be embedded." : `This ${type} can't be inserted.`;

      setStatus({ status: "error", message });
      return;
    }

    handle.insertSource(...sourcePlacementParams);
  };

  /*
   * An uploaded file's URL isn't checked: it comes from uploadFile, and it can be a relative one.
   */
  const resolveFile = async (file: File) => {
    const { supportedSourceTypes } = sourcePlaceholder;

    const type = detectFileMediaType(file);

    if (!type || !supportedSourceTypes.includes(type)) {
      const message = createUnsupportedFileMessage(type, supportedSourceTypes);

      setStatus({ status: "error", message });
      return;
    }

    const uploadedFile = await uploadMediaFile(file);

    if (uploadedFile === null) {
      return;
    }

    insertSource(type, uploadedFile.src, uploadedFile.fileId);
  };

  const resolveUrl = async (url: string) => {
    if (!URL.canParse(url)) {
      setStatus({ status: "error", message: "Enter a valid URL." });
      return;
    }

    setStatus({ status: "checking" });

    const detection = await detectSourceUrlType({
      sourcePlaceholder,
      url,
      settings,
      signal,
    });

    if (signal.aborted) {
      return;
    }

    if (detection.status === "unknown") {
      setStatus({
        status: "error",
        message: createUnknownLinkMessage(sourcePlaceholder.supportedSourceTypes),
      });
      return;
    }

    insertSource(detection.type, detection.src, null);
  };

  return { status, resolveFile, resolveUrl };
};
