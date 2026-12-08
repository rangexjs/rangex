import { migrateStoredSnapshot } from "@rangex/core";

import { ensureSanitizerConfigured } from "#sanitizer";

import type { MigrateSnapshotParams, MigrateSnapshotResult } from "./MigrateSnapshot-types";
import { runMigrationSteps } from "./RunMigrationSteps";

/*
 * ******************************* NOTE *******************************
 * Every migration from a version below 1 is removed with the final release.
 * ********************************************************************
 *
 * Migrates a StoredSnapshot of any version to the current one: the engine's shape first (migrateStoredSnapshot, which
 * also runs the engine's validation, with the SanitizerPolicies set by configureSanitizer), then the editor's, from the
 * RootStorage's version. The editor's rules aren't checked: validateSnapshot does that on the result. The given snapshot
 * is never changed.
 */
export const migrateSnapshot = ({
  storedSnapshot,
  limits,
}: MigrateSnapshotParams): MigrateSnapshotResult => {
  ensureSanitizerConfigured();

  const engineMigrationResult = migrateStoredSnapshot({ storedSnapshot, limits });

  if (!engineMigrationResult.isValid) {
    return engineMigrationResult;
  }

  /*
   * The migration steps assume the shape of the RootStorage's version, so an invalid version or a malformed snapshot
   * throws instead of failing.
   */
  try {
    const { migratedStoredSnapshot, didMigrate } = runMigrationSteps({
      storedSnapshot: engineMigrationResult.storedSnapshot,
    });

    return {
      isValid: true,
      didMigrate: engineMigrationResult.didMigrate || didMigrate,
      storedSnapshot: migratedStoredSnapshot,
    };
  } catch (error) {
    if (error instanceof Error) {
      return {
        isValid: false,
        sourceSnapshot: null,
        failedSnapshot: null,
        reason: error.message,
      };
    }

    return {
      isValid: false,
      sourceSnapshot: null,
      failedSnapshot: null,
      reason: "StoredSnapshot is malformed.",
    };
  }
};
