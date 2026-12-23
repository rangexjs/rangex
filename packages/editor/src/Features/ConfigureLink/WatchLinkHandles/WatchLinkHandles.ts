import {
  contentLineRole,
  contentLineRoleSelector,
  createContentLine,
  createFormattableTexts,
  type InlineComponent,
} from "@rangex/core";

import {
  getLinkParts,
  linkAttrsShape,
  normalizeLinkAttrs,
  validateLinkDisplayText,
} from "#components/Link";
import { componentsName } from "#constants";
import { watchComponents } from "#engine-links";
import { createEmitter } from "#utilities";

import {
  handleComponentUnwrap,
  handleDOMAttrs,
  handleInlineMenuAppearance,
} from "../../_Utilities";
import type {
  HandleLinkDisplayTextParams,
  WatchLinkHandlesParams,
  WatchLinkHandlesResult,
} from "./WatchLinkHandles-types";

const getLinkContentLine = (link: InlineComponent) => {
  const contentLine = link.$$querySelector(contentLineRoleSelector);

  if (contentLine?.$$editorRole !== contentLineRole) {
    throw new Error("Link is missing its ContentLine.");
  }

  return contentLine;
};

/*
 * Binds a link handle's displayText to the link's own content, recomputed whenever its content changes. Registers its
 * set: it replaces the link's content in place, moves the caret to the end of it and registers a snapshot boundary. An
 * invalid display text is ignored. Returns a cleanup function.
 */
const handleLinkDisplayText = ({
  configHandle,
  component,
  editorAPI,
}: HandleLinkDisplayTextParams) => {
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

      const contentLine = getLinkContentLine(component);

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

  const unsubscribeSetDisplayText = configHandle.onSetDisplayText((displayText) => {
    if (!component.$$rootEditable) {
      console.warn("The link isn't in the editor.");
      return;
    }

    const displayTextMismatch = validateLinkDisplayText({ displayText });

    if (displayTextMismatch) {
      console.warn("handleLinkDisplayText: displayText is invalid.", displayTextMismatch);
      return;
    }

    const contentLine = getLinkContentLine(component);

    const createdContentLine = createContentLine({
      localName: "span",
      childNodes: [...createFormattableTexts({ data: displayText })],
    });

    const snapshotTimeline = editorAPI.getSnapshotTimeline();

    snapshotTimeline.syncCurrentSnapshotSelection();

    contentLine.$$replaceWith(createdContentLine);

    const selection = editorAPI.getEditorSelection();

    selection.setBoundaryPoints({
      fromNode: createdContentLine,
      fromOffset: createdContentLine.$$childNodes.length,
      toNode: createdContentLine,
      toOffset: createdContentLine.$$childNodes.length,
    });

    snapshotTimeline.registerSnapshotBoundary();

    editorAPI.focus();
  });

  return () => {
    unsubscribeSetDisplayText();
    displayTextCleanup();
    observer.disconnect();
  };
};

/*
 * Gives every link in the RootEditable a handle while it's there: binds its domAttrs and displayText to the link, wires
 * its unwrap and creates its inline menu, attached to the inline menu triggers. All of them are removed when the link
 * leaves. Returns a cleanup function.
 */
export const watchLinkHandles = ({
  configPort,
  editorAPI,
  attrValidators,
  inlineMenuTriggers,
}: WatchLinkHandlesParams): WatchLinkHandlesResult => {
  const linkCleanups = new Map<InlineComponent, () => void>();

  const attachLink = (component: InlineComponent) => {
    const configHandle = configPort.createHandle(component);

    const domAttrsCleanup = handleDOMAttrs({
      configPort: configHandle,
      component,
      editorAPI,
      componentAttrsShape: linkAttrsShape,
      componentAttrValidators: attrValidators,
      normalizeDOMAttrs: normalizeLinkAttrs,
      resolveElements: (link) => getLinkParts({ link }),
    });

    const displayTextCleanup = handleLinkDisplayText({ configHandle, component, editorAPI });

    const unwrapCleanup = handleComponentUnwrap({
      port: configHandle,
      editorAPI,
      getComponent: () => component,
    });

    const inlineMenu = handleInlineMenuAppearance({
      configPort: configHandle,
      editorAPI,
      getAnchors: () => {
        const parts = getLinkParts({ link: component });

        return parts;
      },
    });

    inlineMenuTriggers.attach(component, inlineMenu);

    linkCleanups.set(component, () => {
      inlineMenuTriggers.detach(component);
      inlineMenu.cleanup();
      unwrapCleanup();
      displayTextCleanup();
      domAttrsCleanup();
    });
  };

  const detachLink = (component: InlineComponent) => {
    const linkCleanup = linkCleanups.get(component);

    if (!linkCleanup) {
      throw new Error("Link isn't tracked.");
    }

    linkCleanup();
    linkCleanups.delete(component);
  };

  const watchCleanup = watchComponents({
    editorAPI,
    componentName: componentsName.link,
    onAttach: (component) => {
      attachLink(component);
    },
    onDetach: (component) => {
      detachLink(component);
    },
  });

  return () => {
    watchCleanup();
  };
};
