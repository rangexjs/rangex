import {
  contentLineRole,
  contentLineRoleSelector,
  createContentLine,
  createFormattableTexts,
  type InlineComponent,
} from "@rangex/core";

import { getLinkParts, linkAttrsShape, normalizeLinkAttrs } from "#components/Link";
import { componentsName } from "#constants";
import {
  createPopoverOverlayController,
  type GetAnchorStyleFn,
  watchComponents,
} from "#engine-links";
import { createEmitter } from "#utilities";

import { handleComponentUnwrap, handleDOMAttrs } from "../../_Utilities";
import type {
  HandleLinkDisplayTextParams,
  LinkHandles,
  TrackedLink,
  WatchLinkHandlesParams,
  WatchLinkHandlesResult,
} from "./WatchLinkHandles-types";

const getLinkMenuAnchorStyle: GetAnchorStyleFn<"link"> = (anchorNames) => ({
  "position-anchor": anchorNames.link,
  position: "fixed",
  margin: "8px 0px 0px 0px",
  "position-area": "center bottom",
});

const getLinkContentLine = (link: InlineComponent) => {
  const contentLine = link.$$querySelector(contentLineRoleSelector);

  if (contentLine?.$$editorRole !== contentLineRole) {
    throw new Error("Link is missing its ContentLine.");
  }

  return contentLine;
};

/*
 * Binds a link handle's displayText to the link's own content, recomputed whenever its content changes. Registers its
 * set: it replaces the link's content in place, moves the caret to the end of it and registers a snapshot boundary.
 * Returns a cleanup function.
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

    const contentLine = getLinkContentLine(component);

    const createdContentLine = createContentLine({
      localName: "span",
      childNodes: [...createFormattableTexts({ data: displayText })],
    });

    contentLine.$$replaceWith(createdContentLine);

    const selection = editorAPI.getEditorSelection();

    selection.setBoundaryPoints({
      fromNode: createdContentLine,
      fromOffset: createdContentLine.$$childNodes.length,
      toNode: createdContentLine,
      toOffset: createdContentLine.$$childNodes.length,
    });

    const snapshotTimeline = editorAPI.getSnapshotTimeline();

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
 * its unwrap and creates its link menu element with its own popover. All of them are removed when the link leaves. The
 * link an insertion set as the internals' afterInsertionLink opens its link menu once it's attached. Returns the link
 * menus' open/close (a link that isn't attached yet is skipped) and a cleanup function.
 */
export const watchLinkHandles = ({
  configPort,
  editorAPI,
  attrValidators,
  internals,
}: WatchLinkHandlesParams): WatchLinkHandlesResult => {
  const trackedLinks = new Map<InlineComponent, TrackedLink>();

  const closeLinkMenus: LinkHandles["closeLinkMenus"] = ({ except }) => {
    for (const [link, trackedLink] of trackedLinks) {
      if (link === except) {
        continue;
      }

      trackedLink.linkMenuController.hide({});
    }
  };

  const openLinkMenu: LinkHandles["openLinkMenu"] = (link) => {
    const trackedLink = trackedLinks.get(link);

    if (!trackedLink) {
      return;
    }

    closeLinkMenus({ except: link });

    trackedLink.linkMenuController.show({ link }, getLinkMenuAnchorStyle);
  };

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

    const linkMenuElement = configHandle.createLinkMenuElement();

    const linkMenuToggleEmitter = createEmitter<() => void>();

    const linkMenuController = createPopoverOverlayController({
      element: linkMenuElement,
      options: {
        lightDismiss: true,
        closeOnEscape: true,
        onToggle: () => {
          linkMenuToggleEmitter.emit();
        },
        onEscape: () => {
          editorAPI.focus();
        },
      },
    });

    const linkMenuOpenCleanup = configHandle.bindLinkMenuOpen({
      compute: () => linkMenuController.isOpen,
      sources: [linkMenuToggleEmitter],
    });

    trackedLinks.set(component, {
      linkMenuController,
      cleanup: () => {
        linkMenuController.hide({});
        linkMenuController.cleanup();
        linkMenuOpenCleanup();
        configHandle.removeLinkMenuElement();
        unwrapCleanup();
        displayTextCleanup();
        domAttrsCleanup();
      },
    });

    if (component === internals.afterInsertionLink) {
      internals.afterInsertionLink = null;

      openLinkMenu(component);
    }
  };

  const detachLink = (component: InlineComponent) => {
    const trackedLink = trackedLinks.get(component);

    if (!trackedLink) {
      throw new Error("Link isn't tracked.");
    }

    trackedLink.cleanup();
    trackedLinks.delete(component);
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

  const linkHandles: LinkHandles = {
    openLinkMenu,

    closeLinkMenus,

    cleanup() {
      watchCleanup();
    },
  };

  return linkHandles;
};
