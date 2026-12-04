export interface ElementPair {
  source: Element;
  target: Element;
}

export interface CloneWithComputedStylesParams {
  source: HTMLElement;
  deep: boolean;
}

export type CloneWithComputedStylesResult = HTMLElement;
