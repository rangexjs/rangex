import type {
  FailedStoredSnapshotValidation,
  SnapshotLimits,
  StoredSnapshot,
  UnmigratedStoredSnapshot,
} from "@rangex/core";

export interface MigrateSnapshotParams {
  storedSnapshot: UnmigratedStoredSnapshot;
  limits: SnapshotLimits;
}

export interface MigrateSnapshotSucceeded {
  isValid: true;
  didMigrate: boolean;
  storedSnapshot: StoredSnapshot;
}

export interface MigrateSnapshotFailed extends FailedStoredSnapshotValidation {
  isValid: false;
}

export type MigrateSnapshotResult = MigrateSnapshotSucceeded | MigrateSnapshotFailed;
