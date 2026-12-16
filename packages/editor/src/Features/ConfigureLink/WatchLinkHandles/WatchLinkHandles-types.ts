import type { EditorAPI, InlineComponent } from "@rangex/core";

import type { LinkConfigHandle, LinkConfigPort } from "#adapters/Link";
import type { LinkAttrValidators } from "#components/Link";
import type { PopoverOverlayController } from "#engine-links";

import type { ConfigureLinkInternals } from "../ConfigureLink-types";

export interface WatchLinkHandlesParams {
  configPort: LinkConfigPort;
  editorAPI: EditorAPI;
  attrValidators: LinkAttrValidators;
  internals: ConfigureLinkInternals;
}

export interface CloseLinkMenusParams {
  except: InlineComponent | null;
}

export interface LinkHandles {
  openLinkMenu(link: InlineComponent): void;
  closeLinkMenus(params: CloseLinkMenusParams): void;
  cleanup(): void;
}

export type WatchLinkHandlesResult = LinkHandles;

export interface TrackedLink {
  linkMenuController: PopoverOverlayController;
  cleanup: () => void;
}

export interface HandleLinkDisplayTextParams {
  configHandle: LinkConfigHandle;
  component: InlineComponent;
  editorAPI: EditorAPI;
}
