import type { EditorAPI } from "@rangex/core";

import type { ComponentsStore } from "#components-store";

export interface LinkMarkdownMatch {
  type: "link";
  fullLength: number;
  text: string;
  url: string;
}

export interface MediaMarkdownMatch {
  type: "media";
  fullLength: number;
  alt: string;
  url: string;
}

export type LinkMarkdownTrigger = LinkMarkdownMatch | MediaMarkdownMatch;

export type MatchLinkTriggerResult = LinkMarkdownTrigger | null;

export interface CanApplyLinkParams {
  componentsStore: ComponentsStore;
  editorAPI: EditorAPI;
}

export interface HandleLinkMarkdownParams {
  componentsStore: ComponentsStore;
  editorAPI: EditorAPI;
}
