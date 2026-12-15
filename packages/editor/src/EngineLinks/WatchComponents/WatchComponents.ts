import { isComponent } from "@rangex/core";

import { type ComponentName, createComponentSelector } from "#constants";

import type {
  WatchComponentsParams,
  WatchComponentsResult,
  WatchedComponentByName,
} from "./WatchComponents-types";

/*
 * Tracks the components of the given name under the RootEditable: onAttach runs for each one already there and each
 * one added later, onDetach for each one removed, however it got there or left. The cleanup detaches every tracked
 * component.
 */
export const watchComponents = <Name extends ComponentName>({
  editorAPI,
  componentName,
  onAttach,
  onDetach,
}: WatchComponentsParams<Name>): WatchComponentsResult => {
  const { rootEditable } = editorAPI;

  const selector = createComponentSelector(componentName);

  const queryComponents = () => {
    const queriedElements = rootEditable.$$querySelectorAll(selector);

    const components = new Set<WatchedComponentByName<Name>>();

    for (const element of queriedElements) {
      if (!isComponent(element) || element.$$name !== componentName) {
        throw new Error(`Component ${componentName}'s type is invalid.`);
      }

      // The name check guarantees the component type the name maps to.
      components.add(element as WatchedComponentByName<Name>);
    }

    return components;
  };

  let trackedComponents = queryComponents();

  for (const component of trackedComponents) {
    onAttach(component);
  }

  const observer = new MutationObserver(() => {
    const containedComponents = queryComponents();

    const addedComponents = containedComponents.difference(trackedComponents);
    const removedComponents = trackedComponents.difference(containedComponents);

    trackedComponents = containedComponents;

    for (const component of removedComponents) {
      onDetach(component);
    }

    for (const component of addedComponents) {
      onAttach(component);
    }
  });

  observer.observe(rootEditable, { childList: true, subtree: true });

  return () => {
    observer.disconnect();

    for (const component of trackedComponents) {
      onDetach(component);
    }

    trackedComponents = new Set();
  };
};
