import type { BlockComponent } from "@rangex/core";

import { getSeparatorParts } from "#components/Separator";
import { componentsName } from "#constants";
import { watchComponents } from "#engine-links";

import {
  blockCornerQuickActionsAnchorStyle,
  handleLineRemove,
  handleQuickActionsAppearance,
} from "../../_Utilities";
import type {
  WatchSeparatorHandlesParams,
  WatchSeparatorHandlesResult,
} from "./WatchSeparatorHandles-types";

/*
 * Gives every separator in the RootEditable a handle while it's there: wires its removal and creates its quick actions
 * element, shown while the separator or the element is hovered. All of them are removed when the separator leaves.
 * Returns a cleanup function.
 */
export const watchSeparatorHandles = ({
  configPort,
  editorAPI,
}: WatchSeparatorHandlesParams): WatchSeparatorHandlesResult => {
  const separatorCleanups = new Map<BlockComponent, () => void>();

  const attachSeparator = (component: BlockComponent) => {
    const configHandle = configPort.createHandle(component);

    const removeCleanup = handleLineRemove({
      port: configHandle,
      editorAPI,
      getCurrentLine: () => {
        const line = component.$$parentElement;

        return line;
      },
    });

    const quickActionsCleanup = handleQuickActionsAppearance({
      configPort: configHandle,
      component,
      editorAPI,
      getAnchors: () => {
        const parts = getSeparatorParts({ blockComponent: component });

        return parts;
      },
      defaultAnchorStyle: blockCornerQuickActionsAnchorStyle,
    });

    separatorCleanups.set(component, () => {
      quickActionsCleanup();
      removeCleanup();
    });
  };

  const detachSeparator = (component: BlockComponent) => {
    const separatorCleanup = separatorCleanups.get(component);

    if (!separatorCleanup) {
      throw new Error("Separator isn't tracked.");
    }

    separatorCleanup();
    separatorCleanups.delete(component);
  };

  const watchCleanup = watchComponents({
    editorAPI,
    componentName: componentsName.separator,
    onAttach: (component) => {
      attachSeparator(component);
    },
    onDetach: (component) => {
      detachSeparator(component);
    },
  });

  return () => {
    watchCleanup();
  };
};
