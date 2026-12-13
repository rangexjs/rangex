import type { ElementView, NodeView, SnapshotLimits, StoredSnapshot, TextView } from "@rangex/core";

import type { HighlightCodeFn } from "#adapters/CodeBlock";
import type { AccordionItemStorage } from "#components/AccordionItem";
import type { AudioStorage } from "#components/Audio";
import type { BlockQuoteStorage } from "#components/BlockQuote";
import type { CodeBlockStorage } from "#components/CodeBlock";
import type { EmbedStorage } from "#components/Embed";
import type { ImageStorage } from "#components/Image";
import type { LinkStorage } from "#components/Link";
import type { ListStorage } from "#components/List";
import type { MentionStorage } from "#components/Mention";
import type { SeparatorStorage } from "#components/Separator";
import type { SourcePlaceholderStorage } from "#components/SourcePlaceholder";
import type { TableStorage } from "#components/Table";
import type { TemplateVariableStorage } from "#components/TemplateVariable";
import type { TodoListStorage } from "#components/TodoList";
import type { VideoStorage } from "#components/Video";
import type { RootStorage } from "#root";

export type NodeStorage =
  | AccordionItemStorage
  | AudioStorage
  | BlockQuoteStorage
  | CodeBlockStorage
  | EmbedStorage
  | SourcePlaceholderStorage
  | ImageStorage
  | LinkStorage
  | ListStorage
  | MentionStorage
  | RootStorage
  | SeparatorStorage
  | TableStorage
  | TemplateVariableStorage
  | TodoListStorage
  | VideoStorage;

export type HTMLViewStorage = Record<string, NodeStorage>;

export type CreateIdFn = () => string;

export interface HTMLView {
  styles: string;
  html: string;
  storage: HTMLViewStorage;
}

export interface CreateElementParams {
  storage: HTMLViewStorage;
  createId: CreateIdFn;
  elementView: ElementView;
  childNodes: string;
}

export interface CreateTextParams {
  textView: TextView;
}

export interface CreateHTMLTreeParams {
  storage: HTMLViewStorage;
  createId: CreateIdFn;
  nodeView: NodeView;
}

export type CreateHTMLTreeResult = string;

export interface CreateHTMLViewParams {
  storedSnapshot: StoredSnapshot;
  limits: SnapshotLimits;
  styles: string;
  highlightCode?: HighlightCodeFn;
}

export interface CreateHTMLViewResult extends HTMLView {}
