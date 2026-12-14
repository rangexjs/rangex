import {
  contentLineRole,
  contentLineRoleSelector,
  listRole,
  listRoleSelector,
  snapshotIndexChangeEventType,
} from "@rangex/core";

import {
  codeBlockStorageFallbacks,
  ensureCodeBlockStorage,
  ensureNodeCodeBlockStorage,
  validateCodeBlockLanguage,
  validateCodeBlockTheme,
} from "#components/CodeBlock";
import { createEmitter, type DerivedStateSource } from "#utilities";

import type { HandleCodeBlockStateParams, IsHighlightedParams } from "./HandleCodeBlockState-types";

const isHighlighted = ({ language, theme }: IsHighlightedParams) =>
  language !== null && theme !== null;

/*
 * Binds the port's language/theme to the current code block (including undo/redo) and wires language/theme
 * changes and plain-text export to it, re-highlighting and registering a snapshot boundary on
 * change. An invalid language or theme is ignored, as a snapshot saved with it couldn't be loaded.
 * Returns a cleanup function.
 *
 * Note: a code block is highlighted only when both a language and a theme are set. The snapshot boundary
 * is skipped when it is unhighlighted both before and after the change, since nothing visibly changes.
 */
export const handleCodeBlockState = ({
  configPort,
  editorAPI,
  codeHighlighter,
}: HandleCodeBlockStateParams) => {
  const storageChangeEmitter = createEmitter<() => void>();

  const currentComponentSource: DerivedStateSource = {
    subscribe(callback) {
      const unsubscribe = configPort.onCurrentComponentUpdate(() => {
        callback();
      });

      return unsubscribe;
    },
  };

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

  const sources = [currentComponentSource, snapshotIndexSource, storageChangeEmitter];

  const getCurrentStorage = () => {
    const { currentComponent } = configPort;

    if (!currentComponent) {
      return null;
    }

    const storage = ensureCodeBlockStorage({
      storage: currentComponent.$$customStorage,
      fallbacks: codeBlockStorageFallbacks,
    });

    return storage;
  };

  const languageCleanup = configPort.bindLanguage({
    compute: () => {
      const storage = getCurrentStorage();

      if (!storage) {
        return null;
      }

      return storage.language;
    },
    sources,
  });

  const themeCleanup = configPort.bindTheme({
    compute: () => {
      const storage = getCurrentStorage();

      if (!storage) {
        return null;
      }

      return storage.theme;
    },
    sources,
  });

  const unsubscribeLanguageChange = configPort.onChangeLanguage((language) => {
    const currentCodeBlock = configPort.currentComponent;
    if (!currentCodeBlock) {
      return;
    }

    const languageMismatch = validateCodeBlockLanguage({ language });

    if (languageMismatch) {
      console.warn(languageMismatch);
      return;
    }

    const storage = ensureNodeCodeBlockStorage({
      blockComponent: currentCodeBlock,
      fallbacks: codeBlockStorageFallbacks,
    });

    const hadHighlight = isHighlighted(storage);

    codeHighlighter.update({
      blockComponent: currentCodeBlock,
      language,
      theme: storage.theme,
    });
    storageChangeEmitter.emit();

    const hasHighlight = isHighlighted({ language, theme: storage.theme });

    if (hadHighlight || hasHighlight) {
      const snapshotTimeline = editorAPI.getSnapshotTimeline();

      snapshotTimeline.registerSnapshotBoundary();
    }
  });

  const unsubscribeThemeChange = configPort.onChangeTheme((theme) => {
    const currentCodeBlock = configPort.currentComponent;
    if (!currentCodeBlock) {
      return;
    }

    const themeMismatch = validateCodeBlockTheme({ theme });

    if (themeMismatch) {
      console.warn(themeMismatch);
      return;
    }

    const storage = ensureNodeCodeBlockStorage({
      blockComponent: currentCodeBlock,
      fallbacks: codeBlockStorageFallbacks,
    });

    const hadHighlight = isHighlighted(storage);

    codeHighlighter.update({
      blockComponent: currentCodeBlock,
      language: storage.language,
      theme,
    });
    storageChangeEmitter.emit();

    const hasHighlight = isHighlighted({ language: storage.language, theme });

    if (hadHighlight || hasHighlight) {
      const snapshotTimeline = editorAPI.getSnapshotTimeline();

      snapshotTimeline.registerSnapshotBoundary();
    }
  });

  configPort.registerPlainTextProvider(() => {
    const currentCodeBlock = configPort.currentComponent;

    if (!currentCodeBlock) {
      return [];
    }

    const list = currentCodeBlock.$$querySelector(listRoleSelector);

    if (list?.$$editorRole !== listRole) {
      throw new Error("List's type is invalid.");
    }

    const lines: string[] = [];

    for (const listItem of list.$$children) {
      const contentLine = listItem.$$querySelector(contentLineRoleSelector);

      if (contentLine?.$$editorRole !== contentLineRole) {
        throw new Error("ContentLine's type is invalid.");
      }

      lines.push(
        editorAPI.getPlainText({
          fromNode: contentLine,
          fromOffset: 0,
          toNode: contentLine,
          toOffset: contentLine.$$childNodes.length,
        }),
      );
    }

    return lines;
  });

  return () => {
    languageCleanup();
    themeCleanup();
    unsubscribeLanguageChange();
    unsubscribeThemeChange();
  };
};
