import type {
  CreateElementRegistryParams,
  CreateElementRegistryResult,
  RegisterElementCallbackFn,
} from "./CreateElementRegistry-types";

/*
 * Creates a registry of one kind of element: create appends a new element to the container with its context, remove
 * disposes and removes it. The registered callback mounts every element, the existing ones included,
 * and returns its dispose; registering again disposes the previous mounts.
 */
export const createElementRegistry = <Context>({
  container,
}: CreateElementRegistryParams): CreateElementRegistryResult<Context> => {
  const contexts = new Map<HTMLDivElement, Context>();
  const disposes = new Map<HTMLDivElement, () => void>();

  let registeredCallback: RegisterElementCallbackFn<Context> | null = null;

  const mount = (element: HTMLDivElement, context: Context) => {
    if (!registeredCallback) {
      return;
    }

    const dispose = registeredCallback(element, context);

    disposes.set(element, dispose);
  };

  const unmount = (element: HTMLDivElement) => {
    const dispose = disposes.get(element);

    dispose?.();
    disposes.delete(element);
  };

  const elementRegistry: CreateElementRegistryResult<Context> = {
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

    register(callback) {
      registeredCallback = callback;

      for (const [element, context] of contexts) {
        unmount(element);
        mount(element, context);
      }
    },
  };

  return elementRegistry;
};
