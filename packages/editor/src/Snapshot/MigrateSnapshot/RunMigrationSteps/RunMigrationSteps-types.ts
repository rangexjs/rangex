import type { StoredSnapshot } from "@rangex/core";

export type MigrateFn = (storedSnapshot: StoredSnapshot) => StoredSnapshot;

export interface MigrationStep {
  version: number;
  nextVersion: number;
  migrate: MigrateFn;
}

export interface GetMigrationStepParams {
  version: number;
}

export type GetMigrationStepResult = MigrationStep;

export interface ReadRootVersionParams {
  storedSnapshot: StoredSnapshot;
}

export type ReadRootVersionResult = number;

export interface SetRootVersionParams {
  storedSnapshot: StoredSnapshot;
  version: number;
}

export type SetRootVersionResult = StoredSnapshot;

export interface RunMigrationStepsParams {
  storedSnapshot: StoredSnapshot;
}

export interface RunMigrationStepsResult {
  migratedStoredSnapshot: StoredSnapshot;
  didMigrate: boolean;
}
