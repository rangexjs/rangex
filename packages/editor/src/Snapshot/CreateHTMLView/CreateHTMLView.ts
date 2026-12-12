import { assertNever } from "#utilities";

import { createSnapshotView } from "../CreateSnapshotView";
import type {
  CreateElementParams,
  CreateHTMLTreeParams,
  CreateHTMLTreeResult,
  CreateHTMLViewParams,
  CreateHTMLViewResult,
  CreateIdFn,
  CreateTextParams,
  HTMLViewStorage,
  NodeStorage,
} from "./CreateHTMLView-types";

export const storageId = "data-storage-id";

/*
 * Checks whether a value is any node's storage object. Only the shared id is checked, so the node-specific fields are
 * trusted to match it.
 */
const isNodeStorage = (storage: unknown): storage is NodeStorage => {
  const isValidStorage =
    typeof storage === "object" &&
    storage !== null &&
    "id" in storage &&
    typeof storage.id === "string";

  return isValidStorage;
};

const selfClosing = new Set([
  "area",
  "base",
  "br",
  "col",
  "embed",
  "hr",
  "img",
  "input",
  "link",
  "meta",
  "source",
  "track",
  "wbr",
]);

const generateId = (): CreateIdFn => {
  let i = 0;

  return () => {
    return `${i++}`;
  };
};

const escapeText = (text: string) => {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
};

const escapeAttribute = (value: string) => {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;");
};

const createText = ({ textView }: CreateTextParams) => {
  const { data } = textView;

  return escapeText(data);
};

const createElement = ({ storage, createId, elementView, childNodes }: CreateElementParams) => {
  const { customStorage, localName, attributes } = elementView;

  const attrs = { ...attributes };

  if (isNodeStorage(customStorage)) {
    const id = createId();
    storage[id] = customStorage;
    attrs[storageId] = id;
  }

  const attrsList = Object.entries(attrs).map(
    ([name, value]) => ` ${name}="${escapeAttribute(String(value))}"`,
  );

  const attrText = attrsList.join("");

  if (selfClosing.has(localName)) {
    return `<${localName}${attrText} />`;
  }

  return `<${localName}${attrText}>${childNodes}</${localName}>`;
};

const createHTMLTree = ({
  storage,
  createId,
  nodeView,
}: CreateHTMLTreeParams): CreateHTMLTreeResult => {
  if (nodeView.type === "text") {
    return createText({ textView: nodeView });
  }

  if (nodeView.type === "comment") {
    return "";
  }

  if (nodeView.type === "element") {
    const childNodes = nodeView.childNodes
      .map((childView) => createHTMLTree({ storage, createId, nodeView: childView }))
      .join("");

    return createElement({
      storage,
      createId,
      elementView: nodeView,
      childNodes,
    });
  }

  return assertNever(nodeView);
};

/*
 * Converts a stored snapshot into an HTML string plus the styles it needs, without touching the DOM so it can
 * run on the server. Code blocks are syntax highlighted when `highlightCode` is given.
 */
export const createHTMLView = ({
  storedSnapshot,
  limits,
  styles,
  highlightCode,
}: CreateHTMLViewParams): CreateHTMLViewResult => {
  const { snapshotView } = createSnapshotView({
    storedSnapshot,
    limits,
    styles,
    highlightCode,
  });

  const storage: HTMLViewStorage = {};
  const createId = generateId();

  const html = createHTMLTree({
    storage,
    createId,
    nodeView: snapshotView.tree,
  });

  return { styles: snapshotView.styles, html, storage };
};
