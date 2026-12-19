import type {
  CreateElementRegistryParams,
  CreateElementRegistryResult,
  MountElementFn,
} from "./CreateElementRegistry-types";

/*
 * Creates a registry of one kind of element: create appends a new element to the container with its context, remove
 * disposes and removes it. The registered mount mounts every element, the existing ones included, and returns its
 * dispose; registering again disposes the previous mounts. Keeps the options registered with it.
 */
export const createElementRegistry = <Context, Options>({
  container,
}: CreateElementRegistryParams): CreateElementRegistryResult<Context, Options> => {
  const contexts = new Map<HTMLDivElement, Context>();
  const disposes = new Map<HTMLDivElement, () => void>();

  let registeredMount: MountElementFn<Context> | null = null;
  let registeredOptions: Options | null = null;

  const mount = (element: HTMLDivElement, context: Context) => {
    if (!registeredMount) {
      return;
    }

    const dispose = registeredMount(element, context);

    disposes.set(element, dispose);
  };

  const unmount = (element: HTMLDivElement) => {
    const dispose = disposes.get(element);

    dispose?.();
    disposes.delete(element);
  };

  const elementRegistry: CreateElementRegistryResult<Context, Options> = {
    get options() {
      return registeredOptions;
    },

    create(context) {
      const element = document.createElement("div");

      container.append(element);
      contexts.set(element, context);
      mount(element, context);

      return element;
    },

    remove(element) {
      if (!contexts.has(element)) {
        throw new Error("Element wasn't created by this registry.");
      }

      unmount(element);
      contexts.delete(element);
      element.remove();
    },

    register(newMount, options) {
      registeredMount = newMount;
      registeredOptions = options ?? null;

      for (const [element, context] of contexts) {
        unmount(element);
        mount(element, context);
      }
    },
  };

  return elementRegistry;
};
