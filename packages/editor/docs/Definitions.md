# Definitions

Words with a fixed meaning in this repo. Use them this way in names, comments and docs, in every package.

## Touch

The **input**, as opposed to the mouse. A pen counts as touch too, so don't write "touch or a pen". In code, it's every
`pointerType` other than `"mouse"`.

Use it for what depends on the input: `touchOption`, `handleTouchFocus`, "on touch, the grips follow the selection".

It doesn't mean a touch screen device: a laptop with a touch screen has both inputs, and the user can switch between them
at any time.

## Tap

The **gesture** of pressing and releasing in place, as opposed to a long press, a scroll or a drag. It's always done on
touch; with the mouse, it's a click.

Use it for what happens once the user taps: `createTapOverlayTrigger`, `handleLineTap`, `tappedElement`, "a tap outside
hides them".

Both can be needed at once: with `touchOption: "tap"`, touch shows an overlay by a tap, and with `"selection"`, by the
selection.
