export interface HandleElementContext<Handle> {
  handle: Handle;
}

export type MountElementFn<Context> = (element: HTMLDivElement, context: Context) => () => void;

export interface ElementRegistry<Context, Options> {
  readonly options: Options | null;
  create(context: Context): HTMLDivElement;
  remove(element: HTMLDivElement): void;
  register(mount: MountElementFn<Context>, options?: Options): void;
}

export interface CreateElementRegistryParams {
  container: Element;
}

export interface CreateElementRegistryResult<Context, Options> extends ElementRegistry<
  Context,
  Options
> {}
