import { rootEditableRole, xhtmlNamespaceURI } from "@rangex/core";

import {
  type ComponentAttrsShape,
  createComponentAttrValidators,
  type ElementAttrsShape,
  type ElementDescriptor,
} from "../_Utilities";
import type {
  CreateRootAttrValidatorsParams,
  CreateRootAttrValidatorsResult,
} from "./RootDOMAttrs-types";

const rootElementAttrsShape = {} as const satisfies ElementAttrsShape;

const rootElement: ElementDescriptor = {
  localName: "div",
  namespaceURI: xhtmlNamespaceURI,
  editorRole: rootEditableRole,
};

export const rootAttrsShape = {
  root: rootElementAttrsShape,
} as const satisfies ComponentAttrsShape;

/*
 * Creates the Root's attribute validators: the defaults, replaced by the given ones of the same attributes (see
 * createComponentAttrValidators).
 */
export const createRootAttrValidators = (
  validatorOverrides: CreateRootAttrValidatorsParams,
): CreateRootAttrValidatorsResult => {
  const rootAttrValidators = createComponentAttrValidators({
    componentAttrsShape: rootAttrsShape,
    elementDescriptors: { root: rootElement },
    defaultValidators: {
      root: {},
    },
    validatorOverrides,
  });

  return rootAttrValidators;
};
