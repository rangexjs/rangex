import { createEmitter } from "#utilities";

import type {
  FileDropInternals,
  HandleDragEnterParams,
  HandleDragLeaveParams,
  HandleDropParams,
  HandleFileDropParams,
  HandleFileDropResult,
  SetDragDepthFn,
} from "./HandleFileDrop-types";

const isFileDrag = (event: DragEvent) => !!event.dataTransfer?.types.includes("Files");

const handleDragEnter = ({ event, internals, setDragDepth }: HandleDragEnterParams) => {
  if (!isFileDrag(event)) {
    return;
  }

  event.preventDefault();
  event.stopPropagation();

  setDragDepth(internals.dragDepth + 1);
};

const handleDragOver = (event: DragEvent) => {
  if (!isFileDrag(event)) {
    return;
  }

  event.preventDefault();
  event.stopPropagation();

  if (event.dataTransfer) {
    event.dataTransfer.dropEffect = "copy";
  }
};

const handleDragLeave = ({ event, internals, setDragDepth }: HandleDragLeaveParams) => {
  if (!isFileDrag(event)) {
    return;
  }

  event.preventDefault();
  event.stopPropagation();

  setDragDepth(Math.max(0, internals.dragDepth - 1));
};

const handleDrop = ({ event, configHandle, setDragDepth }: HandleDropParams) => {
  if (!isFileDrag(event)) {
    return;
  }

  event.preventDefault();
  event.stopPropagation();

  setDragDepth(0);

  const [file] = event.dataTransfer?.files ?? [];

  if (!file) {
    return;
  }

  configHandle.notifyFileDrop(file);
};

/*
 * Makes the slotted element a dropzone for files: binds the handle's dragActive to a file being dragged over it, and
 * notifies the handle with the dropped file, the first one if there are several. The engine doesn't get these events;
 * any other drag is left to it. dragenter and dragleave also fire for every descendant crossed, so the depth tells
 * leaving a descendant from leaving the element. Returns a cleanup function.
 */
export const handleFileDrop = ({
  configHandle,
  slottedElement,
}: HandleFileDropParams): HandleFileDropResult => {
  const listenersController = new AbortController();
  const { signal } = listenersController;

  const internals: FileDropInternals = {
    dragDepth: 0,
  };

  const dragDepthEmitter = createEmitter<() => void>();

  const setDragDepth: SetDragDepthFn = (dragDepth) => {
    internals.dragDepth = dragDepth;
    dragDepthEmitter.emit();
  };

  const dragActiveCleanup = configHandle.bindDragActive({
    compute: () => internals.dragDepth > 0,
    sources: [dragDepthEmitter],
  });

  slottedElement.addEventListener(
    "dragenter",
    (event) => handleDragEnter({ event, internals, setDragDepth }),
    { signal },
  );
  slottedElement.addEventListener("dragover", handleDragOver, { signal });
  slottedElement.addEventListener(
    "dragleave",
    (event) => handleDragLeave({ event, internals, setDragDepth }),
    { signal },
  );
  slottedElement.addEventListener(
    "drop",
    (event) => handleDrop({ event, configHandle, setDragDepth }),
    { signal },
  );

  return () => {
    listenersController.abort();
    dragActiveCleanup();
  };
};
