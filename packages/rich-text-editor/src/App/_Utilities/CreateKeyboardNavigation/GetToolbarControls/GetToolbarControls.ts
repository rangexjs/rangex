interface GetToolbarControlsParams {
  container: HTMLElement;
}

/*
 * Returns the container's enabled and visible controls, and the focused one even if it's disabled. The content of
 * popovers and modals is left out, and so are controls with a negative tabindex.
 */
export const getToolbarControls = ({ container }: GetToolbarControlsParams) => {
  const allControls = [
    ...container.querySelectorAll<HTMLElement>(
      ':is(button, input):enabled:not([aria-disabled="true"]:not(:focus), [tabindex="-1"], [popover] *, dialog *)',
    ),
  ];

  const visibleControls = allControls.filter((control) =>
    control.checkVisibility({ visibilityProperty: true }),
  );

  return visibleControls;
};
