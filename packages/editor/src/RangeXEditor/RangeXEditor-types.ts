import type { FailedStoredSnapshotValidation, StoredSnapshot } from "@rangex/core";

import type { AdapterPublicPorts } from "#adapters";
import type { SnapshotSchema } from "#snapshot";

import type { AdapterFactoryValue } from "./AdapterFactories";
import type { ResolvePlaceholderFn } from "./HandlePlaceholder";
import type {
  ContentNamespace,
  LiveRegionNamespace,
  SelectionNamespace,
  SettingsNamespace,
  SnapshotNamespace,
  UpdateSettingsParams,
} from "./Namespaces";

type OptionalPublicPorts = {
  [Key in keyof AdapterPublicPorts]+?: AdapterPublicPorts[Key];
};

export interface RangeXEditor extends OptionalPublicPorts {
  readonly content: ContentNamespace;
  readonly selection: SelectionNamespace;
  readonly snapshot: SnapshotNamespace;
  readonly settings: SettingsNamespace;
  readonly liveRegion: LiveRegionNamespace;
  readonly isDestroyed: boolean;
  destroy(): void;
}

export interface CreateEditorParams {
  licenseKey: string;
  storedSnapshot?: StoredSnapshot;
  snapshotSchema: SnapshotSchema;
  adapters: AdapterFactoryValue[];
  styles: string;
  placeholder?: ResolvePlaceholderFn;
  settings?: UpdateSettingsParams;
}

export interface CreateEditorResult {
  editor: RangeXEditor;
  editorContainer: HTMLDivElement;
  containerStyles: string;
  storedSnapshotFailed: FailedStoredSnapshotValidation | null;
}
