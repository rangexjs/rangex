import type { Component } from "@rangex/core";

import {
  type ComponentAttrsShape,
  mergeComponentAttrs,
  readComponentAttrs,
  validateComponentAttrs,
  validateComponentAttrsPatch,
  writeComponentAttrs,
} from "#dom-attrs";
import { createEmitter } from "#utilities";

import type { HandleDOMAttrsNextParams } from "./HandleDOMAttrsNext-types";

const getAttrNames = (componentAttrsShape: ComponentAttrsShape) => {
  const attrNames = new Set<string>();

  for (const elementAttrsShape of Object.values(componentAttrsShape)) {
    for (const attrName of Object.keys(elementAttrsShape)) {
      attrNames.add(attrName);
    }
  }

  return [...attrNames];
};

/*
 * Binds a handle's domAttrs to its component: they're read on every get, and recomputed whenever the component's
 * structure or one of the shape's attributes changes (e.g. by undo/redo). They're null while the component isn't in the
 * editor. An element outside the component (e.g. its BlockComponentLine) is observed too, for its attributes only.
 * Registers the handle's validateDOMAttrs and changeDOMAttrs: both normalize the attributes first. validateDOMAttrs
 * checks only the given attributes; changeDOMAttrs checks all of them once merged, writes the valid ones, then registers
 * a snapshot boundary. Returns a cleanup function.
 */
export const handleDOMAttrsNext = <
  TComponent extends Component,
  TShape extends ComponentAttrsShape,
>({
  configPort,
  component,
  editorAPI,
  componentAttrsShape,
  componentAttrValidators,
  normalizeDOMAttrs = (domAttrs) => domAttrs,
  resolveElements,
}: HandleDOMAttrsNextParams<TComponent, TShape>) => {
  const readDOMAttrs = () => {
    const componentElements = resolveElements(component);

    const domAttrs = readComponentAttrs({ componentElements, componentAttrsShape });

    return domAttrs;
  };

  const attrsChangeEmitter = createEmitter<() => void>();

  const attributeFilter = getAttrNames(componentAttrsShape);

  const observer = new MutationObserver(() => {
    attrsChangeEmitter.emit();
  });

  // The structure too, as an element with attributes can be added, removed or replaced
  observer.observe(component, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter,
  });

  const componentElements = resolveElements(component);

  for (const element of Object.values(componentElements)) {
    if (component.contains(element)) {
      continue;
    }

    observer.observe(element, { attributes: true, attributeFilter });
  }

  const domAttrsCleanup = configPort.bindDOMAttrs({
    compute: () => {
      if (!component.$$rootEditable) {
        return null;
      }

      const domAttrs = readDOMAttrs();

      return domAttrs;
    },
    sources: [attrsChangeEmitter],
  });

  configPort.registerValidateDOMAttrs((patch) => {
    const normalizedPatch = normalizeDOMAttrs(patch);

    const mismatch = validateComponentAttrsPatch({
      componentAttrsPatch: normalizedPatch,
      componentAttrsShape,
      componentAttrValidators,
    });

    return mismatch;
  });

  configPort.registerChangeDOMAttrs((patch) => {
    if (!component.$$rootEditable) {
      throw new Error("The component isn't in the editor.");
    }

    const domAttrs = readDOMAttrs();

    const mergedDOMAttrs = mergeComponentAttrs({
      componentAttrs: domAttrs,
      componentAttrsPatch: patch,
    });

    const normalizedDOMAttrs = normalizeDOMAttrs(mergedDOMAttrs);

    const mismatch = validateComponentAttrs({
      componentAttrs: normalizedDOMAttrs,
      componentAttrsShape,
      componentAttrValidators,
    });

    if (mismatch) {
      return mismatch;
    }

    const componentElements = resolveElements(component);

    writeComponentAttrs({
      componentElements,
      componentAttrs: normalizedDOMAttrs,
    });

    const snapshotTimeline = editorAPI.getSnapshotTimeline();

    snapshotTimeline.registerSnapshotBoundary();

    return null;
  });

  return () => {
    domAttrsCleanup();
    observer.disconnect();
  };
};
