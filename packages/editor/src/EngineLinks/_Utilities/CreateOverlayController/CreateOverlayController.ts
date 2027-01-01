// oxlint-disable-next-line typescript/triple-slash-reference -- Pulls in the CloseWatcher typings, which TypeScript does not ship yet
/// <reference path="./CloseWatcher.d.ts" />
import { dataAnchorName } from "@rangex/core";

import { addERClass, finishTransitions, removeERClass } from "#utilities";

import type {
  AnchoredOverlayController,
  AnchorNames,
  Anchors,
  ApplyAnchorPositionParams,
  CreateAnchoredOverlayControllerParams,
  CreateCloseWatcherParams,
  CreateLightDismissParams,
  CreateLightDismissResult,
  CreatePopoverOverlayControllerParams,
  HideParams,
  PopoverOverlayController,
} from "./CreateOverlayController-types";

const hideAnchoredClass = "hide-anchored";
const anchoredOverlayClass = "anchored-overlay";
const popoverOverlayClass = "popover-overlay";

export const anchorPositionFields = [
  "position-anchor",
  "position",
  "position-area",
  "top",
  "right",
  "bottom",
  "left",
  "width",
  "height",
  "align-self",
  "justify-self",
  "margin",
] as const;

const toAnchorPositionAttr = (property: string) => `data-er-${property}`;

/*
 * Reads every anchor's anchor name.
 */
const readAnchorNames = <Keys extends string>(anchors: Anchors<Keys>) => {
  // Filled below with one entry for each anchor
  const anchorNames = {} as AnchorNames<Keys>;

  for (const key in anchors) {
    const anchorName = anchors[key].getAttribute(dataAnchorName);

    if (anchorName === null) {
      throw new Error(`Anchor "${key}" is missing the "${dataAnchorName}" attribute.`);
    }

    anchorNames[key] = anchorName;
  }

  return anchorNames;
};

/*
 * Writes the positioning values as `data-er-*` attributes, which the host stylesheet maps onto the matching
 * CSS properties via `attr()`. Drops every previously set field first.
 */
const applyAnchorPosition = ({ element, style }: ApplyAnchorPositionParams) => {
  for (const field of anchorPositionFields) {
    const attrName = toAnchorPositionAttr(field);

    element.removeAttribute(attrName);
  }

  for (const field of anchorPositionFields) {
    const value = style[field];

    if (value === undefined) {
      continue;
    }

    const attrName = toAnchorPositionAttr(field);

    element.setAttribute(attrName, value);
  }
};

/*
 * Whether any of the anchors left the DOM.
 */
const isAnyAnchorDetached = (anchorElements: HTMLElement[]) => {
  const anyDetached = anchorElements.some((anchorElement) => !anchorElement.isConnected);

  return anyDetached;
};

/*
 * Hides the overlay on a pointerup outside `element` and the exempt nodes.
 */
const createLightDismiss = ({
  element,
  isOpen,
  hide,
  signal,
}: CreateLightDismissParams): CreateLightDismissResult => {
  const insideEvents = new WeakSet<Event>();

  const markInside = (event: PointerEvent) => {
    insideEvents.add(event);
  };

  element.addEventListener("pointerup", markInside, { capture: true, signal });

  const onPointerUp = (event: PointerEvent) => {
    if (!isOpen() || insideEvents.has(event)) {
      return;
    }

    hide({});
  };

  document.addEventListener("pointerup", onPointerUp, { signal });

  return {
    addExemptNode(node) {
      node.addEventListener("pointerup", markInside, { capture: true, signal });
    },

    removeExemptNode(node) {
      node.removeEventListener("pointerup", markInside, { capture: true });
    },
  };
};

/**
 * Creates a `CloseWatcher` for one open session — closes on Escape or the platform's native
 * back gesture/button. Single-use: once it closes or is destroyed, a new one must be created
 * for the next open.
 */
const createCloseWatcher = ({ hide, onEscape, signal }: CreateCloseWatcherParams) => {
  const watcher = new CloseWatcher({ signal });

  watcher.addEventListener("close", () => {
    hide({});
    onEscape?.();
  });

  return watcher;
};

/**
 * Sets `element` up as a CSS-anchor-positioned overlay and returns `show`/`hide` to toggle it.
 */
export const createAnchoredOverlayController = <ElementType extends HTMLElement>({
  element,
  options,
}: CreateAnchoredOverlayControllerParams<ElementType>): AnchoredOverlayController<ElementType> => {
  const { onToggle, lightDismiss, closeOnEscape, onEscape } = options;

  addERClass(element, anchoredOverlayClass, hideAnchoredClass);

  let isOpen = false;
  let closeWatcher: CloseWatcher | null = null;
  let anchorElements: HTMLElement[] = [];

  const hide = ({ instant = false }: HideParams) => {
    addERClass(element, hideAnchoredClass);
    closeWatcher?.destroy();
    closeWatcher = null;
    isOpen = false;
    onToggle?.(isOpen);

    // A detached anchor leaves nothing to transition from, so skip the animation.
    const anchorDetached = isAnyAnchorDetached(anchorElements);

    anchorElements = [];

    if (instant || anchorDetached) {
      finishTransitions(element);
    }
  };

  const abortController = new AbortController();

  const lightDismissController = lightDismiss
    ? createLightDismiss({
        element,
        isOpen: () => isOpen,
        hide,
        signal: abortController.signal,
      })
    : null;

  const controller: AnchoredOverlayController<ElementType> = {
    get element() {
      return element;
    },

    get isOpen() {
      return isOpen;
    },

    show(anchors, getStyle) {
      const anchorNames = readAnchorNames(anchors);

      const style = getStyle(anchorNames);

      anchorElements = Object.values(anchors);

      applyAnchorPosition({ element, style });

      removeERClass(element, hideAnchoredClass);

      if (closeOnEscape) {
        closeWatcher?.destroy();

        closeWatcher = createCloseWatcher({
          hide,
          onEscape,
          signal: abortController.signal,
        });
      }

      isOpen = true;
      onToggle?.(isOpen);
    },

    hide,

    addExemptNode(node) {
      lightDismissController?.addExemptNode(node);
    },

    removeExemptNode(node) {
      lightDismissController?.removeExemptNode(node);
    },

    cleanup() {
      abortController.abort();
    },
  };

  return controller;
};

/**
 * Sets `element` up as a native-popover-backed overlay (always `popover="manual"`, so `isOpen`/
 * `onToggle` are driven synchronously from `show`/`hide` rather than the native `toggle` event,
 * which is dispatched after repaint and would otherwise lag a tick behind reality) and returns
 * `show`/`hide` to toggle it.
 */
export const createPopoverOverlayController = ({
  element,
  options,
}: CreatePopoverOverlayControllerParams): PopoverOverlayController => {
  const { onToggle, lightDismiss, closeOnEscape, onEscape } = options;

  element.setAttribute("popover", "manual");
  addERClass(element, popoverOverlayClass);

  finishTransitions(element);

  let isOpen = false;
  let closeWatcher: CloseWatcher | null = null;
  let anchorElements: HTMLElement[] = [];

  const hide = ({ instant = false }: HideParams) => {
    if (!isOpen) {
      return;
    }

    element.hidePopover();
    closeWatcher?.destroy();
    closeWatcher = null;
    isOpen = false;
    onToggle?.(isOpen);

    // A detached anchor leaves nothing to transition from, so skip the animation.
    const anchorDetached = isAnyAnchorDetached(anchorElements);

    anchorElements = [];

    if (instant || anchorDetached) {
      finishTransitions(element);
    }
  };

  const abortController = new AbortController();

  const lightDismissController = lightDismiss
    ? createLightDismiss({
        element,
        isOpen: () => isOpen,
        hide,
        signal: abortController.signal,
      })
    : null;

  const controller: PopoverOverlayController = {
    get element() {
      return element;
    },

    get isOpen() {
      return isOpen;
    },

    show(anchors, getStyle) {
      const anchorNames = readAnchorNames(anchors);

      const style = getStyle(anchorNames);

      anchorElements = Object.values(anchors);

      applyAnchorPosition({ element, style });

      // We must hide it before showing it again
      if (isOpen) {
        element.hidePopover();
      }

      element.showPopover();

      if (closeOnEscape) {
        closeWatcher?.destroy();

        closeWatcher = createCloseWatcher({
          hide,
          onEscape,
          signal: abortController.signal,
        });
      }

      isOpen = true;
      onToggle?.(isOpen);
    },

    hide,

    addExemptNode(node) {
      lightDismissController?.addExemptNode(node);
    },

    removeExemptNode(node) {
      lightDismissController?.removeExemptNode(node);
    },

    cleanup() {
      abortController.abort();
    },
  };

  return controller;
};
