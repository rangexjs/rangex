import { ComponentsStore } from "#components-store";
import { createEditorStore } from "#editor-store";
import { createScheduler } from "#utilities";

import type { ConfigureAdapterResult, RegisterAdapterResult } from "../AdapterFactories";
import type { RegisterAdaptersParams, RegisterAdaptersResult } from "./RegisterAdapters-types";

/*
 * Creates every given Adapter with a shared ComponentsStore (the SnapshotSchema's components), the editor's host, Scheduler and EditorStore,
 * then configures them. All of them are created before the first one is configured, so each can rely on the others'
 * ports. Returns the cleanup of every configured Adapter, run in order, followed by the EditorStore's.
 */
export const registerAdapters = ({
  adapters,
  components,
  floatingContainer,
  editor,
  editorAPI,
}: RegisterAdaptersParams): RegisterAdaptersResult => {
  const componentsStore = new ComponentsStore({ components });
  const scheduler = createScheduler();
  const editorStore = createEditorStore({ editorAPI, scheduler });
  const editorHost = editorAPI.shadowRoot.host;

  if (!(editorHost instanceof HTMLElement)) {
    throw new Error("Editor host must be an HTMLElement.");
  }

  const registeredAdapters: RegisterAdapterResult[] = [];

  for (const adapter of adapters) {
    const registeredAdapter = adapter(
      { componentsStore, floatingContainer, editorHost, scheduler, editorStore },
      { editor },
    );

    registeredAdapters.push(registeredAdapter);
  }

  const cleanupList = new Set<ConfigureAdapterResult>();

  for (const registeredAdapter of registeredAdapters) {
    const cleanup = registeredAdapter.configure({ editorAPI });

    cleanupList.add(cleanup);
  }

  return () => {
    for (const cleanup of cleanupList) {
      cleanup();
    }

    editorStore.cleanup();
  };
};
