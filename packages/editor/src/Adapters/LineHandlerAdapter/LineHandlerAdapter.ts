import { componentsName } from "#constants";
import {
  createDerivedState,
  createEmitter,
  createReadableState,
  extendObjectProperties,
} from "#utilities";

import {
  createDuplicatePort,
  createInsertRootLinePort,
  createRemovePort,
  createUnwrapPort,
} from "../_Utilities";
import { defaultLineHandlerOptions } from "./LineHandlerAdapter-default";
import type {
  ComponentAvailability,
  CreateLineHandlerAdapterParams,
  CreateLineHandlerAdapterResult,
  LineHandlerAdapterInternals,
  LineHandlerConfigPort,
  LineHandlerConfigPortProps,
  LineHandlerPublicPort,
  LineHandlerPublicPortProps,
  LineLocalNameAvailability,
  LineName,
  OnConvertToComponentCallbackFn,
  OnDragStartCallbackFn,
  OnSetLineLocalNameCallbackFn,
} from "./LineHandlerAdapter-types";

export const createLineHandlerAdapter = (
  ...params: CreateLineHandlerAdapterParams
): CreateLineHandlerAdapterResult => {
  const [_settings, { floatingContainer, scheduler }] = params;

  const element = document.createElement("div");
  floatingContainer.append(element);

  const internals: LineHandlerAdapterInternals = {
    options: null,
  };

  // States
  const lineNameState = createDerivedState<LineName | null>({ initialState: null, scheduler });
  const componentAvailabilityState = createDerivedState<ComponentAvailability>({
    initialState: {
      [componentsName.accordionItem]: false,
      [componentsName.blockQuote]: false,
      [componentsName.codeBlock]: false,
      [componentsName.list]: false,
      [componentsName.todoList]: false,
    },
    scheduler,
  });
  const lineLocalNameAvailabilityState = createDerivedState<LineLocalNameAvailability>({
    initialState: {
      p: false,
      h1: false,
      h2: false,
      h3: false,
      h4: false,
      h5: false,
      h6: false,
    },
    scheduler,
  });
  const canRemoveState = createDerivedState({ initialState: false, scheduler });
  const canDuplicateState = createDerivedState({ initialState: false, scheduler });
  const canUnwrapState = createDerivedState({ initialState: false, scheduler });

  const lineName = createReadableState({ state: lineNameState });
  const componentAvailability = createReadableState({ state: componentAvailabilityState });
  const lineLocalNameAvailability = createReadableState({ state: lineLocalNameAvailabilityState });
  const canRemove = createReadableState({ state: canRemoveState });
  const canDuplicate = createReadableState({ state: canDuplicateState });
  const canUnwrap = createReadableState({ state: canUnwrapState });

  // CommandListeners
  const dragStartEmitter = createEmitter<OnDragStartCallbackFn>();
  const convertToComponentEmitter = createEmitter<OnConvertToComponentCallbackFn>();
  const setLineLocalNameEmitter = createEmitter<OnSetLineLocalNameCallbackFn>();

  const removePort = createRemovePort();
  const unwrapPort = createUnwrapPort();
  const duplicatePort = createDuplicatePort();
  const insertRootLinePort = createInsertRootLinePort();

  const configPort: LineHandlerConfigPort = extendObjectProperties(
    removePort.configPort,
    unwrapPort.configPort,
    duplicatePort.configPort,
    insertRootLinePort.configPort,
    {
      get element() {
        return element;
      },

      getLineHandlerOptions() {
        const { options } = internals;
        const lineHandlerOptions = {
          getAnchorStyle: options?.getAnchorStyle ?? defaultLineHandlerOptions.getAnchorStyle,
          hideDelayMs: options?.hideDelayMs ?? defaultLineHandlerOptions.hideDelayMs,
        };

        return lineHandlerOptions;
      },

      bindLineName(params) {
        const unbind = lineNameState.bind(params);

        return unbind;
      },

      bindComponentAvailability(params) {
        const unbind = componentAvailabilityState.bind(params);

        return unbind;
      },

      bindLineLocalNameAvailability(params) {
        const unbind = lineLocalNameAvailabilityState.bind(params);

        return unbind;
      },

      bindCanRemove(params) {
        const unbind = canRemoveState.bind(params);

        return unbind;
      },

      bindCanDuplicate(params) {
        const unbind = canDuplicateState.bind(params);

        return unbind;
      },

      bindCanUnwrap(params) {
        const unbind = canUnwrapState.bind(params);

        return unbind;
      },

      onDragStart(callback) {
        return dragStartEmitter.subscribe(callback);
      },

      onConvertToComponent(callback) {
        return convertToComponentEmitter.subscribe(callback);
      },

      onSetLineLocalName(callback) {
        const unsubscribe = setLineLocalNameEmitter.subscribe(callback);

        return unsubscribe;
      },
    } satisfies LineHandlerConfigPortProps,
  );

  const publicPort: LineHandlerPublicPort = extendObjectProperties(
    removePort.publicPort,
    unwrapPort.publicPort,
    duplicatePort.publicPort,
    insertRootLinePort.publicPort,
    {
      get element() {
        return element;
      },

      get lineName() {
        return lineName;
      },

      get componentAvailability() {
        return componentAvailability;
      },

      get lineLocalNameAvailability() {
        return lineLocalNameAvailability;
      },

      get canRemove() {
        return canRemove;
      },

      get canDuplicate() {
        return canDuplicate;
      },

      get canUnwrap() {
        return canUnwrap;
      },

      setOptions(options) {
        internals.options = options;
      },

      dragStart(dragEvent) {
        dragStartEmitter.emit(dragEvent);
      },

      convertToComponent(params) {
        convertToComponentEmitter.emit(params);
      },

      setLineLocalName(localName) {
        setLineLocalNameEmitter.emit(localName);
      },
    } satisfies LineHandlerPublicPortProps,
  );

  return { configPort, publicPort };
};
