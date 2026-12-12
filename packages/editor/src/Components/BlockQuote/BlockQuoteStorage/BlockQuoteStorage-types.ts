import type { BlockComponent } from "@rangex/core";

import type { BlockQuoteId } from "#storage";

export type BlockQuoteStorage = {
  id: BlockQuoteId;
};

export type CreateBlockQuoteStorageResult = BlockQuoteStorage;

export interface EnsureBlockQuoteStorageParams {
  storage: unknown;
}

export type EnsureBlockQuoteStorageResult = BlockQuoteStorage;

export interface EnsureNodeBlockQuoteStorageParams {
  blockComponent: BlockComponent;
}

export type EnsureNodeBlockQuoteStorageResult = BlockQuoteStorage;
