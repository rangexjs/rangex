import {
  type BlockComponent,
  type EditorElement,
  snapshotIndexChangeEventType,
} from "@rangex/core";

import { codeBlockStorageFallbacks, ensureCodeBlockStorage } from "#components/CodeBlock";
import { componentsName } from "#constants";
import {
  createAnchoredOverlayController,
  createHoverOverlayTrigger,
  watchComponents,
} from "#engine-links";
import { createEmitter, type DerivedStateSource } from "#utilities";

import { handleCodeBlockCommands } from "./HandleCodeBlockCommands";
import type {
  WatchCodeBlockHandlesParams,
  WatchCodeBlockHandlesResult,
} from "./WatchCodeBlockHandles-types";

const quickActionsAnchorStyle = {
  top: "calc(anchor(top) + 4px)",
  right: "calc(anchor(right) + 4px)",
};

/*
 * Gives every code block in the RootEditable a handle while it's there: binds its language/theme to the block's storage
 * (including undo/redo and the handle's own changes), wires its commands and creates its quick actions element, shown
 * while the block or the element is hovered. All of them are removed when the block leaves. Returns a cleanup function.
 */
export const watchCodeBlockHandles = ({
  configPort,
  editorAPI,
  codeHighlighter,
}: WatchCodeBlockHandlesParams): WatchCodeBlockHandlesResult => {
  const codeBlockCleanups = new Map<BlockComponent, () => void>();

  const snapshotIndexSource: DerivedStateSource = {
    subscribe(callback) {
      const unsubscribe = editorAPI.subscribeEditorEvent({
        type: snapshotIndexChangeEventType,
        callback: () => {
          callback();
        },
      });

      return unsubscribe;
    },
  };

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
      sources: [snapshotIndexSource, storageChangeEmitter],
    });

    const themeCleanup = configHandle.bindTheme({
      compute: () => {
        const storage = getStorage();

        return storage.theme;
      },
      sources: [snapshotIndexSource, storageChangeEmitter],
    });

    const commandsCleanup = handleCodeBlockCommands({
      configHandle,
      editorAPI,
      codeHighlighter,
      onStorageChange: () => {
        storageChangeEmitter.emit();
      },
    });

    const quickActionsElement = configHandle.createQuickActionsElement();

    const quickActionsToggleEmitter = createEmitter<() => void>();

    const quickActionsController = createAnchoredOverlayController({
      element: quickActionsElement,
      options: {
        lightDismiss: false,
        closeOnEscape: false,
        onToggle: () => {
          quickActionsToggleEmitter.emit();
        },
      },
    });

    const isQuickActionsOpenCleanup = configHandle.bindIsQuickActionsOpen({
      compute: () => quickActionsController.isOpen,
      sources: [quickActionsToggleEmitter],
    });

    const hoverOverlayTrigger = createHoverOverlayTrigger({
      editorAPI,
      when: (element: EditorElement): element is BlockComponent => element === component,
      overlays: [quickActionsElement],
      onShow() {
        quickActionsController.show(component, {
          clear: true,
          position: "absolute",
          ...quickActionsAnchorStyle,
        });
      },
      onClose() {
        quickActionsController.hide({});
      },
    });

    codeBlockCleanups.set(component, () => {
      hoverOverlayTrigger.cleanup();
      quickActionsController.hide({});
      quickActionsController.cleanup();
      configHandle.removeQuickActionsElement();
      isQuickActionsOpenCleanup();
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
