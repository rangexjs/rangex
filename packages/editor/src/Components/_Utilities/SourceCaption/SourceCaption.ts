import {
  createBeamText,
  createContentLine,
  createHTMLLayout,
  createNestedEditable,
  type HTMLLayout,
  htmlLayoutRole,
} from "@rangex/core";

import { createTextAlignStructuredStyle } from "#structured-style";

import { sourceCaptionDefinition } from "../SourceCaptionDefinition";
import type {
  CaptionPosition,
  GetSourceCaptionParams,
  GetSourceCaptionResult,
  SetSourceCaptionEnabledParams,
  SetSourceCaptionPositionParams,
} from "./SourceCaption-types";

const figcaptionLocalName = "figcaption";

const getFigcaption = (figure: HTMLLayout): HTMLLayout | null => {
  for (const child of figure.$$children) {
    if (child.$$editorRole === htmlLayoutRole && child.$$localName === figcaptionLocalName) {
      return child;
    }
  }

  return null;
};

/*
 * Reads whether a source component's caption is shown and, if so, whether it sits above or below its source element,
 * derived from the figcaption's presence and DOM order.
 */
export const getSourceCaption = ({
  figure,
  sourceElement,
}: GetSourceCaptionParams): GetSourceCaptionResult => {
  const figcaption = getFigcaption(figure);

  if (!figcaption) {
    return { captionEnabled: false, captionPosition: "below" };
  }

  const { $$children } = figure;

  const position: CaptionPosition =
    $$children.indexOf(figcaption) < $$children.indexOf(sourceElement) ? "above" : "below";

  return { captionEnabled: true, captionPosition: position };
};

/*
 * Adds or removes the figcaption. Adding creates an empty caption at the start or end of the figure per `position`;
 * removing discards the figcaption with its content.
 */
export const setSourceCaptionEnabled = ({
  figure,
  enabled,
  position,
}: SetSourceCaptionEnabledParams) => {
  const figcaption = getFigcaption(figure);

  if (!enabled) {
    figcaption?.$$remove();
    return;
  }

  if (figcaption) {
    return;
  }

  const textAlign = createTextAlignStructuredStyle({ textAlign: "center" });

  const nestedEditable = createNestedEditable({
    ...sourceCaptionDefinition.nestedEditable,
    childNodes: [
      createContentLine({
        localName: "p",
        structuredStyle: { textAlign },
        childNodes: [createBeamText({})],
      }),
    ],
  });

  const newFigcaption = createHTMLLayout({
    localName: figcaptionLocalName,
    childNodes: [nestedEditable],
  });

  ({
    above: () => figure.$$prepend(newFigcaption),
    below: () => figure.$$append(newFigcaption),
  })[position]();
};

/*
 * Moves the figcaption before or after the source element. Throws if the figure has no figcaption.
 */
export const setSourceCaptionPosition = ({
  figure,
  sourceElement,
  position,
}: SetSourceCaptionPositionParams) => {
  const figcaption = getFigcaption(figure);

  if (!figcaption) {
    throw new Error("Figure must contain a figcaption to reposition.");
  }

  figcaption.$$remove();

  ({
    above: () => sourceElement.$$before(figcaption),
    below: () => sourceElement.$$after(figcaption),
  })[position]();
};
