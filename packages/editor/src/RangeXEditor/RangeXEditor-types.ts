import type { FailedStoredSnapshotValidation, StoredSnapshot } from "@rangex/core";

import type { AdapterPublicPorts } from "#adapters";
import type { SnapshotSchema } from "#snapshot";

import type { AdapterFactoryValue } from "./AdapterFactories";
import type { ResolvePlaceholderFn } from "./HandlePlaceholder";
import type {
  ContentNamespace,
  InitialEditorSettings,
  SelectionNamespace,
  SettingsNamespace,
  SnapshotNamespace,
} from "./Namespaces";

type OptionalPublicPorts = {
  [Key in keyof AdapterPublicPorts]+?: AdapterPublicPorts[Key];
};

export type OnDestroyCallbackFn = () => void;

export interface RangeXEditor extends OptionalPublicPorts {
  readonly content: ContentNamespace;
  readonly selection: SelectionNamespace;
  readonly snapshot: SnapshotNamespace;
  readonly settings: SettingsNamespace;
  readonly isDestroyed: boolean;
  destroy(): void;
  onDestroy(callback: OnDestroyCallbackFn): () => void;
}

export interface CreateEditorParams {
  licenseKey: string;
  storedSnapshot?: StoredSnapshot;
  snapshotSchema: SnapshotSchema;
  adapters: AdapterFactoryValue[];
  styles: string;
  placeholder?: ResolvePlaceholderFn;
  settings?: InitialEditorSettings;
}

export interface CreateEditorResult {
  editor: RangeXEditor;
  editorContainer: HTMLDivElement;
  containerStyles: string;
  storedSnapshotFailed: FailedStoredSnapshotValidation | null;
}
