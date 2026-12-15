import {
  blockComponentLineRole,
  contentLineRole,
  contentLineRoleSelector,
  listRole,
  listRoleSelector,
} from "@rangex/core";

import {
  codeBlockStorageFallbacks,
  ensureNodeCodeBlockStorage,
  validateCodeBlockLanguage,
  validateCodeBlockTheme,
} from "#components/CodeBlock";

import { handleLineRemove } from "../../../_Utilities";
import type {
  HandleCodeBlockCommandsParams,
  HandleCodeBlockCommandsResult,
  IsHighlightedParams,
} from "./HandleCodeBlockCommands-types";

const isHighlighted = ({ language, theme }: IsHighlightedParams) =>
  language !== null && theme !== null;

/*
 * Wires one code block's language/theme changes, plain-text export and removal to its handle: a valid change is stored,
 * re-highlighted and reported by onStorageChange, and registers a snapshot boundary. An invalid language or theme is
 * ignored, as a snapshot saved with it couldn't be loaded. Removal removes the block's line. Returns a cleanup
 * function.
 *
 * Note: a code block is highlighted only when both a language and a theme are set. The snapshot boundary is skipped
 * when it is unhighlighted both before and after the change, since nothing visibly changes.
 */
export const handleCodeBlockCommands = ({
  configHandle,
  editorAPI,
  codeHighlighter,
  onStorageChange,
}: HandleCodeBlockCommandsParams): HandleCodeBlockCommandsResult => {
  const { component } = configHandle;

  const unsubscribeLanguageChange = configHandle.onChangeLanguage((language) => {
    const languageMismatch = validateCodeBlockLanguage({ language });

    if (languageMismatch) {
      console.warn(languageMismatch);
      return;
    }

    const storage = ensureNodeCodeBlockStorage({
      blockComponent: component,
      fallbacks: codeBlockStorageFallbacks,
    });

    const hadHighlight = isHighlighted(storage);

    codeHighlighter.update({ blockComponent: component, language, theme: storage.theme });
    onStorageChange();

    const hasHighlight = isHighlighted({ language, theme: storage.theme });

    if (hadHighlight || hasHighlight) {
      const snapshotTimeline = editorAPI.getSnapshotTimeline();

      snapshotTimeline.registerSnapshotBoundary();
    }
  });

  const unsubscribeThemeChange = configHandle.onChangeTheme((theme) => {
    const themeMismatch = validateCodeBlockTheme({ theme });

    if (themeMismatch) {
      console.warn(themeMismatch);
      return;
    }

    const storage = ensureNodeCodeBlockStorage({
      blockComponent: component,
      fallbacks: codeBlockStorageFallbacks,
    });

    const hadHighlight = isHighlighted(storage);

    codeHighlighter.update({ blockComponent: component, language: storage.language, theme });
    onStorageChange();

    const hasHighlight = isHighlighted({ language: storage.language, theme });

    if (hadHighlight || hasHighlight) {
      const snapshotTimeline = editorAPI.getSnapshotTimeline();

      snapshotTimeline.registerSnapshotBoundary();
    }
  });

  configHandle.registerPlainTextProvider(() => {
    const list = component.$$querySelector(listRoleSelector);

    if (list?.$$editorRole !== listRole) {
      throw new Error("List's type is invalid.");
    }

    const lines: string[] = [];

    for (const listItem of list.$$children) {
      const contentLine = listItem.$$querySelector(contentLineRoleSelector);

      if (contentLine?.$$editorRole !== contentLineRole) {
        throw new Error("ContentLine's type is invalid.");
      }

      const line = editorAPI.getPlainText({
        fromNode: contentLine,
        fromOffset: 0,
        toNode: contentLine,
        toOffset: contentLine.$$childNodes.length,
      });

      lines.push(line);
    }

    return lines;
  });

  const removeCleanup = handleLineRemove({
    port: configHandle,
    editorAPI,
    getCurrentLine: () => {
      const line = component.$$parentElement;

      if (line?.$$editorRole !== blockComponentLineRole) {
        return null;
      }

      return line;
    },
  });

  return () => {
    unsubscribeLanguageChange();
    unsubscribeThemeChange();
    removeCleanup();
  };
};
