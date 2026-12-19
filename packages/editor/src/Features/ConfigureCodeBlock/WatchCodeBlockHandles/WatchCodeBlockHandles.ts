import type { BlockComponent } from "@rangex/core";

import {
  codeBlockStorageFallbacks,
  ensureCodeBlockStorage,
  getCodeBlockParts,
} from "#components/CodeBlock";
import { componentsName } from "#constants";
import { watchComponents } from "#engine-links";
import { createEmitter } from "#utilities";

import { blockCornerQuickActionsAnchorStyle, handleQuickActionsAppearance } from "../../_Utilities";
import { handleCodeBlockCommands } from "./HandleCodeBlockCommands";
import type {
  WatchCodeBlockHandlesParams,
  WatchCodeBlockHandlesResult,
} from "./WatchCodeBlockHandles-types";

/*
 * Gives every code block in the RootEditable a handle while it's there: binds its language/theme to the block's storage
 * (including undo/redo and the handle's own changes), wires its commands and creates its quick actions element, shown
 * while the block or the element is hovered. All of them are removed when the block leaves. Returns a cleanup function.
 */
export const watchCodeBlockHandles = ({
  configPort,
  editorAPI,
  editorStore,
  codeHighlighter,
}: WatchCodeBlockHandlesParams): WatchCodeBlockHandlesResult => {
  const codeBlockCleanups = new Map<BlockComponent, () => void>();

  const attachCodeBlock = (component: BlockComponent) => {
    const configHandle = configPort.createHandle(component);

    const storageChangeEmitter = createEmitter<() => void>();

    const getStorage = () => {
      const storage = ensureCodeBlockStorage({
        storage: component.$$customStorage,
        fallbacks: codeBlockStorageFallbacks,
      });

      return storage;
    };

    const languageCleanup = configHandle.bindLanguage({
      compute: () => {
        const storage = getStorage();

        return storage.language;
      },
      sources: [editorStore.snapshotIndex, storageChangeEmitter],
    });

    const themeCleanup = configHandle.bindTheme({
      compute: () => {
        const storage = getStorage();

        return storage.theme;
      },
      sources: [editorStore.snapshotIndex, storageChangeEmitter],
    });

    const commandsCleanup = handleCodeBlockCommands({
      configHandle,
      editorAPI,
      codeHighlighter,
      onStorageChange: () => {
        storageChangeEmitter.emit();
      },
    });

    const quickActionsCleanup = handleQuickActionsAppearance({
      configPort: configHandle,
      component,
      editorAPI,
      getAnchors: () => {
        const parts = getCodeBlockParts({ blockComponent: component });

        return parts;
      },
      defaultAnchorStyle: blockCornerQuickActionsAnchorStyle,
    });

    codeBlockCleanups.set(component, () => {
      quickActionsCleanup();
      commandsCleanup();
      languageCleanup();
      themeCleanup();
    });
  };

  const detachCodeBlock = (component: BlockComponent) => {
    const codeBlockCleanup = codeBlockCleanups.get(component);

    if (!codeBlockCleanup) {
      throw new Error("CodeBlock isn't tracked.");
    }

    codeBlockCleanup();
    codeBlockCleanups.delete(component);
  };

  const watchCleanup = watchComponents({
    editorAPI,
    componentName: componentsName.codeBlock,
    onAttach: (component) => {
      attachCodeBlock(component);
    },
    onDetach: (component) => {
      detachCodeBlock(component);
    },
  });

  return () => {
    watchCleanup();
  };
};
