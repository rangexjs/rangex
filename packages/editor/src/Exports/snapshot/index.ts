export type {
  FailedStoredSnapshotValidation,
  SnapshotLimits,
  StoredSnapshot,
  UnmigratedStoredSnapshot,
} from "@rangex/core";
export type { RootType } from "#constants";
export type { CreateRootAttrValidatorsParams } from "#dom-attrs";
export type {
  FileSource,
  GetFileSourcesParams,
  GetFileSourcesResult,
  MigrateSnapshotFailed,
  MigrateSnapshotParams,
  MigrateSnapshotResult,
  MigrateSnapshotSucceeded,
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
export {
  createHTMLView,
  createSnapshotView,
  getFileSources,
  migrateSnapshot,
  validateSnapshot,
} from "#snapshot";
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
