import type { BlockContentLineLocalName, EditorAPI } from "@rangex/core";

import type { CommandMenuConfigPort, CommandMenuItemValue } from "#adapters/CommandMenu";
import type { BlockComponentName } from "#constants";
import type { EditorStore } from "#editor-store";
import type { BlockComponentPlacement } from "#engine-links";

export type BlockComponentItemValue = Exclude<CommandMenuItemValue, BlockContentLineLocalName>;

export type BlockComponentItems = Record<BlockComponentItemValue, BlockComponentName>;

export interface IsItemAvailableParams {
  value: CommandMenuItemValue;
  editorAPI: EditorAPI;
  blockComponentPlacement: BlockComponentPlacement;
}

export type IsItemAvailableResult = boolean;

export interface HandleCommandMenuAvailableItemsParams {
  configPort: CommandMenuConfigPort;
  editorAPI: EditorAPI;
  editorStore: EditorStore;
  blockComponentPlacement: BlockComponentPlacement;
}
