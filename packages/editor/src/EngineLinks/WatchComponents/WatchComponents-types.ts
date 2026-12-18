import type { BlockComponent, EditorAPI, InlineComponent } from "@rangex/core";

import type { BlockComponentName, ComponentName, InlineComponentName } from "#constants";

export type WatchedComponentByName<Name extends ComponentName> = Name extends BlockComponentName
  ? BlockComponent
  : Name extends InlineComponentName
    ? InlineComponent
    : never;

export type OnComponentAttachCallbackFn<Name extends ComponentName> = (
  component: WatchedComponentByName<Name>,
) => void;

export type OnComponentDetachCallbackFn<Name extends ComponentName> = (
  component: WatchedComponentByName<Name>,
) => void;

export interface WatchComponentsParams<Name extends ComponentName> {
  editorAPI: EditorAPI;
  componentName: Name;
  onAttach: OnComponentAttachCallbackFn<Name>;
  onDetach: OnComponentDetachCallbackFn<Name>;
}

export type WatchComponentsResult = () => void;
