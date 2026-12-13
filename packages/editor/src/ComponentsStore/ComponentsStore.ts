import type { ComponentSchema } from "#components/_Utilities";
import type { ComponentName } from "#constants";

import type {
  ComponentSchemaByName,
  ComponentsStoreParams,
  SchemaComponentName,
} from "./ComponentsStore-types";

/*
 * Holds the SnapshotSchema's components, by name: which components the editor has, and the settings each was created
 * with, for every Adapter and Feature to read. createEditor creates it before any Adapter.
 */
export class ComponentsStore {
  #components = new Map<ComponentName, ComponentSchema>();

  constructor({ components }: ComponentsStoreParams) {
    for (const component of components) {
      if (this.#components.has(component.name)) {
        throw new Error(
          `${component.name} component is in the SnapshotSchema's components more than once.`,
        );
      }

      this.#components.set(component.name, component);
    }
  }

  has(name: ComponentName): boolean {
    return this.#components.has(name);
  }

  get<Name extends SchemaComponentName>(name: Name): ComponentSchemaByName[Name] {
    const component = this.#components.get(name);

    if (!component) {
      throw new Error(`${name} component isn't in the SnapshotSchema's components.`);
    }

    return component as ComponentSchemaByName[Name];
  }
}
