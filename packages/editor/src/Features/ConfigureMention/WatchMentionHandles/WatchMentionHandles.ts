import { contentLineRole, contentLineRoleSelector, type InlineComponent } from "@rangex/core";

import { ensureMentionStorage } from "#components/Mention";
import { componentsName } from "#constants";
import { watchComponents } from "#engine-links";
import { createEmitter } from "#utilities";

import { handleComponentUnwrap, handleQuickActionsAppearance } from "../../_Utilities";
import type {
  HandleMentionStatesParams,
  WatchMentionHandlesParams,
  WatchMentionHandlesResult,
} from "./WatchMentionHandles-types";

const quickActionsAnchorStyle = {
  top: "calc(anchor(bottom) + 4px)",
  left: "anchor(left)",
};

const getMentionContentLine = (mention: InlineComponent) => {
  const contentLine = mention.$$querySelector(contentLineRoleSelector);

  if (contentLine?.$$editorRole !== contentLineRole) {
    throw new Error("Mention is missing its ContentLine.");
  }

  return contentLine;
};

/*
 * Binds a mention handle's userId to the mention's storage, recomputed on every snapshot, and its displayText to the
 * mention's own content, recomputed whenever its content changes. Returns a cleanup function.
 */
const handleMentionStates = ({
  configHandle,
  component,
  editorAPI,
  editorStore,
}: HandleMentionStatesParams) => {
  const userIdCleanup = configHandle.bindUserId({
    compute: () => {
      const storage = ensureMentionStorage({
        storage: component.$$customStorage,
        fallbacks: { userId: "" },
      });

      return storage.userId;
    },
    sources: [editorStore.snapshotIndex],
  });

  const contentChangeEmitter = createEmitter<() => void>();

  const observer = new MutationObserver(() => {
    contentChangeEmitter.emit();
  });

  observer.observe(component, { subtree: true, childList: true, characterData: true });

  const displayTextCleanup = configHandle.bindDisplayText({
    compute: () => {
      if (!component.$$rootEditable) {
        return "";
      }

      const contentLine = getMentionContentLine(component);

      const displayText = editorAPI.getPlainText({
        fromNode: contentLine,
        fromOffset: 0,
        toNode: contentLine,
        toOffset: contentLine.$$childNodes.length,
      });

      return displayText;
    },
    sources: [contentChangeEmitter],
  });

  return () => {
    displayTextCleanup();
    observer.disconnect();
    userIdCleanup();
  };
};

/*
 * Gives every mention in the RootEditable a handle while it's there: binds its userId and displayText to the mention,
 * wires its unwrap and creates its quick actions element, shown below the mention while the mention or the element is
 * hovered. All of them are removed when the mention leaves. Returns a cleanup function.
 */
export const watchMentionHandles = ({
  configPort,
  editorAPI,
  editorStore,
}: WatchMentionHandlesParams): WatchMentionHandlesResult => {
  const mentionCleanups = new Map<InlineComponent, () => void>();

  const attachMention = (component: InlineComponent) => {
    const configHandle = configPort.createHandle(component);

    const statesCleanup = handleMentionStates({ configHandle, component, editorAPI, editorStore });

    const unwrapCleanup = handleComponentUnwrap({
      port: configHandle,
      editorAPI,
      getComponent: () => component,
    });

    const quickActionsCleanup = handleQuickActionsAppearance({
      configPort: configHandle,
      component,
      editorAPI,
      anchorStyle: quickActionsAnchorStyle,
    });

    mentionCleanups.set(component, () => {
      quickActionsCleanup();
      unwrapCleanup();
      statesCleanup();
    });
  };

  const detachMention = (component: InlineComponent) => {
    const mentionCleanup = mentionCleanups.get(component);

    if (!mentionCleanup) {
      throw new Error("Mention isn't tracked.");
    }

    mentionCleanup();
    mentionCleanups.delete(component);
  };

  const watchCleanup = watchComponents({
    editorAPI,
    componentName: componentsName.mention,
    onAttach: (component) => {
      attachMention(component);
    },
    onDetach: (component) => {
      detachMention(component);
    },
  });

  return () => {
    watchCleanup();
  };
};
