import type { UIOptions } from "#context";
import type { ExtensionComponents } from "#extensions";

import type { ResolveExtensionsParams, ResolveExtensionsResult } from "./ResolveExtensions-types";

/*
 * Splits the extensions into what the editor and the UI need: one adapter per extension, every extension's floating
 * components and status bar components merged, and their UI options merged. A later extension's UI option replaces an
 * earlier one's of the same name.
 */
export const resolveExtensions = ({
  extensions,
}: ResolveExtensionsParams): ResolveExtensionsResult => {
  const adapters = extensions.map(({ createAdapter }) => createAdapter());

  const components = extensions.reduce<ExtensionComponents>(
    (prev, value) => {
      prev.floatingComponents.push(...value.components.floatingComponents);
      prev.statusBarComponents.push(...value.components.statusBarComponents);

      return prev;
    },
    { floatingComponents: [], statusBarComponents: [] },
  );

  const uiOptions = extensions.reduce<UIOptions>(
    (prev, value) => Object.assign(prev, value.uiOptions),
    {},
  );

  return { adapters, components, uiOptions };
};
