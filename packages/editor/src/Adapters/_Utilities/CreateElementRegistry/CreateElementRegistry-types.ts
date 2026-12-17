export interface HandleElementContext<Handle> {
  handle: Handle;
}

export type RegisterElementCallbackFn<Context> = (
  element: HTMLDivElement,
  context: Context,
) => () => void;

export interface ElementRegistry<Context> {
  create(context: Context): HTMLDivElement;
  remove(element: HTMLDivElement): void;
  register(callback: RegisterElementCallbackFn<Context>): void;
}

export interface CreateElementRegistryParams {
  container: Element;
}

export interface CreateElementRegistryResult<Context> extends ElementRegistry<Context> {}
