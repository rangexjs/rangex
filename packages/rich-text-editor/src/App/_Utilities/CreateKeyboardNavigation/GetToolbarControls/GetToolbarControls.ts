interface GetToolbarControlsParams {
  container: HTMLElement;
}

/*
 * Returns the container's enabled and visible controls. The content of popovers and modals is left out, and so are
 * controls with a negative tabindex.
 */
export const getToolbarControls = ({ container }: GetToolbarControlsParams) => {
  const allControls = [
    ...container.querySelectorAll<HTMLElement>(
      ':is(button, input):enabled:not([tabindex="-1"], [popover] *, dialog *)',
    ),
  ];

  const visibleControls = allControls.filter((control) =>
    control.checkVisibility({ visibilityProperty: true }),
  );

  return visibleControls;
};
