import type {
  CreateFloatingElementRegistryParams,
  CreateFloatingElementRegistryResult,
  RegisterFloatingElementCallbackFn,
} from "./CreateFloatingElementRegistry-types";

/*
 * Creates a registry of one kind of floating element: create appends a new element to the floatingContainer with its
 * context, remove disposes and removes it. The registered callback mounts every element, the existing ones included,
 * and returns its dispose; registering again disposes the previous mounts.
 */
export const createFloatingElementRegistry = <Context>({
  floatingContainer,
}: CreateFloatingElementRegistryParams): CreateFloatingElementRegistryResult<Context> => {
  const contexts = new Map<HTMLDivElement, Context>();
  const disposes = new Map<HTMLDivElement, () => void>();

  let registeredCallback: RegisterFloatingElementCallbackFn<Context> | null = null;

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

  const floatingElementRegistry: CreateFloatingElementRegistryResult<Context> = {
    create(context) {
      const element = document.createElement("div");

      floatingContainer.append(element);
      contexts.set(element, context);
      mount(element, context);

      return element;
    },

    remove(element) {
      if (!contexts.has(element)) {
        throw new Error("FloatingElement wasn't created by this registry.");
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

  return floatingElementRegistry;
};
