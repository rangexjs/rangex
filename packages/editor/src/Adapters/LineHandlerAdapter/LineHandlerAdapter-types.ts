import type { BlockContentLineLocalName } from "@rangex/core";

import type { BlockComponentName } from "#constants";
import type { AnchorNames, AnchorPositionStyle } from "#engine-links";
import type { BindDerivedStateParams, ReadableState } from "#utilities";

import type {
  CreateAdapterParams,
  DuplicateConfigPort,
  DuplicatePublicPort,
  InsertRootLineConfigPort,
  InsertRootLinePublicPort,
  RemoveConfigPort,
  RemovePublicPort,
  UnwrapConfigPort,
  UnwrapPublicPort,
} from "../_Utilities";
import type { AccordionItemPlacementOption } from "../AccordionItemAdapter";
import type { CodeBlockPlacementOption } from "../CodeBlockAdapter";
import type { ListPlacementOption } from "../ListAdapter";

export type TurnableComponentName = Extract<
  BlockComponentName,
  "accordion-item" | "block-quote" | "code-block" | "list" | "todo-list"
>;

export type TurnIntoAvailability = Record<TurnableComponentName, boolean>;

export type LineLocalNameAvailability = Record<BlockContentLineLocalName, boolean>;

export interface TurnIntoPlacementOptions {
  "accordion-item": AccordionItemPlacementOption;
  "block-quote": object;
  "code-block": CodeBlockPlacementOption;
  list: ListPlacementOption;
  "todo-list": object;
}

export type TurnIntoPlacementOption = {
  [Name in TurnableComponentName]: {
    name: Name;
  } & TurnIntoPlacementOptions[Name];
}[TurnableComponentName];

export type LineHandlerAnchorName = "line" | "rootEditable";

export type LineHandlerAnchorStyleFn = (
  anchorNames: AnchorNames<LineHandlerAnchorName>,
) => Omit<AnchorPositionStyle, "position">;

export interface LineHandlerOptions {
  getAnchorStyle?: LineHandlerAnchorStyleFn;
  hideDelayMs?: number;
}

export type OnDragStartCallbackFn = (dragEvent: DragEvent) => void;
export type OnTurnIntoCallbackFn = (params: TurnIntoPlacementOption) => void;
export type OnSetLineLocalNameCallbackFn = (localName: BlockContentLineLocalName) => void;

export interface LineHandlerConfigPortProps {
  readonly element: HTMLDivElement;

  getLineHandlerOptions(): Required<LineHandlerOptions>;

  bindTurnIntoAvailability(params: BindDerivedStateParams<TurnIntoAvailability>): () => void;
  bindLineLocalNameAvailability(
    params: BindDerivedStateParams<LineLocalNameAvailability>,
  ): () => void;
  bindCanRemove(params: BindDerivedStateParams<boolean>): () => void;
  bindCanDuplicate(params: BindDerivedStateParams<boolean>): () => void;
  bindCanUnwrap(params: BindDerivedStateParams<boolean>): () => void;

  onDragStart(callback: OnDragStartCallbackFn): () => void;
  onTurnInto(callback: OnTurnIntoCallbackFn): () => void;
  onSetLineLocalName(callback: OnSetLineLocalNameCallbackFn): () => void;
}

export interface LineHandlerConfigPort
  extends
    LineHandlerConfigPortProps,
    RemoveConfigPort,
    UnwrapConfigPort,
    DuplicateConfigPort,
    InsertRootLineConfigPort {}

export interface LineHandlerPublicPortProps {
  readonly element: HTMLDivElement;

  readonly turnIntoAvailability: ReadableState<TurnIntoAvailability>;
  readonly lineLocalNameAvailability: ReadableState<LineLocalNameAvailability>;
  readonly canRemove: ReadableState<boolean>;
  readonly canDuplicate: ReadableState<boolean>;
  readonly canUnwrap: ReadableState<boolean>;

  setOptions(options: LineHandlerOptions): void;

  dragStart(dragEvent: DragEvent): void;
  turnInto(params: TurnIntoPlacementOption): void;
  setLineLocalName(localName: BlockContentLineLocalName): void;
}

export interface LineHandlerPublicPort
  extends
    LineHandlerPublicPortProps,
    RemovePublicPort,
    UnwrapPublicPort,
    DuplicatePublicPort,
    InsertRootLinePublicPort {}

export interface LineHandlerAdapter {
  configPort: LineHandlerConfigPort;
  publicPort: LineHandlerPublicPort;
}

export interface LineHandlerAdapterInternals {
  options: LineHandlerOptions | null;
}

export interface LineHandlerSettings {}

export interface CreateLineHandlerAdapterParams extends CreateAdapterParams<LineHandlerSettings> {}

export interface CreateLineHandlerAdapterResult extends LineHandlerAdapter {}
