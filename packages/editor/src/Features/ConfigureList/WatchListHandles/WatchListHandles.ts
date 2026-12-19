import type { BlockComponent } from "@rangex/core";

import { getListParts } from "#components/List";
import { componentsName } from "#constants";
import { watchComponents } from "#engine-links";
import { createEmitter } from "#utilities";

import {
  blockCornerQuickActionsAnchorStyle,
  handleLineRemove,
  handleQuickActionsAppearance,
} from "../../_Utilities";
import { changeListLocalName, getComponentList } from "../_Utilities";
import type { WatchListHandlesParams, WatchListHandlesResult } from "./WatchListHandles-types";

/*
 * Gives every list in the RootEditable a handle while it's there: binds and converts its type, wires its removal and
 * creates its quick actions element, shown while the list or the element is hovered. All of them are removed when the
 * list leaves. Returns a cleanup function.
 */
export const watchListHandles = ({
  configPort,
  editorAPI,
}: WatchListHandlesParams): WatchListHandlesResult => {
  const listCleanups = new Map<BlockComponent, () => void>();

  const attachList = (component: BlockComponent) => {
    const configHandle = configPort.createHandle(component);

    const listChangeEmitter = createEmitter<() => void>();
    const listObserver = new MutationObserver(() => {
      listChangeEmitter.emit();
    });

    listObserver.observe(component, { childList: true });

    const localNameCleanup = configHandle.bindLocalName({
      compute: () => {
        const list = getComponentList({ component });

        return list.$$localName;
      },
      sources: [listChangeEmitter],
    });

    const unsubscribeSetLocalName = configHandle.onSetLocalName((localName) => {
      changeListLocalName({ component, localName, editorAPI });
    });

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
        const parts = getListParts({ blockComponent: component });

        return parts;
      },
      defaultAnchorStyle: blockCornerQuickActionsAnchorStyle,
    });

    listCleanups.set(component, () => {
      quickActionsCleanup();
      removeCleanup();
      unsubscribeSetLocalName();
      localNameCleanup();
      listObserver.disconnect();
    });
  };

  const detachList = (component: BlockComponent) => {
    const listCleanup = listCleanups.get(component);

    if (!listCleanup) {
      throw new Error("List isn't tracked.");
    }

    listCleanup();
    listCleanups.delete(component);
  };

  const watchCleanup = watchComponents({
    editorAPI,
    componentName: componentsName.list,
    onAttach: (component) => {
      attachList(component);
    },
    onDetach: (component) => {
      detachList(component);
    },
  });

  return () => {
    watchCleanup();
  };
};
