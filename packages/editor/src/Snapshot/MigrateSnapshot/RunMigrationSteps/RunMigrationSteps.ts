import { snapshotVersion } from "#storage";

import { stepV0 } from "../Steps";
import type {
  GetMigrationStepParams,
  GetMigrationStepResult,
  MigrationStep,
  ReadRootVersionParams,
  ReadRootVersionResult,
  RunMigrationStepsParams,
  RunMigrationStepsResult,
  SetRootVersionParams,
  SetRootVersionResult,
} from "./RunMigrationSteps-types";

/*
 * One step per version, a new one is added on each snapshotVersion bump
 */
const migrationSteps: MigrationStep[] = [stepV0];

const getMigrationStep = ({ version }: GetMigrationStepParams): GetMigrationStepResult => {
  const migrationStep = migrationSteps.find((step) => step.version === version);

  if (!migrationStep) {
    throw new Error(`MigrationStep for RootStorage's version ${version} is missing.`);
  }

  return migrationStep;
};

const readRootVersion = ({ storedSnapshot }: ReadRootVersionParams): ReadRootVersionResult => {
  const version = storedSnapshot.snapshot.customStorage?.version;

  if (typeof version !== "number" || !Number.isFinite(version) || version < 0) {
    throw new Error("RootStorage's version is invalid.");
  }

  // TODO: remove once every snapshot is migrated to 0.1. The 1.0.0-beta.7 snapshots store 1, which is migrated as 0.
  if (version === 1) {
    return 0;
  }

  if (version > snapshotVersion) {
    throw new Error(
      "RootStorage's version is newer than the package's version. Update the package.",
    );
  }

  return version;
};

const setRootVersion = ({
  storedSnapshot,
  version,
}: SetRootVersionParams): SetRootVersionResult => {
  const { snapshot } = storedSnapshot;

  return {
    ...storedSnapshot,
    snapshot: { ...snapshot, customStorage: { ...snapshot.customStorage, version } },
  };
};

/*
 * Runs the steps from the RootStorage's version, each one followed by its nextVersion, until the snapshotVersion. Each
 * step gets the snapshot in the engine's current shape. Throws if the version is invalid, newer or has no step.
 */
export const runMigrationSteps = ({
  storedSnapshot: givenStoredSnapshot,
}: RunMigrationStepsParams): RunMigrationStepsResult => {
  let storedSnapshot = givenStoredSnapshot;
  let version = readRootVersion({ storedSnapshot });
  let didMigrate = false;

  while (version < snapshotVersion) {
    const { nextVersion, migrate } = getMigrationStep({ version });

    const steppedStoredSnapshot = migrate(storedSnapshot);

    storedSnapshot = setRootVersion({
      storedSnapshot: steppedStoredSnapshot,
      version: nextVersion,
    });
    version = nextVersion;
    didMigrate = true;
  }

  return { migratedStoredSnapshot: storedSnapshot, didMigrate };
};
