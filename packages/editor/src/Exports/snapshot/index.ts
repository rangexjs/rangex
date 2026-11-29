export type { FailedStoredSnapshotValidation, SnapshotLimits, StoredSnapshot } from "@rangex/core";
export { migrateStoredSnapshot } from "@rangex/core";
export type { RootType } from "#constants";
export type { CreateRootAttrValidatorsParams } from "#dom-attrs";
export type {
  FileSource,
  GetFileSourcesParams,
  GetFileSourcesResult,
  SnapshotComponents,
  SnapshotRoot,
  SnapshotSchema,
  SnapshotView,
  StorageValidationFailed,
  StorageValidationFailedFallback,
  StorageValidationFailedReject,
  ValidateSnapshotFailed,
  ValidateSnapshotParams,
  ValidateSnapshotResult,
  ValidateSnapshotSucceeded,
  ValidateStorageFn,
  ValidateStorageParams,
  ValidateStorageResult,
} from "#snapshot";
export { createHTMLView, createSnapshotView, getFileSources, validateSnapshot } from "#snapshot";
export type {
  AudioStorage,
  CodeBlockStorage,
  FileId,
  ImageStorage,
  MentionStorage,
  RootStorage,
  TemplateVariableStorage,
  VideoStorage,
} from "#storage";
export type { LoadSnapshotResult } from "#rangex-editor";
