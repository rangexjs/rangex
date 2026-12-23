import type { BlockComponent } from "@rangex/core";

import type { AudioAttrs, AudioAttrsPatch, AudioParamsMismatches } from "#components/Audio";
import type { EmbedAttrs, EmbedAttrsPatch, EmbedParamsMismatches } from "#components/Embed";
import type { ImageAttrs, ImageAttrsPatch, ImageParamsMismatches } from "#components/Image";
import type { VideoAttrs, VideoAttrsPatch, VideoParamsMismatches } from "#components/Video";
import type { FileId } from "#storage";
import type { BindDerivedStateParams, ReadableState } from "#utilities";

import type {
  CreateAdapterParams,
  HandleElementContext,
  MountElementFn,
  SourceType,
} from "../_Utilities";
import type {
  SourcePlaceholderConfigHandle,
  SourcePlaceholderPublicHandle,
} from "./CreateSourcePlaceholderHandle";

/*
 * The values each source type's component is placed with: every attribute, and for an image, video or audio its file's id
 * in the app's storage, or null when it isn't an uploaded file.
 */
export interface SourcePlacementOptionByType {
  image: { attrs: ImageAttrs; fileId: FileId };
  video: { attrs: VideoAttrs; fileId: FileId };
  audio: { attrs: AudioAttrs; fileId: FileId };
  embed: { attrs: EmbedAttrs };
}

export interface SourcePartialPlacementOptionByType {
  image: { attrs?: ImageAttrsPatch; fileId?: FileId };
  video: { attrs?: VideoAttrsPatch; fileId?: FileId };
  audio: { attrs?: AudioAttrsPatch; fileId?: FileId };
  embed: { attrs?: EmbedAttrsPatch };
}

/*
 * A source type with its placement option. A union of tuples, so the option always belongs to the type.
 */
export type SourcePlacementParams = {
  [Type in SourceType]: [type: Type, option: SourcePlacementOptionByType[Type]];
}[SourceType];

export type SourcePartialPlacementParams = {
  [Type in SourceType]: [type: Type, option: SourcePartialPlacementOptionByType[Type]];
}[SourceType];

export type OnInsertCallbackFn = () => void;

export type ValidateSourceResult =
  | ImageParamsMismatches
  | VideoParamsMismatches
  | AudioParamsMismatches
  | EmbedParamsMismatches
  | null;

export type ValidateSourceProviderFn = (params: SourcePlacementParams) => ValidateSourceResult;
export type ValidatePartialSourceProviderFn = (
  params: SourcePartialPlacementParams,
) => ValidateSourceResult;

export type SlottedElementContext = HandleElementContext<SourcePlaceholderPublicHandle>;

export type MountSlottedElementFn = MountElementFn<SlottedElementContext>;

export interface SourcePlaceholderConfigPortProps {
  bindCanInsert(params: BindDerivedStateParams<boolean>): () => void;

  onInsert(callback: OnInsertCallbackFn): () => void;

  registerValidateSource(provider: ValidateSourceProviderFn): void;
  registerValidatePartialSource(provider: ValidatePartialSourceProviderFn): void;

  createHandle(component: BlockComponent): SourcePlaceholderConfigHandle;
}

export interface SourcePlaceholderConfigPort extends SourcePlaceholderConfigPortProps {}

export interface SourcePlaceholderPublicPortProps {
  readonly canInsert: ReadableState<boolean>;
  readonly supportedSourceTypes: SourceType[];

  insert(): void;

  validateSource(...params: SourcePlacementParams): ValidateSourceResult;
  validatePartialSource(...params: SourcePartialPlacementParams): ValidateSourceResult;

  registerSlottedElement(mount: MountSlottedElementFn): void;
}

export interface SourcePlaceholderPublicPort extends SourcePlaceholderPublicPortProps {}

export interface SourcePlaceholderAdapter {
  configPort: SourcePlaceholderConfigPort;
  publicPort: SourcePlaceholderPublicPort;
}

export interface SourcePlaceholderSettings {}

export interface CreateSourcePlaceholderAdapterParams extends CreateAdapterParams<SourcePlaceholderSettings> {}

export interface CreateSourcePlaceholderAdapterResult extends SourcePlaceholderAdapter {}
