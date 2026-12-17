import type { BlockComponent } from "@rangex/core";

import type { Scheduler } from "#utilities";

import type {
  ElementRegistry,
  QuickActionsConfigPort,
  QuickActionsPublicPort,
  RemoveConfigPort,
  RemovePublicPort,
} from "../../_Utilities";

export interface TodoListConfigHandleProps {
  readonly component: BlockComponent;
}

export interface TodoListConfigHandle
  extends TodoListConfigHandleProps, RemoveConfigPort, QuickActionsConfigPort {}

export interface TodoListPublicHandle extends RemovePublicPort, QuickActionsPublicPort {}

export interface CreateTodoListHandleParams {
  component: BlockComponent;
  scheduler: Scheduler;
  quickActionsRegistry: ElementRegistry<TodoListPublicHandle>;
}

export interface CreateTodoListHandleResult extends TodoListConfigHandle {}
