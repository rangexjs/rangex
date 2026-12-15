export type RegisterFloatingElementCallbackFn<Context> = (
  element: HTMLDivElement,
  context: Context,
) => () => void;

export interface FloatingElementRegistry<Context> {
  create(context: Context): HTMLDivElement;
  remove(element: HTMLDivElement): void;
  register(callback: RegisterFloatingElementCallbackFn<Context>): void;
}

export interface CreateFloatingElementRegistryParams {
  floatingContainer: HTMLDivElement;
}

export interface CreateFloatingElementRegistryResult<
  Context,
> extends FloatingElementRegistry<Context> {}
