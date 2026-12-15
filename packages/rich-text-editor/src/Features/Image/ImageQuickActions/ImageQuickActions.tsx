import type { CaptionPosition } from "@rangex/editor";
import type { ImageAttrsPatch } from "@rangex/editor/image";
import { ImageHandle, ReadOnly } from "@rangex/solid";
import { createEffect, createSignal, createUniqueId, onCleanup } from "solid-js";

import {
  createTextFieldController,
  Icon,
  InputTextField,
  SegmentedControl,
  type SegmentedControlControls,
  TextFieldWrapper,
  ToggleButton,
} from "#ui";
import { hidePopoverIfOpen } from "#utilities";

import {
  aspectRatioAttrName,
  type AspectRatioValue,
  BlockAlign,
  createImageAltAttrs,
  getImageAltText,
  isAspectRatioValue,
  isObjectFitValue,
  objectFitAttrName,
  type ObjectFitValue,
  OptionDropdown,
  type OptionDropdownOption,
  SourceUrl,
} from "../../_Utilities";
import type { ImageQuickActionsProps } from "./ImageQuickActions-types";

const objectFitOptions: OptionDropdownOption<ObjectFitValue>[] = [
  { label: "Cover", value: "cover" },
  { label: "Contain", value: "contain" },
  { label: "Fill", value: "fill" },
];

const aspectRatioOptions: OptionDropdownOption<AspectRatioValue | null>[] = [
  { label: "Auto", value: null },
  { label: "1:1", value: "1 / 1" },
  { label: "4:3", value: "4 / 3" },
  { label: "16:9", value: "16 / 9" },
];

const captionPositionControls: SegmentedControlControls<CaptionPosition> = [
  { id: "above", node: "Above" },
  { id: "below", node: "Below" },
];

export const ImageQuickActions = (props: ImageQuickActionsProps) => {
  const $handle = ImageHandle(props.handle);
  const $readOnly = ReadOnly(props.editor.readOnly);

  const canSwap = props.editor.image?.canSwap ?? false;

  const imgAttrs = () => $handle.domAttrs()?.img ?? null;

  const objectFit = (): ObjectFitValue => {
    const value = imgAttrs()?.[objectFitAttrName] ?? null;

    return isObjectFitValue(value) ? value : "cover";
  };

  // An invalid aspect ratio (e.g. from an old snapshot) is shown as "Auto"
  const aspectRatio = (): AspectRatioValue | null => {
    const value = imgAttrs()?.[aspectRatioAttrName] ?? null;

    return isAspectRatioValue(value) ? value : null;
  };

  const [altHandle, altControls] = createTextFieldController<HTMLInputElement>({
    defaultValue: "",
  });

  const [committedAltText, setCommittedAltText] = createSignal("");

  const isAltTextDirty = () => altHandle.value() !== committedAltText();

  createEffect(
    () => getImageAltText(imgAttrs()),
    (altText) => {
      altHandle.setValue(altText);
      setCommittedAltText(altText);
    },
  );

  const changeImgAttrs = (imgAttrsPatch: ImageAttrsPatch["img"]) => {
    if (!props.handle.domAttrs.get()) {
      return;
    }

    const changeFailed = props.handle.changeDOMAttrs({ img: imgAttrsPatch });

    if (changeFailed) {
      console.warn("Image's attributes were rejected.", changeFailed);
    }
  };

  const onObjectFitSelect = (value: ObjectFitValue) => {
    changeImgAttrs({ [objectFitAttrName]: value });
  };

  const onAspectRatioSelect = (value: AspectRatioValue | null) => {
    changeImgAttrs({ [aspectRatioAttrName]: value });
  };

  const onAltTextCommit = () => {
    if (!isAltTextDirty()) {
      return;
    }

    changeImgAttrs(createImageAltAttrs(altHandle.value()));
  };

  const onAltTextKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Enter") {
      return;
    }

    onAltTextCommit();
  };

  const onSwapClick = () => {
    props.handle.swap();
  };

  const onCaptionToggle = () => {
    props.handle.captionEnabled.set(!$handle.captionEnabled());
  };

  let blockAlignPopover: HTMLDivElement | undefined;
  let optionsPopover: HTMLDivElement | undefined;
  let sourceUrlPopover: HTMLDivElement | undefined;

  const optionsPopoverId = createUniqueId();

  const closeNestedPopovers = () => {
    const nestedPopovers = [blockAlignPopover, sourceUrlPopover, optionsPopover];

    for (const nestedPopover of nestedPopovers) {
      if (!nestedPopover) {
        throw new Error("Nested popover shouldn't be undefined.");
      }

      hidePopoverIfOpen(nestedPopover, { instant: true });
    }
  };

  const unsubscribeQuickActionsOpen = props.handle.quickActionsOpen.subscribe(
    (quickActionsOpen) => {
      if (!quickActionsOpen) {
        closeNestedPopovers();
      }
    },
  );

  onCleanup(() => {
    unsubscribeQuickActionsOpen();
  });

  return (
    <div class="z-20 flex items-center gap-1 rounded-md border border-neutral-200 bg-white p-0.5 shadow-xs dark:border-neutral-700 dark:bg-neutral-900">
      <BlockAlign
        value={$handle.align()}
        disabled={$readOnly?.isEnabled()}
        onChange={(value) => props.handle.align.set(value)}
        popoverRef={(el) => {
          blockAlignPopover = el;
        }}
      />

      <button
        type="button"
        class="btn-menu-trigger flex items-center justify-center rounded p-1"
        aria-label="Swap image"
        disabled={!canSwap || $readOnly?.isEnabled()}
        onClick={onSwapClick}
      >
        <Icon name="Swap" class="size-4" />
      </button>

      <SourceUrl
        src={$handle.domAttrs()?.img.src ?? null}
        label="Image source"
        popoverRef={(el) => {
          sourceUrlPopover = el;
        }}
      />

      <span>
        <button
          type="button"
          commandfor={optionsPopoverId}
          command="toggle-popover"
          class="btn-menu-trigger flex items-center justify-center rounded p-1"
          aria-label="Image options"
          disabled={$readOnly?.isEnabled()}
        >
          <Icon name="DotsThreeHorizontal" class="size-4" />
        </button>

        <div
          ref={(el) => {
            optionsPopover = el;
          }}
          id={optionsPopoverId}
          popover="auto"
          class="w-44 space-y-2 rounded-lg border border-neutral-200 bg-white p-2 shadow-sm [position-area:center_bottom] dark:border-neutral-700 dark:bg-neutral-900"
        >
          <OptionDropdown
            label="Object fit"
            value={objectFit()}
            options={objectFitOptions}
            onSelect={onObjectFitSelect}
          />

          <OptionDropdown
            label="Aspect ratio"
            value={aspectRatio()}
            options={aspectRatioOptions}
            notFoundLabel="Custom"
            onSelect={onAspectRatioSelect}
          />

          <div class="flex items-center justify-between">
            <span class="text-xs font-medium text-neutral-600 dark:text-neutral-300">Caption</span>
            <ToggleButton
              checked={$handle.captionEnabled()}
              label="Caption"
              onClick={onCaptionToggle}
            />
          </div>

          <div hidden={!$handle.captionEnabled()}>
            <SegmentedControl
              id={$handle.captionPosition()}
              controls={captionPositionControls}
              label="Caption position"
              onChange={(value) => props.handle.captionPosition.set(value)}
              appearance="primary-outline"
              class="rounded-sm"
              commonButtonClass="rounded-sm py-1 font-medium text-xs"
            />
          </div>

          <div class="flex flex-col gap-1">
            <div class="flex items-center justify-between">
              <label
                for={altHandle.id}
                class="text-xs font-medium text-neutral-600 dark:text-neutral-300"
              >
                Alt text
              </label>
              <span
                class="text-xs text-neutral-500 dark:text-neutral-400"
                hidden={!isAltTextDirty()}
              >
                Enter to save
              </span>
            </div>
            <TextFieldWrapper appearance="neutral-filled-underline" size="small">
              <InputTextField
                type="text"
                placeholder="Describe the image"
                spellcheck={false}
                {...altControls}
                onBlur={onAltTextCommit}
                onKeyDown={onAltTextKeyDown}
              />
            </TextFieldWrapper>
          </div>
        </div>
      </span>
    </div>
  );
};
