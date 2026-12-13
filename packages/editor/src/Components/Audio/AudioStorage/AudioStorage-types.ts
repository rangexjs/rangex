import type { BlockComponent } from "@rangex/core";

import type { AudioId, FileId } from "#storage";

export type AudioStorage = {
  id: AudioId;
  fileId: FileId;
};

export interface CreateAudioStorageParams {
  fileId: FileId;
}

export type CreateAudioStorageResult = AudioStorage;

export interface EnsureAudioStorageParams {
  storage: unknown;
}

export type EnsureAudioStorageResult = AudioStorage;

export interface EnsureNodeAudioStorageParams {
  blockComponent: BlockComponent;
}

export type EnsureNodeAudioStorageResult = AudioStorage;
