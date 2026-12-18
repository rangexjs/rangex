interface FinishTransitionsOptions {
  subtree?: boolean;
}

/**
 * Jumps the element's running CSS transitions (e.g. a fade-out) to their end, so its current style applies at once
 * instead of animating.
 */
export const finishTransitions = (element: HTMLElement, options: FinishTransitionsOptions = {}) => {
  for (const animation of element.getAnimations({ subtree: options.subtree })) {
    animation.finish();
  }
};
