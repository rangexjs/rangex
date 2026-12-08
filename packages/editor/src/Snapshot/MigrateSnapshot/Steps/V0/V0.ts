import { isComponentDraft, snapshotManager } from "@rangex/core";

import type { MigrateFn, MigrationStep } from "../../RunMigrationSteps";
import type { MigrateComponentDraftParams, MigrateRootEditableDraftParams } from "./V0-types";

const mediaComponentNames = new Set(["image", "video", "audio"]);

const migrateRootEditableDraft = ({ rootEditableDraft }: MigrateRootEditableDraftParams) => {
  const domAttrEntries = Object.entries(rootEditableDraft.domAttrs);

  const keptDOMAttrEntries = domAttrEntries.filter(([name]) => name !== "spellcheck");

  rootEditableDraft.domAttrs = Object.fromEntries(keptDOMAttrEntries);
};

const migrateTableDraft = ({ componentDraft }: MigrateComponentDraftParams) => {
  if (componentDraft.name !== "table") {
    return;
  }

  componentDraft.shouldSelectOnNavigation = false;
};

const migrateMediaDraft = ({ componentDraft }: MigrateComponentDraftParams) => {
  const { name, customStorage } = componentDraft;

  if (!mediaComponentNames.has(name)) {
    return;
  }

  componentDraft.customStorage = { ...customStorage, fileId: null };
};

const migrate: MigrateFn = (storedSnapshot) => {
  const rootEditableDraft = snapshotManager.createDraftFromSnapshot(storedSnapshot.snapshot);

  migrateRootEditableDraft({ rootEditableDraft });

  const nodeDrafts = rootEditableDraft.queryAll(isComponentDraft);

  // queryAll's result isn't narrowed by its predicate
  const componentDrafts = nodeDrafts.filter(isComponentDraft);

  for (const componentDraft of componentDrafts) {
    migrateTableDraft({ componentDraft });
    migrateMediaDraft({ componentDraft });
  }

  const migratedSnapshot = snapshotManager.createSnapshotFromDraft(rootEditableDraft);

  return { ...storedSnapshot, snapshot: migratedSnapshot };
};

export const stepV0: MigrationStep = { version: 0, nextVersion: 0.1, migrate };
