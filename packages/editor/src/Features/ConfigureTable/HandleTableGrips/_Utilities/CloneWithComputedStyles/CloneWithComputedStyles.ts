import type {
  CloneWithComputedStylesParams,
  CloneWithComputedStylesResult,
  ElementPair,
} from "./CloneWithComputedStyles-types";

const skippedPropertyPrefixes = ["anchor-", "position-anchor", "transition", "animation"];

const copyComputedStyle = (source: Element, target: HTMLElement) => {
  const computedStyle = getComputedStyle(source);

  for (const property of computedStyle) {
    const isSkipped = skippedPropertyPrefixes.some((prefix) => property.startsWith(prefix));

    if (isSkipped) {
      continue;
    }

    target.style.setProperty(property, computedStyle.getPropertyValue(property));
  }
};

/*
 * Clones `source` (with its descendants when `deep`), inlining every cloned element's computed style, so the clone looks
 * the same outside the styles that apply to `source`.
 */
export const cloneWithComputedStyles = ({
  source,
  deep,
}: CloneWithComputedStylesParams): CloneWithComputedStylesResult => {
  const clone = source.cloneNode(deep);

  if (!(clone instanceof HTMLElement)) {
    throw new Error("The clone must be an HTMLElement.");
  }

  const pairs: ElementPair[] = [{ source, target: clone }];

  for (let pair = pairs.shift(); pair; pair = pairs.shift()) {
    if (pair.target instanceof HTMLElement) {
      copyComputedStyle(pair.source, pair.target);
    }

    const sourceChildren = Array.from(pair.source.children);
    const targetChildren = Array.from(pair.target.children);

    sourceChildren.forEach((sourceChild, index) => {
      const targetChild = targetChildren[index];

      if (targetChild) {
        pairs.push({ source: sourceChild, target: targetChild });
      }
    });
  }

  return clone;
};
