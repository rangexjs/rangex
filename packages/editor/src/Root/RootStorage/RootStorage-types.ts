import type { RootEditable } from "@rangex/core";

import type { RootId, TemplateVariableFields } from "#storage";

import type { RootType } from "../RootDefinitions";
import type { snapshotVersion } from "./RootStorage";

export type RootStorage = {
  id: RootId;
  version: typeof snapshotVersion;
  type: RootType;
  templateVariable: TemplateVariableFields;
};

export interface CreateRootStorageParams {
  type: RootType;
}

export type CreateRootStorageResult = RootStorage;

export interface GetRootStorageParams {
  rootEditable: RootEditable;
}

export type GetRootStorageResult = RootStorage;
