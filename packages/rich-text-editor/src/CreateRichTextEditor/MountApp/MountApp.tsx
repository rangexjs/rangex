import { render } from "@solidjs/web";
import { createSignal, onCleanup, onHydrationEnd, runWithOwner } from "solid-js";

import { App, type ThemeValue } from "../../App";
import type { MountAppInternals, MountAppParams, MountAppResult } from "./MountApp-types";

/*
 * Creates the editor's host element and mounts the UI into it, asynchronously (see below). Runs the extensions'
 * register functions right before. The returned cleanup disposes the mounted UI, or cancels the mount if it hasn't
 * happened yet.
 */
export const mountApp = ({
  editor,
  editorContainer,
  extensions,
  components,
  uiOptions,
  toolbarButtonsLayout,
  themeState,
}: MountAppParams): MountAppResult => {
  const editorHost = document.createElement("div");
  editorHost.classList.add("h-full");

  const internals: MountAppInternals = {
    isDisposed: false,
    dispose: null,
  };

  const mount = () => {
    if (internals.isDisposed) {
      return;
    }

    // Extensions may render Solid UI from `register` too (e.g. source placeholder slots), so it shares the deferral.
    for (const { register } of extensions) {
      register?.(editor);
    }

    internals.dispose = render(() => {
      const [theme, setTheme] = createSignal(themeState.get());

      onCleanup(themeState.subscribe(setTheme));

      const onThemeChange = (value: ThemeValue) => {
        themeState.set(value);
      };

      return (
        <App
          theme={theme}
          onThemeChange={onThemeChange}
          components={components}
          uiOptions={uiOptions}
          toolbarButtonsLayout={toolbarButtonsLayout}
          editor={editor}
          editorContainer={editorContainer}
        />
      );
    }, editorHost);
  };

  // The UI mounts asynchronously, never inside the caller's synchronous scope. A Solid host typically calls this from
  // `onSettled`, where mounting inline breaks:
  // - during hydration, `render()` sees Solid's global hydration flag, takes hydration code paths, finds no server
  //   markup to claim and renders nothing;
  // - after hydration (e.g. client-side navigation), `render()` calls `flush()`, which isn't reentrant inside
  //   `onSettled` and throws.
  // `onHydrationEnd` covers both: it waits for hydration to end, or runs in the next microtask when none is going on.
  onHydrationEnd(() => runWithOwner(null, mount));

  const cleanup = () => {
    internals.isDisposed = true;
    internals.dispose?.();
  };

  return { editorHost, cleanup };
};
