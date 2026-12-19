import type { BlockComponent } from "@rangex/core";

import type { GetTodoListPartsResult } from "#components/TodoList";
import type { GetAnchorStyleFn } from "#engine-links";
import type { BindDerivedStateParams, ReadableState } from "#utilities";

import type {
  CreateAdapterParams,
  HandleElementContext,
  MountElementFn,
  QuickActionsRegistryOptions,
  UnwrapConfigPort,
  UnwrapPublicPort,
} from "../_Utilities";
import type { TodoListConfigHandle, TodoListPublicHandle } from "./CreateTodoListHandle";

export type OnInsertCallbackFn = () => void;
export type OnWrapCallbackFn = () => void;

export type QuickActionsElementContext = HandleElementContext<TodoListPublicHandle>;

export type QuickActionsAnchorName = keyof GetTodoListPartsResult;

export type QuickActionsAnchorStyleFn = GetAnchorStyleFn<QuickActionsAnchorName>;

export type MountQuickActionsElementFn = MountElementFn<QuickActionsElementContext>;

export type QuickActionsElementOptions = QuickActionsRegistryOptions<QuickActionsAnchorName>;

export interface TodoListConfigPortProps {
  bindCanInsert(params: BindDerivedStateParams<boolean>): () => void;
  bindCanWrap(params: BindDerivedStateParams<boolean>): () => void;
  bindSelectionActive(params: BindDerivedStateParams<boolean>): () => void;

  onInsert(callback: OnInsertCallbackFn): () => void;
  onWrap(callback: OnWrapCallbackFn): () => void;

  createHandle(component: BlockComponent): TodoListConfigHandle;
}

export interface TodoListConfigPort extends TodoListConfigPortProps, UnwrapConfigPort {}

export interface TodoListPublicPortProps {
  readonly canInsert: ReadableState<boolean>;
  readonly canWrap: ReadableState<boolean>;
  readonly selectionActive: ReadableState<boolean>;

  insert(): void;
  wrap(): void;

  registerQuickActionsElement(
    mount: MountQuickActionsElementFn,
    options?: QuickActionsElementOptions,
  ): void;
}

export interface TodoListPublicPort extends TodoListPublicPortProps, UnwrapPublicPort {}

export interface TodoListAdapter {
  configPort: TodoListConfigPort;
  publicPort: TodoListPublicPort;
}

export interface TodoListSettings {}

export interface CreateTodoListAdapterParams extends CreateAdapterParams<TodoListSettings> {}

export interface CreateTodoListAdapterResult extends TodoListAdapter {}
