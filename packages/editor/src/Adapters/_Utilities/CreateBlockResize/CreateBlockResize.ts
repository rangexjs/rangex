import { createEmitter } from "#utilities";

import type {
  BlockResizeConfigPort,
  BlockResizePortInternals,
  BlockResizePublicPort,
  CreateBlockResizeParams,
  CreateBlockResizeResult,
  HandleParams,
  ResizeEndFn,
  ResizeMoveFn,
} from "./CreateBlockResize-types";

const createHandle = ({ side, resizeMoveEmitter, resizeEndEmitter }: HandleParams) => {
  const handle = document.createElement("span");

  const onPointerDown = (event: PointerEvent) => {
    if (!handle) {
      throw new Error("Handle can't be undefined.");
    }

    handle.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: PointerEvent) => {
    if (!handle) {
      throw new Error("Handle can't be undefined.");
    }

    if (!handle.hasPointerCapture(event.pointerId)) {
      return;
    }

    const handleRect = handle.getBoundingClientRect();
    const cornerX = handleRect.left + handleRect.width / 2;
    const rawDeltaPx = event.clientX - cornerX;

    const deltaSign = { left: -1, right: 1 }[side];
    const deltaPx = deltaSign * rawDeltaPx;

    resizeMoveEmitter.emit({ deltaPx, side });
  };

  const onPointerUp = (event: PointerEvent) => {
    if (!handle) {
      throw new Error("Handle can't be undefined.");
    }

    if (!handle.hasPointerCapture(event.pointerId)) {
      return;
    }

    handle.releasePointerCapture(event.pointerId);
    resizeEndEmitter.emit();
  };

  const onPointerCancel = (event: PointerEvent) => {
    if (!handle) {
      throw new Error("Handle can't be undefined.");
    }

    if (handle.hasPointerCapture(event.pointerId)) {
      handle.releasePointerCapture(event.pointerId);
    }

    resizeEndEmitter.emit();
  };

  handle.addEventListener("pointerdown", onPointerDown);
  handle.addEventListener("pointermove", onPointerMove);
  handle.addEventListener("pointerup", onPointerUp);
  handle.addEventListener("pointercancel", onPointerCancel);

  return handle;
};

/*
 * Creates a block resizer: a frame with a handle on each side, appended to floatingContainer, whose handles emit resize
 * moves and ends, and its options, each one the default when not set.
 */
export const createBlockResize = <AnchorName extends string>({
  floatingContainer,
  defaultOptions,
}: CreateBlockResizeParams<AnchorName>): CreateBlockResizeResult<AnchorName> => {
  const internals: BlockResizePortInternals<AnchorName> = {
    options: null,
  };

  const resizeMoveEmitter = createEmitter<ResizeMoveFn>();
  const resizeEndEmitter = createEmitter<ResizeEndFn>();

  const container = document.createElement("div");
  container.classList.add("block-resizer");

  const leftHandle = createHandle({
    side: "left",
    resizeMoveEmitter,
    resizeEndEmitter,
  });
  const rightHandle = createHandle({
    side: "right",
    resizeMoveEmitter,
    resizeEndEmitter,
  });

  container.append(leftHandle, rightHandle);

  floatingContainer.append(container);

  const configPort: BlockResizeConfigPort<AnchorName> = {
    get element() {
      return container;
    },

    getBlockResizeOptions() {
      const { options } = internals;
      const blockResizeOptions = {
        getAnchorStyle: options?.getAnchorStyle ?? defaultOptions.getAnchorStyle,
        hideDelayMs: options?.hideDelayMs ?? defaultOptions.hideDelayMs,
      };

      return blockResizeOptions;
    },

    onResizeMove: (callback) => {
      return resizeMoveEmitter.subscribe(callback);
    },

    onResizeEnd: (callback) => {
      return resizeEndEmitter.subscribe(callback);
    },
  };

  const publicPort: BlockResizePublicPort<AnchorName> = {
    setOptions(options) {
      internals.options = options;
    },
  };

  return { configPort, publicPort };
};
