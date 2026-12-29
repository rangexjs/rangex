import type { EditorAPI, InlineComponent } from "@rangex/core";

import type { InlineComponentName } from "#constants";
import type { ComponentLookup } from "#engine-links";

import type { InlineMenuAppearance } from "../HandleInlineMenuAppearance";

export interface HandleInlineMenuTriggersParams {
  editorAPI: EditorAPI;
  componentLookup: ComponentLookup;
  componentName: InlineComponentName;
}

export interface CloseInlineMenusParams {
  except: InlineComponent | null;
}

export interface InlineMenuTriggers {
  attach(component: InlineComponent, inlineMenu: InlineMenuAppearance): void;
  detach(component: InlineComponent): void;
  openAfterInsertion(component: InlineComponent): void;
  openByShortcut(component: InlineComponent): boolean;
  cleanup(): void;
}

export type HandleInlineMenuTriggersResult = InlineMenuTriggers;
