import type { FailedStoredSnapshotValidation, SnapshotLimits, StoredSnapshot } from "@rangex/core";

import type { ComponentSchema } from "#components/_Utilities";

import type { SnapshotRoot } from "./ValidateRoot";

/*
 * What a snapshot must be: createEditor validates the snapshot it loads by it, validateSnapshot wherever else one is
 * validated. Its components are the ones the editor has, each created with its settings (e.g. createLinkSchema), which
 * the editor reads too, so the editor and a snapshot follow the same rules.
 */
export interface SnapshotSchema {
  limits: SnapshotLimits;
  root: SnapshotRoot;
  components: ComponentSchema[];
}

export interface ValidateSnapshotParams extends SnapshotSchema {
  storedSnapshot: object;
}

export interface ValidateSnapshotSucceeded {
  isValid: true;
  storedSnapshot: StoredSnapshot;
}

export interface ValidateSnapshotFailed extends FailedStoredSnapshotValidation {
  isValid: false;
}

export type ValidateSnapshotResult = ValidateSnapshotSucceeded | ValidateSnapshotFailed;
