/**
 * Jumps the element's running CSS transitions (e.g. a fade-out) to their end, so its current style applies at once
 * instead of animating.
 */
export const finishTransitions = (element: HTMLElement) => {
  for (const animation of element.getAnimations()) {
    animation.finish();
  }
};
