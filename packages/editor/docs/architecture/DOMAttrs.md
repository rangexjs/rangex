# DOMAttrs

The attributes a component's elements may have: their shape, their validators, and how they're read, written and
resolved. The rules here are the editor's own; XSS is the [Sanitizer](Sanitizer.md)'s job.

The shared utilities are in `src/DOMAttrs/` (alias `#dom-attrs`), and paths are relative to it unless noted otherwise.
Each component's own attributes are in its module (see [Components](Components.md)). Link is the reference
implementation: `src/Components/Link/LinkDOMAttrs/LinkDOMAttrs.ts`. Image (`src/Components/Image/ImageDOMAttrs/`) adds an element that is the component itself
(`block`, the `BlockComponent`) and one outside it (`line`, its `BlockComponentLine`). A BlockComponent's line is part of
its own shape, as each component decides what its line has: Image's has a block align, a component that can't be
aligned (e.g. a code block) has no `line` element. Video, Audio and Embed follow Image (`Video/`, `Audio/`, `Embed/`);
Embed's `sandbox`, `allow` and `loading` are fixed values that fall back to the ones every Embed is created with.
Audio's `controls` is required and can't be changed: its validator can't be replaced and `AudioAttrsPatch` leaves it out,
as an audio without controls can't be played (the HTMLView has no JS). A stored audio without it gets it back (a missing
required attribute is validated as `""`).
Embed's `src` validator rejects every `src` by default: which sites an Embed frames is the consumer's decision, so an
Embed frames nothing until the consumer gives `createEmbedSchema({ attrValidators: { iframe: { src } } })`. Framing any page, e.g. one of the
app's own, would let it reach the editor's page despite the sandbox, so the validator should only accept the `https:`
embed URLs of trusted sites. Turning a pasted share link into its embed URL is the consumer's too, before they call
SourcePlaceholder's `resolve` (the rich-text-editor's `transformEmbedURL` setting); the validator can still fall back from a
share link to its embed URL, which repairs a stored snapshot. The dev view's `src/ExtensionSettings/Embed/` is an example
(YouTube, Vimeo, Spotify, Loom, Dailymotion, CodePen).

A source is inserted with every attribute of its component, as Link is: `sourcePlaceholder.resolve({ element, detail })` takes
`{ type, attrs }` (`SourceResolveDetail`), with the source element's `src` as a URL: uploading a file and checking that
^the source loads are the consumer's, before they call `resolve`. An image, video or audio also takes `fileId`, the
uploaded file's id in the consumer's storage (null for media from a link), which the component's storage keeps and
`getFileSources` returns with its `src`. SourcePlaceholder validates the attributes by the component's
validators (`componentsStore.get(name).attrValidators`), and only then replaces the placeholder: invalid attributes are
ignored, so the consumer should check them first (`validateDOMAttrs` of the component's port, `validate` for Embed) to
report why. The component's `create*` takes the complete attributes, with no defaults of its own.

## Rules

- **DOM-free at import time.** Nothing in `DOMAttrs/` may touch the DOM when it's imported: the snapshot validation
  imports it on a server. Importing from `@rangex/core` and `#constants` is fine;
  importing `#engine-links` isn't.
- **The shape is ours.** Which attributes exist, and which of them are required, is decided by the editor. Consumers
  can only replace validators, never add or remove attributes.
- **The Sanitizer comes first and always rejects.** Every validator is wrapped so the Sanitizer must allow the value
  before the validator runs (see [Validators](#validators)). A value the Sanitizer refuses is never repaired.

## Shape

A component's shape lists its elements that have attributes, by element name, and each element's attributes, by
attribute name, as `"required"` or `"optional"`:

```ts
const anchorAttrsShape = {
	href: "required",
	target: "optional",
	rel: "optional",
	title: "optional",
} as const satisfies ElementAttrsShape;

export const linkAttrsShape = {
	anchor: anchorAttrsShape,
} as const satisfies ComponentAttrsShape;
```

The shape is closed: any attribute not in it is invalid (live path) or dropped (snapshot path). The element names
(`anchor`) are the editor's own names for the component's parts, not tag names.

Every attribute type is derived from the shape (`_Utilities/Utilities-types.ts`):

| Type | What it is |
|---|---|
| `ElementAttrs<Shape>` | One element's attributes. A required attribute is a `string`; an optional one is `string \| null` and can be left out. `null` (or left out) means it isn't set. |
| `ComponentAttrs<Shape>` | Every element's `ElementAttrs`, by element name. Every element is required. |
| `ElementAttrsPatch<Shape>` / `ComponentAttrsPatch<Shape>` | A change: a string sets the attribute, `null` removes it, an attribute or element left out stays as it is. |
| `ComponentElements<Shape>` | The component's `EditorElement`s, by element name. |
| `ElementDescriptor` | Which element it is: `localName`, `namespaceURI` and, for an `EditorElement`, `editorRole`. |

A component exports its shape and the types it needs under its own names (`LinkAttrsShape`, `LinkAttrs`,
`AnchorAttrs`, `LinkAttrsPatch`, `LinkAttrValidators`, `LinkAttrsMismatch`).

## Validators

A validator checks one set attribute's value and returns `null` when it's valid, otherwise an `AttrValidationFailed`:

- **`{ kind: "fallback", reason, value }`** — the value can be replaced by `value`. `null` removes the attribute; a
  required attribute's validator can only fall back to a string.
- **`{ kind: "reject", reason }`** — the value can't be fixed.

```ts
const validateTarget: ValidateAttrFn<string | null> = ({ value }) => {
	if (!allowedTargets.has(value)) {
		return { kind: "fallback", reason: 'must be "_blank" or "_self"', value: null };
	}

	return null;
};
```

Our own rules fall back when there's something to fall back to (e.g. an `href` breaking a Link rule falls back to
`"#"`), and reject otherwise (e.g. an Image's `src`: there's no image to show instead). The Sanitizer always rejects.
A validator only receives set values, except for a missing required attribute in the snapshot path, which is validated
as `""` (see [The two paths](#the-two-paths)).

`createComponentAttrValidators` (`CreateComponentAttrValidators/`) builds a component's validators. For every
attribute of the shape it takes the consumer's override or else the default, and wraps it so `canSetAttribute` (the
engine's Sanitizer, with the element's `ElementDescriptor`) runs first and rejects with "must be allowed by the
SanitizerPolicy". A replaced validator can't let through what the Sanitizer refuses.

A component wraps it in its own `createXAttrValidators(validatorOverrides)`:

```ts
export const createLinkAttrValidators = (validatorOverrides: CreateLinkAttrValidatorsParams) => {
	const linkAttrValidators = createComponentAttrValidators({
		componentAttrsShape: linkAttrsShape,
		elementDescriptors: { anchor: anchorElement },
		defaultValidators: { anchor: { href: validateHref, target: validateTarget, rel: validateRel, title: validateTitle } },
		validatorOverrides,
	});

	return linkAttrValidators;
};
```

### Consumer contract: share the `SnapshotSchema`

The consumer gives the overrides once, in the `SnapshotSchema` (`components: [createLinkSchema({ attrValidators })]`).
`createLinkSchema` creates the validators, the snapshot validator checks by them, and `createEditor` puts the schema in
the ComponentsStore (see [Components](Components.md#componentsstore)), where the Adapters read the same ones, so an
Adapter has no `attrValidators` setting. Pass the same schema to `validateSnapshot` wherever else
snapshots are validated, e.g. on a server; otherwise the editor saves what the validation repairs or rejects.

```ts
const snapshotSchema: SnapshotSchema = {
	limits,
	root: { types: ["rich-text"] },
	components: [createLinkSchema({ attrValidators: { anchor: { target: validateTarget } } })],
};

createEditor({ licenseKey, storedSnapshot, snapshotSchema, adapters: [Link({})], styles });
validateSnapshot({ storedSnapshot, ...snapshotSchema });
```

## The two paths

The same validators run on two paths, which treat a fallback differently.

**Live path — strict.** `validateComponentAttrs` / `validateElementAttrs` check every attribute and return each failed
one's mismatch, keyed like the attributes (`{ anchor: { href: mismatch } }`; an element or attribute that is valid is
left out), or `null` when all of them are valid. A mismatch's `kind` is:

- `unknown-attr` — an attribute that isn't in the shape, even if it's `null`.
- `missing-attr` — a required attribute that isn't set.
- `invalid-attr` — a set attribute whose validator failed, with its `validationFailed`. A fallback counts as a failure
  too: the editor only writes what is valid as it is.

Used by everything that writes into a live editor: `changeDOMAttrs` (see
[DOMAttrsPort](#domattrsport-and-handledomattrs)), the insert handler, and Markdown. The UI shows the user why an input
is refused instead of silently changing it.

`validateComponentAttrsPatch` / `validateElementAttrsPatch` check only the given attributes: `unknown-attr` and
`invalid-attr` as above, but a required attribute that isn't given isn't `missing-attr`. Used by `validateDOMAttrs` and
the `validatePartial` of Link, AccordionItem and Embed, so the UI can validate a single field (e.g. the `href`) without
passing every required attribute.

**Snapshot path — resolving.** `resolveElementAttrs` (`ResolveElementAttrs/`) returns the attributes the
element should have:

- An attribute that isn't in the shape is dropped.
- A missing optional attribute is skipped; a missing required one is validated as `""`.
- A valid value is kept.
- A fallback replaces the value (`null` drops the attribute), and the fallback value is validated again: if that fails,
  the element is invalid.
- A reject makes the element invalid.

It returns `{ kind: "valid", elementAttrs }` (the engine's `DOMAttrs`, ready to put on a draft) or
`{ kind: "invalid", mismatch }`. Used by the snapshot validators (see [SnapshotValidation](SnapshotValidation.md)), so a
stored snapshot that breaks a rule is repaired instead of rejected, unless a validator (or the Sanitizer) rejects it.

## Normalizing

A component can normalize its attributes before they're validated and written, e.g. `normalizeLinkAttrs` trims the
`href` and turns `example.com` into `https://example.com`. It only runs on the write paths (`changeDOMAttrs`,
`validateDOMAttrs`, Link's `validate` and `validatePartial`, insert, Markdown), so the validators receive the normalized
values. A normalizer takes a patch too (an attribute left out stays left out), as `validateDOMAttrs` and
`validatePartial` get one. The snapshot path never normalizes: a stored value is validated as it is.

## Reading and writing

- `readElementAttrs` / `readComponentAttrs` read an element's attributes as they are in the DOM, one value for each
  attribute of the shape. An optional attribute that isn't set is `null`; a required one is `""`.
- `writeElementAttrs` / `writeComponentAttrs` set every string and remove every `null` (an attribute left out is left
  as it is), through `$$setAttribute` / `$$removeAttribute`, so the Sanitizer still runs on every write.
- `mergeComponentAttrs` applies a `ComponentAttrsPatch` to a copy of the attributes.
- `toDOMAttrs` turns an `ElementAttrs` into the engine's `DOMAttrs` for a `create*` factory, leaving out the attributes
  that aren't set.

## DOMAttrsPort and handleDOMAttrs

The Adapter side and the Features side are split as everywhere else (see [Adapters](Adapters.md)). Attributes belong to
a component, so they live on its handle; validation doesn't need a component, so it stays on the Adapter:

- **`DOMAttrsPort`** (`src/Adapters/_Utilities/SharedPorts/DOMAttrsPort/`), merged into each handle. `configPort`:
  `bindDOMAttrs`, `registerChangeDOMAttrs`. `publicPort`: `domAttrs` (a `ReadableState`, `null` while unbound and while
  the component is out of the editor) and `changeDOMAttrs`, which throws until its provider is registered.
- **`ValidateDOMAttrsPort`** (`src/Adapters/_Utilities/SharedPorts/ValidateDOMAttrsPort/`), merged into the Adapter.
  `configPort`: `registerValidateDOMAttrs`. `publicPort`: `validateDOMAttrs`, which throws until its provider is
  registered. Image, Video and Audio use it. The Adapters of Link, AccordionItem and Embed have their own `validate` and
  `validatePartial` instead, which take every param the component is placed with (Link's `displayText` too).
- **`handleDOMAttrs`** (`src/Features/_Utilities/HandleDOMAttrs/`), called per handle on attach. It binds `domAttrs` to
  the component: recomputed through a `MutationObserver` on its subtree (`childList`, plus
  the shape's attributes as `attributeFilter`) and on each of its elements outside it (e.g. the `line`, attributes
  only), so undo/redo updates it too. It registers `changeDOMAttrs(patch)`: it merges the patch into the current
  attributes, normalizes, validates, writes the valid attributes and registers a snapshot boundary. Returns the
  mismatch, or `null`.
- **`handleValidateDOMAttrs`** (`src/Features/_Utilities/HandleValidateDOMAttrs/`), called once in `configure*`. It
  registers `validateDOMAttrs(patch)`: normalizes, then validates only the given attributes
  (`validateComponentAttrsPatch`).

`resolveElements` tells `handleDOMAttrs` which `EditorElement` each element name is; a component provides it through
its `getXParts` (`src/Components/X/GetXParts/`), e.g. `getLinkParts({ link })` → `{ anchor }`.

The Adapter reads its validators from the ComponentsStore (`componentsStore.get(componentsName.link)`), and so does
another Adapter's feature that validates the component's attributes (Markdown creating a Link).

## Adding a component

1. **Shape** — `XAttrsShape` in `src/Components/X/XDOMAttrs/XDOMAttrs.ts`, plus the exported types under the component's names.
2. **Validators** — one default validator per attribute (reuse the shared ones in
   `SharedAttrValidators/`, e.g. `validateBlockWidth`), `ElementDescriptor`s, and `createXAttrValidators`. Add a
   normalizer only if the UI accepts values the validators shouldn't have to (e.g. a URL without a scheme).
3. **Adapter** — compose `createDOMAttrsPort<XAttrsShape>()`, and read the validators from the ComponentsStore
   (`componentsStore.get(componentsName.x).attrValidators`).
4. **Parts** — `getXParts` in `src/Components/X/GetXParts/`, throwing on an unexpected structure.
5. **Features** — `handleDOMAttrs` in `configureX`, and the component's `create*` factory built from `toDOMAttrs`.
6. **Snapshot validator** — `validateXDraft`, resolving each element with `resolveElementAttrs`, and `createXSchema`,
   which creates the validators and validates by them (see [SnapshotValidation](SnapshotValidation.md)).
7. **Exports** — the shape types, `CreateXAttrValidatorsParams`, `createXSchema` and its types from `@rangex/editor/x`.
